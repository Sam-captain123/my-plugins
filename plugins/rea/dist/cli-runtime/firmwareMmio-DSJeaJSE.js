import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { absoluteLocalPathStringSchema, init_coverage, init_localPath, init_parameterBudget, knownCoverageStatusSchema, parameterBudgetLimit, parameterBudgetLimitFor, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { completeSummaryView, completeWithinViewCoverage, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, selectedReportView, summaryViewResultBase, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { init_byteBoundedViewRows, itemsPageOwner, selectByteBoundedViewRows, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { z } from "zod";

// dist/domain/native/byteEntropy.js
var offsetSchema$1, entropySchema, BYTE_ENTROPY_BLOCK_SIZE, MAX_BYTE_ENTROPY_BLOCKS, smallestAdmittingBlockSize, byteEntropyWindowLimit, inspectByteEntropyInputSchema, blockSchema, runSchema, byteEntropySchema, entropyFromCounts, wholeFileByteCounts, countByteValues, createBlockEntropyCalculator, computeBlockEntropy, mergeEntropyRuns;
function init_byteEntropy() {
	return (init_byteEntropy = __esmMin((() => {
		init_parameterBudget();
		init_localPath();
		offsetSchema$1 = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
		entropySchema = z.number().min(0).max(8);
		BYTE_ENTROPY_BLOCK_SIZE = {
			minimum: 256,
			maximum: 65536,
			default_value: 4096,
			unit: "bytes"
		};
		MAX_BYTE_ENTROPY_BLOCKS = 32768;
		smallestAdmittingBlockSize = (length) => {
			let size = BYTE_ENTROPY_BLOCK_SIZE.minimum;
			while (Math.ceil(length / size) > MAX_BYTE_ENTROPY_BLOCKS) size *= 2;
			return size;
		};
		byteEntropyWindowLimit = (blockSize, length, omittedLength) => Math.ceil(length / BYTE_ENTROPY_BLOCK_SIZE.maximum) <= 32768 ? {
			...parameterBudgetLimit("block_size", BYTE_ENTROPY_BLOCK_SIZE, blockSize),
			required_value: smallestAdmittingBlockSize(length)
		} : parameterBudgetLimit("length", {
			minimum: 0,
			maximum: MAX_BYTE_ENTROPY_BLOCKS * blockSize,
			default_value: omittedLength,
			unit: "bytes"
		}, length);
		inspectByteEntropyInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to the file"),
			block_size: z.number().int().min(BYTE_ENTROPY_BLOCK_SIZE.minimum).max(BYTE_ENTROPY_BLOCK_SIZE.maximum).refine((value) => (value & value - 1) === 0, "Block size must be a power of two.").default(BYTE_ENTROPY_BLOCK_SIZE.default_value),
			offset: offsetSchema$1.default(0),
			length: offsetSchema$1.optional()
		});
		blockSchema = z.strictObject({
			offset: offsetSchema$1,
			length: offsetSchema$1,
			entropy: entropySchema
		});
		runSchema = z.strictObject({
			offset: offsetSchema$1,
			length: offsetSchema$1,
			classification: z.enum(["high", "low"])
		});
		byteEntropySchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string(),
				bytes: offsetSchema$1,
				sha256: z.string().regex(/^[a-f0-9]{64}$/)
			}),
			block_size: z.number().int().min(BYTE_ENTROPY_BLOCK_SIZE.minimum).max(BYTE_ENTROPY_BLOCK_SIZE.maximum),
			window: z.strictObject({
				offset: offsetSchema$1,
				length: offsetSchema$1
			}),
			file_entropy: entropySchema,
			thresholds: z.strictObject({
				high: entropySchema,
				low: entropySchema
			}),
			blocks: z.array(blockSchema),
			runs: z.array(runSchema),
			limitations: z.array(z.string())
		});
		entropyFromCounts = (counts, length, fileCounts) => {
			if (length === 0) return 0;
			let entropy = 0;
			for (let i = 0; i < counts.length; i++) {
				const count = counts[i] ?? 0;
				if (count > 0) {
					if (fileCounts !== undefined) fileCounts[i] = fileCounts[i] + count;
					const probability = count / length;
					entropy -= probability * Math.log2(probability);
				}
			}
			return Math.round(entropy * 1e4) / 1e4;
		};
		wholeFileByteCounts = () => new Float64Array(256);
		countByteValues = (bytes, counts) => {
			const length = bytes.length;
			for (let index = 0; index < length; index += 1) {
				const key = bytes[index];
				counts[key] = counts[key] + 1;
			}
		};
		createBlockEntropyCalculator = (fileCounts) => {
			const counts = wholeFileByteCounts();
			return (bytes) => {
				counts.fill(0);
				countByteValues(bytes, counts);
				return entropyFromCounts(counts, bytes.length, fileCounts);
			};
		};
		computeBlockEntropy = (bytes) => {
			const counts = wholeFileByteCounts();
			countByteValues(bytes, counts);
			return entropyFromCounts(counts, bytes.length);
		};
		mergeEntropyRuns = (blocks, thresholds) => {
			const runs = [];
			for (const block of blocks) {
				const classification = block.entropy >= thresholds.high ? "high" : block.entropy <= thresholds.low ? "low" : null;
				if (classification === null || block.length === 0) continue;
				const previous = runs.at(-1);
				if (previous?.classification === classification && previous.offset + previous.length === block.offset) previous.length += block.length;
				else runs.push({
					offset: block.offset,
					length: block.length,
					classification
				});
			}
			return runs;
		};
	})))();
}

