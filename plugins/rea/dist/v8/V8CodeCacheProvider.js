import { isParseLimit, parseLimitConstraint, } from "../domain/parseFailureAnalysisError.js";
import { ArtifactResourceScope, ArtifactReaderFailure, withStableArtifactHandle, closeArtifactScope, } from "../resources/index.js";
import { AnalysisResourceConstraintError } from "../domain/analysisErrorCore.js";
import { MAX_INSPECT_V8_CODE_CACHE_MIN_STRING_BYTES, MAX_INSPECT_V8_CODE_CACHE_STRINGS, v8CodeCacheBudgetLimit, } from "../domain/v8/v8CodeCache.js";
import { err, ok } from "../domain/result.js";
import { projectOfflineArtifactFailure } from "../providers/classifyProviderFailure.js";
import { V8_CODE_CACHE_FORMAT } from "./V8CodeCache.errors.js";
import { V8_CODE_CACHE_PROVIDER_IDENTITY } from "./V8CodeCacheProviderIdentity.js";
import { parseV8CodeCacheFromHandle } from "./V8CodeCacheParser.js";
const OPERATION = "inspect_v8_code_cache";
const HEADER_PREFIX_BYTES = 65_536;
/** Portable parser over one bounded, identity-checked regular file. */
export class V8CodeCacheProvider {
    identity = V8_CODE_CACHE_PROVIDER_IDENTITY;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, V8_CODE_CACHE_PROVIDER_IDENTITY, OPERATION);
    }
    async inspect(input, options) {
        let completed;
        let observed;
        try {
            return await this.#resources.run(async () => {
                const result = await withStableArtifactHandle(input.path, input.max_file_bytes, {
                    signal: options?.signal,
                    resourceScope: this.#resources,
                    retainBytes: (size) => Math.min(size, HEADER_PREFIX_BYTES),
                    onIdentity: (identity) => {
                        observed = identity;
                    },
                    onVerifiedResult: (report) => {
                        completed = report;
                    },
                }, (handle) => parseV8CodeCacheFromHandle(handle, {
                    path: input.path,
                    sha256: handle.sha256,
                    bytes: handle.size,
                }, input));
                return ok(result);
            });
        }
        catch (cause) {
            return err(v8CodeCacheFailure(cause, input, observed, completed));
        }
    }
}
const fileSizeBudgetLimit = (effectiveValue, observedBytes) => ({
    ...v8CodeCacheBudgetLimit("max_file_bytes", effectiveValue),
    ...(observedBytes === undefined ||
        observedBytes > BigInt(Number.MAX_SAFE_INTEGER)
        ? {}
        : { required_value: Number(observedBytes) }),
});
const v8CodeCacheFailure = (cause, input, observed, completed) => {
    const reportedLimits = {
        max_file_bytes: input.max_file_bytes,
        max_strings: input.max_strings,
    };
    return projectOfflineArtifactFailure(cause, {
        providerId: V8_CODE_CACHE_PROVIDER_IDENTITY.id,
        operation: OPERATION,
        path: input.path,
        description: "V8 code cache",
        fallbackMessage: "V8 code cache inspection failed.",
        recognise: (failure, origin) => {
            if (isParseLimit(failure, V8_CODE_CACHE_FORMAT) &&
                failure.failure.limit.name === "max_strings")
                return parseLimitConstraint(OPERATION, "capacity", failure, {
                    retryable: false,
                    limit: v8CodeCacheBudgetLimit("max_strings", failure.failure.limit.maximum),
                    ...(input.min_string_bytes <
                        MAX_INSPECT_V8_CODE_CACHE_MIN_STRING_BYTES
                        ? { related: { parameters: ["min_string_bytes"] } }
                        : {}),
                });
            if (origin === "owned-or-classified" &&
                failure instanceof ArtifactReaderFailure &&
                failure.reason === "limit")
                return new AnalysisResourceConstraintError(OPERATION, failure.boundary ?? "memory", failure.message, reportedLimits, failure.boundary === "file-size"
                    ? {
                        cause: failure,
                        retryable: false,
                        limit: fileSizeBudgetLimit(input.max_file_bytes, failure.observedBytes),
                    }
                    : { cause: failure });
            return undefined;
        },
    }, observed, completed);
};
