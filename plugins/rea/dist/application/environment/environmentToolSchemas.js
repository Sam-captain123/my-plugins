export const schemaBytes = (property) => {
    const added = [
        property.items,
        property.enum,
        property.const,
        property.properties,
        property.required,
    ];
    return added.every((part) => part === undefined)
        ? 0
        : 6 * JSON.stringify(added).length;
};
