import { compareUnicodeCodePoints as compare } from "../unicodeCodePointOrder.js";
export const countOriginRecord = (origins, origin, jsonLike) => {
    const stats = origins.get(origin) ?? { records: 0, jsonLike: 0 };
    stats.records += 1;
    if (jsonLike)
        stats.jsonLike += 1;
    origins.set(origin, stats);
};
export const primaryOrigin = (origins) => {
    let best = null;
    for (const [origin, stats] of origins) {
        if (best === null ||
            stats.jsonLike > best.jsonLike ||
            (stats.jsonLike === best.jsonLike &&
                (stats.records > best.records ||
                    (stats.records === best.records && compare(origin, best.origin) < 0))))
            best = { origin, ...stats };
    }
    return best?.origin ?? null;
};