// dist/domain/analysisView/byteEntropyView.js
var SUMMARY_RUN_LIMIT, TOP_RUN_LIMIT, byteEntropyViewRequestSchema, byteEntropyContextSchema, byteEntropySummarySchema, byteEntropyPageContextSchema, byteEntropyViewItemsSchema, compareRuns, topRuns, projectByteEntropyView;
function init_byteEntropyView() {
	return (init_byteEntropyView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_byteEntropy();
		init_analysisViewShape();
		init_analysisViewErrors();
		init_byteBoundedViewRows();
		SUMMARY_RUN_LIMIT = 64;
		TOP_RUN_LIMIT = 10;
		byteEntropyViewRequestSchema = z.strictObject({
			kind: z.literal("byte-entropy"),
			collection: z.enum(["blocks", "runs"]).describe("blocks: every fixed-size block in window order. runs: adjacent high and low runs in offset order."),
			offset: z.int().nonnegative().default(0).describe("Zero-based index into the collection; continue with coverage.next_offset. A block index is (file_offset - window.offset) / block_size."),
			limit: z.int().positive().default(256)
		});
		byteEntropyContextSchema = byteEntropySchema.omit({
			blocks: true,
			runs: true,
			limitations: true
		}).extend({
			block_count: z.number().int().nonnegative(),
			run_count: z.number().int().nonnegative()
		});
		byteEntropySummarySchema = byteEntropyContextSchema.extend({
			runs: byteEntropySchema.shape.runs.describe(`The first ${String(64)} runs in offset order; when run_count is larger, page the rest with view {kind:"byte-entropy",collection:"runs",offset:${String(64)}}.`),
			top_runs: byteEntropySchema.shape.runs.describe(`The ${String(TOP_RUN_LIMIT)} longest runs, longest first, ties by offset.`)
		});
		byteEntropyPageContextSchema = byteEntropyContextSchema;
		byteEntropyViewItemsSchema = z.union([byteEntropySchema.shape.blocks, byteEntropySchema.shape.runs]);
		compareRuns = (a, b) => b.length - a.length || a.offset - b.offset;
		topRuns = (runs) => {
			const retained = [];
			for (const run of runs) {
				const last = retained[TOP_RUN_LIMIT - 1];
				if (last !== undefined && compareRuns(run, last) >= 0) continue;
				let index = retained.length;
				while (index > 0 && compareRuns(run, retained[index - 1]) < 0) index -= 1;
				retained.splice(index, 0, run);
				if (retained.length > TOP_RUN_LIMIT) retained.pop();
			}
			return retained;
		};
		projectByteEntropyView = (parent, report, admitted) => {
			const view = ownedView(admitted, "summary", "byte-entropy");
			if (view === undefined) return invalidAnalysisView("Byte entropy Evidence supports the summary view and view {kind:\"byte-entropy\",collection:\"blocks\"|\"runs\",offset,limit}.");
			const context = {
				artifact: report.artifact,
				block_size: report.block_size,
				window: report.window,
				file_entropy: report.file_entropy,
				thresholds: report.thresholds,
				block_count: report.blocks.length,
				run_count: report.runs.length
			};
			const shared = {
				...viewParentIdentity(parent, "inspect_byte_entropy"),
				artifact: {
					path: report.artifact.path,
					sha256: report.artifact.sha256
				},
				limitations: [...new Set([...parent.limitations, ...report.limitations])].sort(),
				unknowns: []
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, {
				...context,
				runs: report.runs.slice(0, 64),
				top_runs: topRuns(report.runs)
			}, report.blocks.length);
			const details = { entropy: context };
			const owner = itemsPageOwner(shared.parent_evidence_id, `byte entropy ${view.collection}`, {
				...shared,
				kind: view.kind,
				view,
				...details
			});
			const select = (rows) => selectByteBoundedViewRows(rows, view, {
				matches: undefined,
				project: (row) => row
			}, owner);
			const selected = view.collection === "blocks" ? select(report.blocks) : select(report.runs);
			if (!selected.ok) return selected;
			return selectedReportView(shared, view, details, selected.value);
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/byteEntropySummarySchema.js
var byteEntropySummaryViewResultSchema, byteEntropyPageViewResultSchema;
function init_byteEntropySummarySchema() {
	return (init_byteEntropySummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_byteEntropyView();
		byteEntropySummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			summary: byteEntropySummarySchema,
			parent_operation: z.literal("inspect_byte_entropy")
		});
		byteEntropyPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("byte-entropy"),
			view: byteEntropyViewRequestSchema,
			entropy: byteEntropyPageContextSchema,
			items: byteEntropyViewItemsSchema,
			parent_operation: z.literal("inspect_byte_entropy")
		});
	})))();
}

