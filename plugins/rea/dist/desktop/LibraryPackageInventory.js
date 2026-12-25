import { desktopLibraryLimit, desktopLibraryPolicy, } from "../domain/desktop/libraryPolicy.js";
import { lstat, readlink, realpath, stat } from "node:fs/promises";
import { posix } from "node:path";
import { readElfDependencies, } from "../domain/desktop/elfDependencies.js";
import { installableLibraryPackages, libraryClosure, libraryPackageNames, parseLinkerCache, } from "../domain/desktop/libraryPackages.js";
import { literalDpkgOwnershipPath, ownershipCandidates, parseAptPolicyPackageSources, } from "../domain/desktop/linuxPackages.js";
import { err, ok } from "../domain/result.js";
import { abortIfNeeded } from "../resources/index.js";
import { compositeKey } from "../domain/unicodeCodePointOrder.js";
import { withOwnedRegularFile } from "../filesystem/OwnedRegularFile.js";
import { readFileHandleRange } from "../filesystem/readFileHandleRange.js";
import { hostReadFailure, isRefusedRead } from "./HostFileRead.js";
import { queryDpkgOwnership } from "./DpkgOwnershipQuery.js";
import { queryUtf8Text, succeeded } from "./HostQuery.js";
const QUERY_BATCH = 200;
const suppliedByComputerBase = (path, target, machine) => (machine === 62 || machine === 183) &&
    (path === "/bin" ||
        path === "/sbin" ||
        path === "/lib" ||
        (machine === 62 && path === "/lib64")) &&
    (target === `usr${path}` || target === `/usr${path}`);
