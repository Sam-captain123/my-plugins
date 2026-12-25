import { artifactFixedLimitFailure, artifactParseFailure, } from "../resources/index.js";
export const androidParserFailure = (limits) => (failure) => {
    const facts = failure.failure;
    if (facts.kind === "limit") {
        const ceiling = limits.get(facts.limit.name);
        if (ceiling !== undefined)
            return artifactFixedLimitFailure({
                name: ceiling.name,
                kind: "parser",
                limit: facts.limit.maximum,
                unit: ceiling.unit,
            }, failure.message, "capacity", { cause: failure });
    }
    return artifactParseFailure(failure, undefined, () => "capacity");
};
