/** List the names of set bits in the order declared by a 32-bit flag table. */
export const flagNames = (word, bits) => {
    const names = [];
    for (const [mask, name] of bits)
        if ((word & mask) !== 0)
            names.push(name);
    return names;
};