// dist/domain/native/fileStrings.js
var offsetSchema, FILE_STRING_ENCODINGS, FILE_STRING_MIN_LENGTH, MAX_FILE_STRINGS, MAX_FILE_STRING_VALUE_CHARACTERS, encodingSchema, inspectFileStringsInputSchema, fileStringSchema, fileStringsSchema, printableCodePoint, printableUtf16Unit, createFileStringScanner;
function init_fileStrings() {
	return (init_fileStrings = __esmMin((() => {
		init_localPath();
		offsetSchema = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
		FILE_STRING_ENCODINGS = [
			"utf-8",
			"utf-16le",
			"utf-16be"
		];
		FILE_STRING_MIN_LENGTH = {
			minimum: 1,
			maximum: 4096,
			default_value: 4,
			unit: "count"
		};
		MAX_FILE_STRINGS = 32768;
		MAX_FILE_STRING_VALUE_CHARACTERS = 256;
		encodingSchema = z.enum(FILE_STRING_ENCODINGS);
		inspectFileStringsInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to the file"),
			min_length: z.number().int().min(FILE_STRING_MIN_LENGTH.minimum).max(FILE_STRING_MIN_LENGTH.maximum).default(FILE_STRING_MIN_LENGTH.default_value).describe("Fewest characters a reported string has"),
			encodings: z.array(encodingSchema).min(1).refine((values) => new Set(values).size === values.length, "Encodings must not repeat.").default(["utf-8", "utf-16le"]).describe("Encodings to scan. utf-16le and utf-16be are each scanned at both byte alignments."),
			offset: offsetSchema.default(0),
			length: offsetSchema.optional()
		});
		fileStringSchema = z.strictObject({
			offset: offsetSchema,
			byte_length: offsetSchema,
			encoding: encodingSchema,
			length: offsetSchema.describe("Characters in the whole string"),
			value: z.string(),
			value_truncated: z.literal(true).optional().describe(`Present when value holds only the first ${String(256)} characters`),
			window_edge: z.enum([
				"start",
				"end",
				"both"
			]).optional().describe("Present when the string touches a window edge that is not a file edge, so it may continue outside the window")
		});
		fileStringsSchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string(),
				bytes: offsetSchema,
				sha256: z.string().regex(/^[a-f0-9]{64}$/)
			}),
			window: z.strictObject({
				offset: offsetSchema,
				length: offsetSchema
			}),
			min_length: z.number().int().min(FILE_STRING_MIN_LENGTH.minimum).max(FILE_STRING_MIN_LENGTH.maximum),
			encodings: z.array(encodingSchema),
			encoding_counts: z.array(z.strictObject({
				encoding: encodingSchema,
				count: z.number().int().nonnegative()
			})).describe("Strings found per selected encoding"),
			strings: z.array(fileStringSchema),
			limitations: z.array(z.string())
		});
		printableCodePoint = (codePoint) => codePoint === 9 || codePoint >= 32 && codePoint <= 126 || codePoint >= 160 && codePoint !== 65534 && codePoint !== 65535 && codePoint <= 1114111;
		printableUtf16Unit = (unit) => unit < 256 && printableCodePoint(unit);
		createFileStringScanner = (options) => {
			const maxStrings = options.maxStrings ?? 32768;
			const windowStart = options.window.offset;
			const windowEnd = windowStart + options.window.length;
			const strings = [];
			const counts = {
				"utf-8": 0,
				"utf-16le": 0,
				"utf-16be": 0
			};
			let overflow;
			const open = new Set();
			let lastFittingEnd = windowStart;
			let qualifyingOpenRuns = 0;
			const begin = (start, cutAtStart = false) => {
				const run = {
					start,
					bytes: 0,
					characters: 0,
					value: "",
					cutAtStart
				};
				open.add(run);
				return run;
			};
			const append = (run, codePoint, bytes) => {
				run.bytes += bytes;
				run.characters += 1;
				if (run.characters === options.minLength) qualifyingOpenRuns += 1;
				if (run.characters <= 256) run.value += String.fromCodePoint(codePoint);
			};
			const close = (run, encoding, cutAtEnd = false) => {
				if (run === undefined) return undefined;
				open.delete(run);
				const qualifies = run.characters >= options.minLength;
				if (qualifies) qualifyingOpenRuns -= 1;
				if (!qualifies || overflow !== undefined) return undefined;
				if (strings.length === maxStrings) {
					let completeBefore = run.start;
					for (const other of open) completeBefore = Math.min(completeBefore, other.start);
					overflow = { completeBefore: completeBefore > windowStart ? completeBefore : lastFittingEnd };
					return undefined;
				}
				const end = run.start + run.bytes;
				const atStart = (run.start === windowStart || run.cutAtStart) && windowStart > 0;
				const atEnd = (end === windowEnd || cutAtEnd) && windowEnd < options.fileBytes;
				counts[encoding] += 1;
				strings.push({
					offset: run.start,
					byte_length: run.bytes,
					encoding,
					length: run.characters,
					value: run.value,
					...run.characters > 256 ? { value_truncated: true } : {},
					...atStart || atEnd ? { window_edge: atStart && atEnd ? "both" : atStart ? "start" : "end" } : {}
				});
				return undefined;
			};
			const lanes = [];
			if (options.encodings.includes("utf-8")) {
				let run;
				let sequenceStart = 0;
				let codePoint = 0;
				let needed = 0;
				let lower = 128;
				let upper = 191;
				let leadingContinuations = 0;
				let atWindowStart = true;
				const lead = (byte, offset) => {
					if (atWindowStart && byte >= 128 && byte <= 191 && leadingContinuations < 3) {
						leadingContinuations += 1;
						return;
					}
					atWindowStart = false;
					const cut = leadingContinuations > 0 && offset === windowStart + leadingContinuations;
					if (byte < 128) {
						if (printableCodePoint(byte)) append(run ??= begin(offset, cut), byte, 1);
						else run = close(run, "utf-8");
						return;
					}
					lower = 128;
					upper = 191;
					if (byte >= 194 && byte <= 223) {
						needed = 1;
						codePoint = byte & 31;
					} else if (byte >= 224 && byte <= 239) {
						needed = 2;
						codePoint = byte & 15;
						if (byte === 224) lower = 160;
						if (byte === 237) upper = 159;
					} else if (byte >= 240 && byte <= 244) {
						needed = 3;
						codePoint = byte & 7;
						if (byte === 240) lower = 144;
						if (byte === 244) upper = 143;
					} else {
						run = close(run, "utf-8");
						return;
					}
					sequenceStart = offset;
				};
				lanes.push({
					push(byte, offset) {
						if (needed === 0) return lead(byte, offset);
						if (byte < lower || byte > upper) {
							needed = 0;
							run = close(run, "utf-8");
							return lead(byte, offset);
						}
						lower = 128;
						upper = 191;
						codePoint = codePoint << 6 | byte & 63;
						needed -= 1;
						if (needed > 0) return;
						const bytes = offset - sequenceStart + 1;
						const cut = leadingContinuations > 0 && sequenceStart === windowStart + leadingContinuations;
						if (printableCodePoint(codePoint)) append(run ??= begin(sequenceStart, cut), codePoint, bytes);
						else run = close(run, "utf-8");
					},
					end() {
						const split = needed > 0 && run !== undefined && sequenceStart === run.start + run.bytes;
						needed = 0;
						run = close(run, "utf-8", split);
					}
				});
			}
			for (const encoding of ["utf-16le", "utf-16be"]) {
				if (!options.encodings.includes(encoding)) continue;
				for (const parity of [0, 1]) {
					let run;
					let first;
					lanes.push({
						push(byte, offset) {
							if (offset % 2 === parity) {
								first = byte;
								return;
							}
							if (first === undefined) return;
							const unit = encoding === "utf-16le" ? first | byte << 8 : first << 8 | byte;
							first = undefined;
							const cut = offset - 1 === windowStart + 1 && windowStart % 2 !== parity;
							if (printableUtf16Unit(unit)) append(run ??= begin(offset - 1, cut), unit, 2);
							else run = close(run, encoding);
						},
						end() {
							const split = first !== undefined && run !== undefined && run.start + run.bytes === windowEnd - 1;
							first = undefined;
							run = close(run, encoding, split);
						}
					});
				}
			}
			return {
				/** True once a string beyond the cap was found; later bytes change nothing. */
				get overflowed() {
					return overflow !== undefined;
				},
				/** Scan `bytes`, which start at file offset `offset` inside the window. */
				push(bytes, offset) {
					if (overflow !== undefined) return;
					for (let index = 0; index < bytes.length; index += 1) {
						for (const lane of lanes) lane.push(bytes[index], offset + index);
						if (overflow !== undefined) return;
						if (strings.length + qualifyingOpenRuns <= maxStrings) lastFittingEnd = offset + index + 1;
					}
				},
				/** Close every lane at the window end. */
				finish() {
					if (overflow !== undefined) return { overflow };
					for (const lane of lanes) {
						lane.end();
						if (overflow !== undefined) return { overflow };
					}
					if (overflow !== undefined) return { overflow };
					strings.sort((a, b) => a.offset - b.offset || FILE_STRING_ENCODINGS.indexOf(a.encoding) - FILE_STRING_ENCODINGS.indexOf(b.encoding));
					return {
						strings,
						counts
					};
				}
			};
		};
	})))();
}

