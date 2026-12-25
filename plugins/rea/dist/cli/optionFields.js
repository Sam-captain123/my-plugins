import { z } from "zod";
export const optionFlagName = (key) => key === "evidence_output"
    ? key
    : key
        .replaceAll("_", "-")
        .replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`);
export const optionKeysByFlag = (keys) => {
    const flags = new Map(keys.map((key) => [optionFlagName(key), key]));
    for (const key of keys)
        if (key.includes("_") && !flags.has(key))
            flags.set(key, key);
    return flags;
};
export const declaredOptionType = (field) => {
    let current = field;
    for (let inner = Reflect.get(current.def, "innerType"); inner instanceof z.ZodType; inner = Reflect.get(current.def, "innerType"))
        current = inner;
    return current;
};
export const isCountOption = (field) => field.meta()?.count === true;
