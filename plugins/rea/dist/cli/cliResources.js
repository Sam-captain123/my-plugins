const closers = new Map();
export const ownCliProcessResource = (name, close) => {
    if (!closers.has(name))
        closers.set(name, close);
};
const throwCleanupFailures = (failures, message) => {
    if (failures.length === 1)
        throw failures[0];
    if (failures.length > 1)
        throw new AggregateError(failures, message);
};
export const registerCliScopeCleanup = (name, failureMessage) => {
    const scopes = new Set();
    ownCliProcessResource(name, async () => {
        const failures = [];
        for (const scope of scopes) {
            try {
                await scope.close();
                scopes.delete(scope);
            }
            catch (cause) {
                failures.push(cause);
            }
        }
        throwCleanupFailures(failures, failureMessage);
    });
    return (scope) => {
        scopes.add(scope);
    };
};
const settleCliResources = async (owners) => {
    const results = await Promise.allSettled(owners.map((close) => Promise.resolve().then(close)));
    const failures = results.flatMap((result) => result.status === "rejected" ? [result.reason] : []);
    throwCleanupFailures(failures, "CLI resource cleanup failed");
};
export const closeCliResources = () => settleCliResources([...closers.values()]);
export const createCliResourceCloser = (...owners) => {
    let closing;
    return () => {
        closing ??= settleCliResources(owners).finally(() => {
            closing = undefined;
        });
        return closing;
    };
};
