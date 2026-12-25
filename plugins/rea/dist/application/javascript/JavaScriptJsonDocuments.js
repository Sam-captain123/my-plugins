import { isRecord, ownField } from "../../kernel/isRecord.js";
import { compareUnicodeCodePoints } from "../../domain/unicodeCodePointOrder.js";
const PACKAGE_PROPERTIES = [
    "name",
    "version",
    "main",
    "module",
    "renderer",
    "browser",
    "exports",
    "imports",
    "type",
];
export class JavaScriptJsonDocuments {
    #byFile = new Map();
    read(file) {
        const cached = this.#byFile.get(file);
        if (cached !== undefined && sameSnapshot(cached.snapshot, file))
            return cached.facts;
        const snapshot = sourceSnapshot(file);
        const facts = parseDocument(snapshot);
        this.#byFile.set(file, { snapshot, facts });
        return facts;
    }
}
const sourceSnapshot = (file) => ({
    source: Object.freeze({
        path: file.path,
        container_sha256: file.container_sha256,
        sha256: file.sha256,
    }),
    kind: file.kind,
    text: { ...file.text },
});
const sameSnapshot = (left, right) => left.source.path === right.path &&
    left.source.container_sha256 === right.container_sha256 &&
    left.source.sha256 === right.sha256 &&
    left.kind === right.kind &&
    left.text.included === right.text.included &&
    (left.text.included
        ? right.text.included && left.text.value === right.text.value
        : !right.text.included && left.text.reason === right.text.reason);
const parseDocument = (snapshot) => {
    if (!snapshot.text.included)
        return Object.freeze({
            source: snapshot.source,
            status: "unavailable",
            packageFields: null,
            topLevelKeys: Object.freeze([]),
            reason: snapshot.text.reason,
        });
    let record;
    try {
        record = JSON.parse(snapshot.text.value);
    }
    catch (cause) {
        if (!(cause instanceof SyntaxError))
            throw cause;
        return Object.freeze({
            source: snapshot.source,
            status: "invalid",
            packageFields: null,
            topLevelKeys: Object.freeze([]),
            syntaxError: cause,
        });
    }
    const object = isRecord(record) ? record : null;
    const topLevelKeys = Object.freeze(object === null ? [] : Object.keys(object).sort(compareUnicodeCodePoints));
    let packageFields = null;
    let nextDeclared = false;
    if (object !== null && snapshot.kind === "package-json") {
        const fields = Object.create(null);
        for (const key of PACKAGE_PROPERTIES)
            if (Object.hasOwn(object, key))
                fields[key] = Reflect.get(object, key);
        packageFields = Object.freeze(fields);
        nextDeclared = ["dependencies", "devDependencies", "peerDependencies"].some((key) => {
            const dependencies = ownField(object, key);
            if (!isRecord(dependencies))
                return false;
            const version = ownField(dependencies, "next");
            return typeof version === "string" && version.length > 0;
        });
    }
    return Object.freeze({
        source: snapshot.source,
        status: "included",
        nextDependency: nextDeclared ? "declared" : "unproven",
        packageFields,
        topLevelKeys,
    });
};
