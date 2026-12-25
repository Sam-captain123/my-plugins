import { jsonPointerTokens } from "../jsonPointer.js";
import { isRecord } from "../../kernel/isRecord.js";
export const counterPath = (counter) => counter.startsWith("/") ? jsonPointerTokens(counter) : [counter];
export const counterAt = (body, counter) => counterPath(counter).reduce((value, name) => isRecord(value) && Object.hasOwn(value, name) ? value[name] : undefined, body);
export const withCounter = (body, counter, value) => {
    const set = (node, path) => {
        const [name, ...rest] = path;
        if (name === undefined)
            return value;
        if (!isRecord(node) || !Object.hasOwn(node, name))
            return node;
        return { ...node, [name]: set(node[name], rest) };
    };
    return set(body, counterPath(counter));
};