// dist/domain/analysisView/fileStringsView.js
var SUMMARY_STRING_LIMIT, fileStringsViewRequestSchema, fileStringsContextSchema, fileStringsSummarySchema, fileStringsPageContextSchema, fileStringsViewItemsSchema, projectFileStringsView;
function init_fileStringsView() {
	return (init_fileStringsView = __esmMin((() => {
		init_viewParentIdentity();
		init_fileStrings();
		init_result();
		init_analysisViewShape();
		init_analysisViewErrors();
		init_analysisViewCoverage();
		init_byteBoundedViewRows();
		SUMMARY_STRING_LIMIT = 64;
		fileStringsViewRequestSchema = z.strictObject({
			kind: z.literal("file-strings"),
			offset: z.int().nonnegative().default(0).describe("Zero-based index into the strings in offset order; continue with coverage.next_offset."),
			limit: z.int().positive().default(256)
		});
		fileStringsContextSchema = fileStringsSchema.omit({
			strings: true,
			limitations: true
		}).extend({ string_count: z.number().int().nonnegative() });
		fileStringsSummarySchema = fileStringsContextSchema.extend({ strings: fileStringsSchema.shape.strings.describe(`The first ${String(64)} strings in offset order; when string_count is larger, page the rest with view {kind:"file-strings",offset:${String(64)}}.`) });
		fileStringsPageContextSchema = fileStringsContextSchema;
		fileStringsViewItemsSchema = fileStringsSchema.shape.strings;
		projectFileStringsView = (parent, report, admitted) => {
			const view = ownedView(admitted, "summary", "file-strings");
			if (view === undefined) return invalidAnalysisView("File strings Evidence supports the summary view and view {kind:\"file-strings\",offset,limit}.");
			const context = {
				artifact: report.artifact,
				window: report.window,
				min_length: report.min_length,
				encodings: report.encodings,
				encoding_counts: report.encoding_counts,
				string_count: report.strings.length
			};
			const shared = {
				...viewParentIdentity(parent, "inspect_file_strings"),
				artifact: {
					path: report.artifact.path,
					sha256: report.artifact.sha256
				},
				limitations: [...new Set([...parent.limitations, ...report.limitations])].sort(),
				unknowns: []
			};
			if (view.kind === "summary") return ok({
				...shared,
				kind: "summary",
				view,
				summary: {
					...context,
					strings: report.strings.slice(0, 64)
				},
				coverage: completeWithinViewCoverage(report.strings.length)
			});
			const envelope = {
				...shared,
				kind: "file-strings",
				view,
				file_strings: context
			};
			return ok({
				...envelope,
				...selectViewPageWithSingleRowFallback(report.strings, view, {
					matches: undefined,
					project: (row) => row
				}, envelope, "file strings")
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/fileStringsSummarySchema.js
var fileStringsSummaryViewResultSchema, fileStringsPageViewResultSchema;
function init_fileStringsSummarySchema() {
	return (init_fileStringsSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_fileStringsView();
		fileStringsSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			summary: fileStringsSummarySchema,
			parent_operation: z.literal("inspect_file_strings")
		});
		fileStringsPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("file-strings"),
			view: fileStringsViewRequestSchema,
			file_strings: fileStringsPageContextSchema,
			items: fileStringsViewItemsSchema,
			parent_operation: z.literal("inspect_file_strings")
		});
	})))();
}

// dist/domain/firmware/firmwareSvdBudgets.js
var SVD_PARAMETER_BUDGETS;
function init_firmwareSvdBudgets() {
	return (init_firmwareSvdBudgets = __esmMin((() => {
		SVD_PARAMETER_BUDGETS = {
			max_svd_xml_nodes: {
				minimum: 1,
				maximum: 1e6,
				default_value: 2e5,
				unit: "count"
			},
			max_svd_expanded_chars: {
				minimum: 64,
				maximum: 8 * 1024 * 1024,
				default_value: 1 * 1024 * 1024,
				unit: "count"
			}
		};
	})))();
}

// dist/domain/firmware/firmwareMmio.js
var FIRMWARE_LITERAL_POOL_ARCHITECTURES, FIRMWARE_SPLIT_IMMEDIATE_ARCHITECTURES, firmwareMmioArchitectureSchema, isLiteralPoolArchitecture, formatHexAddress, stripSvdLeadingZeros, MAX_MMIO_FILE_BYTES, DEFAULT_MMIO_FILE_BYTES, MAX_MMIO_SCAN_BYTES, MAX_MMIO_REPRESENTATION_BYTES, DEFAULT_MMIO_REPRESENTATION_BYTES, DEFAULT_MMIO_WINDOW_INSTRUCTIONS, MAX_MMIO_WINDOW_INSTRUCTIONS, MAX_SVD_XML_CHARS, FIRMWARE_MMIO_BUDGETS, firmwareMmioBudgetLimit, inspectFirmwareMmioInputSchema, MMIO_REGION_KINDS, firmwareMmioRegionKindSchema, isMmioRegionKind, firmwareMmioAttributionBasisSchema, UNPROFILED_BASIS, mmioAttributionBasis, firmwareMmioAccessKindSchema, hexAddressSchema, literalPoolSourceSchema, splitImmediateSourceSchema, firmwareMmioAccessSchema, firmwareMmioPeripheralGroupSchema, decoderFactsSchema, firmwareMmioReportSchema, mmioAccessCountsMatch;
function init_firmwareMmio() {
	return (init_firmwareMmio = __esmMin((() => {
		init_coverage();
		init_localPath();
		init_parameterBudget();
		init_firmwareSvdBudgets();
		FIRMWARE_LITERAL_POOL_ARCHITECTURES = [
			"arm-thumb",
			"arm-a32",
			"xtensa"
		];
		FIRMWARE_SPLIT_IMMEDIATE_ARCHITECTURES = [
			"riscv32",
			"riscv64",
			"mips32le",
			"mips32be",
			"ppc32be",
			"arm64"
		];
		firmwareMmioArchitectureSchema = z.enum([...FIRMWARE_LITERAL_POOL_ARCHITECTURES, ...FIRMWARE_SPLIT_IMMEDIATE_ARCHITECTURES]);
		isLiteralPoolArchitecture = (architecture) => FIRMWARE_LITERAL_POOL_ARCHITECTURES.includes(architecture);
		formatHexAddress = (value) => `0x${(typeof value === "number" ? value >>> 0 : value).toString(16)}`;
		stripSvdLeadingZeros = (digits) => {
			let idx = 0;
			while (idx < digits.length - 1 && digits.charCodeAt(idx) === 48) {
				idx += 1;
			}
			return digits.slice(idx);
		};
		MAX_MMIO_FILE_BYTES = 64 * 1024 * 1024;
		DEFAULT_MMIO_FILE_BYTES = 32 * 1024 * 1024;
		MAX_MMIO_SCAN_BYTES = 16 * 1024 * 1024;
		MAX_MMIO_REPRESENTATION_BYTES = 64 * 1024 * 1024;
		DEFAULT_MMIO_REPRESENTATION_BYTES = 16 * 1024 * 1024;
		DEFAULT_MMIO_WINDOW_INSTRUCTIONS = 16;
		MAX_MMIO_WINDOW_INSTRUCTIONS = 64;
		MAX_SVD_XML_CHARS = 16 * 1024 * 1024;
		FIRMWARE_MMIO_BUDGETS = {
			max_scan_bytes: {
				minimum: 4,
				maximum: MAX_MMIO_SCAN_BYTES,
				default_value: MAX_MMIO_SCAN_BYTES,
				unit: "bytes"
			},
			max_window_instructions: {
				minimum: 1,
				maximum: MAX_MMIO_WINDOW_INSTRUCTIONS,
				default_value: 16,
				unit: "count"
			},
			max_representation_bytes: {
				minimum: 4096,
				maximum: MAX_MMIO_REPRESENTATION_BYTES,
				default_value: DEFAULT_MMIO_REPRESENTATION_BYTES,
				unit: "bytes"
			},
			max_file_bytes: {
				minimum: 4,
				maximum: MAX_MMIO_FILE_BYTES,
				default_value: DEFAULT_MMIO_FILE_BYTES,
				unit: "bytes"
			},
			...SVD_PARAMETER_BUDGETS
		};
		firmwareMmioBudgetLimit = parameterBudgetLimitFor(FIRMWARE_MMIO_BUDGETS);
		inspectFirmwareMmioInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Local firmware binary or flash image path to disassemble without executing it."),
			architecture: firmwareMmioArchitectureSchema.describe("Instruction set. Literal-pool loads: arm-thumb (Thumb LDR/LDR.W), arm-a32 (A32 LDR), xtensa (L32R). Split high/low immediates: riscv32/riscv64 (LUI/AUIPC), mips32le/mips32be (LUI), ppc32be (LIS), arm64 (ADRP)."),
			base_address: z.string().regex(/^0x[0-9a-fA-F]{1,16}$/u, "base_address must be a hex load address such as 0x08000000 or 0xbfc00000").describe("Hex load address of file offset 0; 32-bit except riscv64 and arm64."),
			scan_offset: z.number().int().min(0).max(MAX_MMIO_FILE_BYTES).default(0).describe("File offset where linear disassembly starts, aligned to the instruction size (2 bytes for arm-thumb and RISC-V, 4 bytes for arm-a32, MIPS, PowerPC and arm64)."),
			max_scan_bytes: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_scan_bytes).describe("Maximum instruction bytes scanned from scan_offset."),
			max_window_instructions: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_window_instructions).describe("Split-immediate architectures: forward instructions tracked after a high-immediate producer."),
			mmio_only: z.boolean().default(true).describe("When true (default), return only accesses classified as MMIO or matched by svd_xml; false also returns RAM, flash and unclassified addresses."),
			svd_xml: z.string().min(1).max(MAX_SVD_XML_CHARS).optional().describe("Optional CMSIS-SVD XML text that names peripherals and registers at accessed addresses."),
			max_svd_xml_nodes: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_svd_xml_nodes).describe("Maximum XML nodes, and expanded register items for literal-pool architectures, admitted from svd_xml."),
			max_svd_expanded_chars: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_svd_expanded_chars).describe("Split-immediate architectures: maximum peripheral and register name characters expanded from svd_xml."),
			max_representation_bytes: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_representation_bytes).describe("Maximum UTF-8 report bytes admitted before Evidence is built."),
			max_file_bytes: parameterBudgetSchema(FIRMWARE_MMIO_BUDGETS.max_file_bytes).describe("Maximum input file size admitted for reading.")
		});
		MMIO_REGION_KINDS = [
			"svd_peripheral",
			"cortex_m_ppb_scs",
			"cortex_m_peripheral",
			"esp_peripheral",
			"mips_kseg1_mmio",
			"architectural_mmio"
		];
		firmwareMmioRegionKindSchema = z.enum([
			...MMIO_REGION_KINDS,
			"cortex_m_sram",
			"esp_sram_rtc",
			"mapped_image",
			"other"
		]);
		isMmioRegionKind = (kind) => MMIO_REGION_KINDS.includes(kind);
		firmwareMmioAttributionBasisSchema = z.enum([
			"explicit_profile",
			"architecture_manual",
			"address_map_convention",
			"observed_bounds",
			"unclassified"
		]);
		UNPROFILED_BASIS = {
			svd_peripheral: "explicit_profile",
			cortex_m_ppb_scs: "architecture_manual",
			mips_kseg1_mmio: "architecture_manual",
			cortex_m_peripheral: "address_map_convention",
			esp_peripheral: "address_map_convention",
			architectural_mmio: "address_map_convention",
			cortex_m_sram: "address_map_convention",
			esp_sram_rtc: "address_map_convention",
			mapped_image: "observed_bounds",
			other: "unclassified"
		};
		mmioAttributionBasis = (regionKind, svdMatched) => svdMatched ? "explicit_profile" : UNPROFILED_BASIS[regionKind];
		firmwareMmioAccessKindSchema = z.enum([
			"load",
			"store",
			"address_materialization"
		]);
		hexAddressSchema = z.string().regex(/^0x[0-9a-f]+$/u);
		literalPoolSourceSchema = z.strictObject({
			disassembly: z.string().min(1),
			pool_offset: z.number().int().min(0),
			pool_address: hexAddressSchema
		});
		splitImmediateSourceSchema = z.strictObject({
			pattern: z.string().min(1),
			high_offset: z.number().int().min(0),
			high_address: hexAddressSchema,
			high_mnemonic: z.string().min(1)
		});
		firmwareMmioAccessSchema = z.strictObject({
			instruction_offset: z.number().int().min(0),
			instruction_address: hexAddressSchema,
			mnemonic: z.string().min(1),
			address_register: z.string().min(1),
			access_kind: firmwareMmioAccessKindSchema,
			access_width_bytes: z.number().int().min(1).max(8).nullable(),
			address: hexAddressSchema,
			physical_address: hexAddressSchema.nullable(),
			region_kind: firmwareMmioRegionKindSchema,
			architectural_block: z.string().nullable(),
			peripheral_name: z.string().nullable(),
			peripheral_base: hexAddressSchema.nullable(),
			register_offset: hexAddressSchema.nullable(),
			register_name: z.string().nullable(),
			source: z.union([literalPoolSourceSchema, splitImmediateSourceSchema]).describe("Decoder facts; decoder.kind names which shape applies.")
		});
		firmwareMmioPeripheralGroupSchema = z.strictObject({
			base_address: hexAddressSchema,
			region_kind: firmwareMmioRegionKindSchema,
			basis: firmwareMmioAttributionBasisSchema,
			peripheral_name: z.string().nullable(),
			architectural_block: z.string().nullable(),
			access_count: z.number().int().min(1),
			load_count: z.number().int().min(0),
			store_count: z.number().int().min(0),
			materialization_count: z.number().int().min(0),
			distinct_address_count: z.number().int().min(1),
			distinct_addresses: z.array(hexAddressSchema),
			register_names: z.array(z.string()),
			sample_instruction_addresses: z.array(hexAddressSchema)
		});
		decoderFactsSchema = z.discriminatedUnion("kind", [z.strictObject({
			kind: z.literal("literal_pool"),
			resolved_pool_loads: z.number().int().min(0),
			distinct_pool_slots: z.number().int().min(0),
			out_of_image_pool_targets: z.number().int().min(0),
			suppressed_pool_slot_overlaps: z.number().int().min(0)
		}), z.strictObject({
			kind: z.literal("split_immediate"),
			decoded_instructions: z.number().int().min(0),
			max_window_instructions: z.number().int().min(1)
		})]);
		firmwareMmioReportSchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string().min(1),
				sha256: z.string().regex(/^[0-9a-f]{64}$/u),
				bytes: z.number().int().min(0)
			}),
			architecture: firmwareMmioArchitectureSchema,
			base_address: hexAddressSchema,
			mmio_only: z.boolean(),
			scan_range: z.strictObject({
				start: z.number().int().min(0),
				end: z.number().int().min(0)
			}),
			coverage: z.strictObject({
				status: knownCoverageStatusSchema,
				available_from_offset_bytes: z.number().int().min(0)
			}),
			decoder: decoderFactsSchema,
			counts: z.strictObject({
				candidate_accesses: z.number().int().min(0),
				mmio_accesses: z.number().int().min(0),
				loads: z.number().int().min(0),
				stores: z.number().int().min(0),
				address_materializations: z.number().int().min(0)
			}),
			svd_profile: z.strictObject({
				supplied: z.boolean(),
				peripheral_count: z.number().int().min(0),
				matched_access_count: z.number().int().min(0),
				exact_register_match_count: z.number().int().min(0)
			}),
			accesses: z.array(firmwareMmioAccessSchema),
			peripheral_groups: z.array(firmwareMmioPeripheralGroupSchema),
			anomalies: z.array(z.string()),
			limitations: z.array(z.string())
		});
		mmioAccessCountsMatch = (report) => {
			let loads = 0;
			let stores = 0;
			let materializations = 0;
			for (const access of report.accesses) {
				if (access.access_kind === "load") loads += 1;
				else if (access.access_kind === "store") stores += 1;
				else materializations += 1;
			}
			return loads === report.counts.loads && stores === report.counts.stores && materializations === report.counts.address_materializations && report.accesses.length <= report.counts.candidate_accesses;
		};
	})))();
}

