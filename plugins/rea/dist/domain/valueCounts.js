export const incrementCount = (counts, key) => {
    counts.set(key, (counts.get(key) ?? 0) + 1);
};
export const countValues = (values) => {
    const counts = new Map();
    for (const value of values)
        incrementCount(counts, value);
    return counts;
};
/** Consume one occurrence and remove its key when the count is exhausted. */
export const consumeCount = (counts, key) => {
    const remaining = counts.get(key) ?? 0;
    if (remaining === 0)
        return false;
    if (remaining === 1)
        counts.delete(key);
    else
        counts.set(key, remaining - 1);
    return true;
};
