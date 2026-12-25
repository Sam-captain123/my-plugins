export const indexedRow = (row, source_index) => ({
    ...row,
    source_index,
});
export const anomalyRow = (anomaly, source_index) => ({
    anomaly,
    source_index,
});
export const filterSet = (values) => values === undefined ? undefined : new Set(values);
export const matchingViewFields = (filters) => {
    const activeFilters = filters.flatMap(([key, values]) => values === undefined ? [] : [[key, new Set(values)]]);
    if (activeFilters.length === 0)
        return undefined;
    return (row) => {
        for (const [key, selected] of activeFilters) {
            const value = row[key];
            if (typeof value !== "string" || !selected.has(value))
                return false;
        }
        return true;
    };
};
export const orderedViewRowIndices = (rowCount, candidateIndices) => {
    const ordered = [];
    for (const index of candidateIndices) {
        if (Number.isInteger(index) && index >= 0 && index < rowCount)
            ordered.push(index);
    }
    return ordered.sort((left, right) => left - right);
};
export const selectViewRows = (rows, view, matches, project, candidateIndices) => {
    const ordered = candidateIndices !== undefined && "has" in candidateIndices
        ? orderedViewRowIndices(rows.length, candidateIndices)
        : candidateIndices;
    const count = ordered?.length ?? rows.length;
    const selected = [];
    if (matches === undefined) {
        const start = Math.max(0, view.offset);
        const end = Math.min(count, start + Math.max(0, view.limit));
        for (let position = start; position < end; position += 1) {
            const index = ordered?.[position] ?? position;
            selected.push(project(rows[index], index));
        }
        return { rows: selected, total: count };
    }
    let total = 0;
    for (let position = 0; position < count; position += 1) {
        const index = ordered?.[position] ?? position;
        const row = rows[index];
        if (!matches(row, index))
            continue;
        if (total >= view.offset && selected.length < view.limit)
            selected.push(project(row, index));
        total++;
    }
    return { rows: selected, total };
};
export const pickFields = (row, fields) => {
    const picked = {};
    for (const field of fields) {
        if (Object.hasOwn(row, field))
            picked[field] = row[field];
    }
    return picked;
};
export const pickSourceOrderedFields = (row, fields) => {
    if (fields === undefined)
        return { ...row };
    const out = {};
    for (const key of Object.keys(row))
        if (fields.has(String(key)))
            out[key] = row[key];
    return out;
};
