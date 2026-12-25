export const appendToMapList = (map, key, value) => {
    const values = map.get(key);
    if (values === undefined)
        map.set(key, [value]);
    else
        values.push(value);
};
export const groupByNonNullKey = (items, keyFor) => {
    const groups = new Map();
    for (const item of items) {
        const key = keyFor(item);
        if (key !== null)
            appendToMapList(groups, key, item);
    }
    return groups;
};
