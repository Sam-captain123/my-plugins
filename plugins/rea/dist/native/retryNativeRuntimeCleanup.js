/** Release each pending runtime once, retaining failures for the owner's next retry. */
export const retryNativeRuntimeCleanup = async (pending) => {
    const failures = [];
    for (const runtime of pending) {
        try {
            await runtime.close();
            pending.delete(runtime);
        }
        catch (cause) {
            failures.push({ runtime, cause });
        }
    }
    return failures;
};
