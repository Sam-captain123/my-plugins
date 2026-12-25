export const appendAll = (target, items) => {
    const source = target === items ? [...items] : items;
    for (const item of source)
        target.push(item);
    return target;
};
