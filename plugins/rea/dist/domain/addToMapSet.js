export const addToMapSet = (map, key, value) => {
    const values = map.get(key);
    if (values === undefined)
        map.set(key, new Set([value]));
    else
        values.add(value);
};
