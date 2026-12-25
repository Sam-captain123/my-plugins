import { addAbortListener } from "node:events";
import { BrowserObservationError } from "../domain/browserObservationError.js";
const OPERATION = "capture_electron_scenario";
export const runWithExecutionLimits = async (operation, signal, deadline) => {
    if (signal?.aborted === true) {
        void operation.catch(() => undefined);
        throw new BrowserObservationError(OPERATION, "cancelled", {
            cause: signal.reason,
        });
    }
    if (signal === undefined && deadline === undefined)
        return operation;
    let timer;
    let subscription;
    const interruptions = [];
    if (deadline !== undefined)
        interruptions.push(new Promise((_, reject) => {
            timer = setTimeout(() => reject(new BrowserObservationError(OPERATION, "timeout")), Math.max(1, deadline - performance.now()));
        }));
    if (signal !== undefined)
        interruptions.push(new Promise((_, reject) => {
            subscription = addAbortListener(signal, () => reject(new BrowserObservationError(OPERATION, "cancelled", {
                cause: signal.reason,
            })));
        }));
    try {
        const value = interruptions.length === 0
            ? await operation
            : await Promise.race([operation, ...interruptions]);
        if (deadline !== undefined && performance.now() >= deadline)
            throw new BrowserObservationError(OPERATION, "timeout");
        return value;
    }
    finally {
        if (timer !== undefined)
            clearTimeout(timer);
        subscription?.[Symbol.dispose]();
    }
};
