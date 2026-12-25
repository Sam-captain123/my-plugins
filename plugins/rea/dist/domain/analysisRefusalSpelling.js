import { AsyncLocalStorage } from "node:async_hooks";
export const MCP_REFUSAL_SPELLING = {
    operationLabel: (operation) => operation,
    control: (parameter) => parameter,
    call: (operation) => `the next ${operation} call`,
    providerSelection: (providerId) => `open_binary with provider_id "${providerId}"`,
};
const spellings = new AsyncLocalStorage();
export const runWithAnalysisRefusalSpelling = (spelling, run) => spellings.run(spelling, run);
export const currentAnalysisRefusalSpelling = () => spellings.getStore() ?? MCP_REFUSAL_SPELLING;
