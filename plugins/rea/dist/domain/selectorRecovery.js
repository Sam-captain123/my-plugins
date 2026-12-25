import { currentAnalysisRefusalSpelling, } from "./analysisRefusalSpelling.js";
/** Errors retain their own immutable copy of producer-authored recovery. */
export const freezeSelectorRecovery = (recovery) => Object.freeze(recovery.map((part) => part.kind === "text" || part.kind === "parameter"
    ? Object.freeze({ ...part })
    : Object.freeze({
        ...part,
        names: Object.freeze([...part.names]),
    })));
/** Canonical operation facts remain available separately from rendered prose. */
export const selectorRecoveryOperations = (recovery) => [
    ...new Set(recovery.flatMap((part) => (part.kind === "operations" ? part.names : []))),
];
/** Rebind a named request parameter inside delegated recovery hints. */
export const remapSelectorRecoveryParameter = (recovery, fromName, toName) => freezeSelectorRecovery(recovery.map((part) => part.kind === "parameter" && part.name === fromName
    ? { kind: "parameter", name: toName }
    : part));
/** Exclude marked data text without rewriting canonical operation or parameter identity. */
export const redactSelectorRecovery = (recovery, text) => freezeSelectorRecovery(recovery.map((part) => part.kind === "text"
    ? { ...part, text: text(part.text) }
    : part.kind === "parameter"
        ? { ...part }
        : { ...part, prefix: text(part.prefix), suffix: text(part.suffix) }));
/** Omit an entire operation phrase when the adapter has no callable mapping. */
export const renderSelectorRecovery = (recovery, spelling = currentAnalysisRefusalSpelling()) => {
    const label = spelling.operationLabel ?? ((name) => name);
    return recovery
        .map((part) => {
        if (part.kind === "text")
            return part.text;
        if (part.kind === "parameter")
            return part.name;
        const names = [
            ...new Set(part.names.flatMap((name) => {
                const rendered = label(name);
                return rendered === undefined ? [] : [rendered];
            })),
        ];
        if (names.length === 0)
            return "";
        const listed = names.length === 1
            ? names[0]
            : names.slice(0, -1).join(", ") +
                " " +
                (part.conjunction ?? "or") +
                " " +
                names.at(-1);
        return part.prefix + listed + part.suffix;
    })
        .join("")
        .trim();
};
