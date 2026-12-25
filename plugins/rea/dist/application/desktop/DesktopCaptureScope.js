import { lstat } from "node:fs/promises";
import { basename, isAbsolute } from "node:path";
import { isWithinAny } from "../../domain/desktop/desktopStateDiff.js";
import { SQLITE_SIDECARS } from "../../domain/desktop/stateFormats.js";
import { absoluteCallerPath } from "../../filesystem/callerPath.js";
import { canonicalCallerPath } from "../../filesystem/canonicalCallerPath.js";
const unique = (paths) => [...new Set(paths)];
const unresolvedStateDirectory = (cause) => {
    const code = cause.code;
    return (code === "ENOENT" ||
        code === "EACCES" ||
        code === "EPERM" ||
        code === "ENOTDIR" ||
        code === "ELOOP");
};
const canonicalStateDirectory = async (path) => {
    try {
        return await canonicalCallerPath(path);
    }
    catch (cause) {
        if (!unresolvedStateDirectory(cause))
            throw cause;
        return absoluteCallerPath(path);
    }
};
const pathKind = async (path) => (await lstat(path).then((stats) => stats.isDirectory(), (cause) => {
    if (cause.code === "ENOENT")
        return false;
    throw cause;
}))
    ? "directory"
    : "file";
const SCOPE_PATH_CONCURRENCY = 16;
const mapBounded = async (items, fn) => {
    if (items.length <= 1)
        return Promise.all(items.map(fn));
    const results = new Array(items.length);
    let next = 0;
    const worker = async () => {
        while (next < items.length) {
            const index = next++;
            results[index] = await fn(items[index]);
        }
    };
    await Promise.all(Array.from({ length: Math.min(SCOPE_PATH_CONCURRENCY, items.length) }, worker));
    return results;
};
export const captureScope = async (request, inventory, home, output) => {
    const canonical = (paths) => mapBounded(paths, (path) => canonicalCallerPath(path));
    const named = (paths) => mapBounded(paths, async (path) => ({
        path: absoluteCallerPath(path),
        physical: await canonicalCallerPath(path),
    }));
    const stateDirectories = await mapBounded(inventory.state_directories, (entry) => canonicalStateDirectory(entry.path));
    const argumentPaths = await named(request.arguments.filter((value) => isAbsolute(value)));
    const broadArguments = unique(argumentPaths
        .map(({ physical }) => physical)
        .filter((path) => isWithinAny(home, [path])));
    const selectedPaths = await mapBounded([
        ...new Map([
            ...(await named(request.statePaths)),
            ...argumentPaths.filter(({ physical }) => !broadArguments.includes(physical)),
        ].map((entry) => [entry.path, entry])).values(),
    ], async (entry) => ({
        ...entry,
        kind: await pathKind(entry.physical),
    }));
    const selected = unique(selectedPaths.map(({ physical }) => physical));
    const contentRoots = unique([
        ...stateDirectories,
        ...selected,
        ...selectedPaths.flatMap(({ physical, kind }) => kind === "directory"
            ? []
            : SQLITE_SIDECARS.map(({ suffix }) => `${physical}${suffix}`)),
    ]);
    return {
        scope: {
            roots: unique([
                home,
                ...contentRoots.filter((path) => !isWithinAny(path, [home])),
            ]),
            contentRoots,
            stateDirectories,
            excluded: unique([output, ...(await canonical(request.excludes))]),
            maxEntries: request.maxEntries,
        },
        selectedPaths,
        broadArguments,
    };
};
export const applicationWindowMatching = (inventory) => {
    const flatpak = inventory.package.kind === "flatpak";
    const executable = basename(inventory.executable.path);
    return {
        names: new Set([
            inventory.desktop_entry?.startup_wm_class,
            flatpak && executable === "flatpak" ? null : executable,
            inventory.desktop_entry?.id,
            inventory.desktop_entry?.id?.split(".").at(-1),
            flatpak ? inventory.package.name : null,
        ]
            .filter((name) => typeof name === "string" && name.length > 0)
            .map((name) => name.toLowerCase())),
        byPid: !flatpak,
    };
};
