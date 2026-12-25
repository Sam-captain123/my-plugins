export const consumeWithOrderedReads = async (items, width, read, consume) => {
    const pending = [];
    const consumeNext = async () => {
        const next = pending.shift();
        if (next === undefined)
            return;
        const result = await next.result;
        if (!result.ok)
            throw result.error;
        await consume(next.item, result.value);
    };
    const iterator = items[Symbol.asyncIterator]();
    let iterating = true;
    try {
        while (iterating) {
            let step;
            try {
                step = await iterator.next();
            }
            catch (cause) {
                iterating = false;
                while (pending.length > 0)
                    await consumeNext();
                throw cause;
            }
            if (step.done === true) {
                iterating = false;
                break;
            }
            let started;
            try {
                started = read(step.value);
            }
            catch (cause) {
                while (pending.length > 0)
                    await consumeNext();
                throw cause;
            }
            if (started === undefined)
                continue;
            pending.push({
                item: step.value,
                result: started.then((value) => ({ ok: true, value }), (error) => ({ ok: false, error })),
            });
            if (pending.length >= width)
                await consumeNext();
        }
        while (pending.length > 0)
            await consumeNext();
    }
    finally {
        if (iterating) {
            try {
                await iterator.return?.();
            }
            catch {
                // Preserve the failure that interrupted enumeration and join every read.
            }
        }
        await Promise.all(pending.map(({ result }) => result));
    }
};
