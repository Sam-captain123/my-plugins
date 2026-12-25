import { AsyncLocalStorage } from "node:async_hooks";
const snapshots = new AsyncLocalStorage();
export const runWithAnalysisOperationSnapshot = (snapshot, operation) => snapshots.run(snapshot, operation);
export const currentAnalysisOperationSnapshot = () => snapshots.getStore();
export const currentAnalysisSettingOverride = (setting) => currentAnalysisOperationSnapshot()?.overrides[setting];
