import { deb822Paragraphs } from "./aptRepositories.js";
/** The control fields REA asks `dpkg-deb --field` for, in its order. */
export const PACKAGE_FILE_FIELDS = [
    "Package",
    "Version",
    "Architecture",
    "Depends",
    "Pre-Depends",
];
/** Debian policy's package names: lowercase letters, digits, `+`, `-` and `.`, at least two long. */
export const DEBIAN_PACKAGE_NAME = /^[a-z0-9][a-z0-9+.\x2d]+$/u;
/** The comma-separated entries of a relationship field, each on one line with its spacing collapsed. */
const relationEntries = (value) => (value ?? "")
    .split(",")
    .map((entry) => entry.replace(/\s+/gu, " ").trim())
    .filter((entry) => entry.length > 0);
/**
 * The fields `dpkg-deb --field FILE Package Version Architecture Depends
 * Pre-Depends` prints as `Name: value` lines, a field the file lacks left
 * out; undefined without Package, Version and Architecture.
 */
export const parseDpkgDebFields = (output) => {
    const fields = deb822Paragraphs(output)[0];
    const name = fields?.get("package") ?? "";
    const version = fields?.get("version") ?? "";
    const architecture = fields?.get("architecture") ?? "";
    if (name.length === 0 || version.length === 0 || architecture.length === 0)
        return undefined;
    return {
        package: name,
        version,
        architecture,
        depends: relationEntries(fields?.get("depends")),
        pre_depends: relationEntries(fields?.get("pre-depends")),
    };
};
/** Why a package file is not the installed version, or undefined when its name, version and architecture are dpkg's. */
export const packageFileMismatch = (fields, installed) => {
    const name = installed.name?.split(":")[0] ?? null;
    if (fields.package === name &&
        fields.version === installed.version &&
        fields.architecture === installed.architecture)
        return undefined;
    return `holds ${fields.package} ${fields.version} (${fields.architecture}), not the installed ${name ?? "package"} ${installed.version ?? "of unknown version"} (${installed.architecture ?? "unknown architecture"})`;
};
/** The package a relationship entry or alternative names, without its architecture qualifier (`:any`) or version constraint. */
const relationName = (relation) => relation.trim().split(/[\s(:[<]/u)[0] ?? "";
/** The first alternative of each Depends and Pre-Depends entry, as declared, once each; an entry whose first alternative names no package is returned apart. */
const declaredDependencies = (file) => {
    const names = new Set();
    const unread = [];
    for (const entry of [...file.depends, ...file.pre_depends]) {
        const name = relationName(entry.split("|")[0] ?? "");
        if (DEBIAN_PACKAGE_NAME.test(name))
            names.add(name);
        else
            unread.push(entry);
    }
    return { names: [...names], unread };
};
/**
 * The packages apt installs before a package file: the first alternative of
 * each Depends and Pre-Depends entry, without its architecture qualifier
 * (`:any`) or version constraint, once each. A name the capture host had no
 * package of is replaced by the installed packages that provided it, since apt
 * refuses to install a virtual package by name. An entry whose first
 * alternative names no package is returned apart.
 */
export const dependencyPackages = (file) => {
    const { names, unread } = declaredDependencies(file);
    const providers = new Map(Object.entries(file.dependency_providers ?? {}));
    return {
        names: [...new Set(names.flatMap((name) => providers.get(name) ?? [name]))],
        unread,
    };
};
/** Format string passed to `dpkg-query -W -f` to list each package's state and the virtual packages it provides. */
export const DPKG_PROVIDES_FORMAT = "${Package}\\t${db:Status-Status}\\t${Provides}\\n";
/**
 * The installed packages that provide each first-alternative dependency of a
 * package file that names no installed package, from `dpkg-query -W` printing
 * `DPKG_PROVIDES_FORMAT`; a dependency the host installs by its own name, or
 * that no installed package provides, is left out. Undefined when a row is
 * not one `DPKG_PROVIDES_FORMAT` prints, since a provider could be in it.
 */
export const parseDependencyProviders = (output, file) => {
    const installed = new Set();
    const provided = new Map();
    for (const row of output.split("\n")) {
        if (row.length === 0)
            continue;
        const [name = "", status, provides, ...rest] = row.split("\t");
        if (!DEBIAN_PACKAGE_NAME.test(name) ||
            status === undefined ||
            provides === undefined ||
            rest.length > 0)
            return undefined;
        if (status !== "installed")
            continue;
        installed.add(name);
        for (const relation of provides.split(",")) {
            const virtual = relationName(relation);
            if (virtual.length === 0)
                continue;
            if (!DEBIAN_PACKAGE_NAME.test(virtual))
                return undefined;
            provided.set(virtual, (provided.get(virtual) ?? new Set()).add(name));
        }
    }
    const providers = {};
    for (const name of declaredDependencies(file).names) {
        const by = provided.get(name);
        if (!installed.has(name) && by !== undefined)
            providers[name] = [...by];
    }
    return providers;
};
