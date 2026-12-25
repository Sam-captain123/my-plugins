import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisResourceConstraintError, HOST_PLATFORM, init_HostPlatform, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { open, stat } from "node:fs/promises";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_resources } from "./resources-CK9M-Lve.js";
import { BYTE_ENTROPY_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { MAX_BYTE_ENTROPY_BLOCKS, byteEntropySchema, byteEntropyWindowLimit, countByteValues, createBlockEntropyCalculator, entropyFromCounts, init_byteEntropy as init_byteEntropy$1, inspectByteEntropyInputSchema, mergeEntropyRuns, wholeFileByteCounts } from "./firmwareMmio-DSJeaJSE.js";
import { WindowedFileInspection, ZERO_SIZE_LIMITATION, init_WindowedFileInspection } from "./WindowedFileInspection-Dk-Y8czO.js";

// dist/application/binaryDiagnostics/ByteEntropyService.js
var OPERATION, ByteEntropyService;
function init_ByteEntropyService() {
	return (init_ByteEntropyService = __esmMin((() => {
		init_HostPlatform();
		init_investigationProviders();
		init_analysisErrorCore();
		init_byteEntropy$1();
		init_resources();
		init_WindowedFileInspection();
		OPERATION = "inspect_byte_entropy";
		ByteEntropyService = class {
			#inspection;
			constructor(files = {
				open,
				stat
			}, resources = new ArtifactResourceScope(), platform = HOST_PLATFORM.platform) {
				this.#inspection = new WindowedFileInspection({
					operation: OPERATION,
					provider: BYTE_ENTROPY_PROVIDER,
					inputSchema: inspectByteEntropyInputSchema,
					reportSchema: byteEntropySchema,
					activity: "entropy inspection",
					descriptorLabel: "byte-entropy",
					unreadableMessage: "Could not read complete byte entropy evidence.",
					parameters: (input) => ({
						path: input.path,
						block_size: input.block_size,
						offset: input.offset,
						...input.length === undefined ? {} : { length: input.length }
					}),
					begin: (input, window) => {
						const selectedBlocks = Math.ceil(window.length / input.block_size);
						if (selectedBlocks > 32768) throw new AnalysisResourceConstraintError(OPERATION, "capacity", `Selected window would produce ${String(selectedBlocks)} blocks; the limit is ${String(MAX_BYTE_ENTROPY_BLOCKS)}. Choose a shorter window or a larger block size.`, {
							max_blocks: MAX_BYTE_ENTROPY_BLOCKS,
							requested_blocks: selectedBlocks,
							block_size: input.block_size,
							window_length: window.length
						}, {
							retryable: false,
							limit: byteEntropyWindowLimit(input.block_size, window.length, window.size - window.offset)
						});
						const blocks = [];
						const counts = wholeFileByteCounts();
						const computeBlockEntropy = createBlockEntropyCalculator(counts);
						return {
							chunk: (bytes, position, selected) => {
								if (!selected) {
									countByteValues(bytes, counts);
									return;
								}
								for (let offset = 0; offset < bytes.length; offset += input.block_size) {
									const block = bytes.subarray(offset, offset + input.block_size);
									blocks.push({
										offset: position + offset,
										length: block.length,
										entropy: computeBlockEntropy(block)
									});
								}
							},
							finish: (sha256) => {
								const thresholds = {
									high: 7.2,
									low: 1
								};
								return {
									artifact: {
										path: input.path,
										bytes: window.size,
										sha256
									},
									block_size: input.block_size,
									window: {
										offset: window.offset,
										length: window.length
									},
									file_entropy: entropyFromCounts(counts, window.size),
									thresholds,
									blocks,
									runs: mergeEntropyRuns(blocks, thresholds),
									limitations: [
										"Entropy does not prove encryption; compressed and encrypted bytes cannot be distinguished by this measure.",
										"Entropy is rounded to four decimal places; thresholds classify those reported values. Small blocks can underestimate entropy.",
										"The file-wide hash and entropy cover the entire file; blocks and runs cover only the selected window. Empty input has entropy 0 by convention.",
										...window.size === 0 ? [ZERO_SIZE_LIMITATION] : []
									]
								};
							}
						};
					}
				}, files, resources, platform);
			}
			inspect(rawInput, options) {
				return this.#inspection.inspect(rawInput, options);
			}
			close() {
				return this.#inspection.close();
			}
		};
	})))();
}

// dist/composition/binaryDiagnostics/byteEntropy.js
var createByteEntropyService;
function init_byteEntropy() {
	return (init_byteEntropy = __esmMin((() => {
		init_ByteEntropyService();
		createByteEntropyService = (resources) => new ByteEntropyService(undefined, resources);
	})))();
}

init_byteEntropy();
export { createByteEntropyService };