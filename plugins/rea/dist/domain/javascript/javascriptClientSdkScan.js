import { createSupabaseSdkScan } from "./javascriptSupabaseSdkProfile.js";
/**
 * Create the provider-neutral client SDK call-shape scanner for one source.
 * Additional SDK profiles register here and share the same endpoint contract.
 */
export const createJavaScriptClientSdkScan = (source, index) => {
    const scans = [
        createSupabaseSdkScan(source, index),
    ];
    return {
        inspect: (node) => {
            for (const scan of scans)
                scan.inspect(node);
        },
        finish: () => {
            const endpoints = [];
            const clientSummaries = [];
            const deferredCalls = [];
            for (const scan of scans) {
                const result = scan.finish();
                endpoints.push(...result.endpoints);
                clientSummaries.push(...result.clientSummaries);
                deferredCalls.push(...result.deferredCalls);
            }
            return { endpoints, clientSummaries, deferredCalls };
        },
    };
};
