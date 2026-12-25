import { firmwareInputFileSizeConstraint } from "../FirmwareFailures.js";
import { isParseLimit, parseLimitConstraint, } from "../../domain/parseFailureAnalysisError.js";
import { FIRMWARE_MMIO_BUDGETS, firmwareMmioBudgetLimit, isLiteralPoolArchitecture, } from "../../domain/firmware/firmwareMmio.js";
import { FIRMWARE_MMIO_PROVIDER } from "../../domain/investigationProviders.js";
import { err, ok } from "../../domain/result.js";
import { xmlElementDepthConstraint } from "../../domain/xmlDocument.js";
import { projectOfflineArtifactFailure } from "../../providers/classifyProviderFailure.js";
import { ArtifactResourceScope, closeArtifactScope, } from "../../resources/index.js";
import { inspectLiteralPools } from "./literalPoolInspection.js";
import { OPERATION } from "./mmioInspection.js";
import { inspectSplitImmediate } from "./splitImmediateInspection.js";
const FORMAT = "firmware-mmio";
/** Portable literal-pool and split-immediate firmware MMIO disassembler over one regular file. */
export class FirmwareMmioProvider {
    identity = FIRMWARE_MMIO_PROVIDER;
    #resources = new ArtifactResourceScope();
    #fileSystem;
    constructor(options) {
        this.#fileSystem = options?.fileSystem;
    }
    close() {
        return closeArtifactScope(this.#resources, FIRMWARE_MMIO_PROVIDER, OPERATION);
    }
    async inspect(input, options) {
        const progress = {};
        const { architecture } = input;
        try {
            return await this.#resources.run(async () => ok(isLiteralPoolArchitecture(architecture)
                ? await inspectLiteralPools({ ...input, architecture }, options, this.#resources, progress)
                : await inspectSplitImmediate({ ...input, architecture }, options, this.#resources, this.#fileSystem, progress)));
        }
        catch (cause) {
            return err(mmioFailure(cause, input, progress));
        }
    }
}
const budgetLimit = (parameter, effectiveValue, required) => ({
    ...firmwareMmioBudgetLimit(parameter, effectiveValue),
    ...(typeof required === "number" &&
        required <= FIRMWARE_MMIO_BUDGETS[parameter].maximum
        ? { required_value: required }
        : {}),
});
const mmioFailure = (cause, input, progress) => {
    return projectOfflineArtifactFailure(cause, {
        providerId: FIRMWARE_MMIO_PROVIDER.id,
        operation: OPERATION,
        path: input.path,
        description: "firmware MMIO instruction stream",
        fallbackMessage: "Firmware MMIO inspection failed.",
        recognise: (failure) => {
            const depth = xmlElementDepthConstraint(OPERATION, undefined, failure);
            if (depth !== undefined)
                return depth;
            if (isParseLimit(failure, "cmsis-svd")) {
                const { name, required } = failure.failure.limit;
                if (name === "max_svd_expanded_chars") {
                    return parseLimitConstraint(OPERATION, "memory", failure, {
                        retryable: false,
                        limit: budgetLimit("max_svd_expanded_chars", input.max_svd_expanded_chars, required),
                    });
                }
                return parseLimitConstraint(OPERATION, "capacity", failure, {
                    retryable: false,
                    limit: budgetLimit("max_svd_xml_nodes", input.max_svd_xml_nodes, required),
                });
            }
            if (isParseLimit(failure, FORMAT)) {
                return parseLimitConstraint(OPERATION, "memory", failure, {
                    retryable: false,
                    limit: budgetLimit("max_representation_bytes", input.max_representation_bytes, failure.failure.limit.required),
                });
            }
            return undefined;
        },
        fileSize: (failure) => firmwareInputFileSizeConstraint(OPERATION, FORMAT, failure, firmwareMmioBudgetLimit("max_file_bytes", input.max_file_bytes), FIRMWARE_MMIO_BUDGETS.max_file_bytes.maximum),
    }, progress.observed, progress.completed);
};
