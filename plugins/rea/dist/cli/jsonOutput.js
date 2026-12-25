import { constants } from "node:buffer";
import { bufferedJsonParts, jsonParts } from "../domain/jsonSerialization.js";
import { err, ok } from "../domain/result.js";
export const writeJsonOutput = async (value, destination, format = "json") => {
    await writeOutputParts(destination, jsonOutputParts(value, format, isTerminalOutput(destination)));
};
export const writeOutputParts = async (destination, parts) => {
    for (const part of bufferedJsonParts(parts))
        await writeOutputText(destination, part);
};
export const isTerminalOutput = (destination) => "isTTY" in destination && destination.isTTY === true;
export const jsonTextForTokenCount = (parts) => {
    let characters = 0;
    let first = "";
    for (const part of bufferedJsonParts(parts())) {
        if (characters === 0)
            first = part;
        characters += part.length;
    }
    if (characters > constants.MAX_STRING_LENGTH)
        return err(characters);
    if (first.length === characters)
        return ok(first);
    let text = "";
    for (const part of parts())
        text += part;
    return ok(text);
};
export const writeOutputText = (destination, part) => new Promise((resolve, reject) => {
    const onClose = () => {
        destination.off("error", onError);
        reject(new Error("Output closed before the write was acknowledged"));
    };
    const onError = (cause) => {
        destination.off("close", onClose);
        reject(cause);
    };
    destination.once("close", onClose);
    destination.once("error", onError);
    try {
        destination.write(part, (cause) => {
            destination.off("close", onClose);
            if (cause) {
                setImmediate(() => destination.off("error", onError));
                reject(cause);
            }
            else {
                destination.off("error", onError);
                resolve();
            }
        });
    }
    catch (cause) {
        destination.off("close", onClose);
        destination.off("error", onError);
        reject(cause);
    }
});
export function* jsonLineParts(record) {
    yield* jsonParts(record);
    yield "\n";
}
export function* jsonOutputParts(value, format, pretty = true) {
    if (format === "jsonl" && Array.isArray(value)) {
        for (const item of value)
            yield* jsonLineParts(item);
        return;
    }
    yield* jsonParts(value, pretty && format === "json");
    yield "\n";
}
