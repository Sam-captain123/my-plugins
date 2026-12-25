import { AsyncLocalStorage } from "node:async_hooks";
const invocation = new AsyncLocalStorage();
export const withCliResultControls = (run) => invocation.run({}, run);
export const recordCliResultControls = (collect) => {
    const context = invocation.getStore();
    if (context !== undefined)
        context.collect = collect;
};
export const recordCliDeliveredEvidence = (evidence) => {
    const context = invocation.getStore();
    if (context !== undefined)
        context.delivered = evidence;
};
export const cliDeliveredEvidence = () => invocation.getStore()?.delivered;
export const cliResultControls = () => {
    const controls = invocation.getStore()?.collect?.();
    return controls === undefined || Object.keys(controls).length === 0
        ? undefined
        : controls;
};
