import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { HOST_PLATFORM, decodeLimit, init_HostPlatform, init_parameterBudget, init_parseFailure, parameterBudgetLimit } from "./cliOutput-BEhRRYpR.js";
import { open, stat } from "node:fs/promises";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_resources } from "./resources-CK9M-Lve.js";
import { FILE_STRINGS_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { MAX_FILE_STRINGS, createFileStringScanner, fileStringsSchema, init_fileStrings as init_fileStrings$1, inspectFileStringsInputSchema } from "./firmwareMmio-DSJeaJSE.js";
import { WindowedFileInspection, ZERO_SIZE_LIMITATION, init_WindowedFileInspection } from "./WindowedFileInspection-Dk-Y8czO.js";

// dist/application/binaryDiagnostics/FileStringsService.js
var OPERATION, FileStringsService;
function init_FileStringsService() {
	return (init_FileStringsService = __esmMin((() => {
		init_HostPlatform();
		init_investigationProviders();
		init_fileStrings$1();
		init_parameterBudget();
		init_parseFailure();
		init_parseFailureAnalysisError();
		init_resources();
		init_WindowedFileInspection();
		OPERATION = "inspect_file_strings";
		FileStringsService = class {
			#inspection;
			constructor(files = {
				open,
				stat
			}, resources = new ArtifactResourceScope(), platform = HOST_PLATFORM.platform) {
				this.#inspection = new WindowedFileInspection({
					operation: OPERATION,
					provider: FILE_STRINGS_PROVIDER,
					inputSchema: inspectFileStringsInputSchema,
					reportSchema: fileStringsSchema,
					activity: "string inspection",
					descriptorLabel: "file-strings",
					unreadableMessage: "Could not read complete file string evidence.",
					parameters: (input) => ({
						path: input.path,
						min_length: input.min_length,
						encodings: input.encodings,
						offset: input.offset,
						...input.length === undefined ? {} : { length: input.length }
					}),
					begin: (input, window) => {
						const scanner = createFileStringScanner({
							minLength: input.min_length,
							encodings: input.encodings,
							window,
							fileBytes: window.size
						});
						return {
							chunk: (bytes, position, selected) => {
								if (selected && !scanner.overflowed) scanner.push(bytes, position);
							},
							finish: (sha256) => {
								const scanned = scanner.finish();
								if ("overflow" in scanned) {
									const fitting = scanned.overflow.completeBefore - window.offset;
									throw parseLimitConstraint(OPERATION, "capacity", decodeLimit("file-strings", `The selected window holds more than ${String(MAX_FILE_STRINGS)} strings. A window of ${String(fitting)} bytes from offset ${String(window.offset)} fits; page the file with later offsets, or raise min_length.`, {
										name: "strings per window",
										maximum: MAX_FILE_STRINGS
									}), {
										retryable: false,
										reportedLimitContext: {
											window_offset: window.offset,
											window_length: window.length,
											fitting_length: fitting
										},
										limit: parameterBudgetLimit("length", {
											minimum: 0,
											maximum: fitting,
											default_value: window.size - window.offset,
											unit: "bytes"
										}, window.length)
									});
								}
								return {
									artifact: {
										path: input.path,
										bytes: window.size,
										sha256
									},
									window: {
										offset: window.offset,
										length: window.length
									},
									min_length: input.min_length,
									encodings: input.encodings,
									encoding_counts: input.encodings.map((encoding) => ({
										encoding,
										count: scanned.counts[encoding]
									})),
									strings: scanned.strings,
									limitations: [
										"Strings are runs of printable characters, not parsed structure; a run can join unrelated fields or be coincidental bytes.",
										"UTF-16 strings are reported only when every code unit is a printable Latin-1 character. With both UTF-16 byte orders selected, the same bytes can appear once in each order, shifted by one byte.",
										`A value holds at most ${String(256)} characters; length and byte_length describe the whole string.`,
										"The file-wide hash covers the entire file; strings cover only the selected window.",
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

// dist/composition/binaryDiagnostics/fileStrings.js
var createFileStringsService;
function init_fileStrings() {
	return (init_fileStrings = __esmMin((() => {
		init_FileStringsService();
		createFileStringsService = (resources) => new FileStringsService(undefined, resources);
	})))();
}

init_fileStrings();
export { createFileStringsService };