const lookupRead = async (signal, read) => {
    abortIfNeeded(signal);
    const value = await read();
    abortIfNeeded(signal);
    return value;
};
const probeLibraryFile = async (path, signal) => {
    try {
        const facts = await lookupRead(signal, () => stat(path));
        return { kind: "file", isFile: facts.isFile() };
    }
    catch (cause) {
        const code = cause.code;
        if (code === "ENOENT" || code === "ENOTDIR") {
            abortIfNeeded(signal);
            return { kind: "file", isFile: false };
        }
        if (isRefusedRead(cause)) {
            abortIfNeeded(signal);
            return { kind: "unknown", unreachable: code === "EACCES" };
        }
        throw hostReadFailure(cause);
    }
};
const ownershipSpelling = async (path, signal) => {
    let traversed = "";
    let spelling = "/";
    for (const part of path.split("/")) {
        abortIfNeeded(signal);
        if (part === "" || part === ".")
            continue;
        traversed += `/${part}`;
        spelling =
            part === ".."
                ? await lookupRead(signal, () => realpath(traversed))
                : posix.join(spelling, part);
    }
    return spelling;
};
const requiredAliases = async (path, machine, signal) => {
    const aliases = new Map();
    const visitedTargets = new Set();
    const activeLinks = new Set();
    const visit = async (lookup, directoryLeaf, fileLeaf = false) => {
        abortIfNeeded(signal);
        const ends = [];
        for (let end = lookup.indexOf("/", lookup.startsWith("/") ? 1 : 0); end !== -1; end = lookup.indexOf("/", end + 1))
            ends.push(end);
        ends.push(lookup.length);
        for (const end of ends) {
            const prefix = lookup.slice(0, end);
            if (!(await lookupRead(signal, () => lstat(prefix))).isSymbolicLink())
                continue;
            const alias = posix.join(await lookupRead(signal, () => realpath(posix.dirname(prefix))), posix.basename(prefix));
            const target = await lookupRead(signal, () => readlink(prefix));
            const directory = end !== lookup.length || directoryLeaf;
            if ((directory || fileLeaf) &&
                !suppliedByComputerBase(alias, target, machine))
                aliases.set(prefix, {
                    path: alias,
                    ownershipPath: await ownershipSpelling(prefix, signal),
                });
            const targetLookup = posix.isAbsolute(target)
                ? target
                : `${posix.dirname(prefix)}/${target}`;
            const targetKey = compositeKey([
                targetLookup,
                directory ? "directory" : "file",
            ]);
            if (activeLinks.has(alias) || visitedTargets.has(targetKey))
                continue;
            visitedTargets.add(targetKey);
            activeLinks.add(alias);
            try {
                abortIfNeeded(signal);
                await visit(targetLookup, directory, true);
            }
            finally {
                activeLinks.delete(alias);
            }
        }
    };
    await visit(path, false);
    abortIfNeeded(signal);
    return [...aliases.values()];
};
const elfDependencies = async (path, signal, policy, expected) => {
    const options = {
        symlinks: "follow",
        ...(signal === undefined ? {} : { signal }),
    };
    try {
        return await withOwnedRegularFile(path, options, ({ handle, initial }) => readElfDependencies((offset, length) => readFileHandleRange(handle, offset, length), initial.size, policy, expected));
    }
    catch (cause) {
        const failure = hostReadFailure(cause);
        if (failure !== cause)
            throw failure;
        if (!isRefusedRead(cause))
            throw cause;
        return err({
            kind: "unreadable",
            identity: null,
            reason: "the file could not be read",
        });
    }
};
const linkerCache = async (runQuery, signal) => {
    for (const command of ["ldconfig", "/sbin/ldconfig"]) {
        const outcome = await runQuery(command, ["-p"], signal);
        if (outcome !== "missing")
            return succeeded(outcome);
    }
    return undefined;
};
const packageOwners = async (paths, runQuery, signal) => {
    const unique = [...new Set(paths)];
    const literal = unique.filter(literalDpkgOwnershipPath);
    const owners = new Map();
    const incomplete = (reason) => err({ owners, reason });
    let unreadable = false;
    for (let start = 0; start < literal.length; start += QUERY_BATCH) {
        const batch = literal.slice(start, start + QUERY_BATCH);
        const outcome = await queryDpkgOwnership(runQuery, batch, signal);
        if (outcome.kind === "missing")
            return incomplete("dpkg-query is not installed");
        if (outcome.kind === "failed")
            return incomplete("dpkg-query -S did not finish");
        if (outcome.kind !== "read")
            return incomplete("dpkg-query could not say which packages own the libraries");
        for (const [path, names] of outcome.owners)
            owners.set(path, names);
        unreadable ||= !outcome.complete;
    }
    if (unreadable)
        return incomplete("dpkg-query returned unreadable ownership records");
    return literal.length === unique.length
        ? ok(owners)
        : incomplete("dpkg-query cannot safely query library paths containing pattern characters or invalid path delimiters");
};
const incompleteReason = (closure, policy) => {
    const [first] = closure.unreadable;
    const reasons = [
        ...(closure.truncated
            ? [desktopLibraryLimit(policy, "libraries", "REA dependency closure")]
            : []),
        ...(first === undefined
            ? []
            : [
                `the dependencies of ${String(closure.unreadable.length)} libraries could not be read, such as ${first.path}: ${first.reason}`,
            ]),
    ];
    return reasons.length === 0 ? undefined : reasons.join("; ");
};
const libraryOwnership = (located, knownOwners) => {
    const names = [];
    const dispositions = new Map();
    for (const library of located) {
        const key = compositeKey([library.kind, library.path]);
        let disposition = dispositions.get(key);
        if (disposition === undefined) {
            disposition = { path: library.path, owned: false, unknown: false };
            dispositions.set(key, disposition);
        }
        const found = library.candidates
            .map((candidate) => knownOwners.get(candidate))
            .find((owner) => owner !== undefined && owner.length > 0);
        if (found !== undefined) {
            names.push(...found);
            disposition.owned = true;
        }
        else if (!library.candidates.every((candidate) => knownOwners.has(candidate)))
            disposition.unknown = true;
    }
    const unowned = [...dispositions.values()].filter(({ owned }) => !owned);
    const unpackaged = unowned
        .filter(({ unknown }) => !unknown)
        .map(({ path }) => path);
    const unresolved = unowned.some(({ unknown }) => unknown);
    return { names, unpackaged, unresolved };
};
export const inspectLibraryPackages = async (executable, ownPackage, runQuery, signal, policy = desktopLibraryPolicy()) => {
    const none = (reason) => ({
        library_packages: [],
        missing_libraries: [],
        unpackaged_libraries: [],
        library_packages_reason: reason,
    });
    const root = await elfDependencies(executable, signal, policy);
    if (!root.ok)
        return none(`the libraries of ${executable} were not read: ${root.error.reason}`);
    const cache = await linkerCache(runQuery, signal);
    if (cache === undefined)
        return none("ldconfig -p did not list the dynamic linker cache");
    const closure = await libraryClosure({ path: executable, dependencies: root.value }, parseLinkerCache(cache), {
        resolvePath: async (path) => {
            try {
                const probe = await probeLibraryFile(path, signal);
                if (probe.kind !== "file" || !probe.isFile)
                    return undefined;
                const resolvedPath = await lookupRead(signal, () => realpath(path));
                const directory = await lookupRead(signal, () => realpath(posix.dirname(path)));
                const selected = posix.join(directory, posix.basename(path));
                const identity = await lookupRead(signal, () => stat(resolvedPath, { bigint: true }));
                return {
                    path: selected,
                    ownershipPath: await ownershipSpelling(path, signal),
                    resolvedPath,
                    fileIdentity: `${identity.dev}:${identity.ino}`,
                    requiredAliases: await requiredAliases(path, root.value.machine, signal),
                };
            }
            catch (cause) {
                if (isRefusedRead(cause)) {
                    abortIfNeeded(signal);
                    return undefined;
                }
                throw hostReadFailure(cause);
            }
        },
        dependencies: (path, expected) => elfDependencies(path, signal, policy, expected),
        isFile: (path) => probeLibraryFile(path, signal),
    }, policy.libraries);
    const located = [
        ...closure.libraries.map(({ path, resolvedPath, ownershipPath }) => ({
            kind: "leaf",
            path,
            candidates: ownershipCandidates([ownershipPath, path, resolvedPath]),
        })),
        ...closure.requiredAliases.map(({ path, ownershipPath }) => ({
            kind: "alias",
            path,
            candidates: ownershipCandidates([ownershipPath, path]),
        })),
    ];
    const owners = await packageOwners(located.flatMap((library) => library.candidates), runQuery, signal);
    const knownOwners = owners.ok ? owners.value : owners.error.owners;
    const { names, unpackaged, unresolved: ownershipUnresolved, } = libraryOwnership(located, knownOwners);
    const reason = [
        incompleteReason(closure, policy),
        owners.ok || !ownershipUnresolved ? undefined : owners.error.reason,
    ]
        .filter((value) => value !== undefined)
        .join("; ");
    return {
        library_packages: [...libraryPackageNames(names, ownPackage)],
        missing_libraries: [...closure.missing].sort(),
        unpackaged_libraries: [...new Set(unpackaged)].sort(),
        ...(reason.length === 0 ? {} : { library_packages_reason: reason }),
    };
};
const packageSources = async (names, runQuery, signal, statusFile) => {
    const sources = new Map();
    for (let start = 0; start < names.length; start += QUERY_BATCH) {
        const output = await queryUtf8Text(runQuery, "apt-cache", ["policy", ...names.slice(start, start + QUERY_BATCH)], signal);
        if (output.kind !== "read")
            return undefined;
        for (const [name, listed] of parseAptPolicyPackageSources(output.text, statusFile))
            sources.set(name, listed);
    }
    return sources;
};
export const installablePackages = async (names, available, runQuery, signal) => {
    const sources = names.length === 0
        ? new Map()
        : await packageSources(names, runQuery, signal, available.statusFile);
    return sources === undefined
        ? undefined
        : installableLibraryPackages(names, { ...available, sources });
};
export const installableLibraries = (libraries, split) => {
    const names = libraries.library_packages;
    if (split === undefined && names.length > 0)
        return {
            ...libraries,
            library_packages: [],
            uninstallable_library_packages: [],
            library_packages_reason: [
                libraries.library_packages_reason,
                `apt-cache policy did not say where ${names.join(", ")} come from, so none of them is installed`,
            ]
                .filter((reason) => reason !== undefined)
                .join("; "),
        };
    const installable = (name) => split?.installable.includes(name) === true;
    return {
        ...libraries,
        library_packages: names.filter(installable),
        uninstallable_library_packages: names.filter((name) => !installable(name)),
    };
};
