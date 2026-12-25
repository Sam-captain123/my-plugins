import { writeSpanIndex } from "./environmentStateRules.js";
export const rewriteCuts = (spans, writes, byOrdinal, chronology) => {
    const possibleWrite = writeSpanIndex(writes, chronology);
    const cuts = new Map();
    for (const span of spans) {
        const earlier = byOrdinal.get(span.earlier);
        const later = byOrdinal.get(span.later);
        if (earlier === undefined || later === undefined)
            continue;
        const index = possibleWrite(earlier, later);
        if (index !== undefined)
            cuts.set(span.type, Math.min(index, cuts.get(span.type) ?? index));
    }
    return new Map([...cuts].map(([type, index]) => [type, writes[index]]));
};
