import { quotedExcerpt } from "../excerpt.js";
const NAMED_DUPLICATE_KEYS = 8;
const SHOWN_KEY_LENGTH = 64;
export const createPlistDuplicateKeyCollector = () => {
    let dictionaries = 0;
    let replaced = 0;
    const names = new Set();
    let namesOmitted = false;
    return {
        dictionary(keys) {
            const seen = new Set();
            let repeated = false;
            for (const key of keys) {
                if (!seen.has(key)) {
                    seen.add(key);
                    continue;
                }
                repeated = true;
                replaced += 1;
                if (names.size < NAMED_DUPLICATE_KEYS)
                    names.add(key);
                else if (!names.has(key))
                    namesOmitted = true;
            }
            if (repeated)
                dictionaries += 1;
        },
        result() {
            return { dictionaries, replaced, names: [...names], namesOmitted };
        },
    };
};
const shownKey = (name) => quotedExcerpt(name, SHOWN_KEY_LENGTH);
export const plistDuplicateKeyLimitations = (duplicates) => duplicates.replaced === 0
    ? []
    : [
        `${String(duplicates.dictionaries)} dictionary(ies) declare a key more than once (${duplicates.names.map(shownKey).join(", ")}${duplicates.namesOmitted ? ", ..." : ""}). REA kept the last value for each key; ${String(duplicates.replaced)} earlier value(s) are not reported, and other plist readers may keep a different one.`,
    ];