export { DEFAULT_MMIO_REPRESENTATION_BYTES, FIRMWARE_MMIO_BUDGETS, MAX_BYTE_ENTROPY_BLOCKS, MAX_FILE_STRINGS, SVD_PARAMETER_BUDGETS, byteEntropyPageViewResultSchema, byteEntropySchema, byteEntropySummaryViewResultSchema, byteEntropyViewRequestSchema, byteEntropyWindowLimit, computeBlockEntropy, countByteValues, createBlockEntropyCalculator, createFileStringScanner, entropyFromCounts, fileStringsPageViewResultSchema, fileStringsSchema, fileStringsSummaryViewResultSchema, fileStringsViewRequestSchema, firmwareMmioAccessKindSchema, firmwareMmioAttributionBasisSchema, firmwareMmioBudgetLimit, firmwareMmioRegionKindSchema, firmwareMmioReportSchema, formatHexAddress, init_byteEntropy, init_byteEntropySummarySchema, init_byteEntropyView, init_fileStrings, init_fileStringsSummarySchema, init_fileStringsView, init_firmwareMmio, init_firmwareSvdBudgets, inspectByteEntropyInputSchema, inspectFileStringsInputSchema, inspectFirmwareMmioInputSchema, isLiteralPoolArchitecture, isMmioRegionKind, mergeEntropyRuns, mmioAccessCountsMatch, mmioAttributionBasis, projectByteEntropyView, projectFileStringsView, stripSvdLeadingZeros, wholeFileByteCounts };