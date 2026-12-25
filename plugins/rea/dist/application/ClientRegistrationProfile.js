export const stdioSelectingFields = (source, connection) => new Set(connection.stdio.flatMap((condition) => {
    if (condition.kind !== "required-enum" &&
        condition.kind !== "optional-enum")
        return [];
    if (condition.preserveOnRewrite === false)
        return [];
    const value = Object.hasOwn(source, condition.field)
        ? source[condition.field]
        : undefined;
    return typeof value === "string" && condition.values.includes(value)
        ? [condition.field]
        : [];
}));
