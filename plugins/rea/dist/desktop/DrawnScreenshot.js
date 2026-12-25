import { setTimeout as delay } from "node:timers/promises";
import { isOneColourPng } from "../domain/pngVisualDiff.js";
import { Deadline } from "../domain/deadline.js";
const DRAWN_POLL_MS = 500;
export const DRAWN_WAIT_MS = 10_000;
const undrawn = (shot) => {
    const image = shot.content.find((block) => block.type === "image" && block.mimeType === "image/png");
    return typeof image?.data === "string" && isOneColourPng(image.data) === true;
};
export const drawnScreenshot = async (take, signal, waitMs = DRAWN_WAIT_MS) => {
    const deadline = Deadline.after(waitMs);
    let shot = await take(signal);
    while (!shot.isError && undrawn(shot)) {
        const left = deadline.remainingMs();
        if (left <= 0)
            break;
        await delay(Math.min(DRAWN_POLL_MS, left), undefined, { signal });
        const retry = AbortSignal.any([
            signal,
            AbortSignal.timeout(Math.max(1, deadline.remainingMs())),
        ]);
        try {
            shot = await take(retry);
        }
        catch (cause) {
            if (signal.aborted || !retry.aborted)
                throw cause;
            break;
        }
    }
    return shot;
};
