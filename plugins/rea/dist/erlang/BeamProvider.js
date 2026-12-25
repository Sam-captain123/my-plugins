import { ERLANG_BEAM_PROVIDER_IDENTITY } from "./ErlangBeamProviderIdentity.js";
import { closeArtifactScope, ArtifactReaderFailure, withStableArtifactHandle, ArtifactResourceScope, } from "../resources/index.js";
import { AnalysisResourceConstraintError } from "../domain/analysisErrorCore.js";
import { erlangBeamBudgetLimit, } from "../domain/erlang/beam.js";
import { err, ok } from "../domain/result.js";
import { isParseLimit, parseLimitConstraint, } from "../domain/parseFailureAnalysisError.js";
import { projectOfflineArtifactFailure } from "../providers/classifyProviderFailure.js";
import { parseErlangBeamFromHandle } from "./BeamParser.js";
const OPERATION = "inspect_erlang_beam";
/** Portable parser over one bounded, identity-checked regular file. */
export class BeamProvider {
    identity = ERLANG_BEAM_PROVIDER_IDENTITY;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, ERLANG_BEAM_PROVIDER_IDENTITY, OPERATION);
    }
    async inspect(input, options) {
        let completed;
        let observed;
        try {
            return await this.#resources.run(async () => {
                const report = await withStableArtifactHandle(input.path, input.max_file_bytes, {
                    retainBytes: (size) => Math.min(size, 12),
                    signal: options?.signal,
                    resourceScope: this.#resources,
                    onIdentity: (identity) => {
                        observed = identity;
                    },
                    onVerifiedResult: (value) => {
                        completed = value;
                    },
                }, (handle) => parseErlangBeamFromHandle(handle, { path: input.path, sha256: handle.sha256, bytes: handle.size }, input));
                return ok(report);
            });
        }
        catch (cause) {
            return err(beamFailure(cause, input, observed, completed));
        }
    }
}
/** The per-call count budgets the parser names in its limit. */
const BEAM_COUNT_BUDGETS = [
    "max_chunks",
    "max_atoms",
    "max_table_rows",
];
const beamFailure = (cause, input, observed, completed) => {
    const reportedLimits = {
        max_file_bytes: input.max_file_bytes,
        max_chunks: input.max_chunks,
        max_atoms: input.max_atoms,
        max_table_rows: input.max_table_rows,
    };
    return projectOfflineArtifactFailure(cause, {
        providerId: ERLANG_BEAM_PROVIDER_IDENTITY.id,
        operation: OPERATION,
        path: input.path,
        description: "BEAM file",
        fallbackMessage: "BEAM inspection failed.",
        recognise: (failure, origin) => {
            if (origin === "owned-or-classified" && isParseLimit(failure, "beam")) {
                const { limit } = failure.failure;
                const parameter = BEAM_COUNT_BUDGETS.find((name) => name === limit.name);
                return parseLimitConstraint(OPERATION, "capacity", failure, {
                    reportedLimitContext: reportedLimits,
                    legacyMaximumKey: limit.name,
                    retryable: false,
                    ...(parameter === undefined
                        ? { limit: undefined }
                        : {
                            limit: {
                                ...erlangBeamBudgetLimit(parameter, limit.maximum),
                                ...(typeof limit.required === "number"
                                    ? { required_value: limit.required }
                                    : {}),
                            },
                        }),
                });
            }
            if (origin === "owned-or-classified" &&
                failure instanceof ArtifactReaderFailure &&
                failure.reason === "limit")
                return new AnalysisResourceConstraintError(OPERATION, failure.boundary ?? "memory", failure.message, reportedLimits, failure.boundary === "file-size"
                    ? {
                        cause: failure,
                        retryable: false,
                        limit: erlangBeamBudgetLimit("max_file_bytes", input.max_file_bytes),
                    }
                    : { cause: failure });
            return undefined;
        },
    }, observed, completed);
};
