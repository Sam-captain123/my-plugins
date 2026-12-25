import { identifierWords } from "./environmentStateWords.js";
export const SORT = new Set([
    "order",
    "orderby",
    "order_by",
    "ordering",
    "sort",
    "sortby",
    "sort_by",
]);
export const DIRECTION = new Set([
    "dir",
    "direction",
    "order",
    "orderdirection",
    "order_direction",
    "sortdir",
    "sort_dir",
    "sortorder",
    "sort_order",
]);
const compactNames = (names) => new Set(names.map((name) => name.replaceAll("_", "")));
const ORDER_NAMES = compactNames([...SORT, ...DIRECTION]);
const ORDER_STARTS = new Set([
    "order",
    "ordering",
    "sort",
    "sorter",
    "sorters",
    "sorts",
]);
const ORDER_WORDS = new Set([
    "asc",
    "by",
    "column",
    "desc",
    "dir",
    "direction",
    "field",
    "key",
    "mode",
    "order",
    "type",
]);
const DIRECTION_NAMES = compactNames([...DIRECTION]);
const DIRECTION_ONLY = compactNames([...DIRECTION].filter((name) => !SORT.has(name)));
const orderName = (name) => {
    const words = identifierWords(name.replace(/\[[^\]]*\]/gu, ""));
    const joined = words.join("");
    const last = words.at(-1);
    const reverse = words.length === 1 && last === "reverse";
    return {
        joined,
        applies: reverse ||
            ORDER_NAMES.has(joined) ||
            (ORDER_STARTS.has(words[0] ?? "") &&
                words.slice(1).every((word) => ORDER_WORDS.has(word))),
        directionOnly: name === "_order" ||
            DIRECTION_ONLY.has(joined) ||
            last === "dir" ||
            last === "direction" ||
            reverse,
    };
};
export const appliesOrder = (name) => orderName(name).applies;
export const namesDirection = (name) => orderName(name).directionOnly;
export const directionOf = (value) => {
    const lower = value.toLowerCase();
    if (lower === "asc" || lower === "ascending")
        return "asc";
    if (lower === "desc" || lower === "descending")
        return "desc";
    return undefined;
};
export const orderRole = (name, value) => {
    const { applies, directionOnly, joined } = orderName(name);
    if (!applies)
        return undefined;
    if (directionOnly || DIRECTION_NAMES.has(joined))
        if (directionOf(value) !== undefined)
            return "direction";
    if (!directionOnly)
        return "sort";
    return name.toLowerCase() === "reverse" &&
        !["", "0", "false"].includes(value.toLowerCase())
        ? "none"
        : undefined;
};
