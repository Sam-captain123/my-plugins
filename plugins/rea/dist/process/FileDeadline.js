import { addAbortListener } from "node:events";
import { Deadline } from "../domain/deadline.js";
export const fileDeadline = (signal, timeoutMs) => {
    const budget = timeoutMs === undefined ? undefined : Deadline.after(timeoutMs);
    let ended;
    let timer;
    let abortListener;
    const disposeAbort = () => {
        abortListener?.[Symbol.dispose]();
        abortListener = undefined;
    };
    // A shared pending promise would retain one reaction per completed step.
    const waiters = new Set();
    const interrupt = (by) => {
        if (ended !== undefined)
            return;
        ended = by;
        if (timer !== undefined) {
            clearTimeout(timer);
            timer = undefined;
        }
        disposeAbort();
        for (const notify of waiters)
            notify(by);
        waiters.clear();
    };
    const checkDeadline = () => {
        if (ended === undefined && budget?.expired())
            interrupt("deadline");
        return ended;
    };
    const arm = () => {
        if (budget !== undefined && checkDeadline() === undefined)
            timer = setTimeout(arm, budget.remainingMs());
    };
    const cancel = () => {
        if (checkDeadline() === undefined)
            interrupt("cancellation");
    };
    if (signal?.aborted === true) {
        interrupt("cancellation");
    }
    else {
        arm();
        if (ended === undefined && signal !== undefined)
            abortListener = addAbortListener(signal, cancel);
    }
    return {
        get ended() {
            return checkDeadline();
        },
        run: async (start) => {
            const stopped = checkDeadline();
            if (stopped !== undefined)
                return { status: "interrupted", by: stopped };
            let step;
            try {
                step = start();
            }
            catch (cause) {
                return { status: "rejected", cause };
            }
            let notify;
            const promise = new Promise((resolve) => {
                if (ended !== undefined)
                    resolve(ended);
                else {
                    notify = resolve;
                    waiters.add(resolve);
                }
            });
            try {
                return await Promise.race([
                    step.then((value) => {
                        const by = checkDeadline();
                        return by === undefined
                            ? { status: "fulfilled", value }
                            : { status: "interrupted", by };
                    }, (cause) => ({
                        status: "rejected",
                        cause,
                    })),
                    promise.then((by) => ({
                        status: "interrupted",
                        by,
                    })),
                ]);
            }
            finally {
                if (notify !== undefined)
                    waiters.delete(notify);
            }
        },
        release: () => {
            if (timer !== undefined) {
                clearTimeout(timer);
                timer = undefined;
            }
            disposeAbort();
        },
    };
};
