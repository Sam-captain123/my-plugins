import { AsyncLocalStorage } from "node:async_hooks";
const publication = new AsyncLocalStorage();
export const withCliEvidencePublication = (run, invocation) => publication.run(invocation === undefined ? {} : { invocation }, run);
export const cliPublicationInvocation = () => publication.getStore()?.invocation ?? {};
export const recordCliEvidencePublication = (receipt) => {
    const context = publication.getStore();
    if (context !== undefined)
        context.receipt = receipt;
};
export const clearCliEvidencePublication = (expected) => {
    const context = publication.getStore();
    if (context?.receipt === expected)
        delete context.receipt;
};
export const cliEvidencePublicationReceipt = () => publication.getStore()?.receipt;
export const retainCliPublicationOnError = (error, receipt = cliEvidencePublicationReceipt()) => {
    return receipt === undefined
        ? error
        : error.retainDiagnostics({ evidence_bundle: { ...receipt } });
};
