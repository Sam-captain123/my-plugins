const processTimer = (callback, delayMs) => {
    const timer = setTimeout(callback, delayMs);
    // A pending update never keeps the process alive.
    timer.unref();
    return { cancel: () => clearTimeout(timer) };
};
/**
 * Create a monotonic, rate-bounded reporter around a surface-specific sink.
 * The interval bounds each phase's own intermediate updates, so a frequent
 * heartbeat from one phase, such as a provider request, cannot suppress a
 * rarer update from another, such as the workflow naming the item it waits on.
 * The total rate stays bounded by the number of phases a request reports.
 *
 * With `streamIntervalMs`, updates that name a `stream` are instead bounded
 * together, because a per-item stream alternates its phases once per item
 * and per-phase bounds would let nearly all of them through. The first update
 * of a window is sent at once and the latest suppressed one when the window
 * ends, so the newest stream state is never more than one window behind,
 * even while one item stalls. Any later delivery supersedes a waiting one.
 */
export const createProgressReporter = (sink, options = {}) => {
    const minimumIntervalMs = options.minimumIntervalMs ?? 100;
    const { streamIntervalMs } = options;
    const now = options.now ?? (() => performance.now());
    const schedule = options.schedule ?? processTimer;
    let lastCompleted = -1;
    const lastSentAt = new Map();
    let sequence = 0;
    let waiting;
    let deferredFailure;
    let closed = false;
    const send = async (update, key, at) => {
        waiting?.cancel();
        waiting = undefined;
        lastSentAt.set(key, at);
        sequence += 1;
        await sink({ ...update, sequence });
    };
    const throwDeferredFailure = () => {
        if (deferredFailure === undefined)
            return;
        const { cause } = deferredFailure;
        deferredFailure = undefined;
        throw cause;
    };
    return {
        async report(update) {
            throwDeferredFailure();
            if (!Number.isFinite(update.completed) || update.completed < 0)
                throw new TypeError("Progress completed must be a nonnegative number");
            if (update.total !== null && !Number.isFinite(update.total))
                throw new TypeError("Progress total must be finite or null");
            if (update.total !== null && update.total < update.completed)
                throw new TypeError("Progress total cannot be less than completed");
            if (update.completed < lastCompleted)
                throw new TypeError("Progress cannot move backwards");
            lastCompleted = update.completed;
            if (closed)
                return;
            const observedAt = now();
            const streamed = streamIntervalMs !== undefined && update.stream !== undefined;
            const key = streamed ? `stream:${String(update.stream)}` : update.phase;
            const intervalMs = streamed ? streamIntervalMs : minimumIntervalMs;
            const windowEnd = (lastSentAt.get(key) ?? Number.NEGATIVE_INFINITY) + intervalMs;
            if (update.terminal === true || observedAt >= windowEnd) {
                await send(update, key, observedAt);
                return;
            }
            if (!streamed)
                return;
            waiting?.cancel();
            waiting = schedule(() => {
                waiting = undefined;
                if (closed)
                    return;
                // A late timer opens the next window when the line is written.
                send(update, key, now()).catch((cause) => {
                    deferredFailure ??= { cause };
                });
            }, windowEnd - observedAt);
        },
        close() {
            closed = true;
            waiting?.cancel();
            waiting = undefined;
        },
    };
};
/** Surface that deliberately ignores progress while preserving one workflow API. */
export const silentProgressReporter = {
    report: () => Promise.resolve(),
};
