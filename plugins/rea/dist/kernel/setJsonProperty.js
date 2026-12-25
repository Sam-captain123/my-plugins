/** Write a property on a JSON record while treating every key as data. */
export const setJsonProperty = (target, key, value) => {
    if (key === "__proto__") {
        Object.defineProperty(target, key, {
            value,
            enumerable: true,
            configurable: true,
            writable: true,
        });
    }
    else {
        target[key] = value;
    }
};
