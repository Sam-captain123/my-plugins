import { collectionPathOf, selectedCollection, } from "../../domain/analysisView/environmentStateRules.js";
import { callSegments } from "./environmentStateCallLines.js";
const creatableCollectionsOf = (serving, type) => {
    const listed = [];
    for (const view of serving.store.state.views.values())
        if (view.shape === "list" && view.type === type)
            for (const ordinal of view.checked_record_ordinals) {
                const exchange = serving.source.exchanges.get(ordinal);
                if (exchange !== undefined)
                    listed.push(collectionPathOf(exchange, false));
            }
    return [...new Set([...serving.store.knownCollectionsOf(type), ...listed])];
};
export const createdCollection = (serving, tool, args, type) => {
    const segments = callSegments(tool, args);
    if (segments === undefined ||
        segments.some(({ text, supplied }) => supplied && text.length === 0))
        return undefined;
    return selectedCollection(segments, creatableCollectionsOf(serving, type));
};
