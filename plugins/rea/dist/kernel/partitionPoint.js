/** Find the first false index after a true prefix in [0, length). */
export const partitionPoint = (length, before) => {
    let low = 0;
    let high = length;
    while (low < high) {
        const middle = low + Math.floor((high - low) / 2);
        if (before(middle))
            low = middle + 1;
        else
            high = middle;
    }
    return low;
};
