import { isProxy } from "node:util/types";
import { AnalysisInputError } from "../analysisErrorCore.js";
import { MAX_JSON_DEPTH } from "../jsonValue.js";
import { err, ok } from "../result.js";
const MEMBER_BYTES = 256;
const CONTAINER_BYTES = 512;
const textBytes = (length) => 32 + length * 14;
export const admitAnalysisViewData = (value, inline, reserve) => {
    const ancestors = new Set();
    const path = inline
        ? ["source", "evidence"]
        : ["source"];
    const invalid = () => err(new AnalysisInputError("inspect_analysis_view", undefined, [
        {
            path: [...path],
            reason: "invalid_value",
            message: "Parent data must contain bounded ordinary JSON data without cycles or accessors.",
        },
    ]));
    const visit = (item, depth) => {
        if (isProxy(item) || typeof item === "function")
            return invalid();
        if (depth > MAX_JSON_DEPTH + (inline ? 4 : 3) ||
            (typeof item === "object" && item !== null && ancestors.has(item)))
            return invalid();
        const member = reserve?.(MEMBER_BYTES +
            (inline && typeof item === "string" ? textBytes(item.length) : 0) +
            (typeof item === "object" && item !== null ? CONTAINER_BYTES : 0));
        if (member !== undefined && !member.ok)
            return member;
        if (typeof item !== "object" || item === null)
            return ok(undefined);
        ancestors.add(item);
        const child = (key) => {
            path.push(key);
            const descriptor = Object.getOwnPropertyDescriptor(item, key);
            const admitted = descriptor === undefined || !Object.hasOwn(descriptor, "value")
                ? invalid()
                : visit(descriptor.value, depth + 1);
            path.pop();
            return admitted;
        };
        if (Array.isArray(item)) {
            if (Object.getPrototypeOf(item) !== Array.prototype ||
                Object.hasOwn(item, Symbol.iterator) ||
                Object.hasOwn(item, "map") ||
                Object.hasOwn(item, "constructor"))
                return invalid();
            for (let index = 0; index < item.length; index += 1) {
                const admitted = child(index);
                if (!admitted.ok)
                    return admitted;
            }
        }
        else {
            const prototype = Object.getPrototypeOf(item);
            if (prototype !== Object.prototype && prototype !== null)
                return invalid();
            for (const key of Object.getOwnPropertyNames(item)) {
                const keyAdmission = inline
                    ? reserve?.(textBytes(key.length))
                    : undefined;
                if (keyAdmission !== undefined && !keyAdmission.ok)
                    return keyAdmission;
                const admitted = child(key);
                if (!admitted.ok)
                    return admitted;
            }
        }
        ancestors.delete(item);
        return ok(undefined);
    };
    return visit(value, 0);
};
