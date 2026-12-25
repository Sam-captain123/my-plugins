import { maxFileBytesReadBudget } from "../../domain/artifactReadBudget.js";
import { hasDosMzMagic } from "../../domain/dosMz.js";
import { parseLimitConstraint } from "../../domain/parseFailureAnalysisError.js";
import { artifactFileCeilingConstraint, artifactReadBudgetConstraint, closeArtifactScope, withStableArtifactHandle, assertArtifactReadActive, ArtifactResourceScope, } from "../../resources/index.js";
import { projectOfflineArtifactFailure } from "../../providers/classifyProviderFailure.js";
import { BINARY_HARDENING_LIMITATIONS, BINARY_HARDENING_TABLE_ENTRY_LIMIT, binaryHardeningBudgetLimit, MAX_INSPECT_BINARY_HARDENING_FILE_BYTES, } from "../../domain/native/binaryHardening.js";
import { err, ok } from "../../domain/result.js";
import { BINARY_HARDENING_PROVIDER } from "../../domain/investigationProviders.js";
import { hasElfMagic, BinaryResourceFailure, } from "../../domain/binaryContainer.js";
import { readElfHardeningFromHandle } from "./ElfHardening.js";
import { readMachoHardeningFromHandle } from "./MachoHardening.js";
import { nativeStructureConstraint } from "../../domain/native/nativeStructureBudget.js";
import { readPeHardeningFromHandle } from "./PeHardening.js";
const OPERATION = "inspect_binary_hardening";
const HEADER_PREFIX_BYTES = 4096;
/** Portable ELF, PE, and Mach-O hardening reader over one stable regular file. */
export class BinaryHardeningProvider {
    identity = BINARY_HARDENING_PROVIDER;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, BINARY_HARDENING_PROVIDER, OPERATION);
    }
    async inspect(input, options) {
        let snapshot;
        try {
            return await this.#resources.run(async () => {
                const report = await withStableArtifactHandle(input.path, MAX_INSPECT_BINARY_HARDENING_FILE_BYTES, {
                    readBudget: maxFileBytesReadBudget(input.max_file_bytes, MAX_INSPECT_BINARY_HARDENING_FILE_BYTES),
                    signal: options?.signal,
                    resourceScope: this.#resources,
                    retainBytes: (size) => Math.min(size, HEADER_PREFIX_BYTES),
                    onIdentity: (identity) => {
                        snapshot = identity;
                    },
                }, async (handle) => {
                    assertArtifactReadActive(options?.signal);
                    const artifact = {
                        path: input.path,
                        sha256: handle.sha256,
                        bytes: handle.size,
                    };
                    if (hasElfMagic(handle.prefix))
                        return {
                            artifact,
                            format: "elf",
                            images: [
                                await readElfHardeningFromHandle(handle, options?.signal, input.max_structure_bytes, input.max_table_entries),
                            ],
                            limitations: [...BINARY_HARDENING_LIMITATIONS],
                        };
                    if (hasDosMzMagic(handle.prefix))
                        return {
                            artifact,
                            format: "pe",
                            images: [
                                await readPeHardeningFromHandle(handle, artifact, options?.signal),
                            ],
                            limitations: [...BINARY_HARDENING_LIMITATIONS],
                        };
                    return {
                        artifact,
                        format: "mach-o",
                        images: await readMachoHardeningFromHandle(handle, options?.signal, input.max_table_entries),
                        limitations: [...BINARY_HARDENING_LIMITATIONS],
                    };
                });
                assertArtifactReadActive(options?.signal);
                return ok(report);
            });
        }
        catch (cause) {
            return err(binaryHardeningFailure(cause, input, snapshot));
        }
    }
}
const binaryHardeningFailure = (cause, input, snapshot) => {
    return projectOfflineArtifactFailure(cause, {
        providerId: BINARY_HARDENING_PROVIDER.id,
        operation: OPERATION,
        path: input.path,
        description: "image",
        recognise: (failure) => artifactReadBudgetConstraint(OPERATION, failure, {
            max_file_bytes: input.max_file_bytes,
        }) ??
            nativeStructureConstraint(OPERATION, failure, input.path) ??
            (failure instanceof BinaryResourceFailure &&
                failure.failure.limit.name === BINARY_HARDENING_TABLE_ENTRY_LIMIT
                ? parseLimitConstraint(OPERATION, "capacity", failure, {
                    path: input.path,
                    retryable: false,
                    limit: {
                        ...binaryHardeningBudgetLimit("max_table_entries", failure.failure.limit.maximum),
                        ...(typeof failure.failure.limit.required === "number"
                            ? { required_value: failure.failure.limit.required }
                            : {}),
                    },
                })
                : undefined),
        fileSize: (failure) => artifactFileCeilingConstraint(OPERATION, failure, {
            name: "The binary hardening whole-file ceiling",
            bytes: MAX_INSPECT_BINARY_HARDENING_FILE_BYTES,
        }, {
            max_file_bytes: input.max_file_bytes,
        }),
    }, snapshot);
};
