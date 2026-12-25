import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { decodeLimit, init_parseFailure } from "./cliOutput-BEhRRYpR.js";
import { imageSectionHoldsInstructions, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ZstandardFrameAllowanceError, init_parseFailureAnalysisError, init_zstandardFrameAllowance, parseLimitConstraint, projectZstandardFrameAllowance } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_readStableArtifact, init_resources, withStableArtifactHandle, yieldArtifactRead } from "./resources-CK9M-Lve.js";
import { binaryMetadataArchitecture, init_binaryMetadataArchitecture, init_machoTargetSelection, machoSelectionAnswersArchitecture, metadataReportSubjectFacts } from "./nativeProviderOutput-DGN_Ep3s.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { NATIVE_TOOLCHAIN_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { init_nativeStructureBudget, nativeStructureConstraint } from "./nativeStructureBudget-KP1zkyME.js";
import { MAX_TOOLCHAIN_STRING_BYTES, NATIVE_TOOLCHAIN_SCAN_BYTES, NATIVE_TOOLCHAIN_VERSION_BYTES, TOOLCHAIN_MARKERS, classifyToolchainMarkers, identifyNativeToolchainInputSchema, init_nativeToolchain as init_nativeToolchain$1, matchToolchainMarkers, nativeToolchainFileLimit, nativeToolchainSchema, reportedToolchainVersionBytes, toolchainVersionBytes } from "./binaryDiagnosticsToolContracts-DHY5exyd.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { artifactRangeLocation, init_artifactRange } from "./artifactRange-Ro2Btpjf.js";
import { init_observedFileEvidence, observedFileEvidence } from "./observedFileEvidence-BEFRzJs_.js";
import { init_readBinaryContainer, readBinaryContainerFromReader } from "./readBinaryContainer-Dk5PwBwS.js";
import { init_machoSliceSelection, requireSelectedNativeImageFromReader } from "./machoSliceSelection-C5XM0XBR.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";

// dist/application/binaryDiagnostics/NativeToolchainService.js
var OPERATION$1, NativeToolchainService, validReport;
function init_NativeToolchainService() {
	return (init_NativeToolchainService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_machoTargetSelection();
		init_nativeToolchain$1();
		init_AnalysisInput();
		init_ArtifactInspectionExecution();
		init_observedFileEvidence();
		init_artifactRange();
		OPERATION$1 = "identify_native_toolchain";
		NativeToolchainService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: identifyNativeToolchainInputSchema,
					outputSchema: nativeToolchainSchema,
					provider: this.provider,
					invalidOutputMessage: "Native toolchain provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION$1, callerAnalysisParameters(rawInput)(parameters), value.markers.flatMap((marker) => marker.locations.map((location) => artifactRangeLocation({
						offset: location.offset,
						bytes: Math.max(1, location.text.length)
					}))), metadataReportSubjectFacts(value))
				}, rawInput, options);
			}
		};
		validReport = (report, input) => {
			if (report.artifact.bytes > input.max_file_bytes) return false;
			if (report.coverage.examined_bytes > input.max_scan_bytes) return false;
			if (reportedToolchainVersionBytes(report.markers) > input.max_version_bytes) return false;
			return machoSelectionAnswersArchitecture(report.selected_slice, input.architecture);
		};
	})))();
}

// dist/native/toolchain/NativeToolchainScan.js
var toolchainScanRetry, SCAN_CHUNK_BYTES, printable, sectionRanges, segmentRanges, containing, merge, intersect, complement, toolchainScanOrder, scanToolchainMarkers;
function init_NativeToolchainScan() {
	return (init_NativeToolchainScan = __esmMin((() => {
		init_binaryContainer();
		init_nativeToolchain$1();
		toolchainScanRetry = (parameter, effective, maximum) => effective < maximum ? `Retry with a larger ${parameter} (at most ${String(maximum)}) to search further.` : `${parameter} is already at its maximum, ${String(maximum)}, and no narrower selection searches the remaining bytes, so this release cannot finish the search; the markers listed cover the examined bytes.`;
		SCAN_CHUNK_BYTES = 1024 * 1024;
		printable = (byte) => byte >= 32 && byte <= 126 || byte === 9;
		sectionRanges = (container) => container.sections.flatMap((section) => section.file_backed && section.size > 0 && section.name !== null ? [{
			start: section.offset,
			end: section.offset + section.size,
			name: section.name
		}] : []);
		segmentRanges = (container) => container.format === "macho" ? container.macho_segments.flatMap((segment) => segment.file_size > 0n && segment.file_offset + segment.file_size <= BigInt(Number.MAX_SAFE_INTEGER) ? [{
			start: Number(segment.file_offset),
			end: Number(segment.file_offset + segment.file_size),
			name: segment.name
		}] : []) : [];
		containing = (ranges, offset) => ranges.find((range) => offset >= range.start && offset < range.end)?.name ?? null;
		merge = (ranges, size) => {
			const sorted = ranges.map((range) => ({
				start: Math.max(0, range.start),
				end: Math.min(size, range.end)
			})).filter((range) => range.end > range.start).sort((left, right) => left.start - right.start);
			const merged = [];
			for (const range of sorted) {
				const last = merged.at(-1);
				if (last !== undefined && range.start <= last.end) last.end = Math.max(last.end, range.end);
				else merged.push({ ...range });
			}
			return merged;
		};
		intersect = (left, right) => {
			const overlap = [];
			let i = 0;
			let j = 0;
			while (i < left.length && j < right.length) {
				const a = left[i];
				const b = right[j];
				const start = Math.max(a.start, b.start);
				const end = Math.min(a.end, b.end);
				if (end > start) overlap.push({
					start,
					end
				});
				if (a.end < b.end) i += 1;
				else j += 1;
			}
			return overlap;
		};
		complement = (covered, size) => {
			const gaps = [];
			let cursor = 0;
			for (const range of covered) {
				if (range.start > cursor) gaps.push({
					start: cursor,
					end: range.start
				});
				cursor = Math.max(cursor, range.end);
			}
			if (cursor < size) gaps.push({
				start: cursor,
				end: size
			});
			return gaps;
		};
		toolchainScanOrder = (container, size) => {
			const backed = container.sections.filter((section) => section.file_backed && section.size > 0);
			const range = (section) => ({
				start: section.offset,
				end: section.offset + section.size
			});
			const data = merge(backed.filter((section) => !imageSectionHoldsInstructions(section)).map(range), size);
			const all = merge(backed.map(range), size);
			const code = intersect(all, complement(data, size));
			return [
				...data,
				...complement(all, size),
				...code
			];
		};
		scanToolchainMarkers = async (source, container, scanBytes, maxVersionBytes, fileOffset, pause) => {
			const sections = sectionRanges(container);
			const segments = segmentRanges(container);
			const order = toolchainScanOrder(container, source.size);
			const found = new Map();
			let stringsExamined = 0;
			let stringsTruncated = 0;
			let versionBytes = 0;
			/** Image offset of the string that would pass maxVersionBytes. */
			let stoppedAt;
			let runStart = -1;
			let runLength = 0;
			let carried = "";
			const textOf = (chunk, from, to) => {
				const room = MAX_TOOLCHAIN_STRING_BYTES - carried.length;
				return room <= 0 ? carried : carried + chunk.toString("latin1", from, Math.min(to, from + room));
			};
			const emit = (text, terminated = true) => {
				if (runLength >= 4) {
					const hits = matchToolchainMarkers(text, terminated && runLength <= 4096);
					let added = 0;
					for (const hit of hits) if (hit.version !== null && found.get(hit.marker.id)?.versions.has(hit.version) !== true) added += toolchainVersionBytes(hit.version);
					if (versionBytes + added > maxVersionBytes) {
						stoppedAt = runStart;
						return;
					}
					versionBytes += added;
					stringsExamined += 1;
					if (runLength > 4096) stringsTruncated += 1;
					for (const hit of hits) {
						const entry = found.get(hit.marker.id) ?? {
							occurrences: 0,
							locations: [],
							versions: new Set()
						};
						entry.occurrences += 1;
						if (entry.locations.length < 4) {
							const section = containing(sections, runStart);
							entry.locations.push({
								offset: runStart + fileOffset,
								section,
								segment: section === null ? containing(segments, runStart) : null,
								text: text.slice(0, 160),
								text_truncated: runLength > 160 || text.length > 160
							});
						}
						if (hit.version !== null) entry.versions.add(hit.version);
						found.set(hit.marker.id, entry);
					}
				}
				runStart = -1;
				runLength = 0;
				carried = "";
			};
			let examined = 0;
			scan: for (const range of order) {
				const end = Math.min(range.end, range.start + (scanBytes - examined));
				if (end <= range.start) break;
				for (let base = range.start; base < end; base += SCAN_CHUNK_BYTES) {
					await pause();
					const chunk = await source.readRange(base, Math.min(SCAN_CHUNK_BYTES, end - base));
					let segmentStart = 0;
					for (let index = 0; index < chunk.length; index += 1) {
						if (printable(chunk[index])) {
							if (runStart < 0) {
								runStart = base + index;
								segmentStart = index;
							}
							runLength += 1;
							continue;
						}
						if (runStart >= 0) {
							emit(runLength >= 4 ? textOf(chunk, segmentStart, index) : "");
							if (stoppedAt !== undefined) {
								examined += stoppedAt - range.start;
								break scan;
							}
						}
					}
					if (runStart >= 0) carried = textOf(chunk, segmentStart, chunk.length);
				}
				if (runStart >= 0) emit(carried, end >= source.size);
				if (stoppedAt !== undefined) {
					examined += stoppedAt - range.start;
					break;
				}
				examined += end - range.start;
			}
			const markers = TOOLCHAIN_MARKERS.flatMap((marker) => {
				const entry = found.get(marker.id);
				return entry === undefined ? [] : [{
					id: marker.id,
					language: marker.language,
					kind: marker.kind,
					strength: marker.strength,
					description: marker.description,
					occurrences: entry.occurrences,
					locations: entry.locations,
					versions: [...entry.versions]
				}];
			});
			for (const marker of markers) marker.locations.sort((left, right) => left.offset - right.offset);
			const complete = examined === source.size;
			return {
				markers,
				coverage: {
					status: complete ? "complete" : "partial",
					examined_bytes: examined,
					image_bytes: source.size,
					strings_examined: stringsExamined,
					strings_truncated: stringsTruncated,
					stopped_by: complete ? null : stoppedAt !== undefined ? "max_version_bytes" : "max_scan_bytes",
					reason: complete ? null : stoppedAt !== undefined ? `max_version_bytes (${String(maxVersionBytes)}) stopped the search before the string at file offset ${String(stoppedAt + fileOffset)}, after ${String(examined)} of ${String(source.size)} image bytes, because its stated versions would pass the limit; markers in the remaining bytes were not examined. A compiler states one version. ${toolchainScanRetry("max_version_bytes", maxVersionBytes, NATIVE_TOOLCHAIN_VERSION_BYTES.maximum)}` : `max_scan_bytes stopped the search after ${String(examined)} of ${String(source.size)} image bytes; markers in the remaining bytes were not examined. Sections without instructions are searched first, then bytes outside sections, then instruction sections. ${toolchainScanRetry("max_scan_bytes", scanBytes, NATIVE_TOOLCHAIN_SCAN_BYTES.maximum)}`
				}
			};
		};
	})))();
}

// dist/native/toolchain/NativeToolchainProvider.js
var OPERATION, HEADER_PREFIX_BYTES, LIMITATIONS, NativeToolchainProvider, nativeToolchainFailure;
function init_NativeToolchainProvider() {
	return (init_NativeToolchainProvider = __esmMin((() => {
		init_resources();
		init_parseFailureAnalysisError();
		init_zstandardFrameAllowance();
		init_parseFailure();
		init_classifyProviderFailure();
		init_investigationProviders();
		init_nativeToolchain$1();
		init_result();
		init_nativeStructureBudget();
		init_machoSliceSelection();
		init_readBinaryContainer();
		init_binaryMetadataArchitecture();
		init_NativeToolchainScan();
		OPERATION = "identify_native_toolchain";
		HEADER_PREFIX_BYTES = 4096;
		LIMITATIONS = [
			"Markers are matched in printable ASCII runs of the image bytes, including symbol and import/export name tables; symbol tables are not decoded and UTF-16 text is not searched.",
			"A marker shows that its text is stored in the image, not that the code using it runs. A language linked in as a library can contribute markers.",
			"Only Nim, Zig, Haskell (GHC), OCaml, D and Fortran (gfortran, Intel, LLVM Flang) markers are listed. Go and Rust have inspect_go_binary and inspect_rust_binary; DWARF producer and language attributes are read by inspect_dwarf_units."
		];
		NativeToolchainProvider = class {
			identity = NATIVE_TOOLCHAIN_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, NATIVE_TOOLCHAIN_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				let snapshot;
				try {
					return await this.#resources.run(async () => {
						const report = await withStableArtifactHandle(input.path, input.max_file_bytes, {
							signal: options?.signal,
							resourceScope: this.#resources,
							retainBytes: (size) => Math.min(size, HEADER_PREFIX_BYTES),
							onIdentity: (identity) => {
								snapshot = identity;
							}
						}, async (handle) => {
							const pause = () => yieldArtifactRead(options?.signal);
							const selected = await requireSelectedNativeImageFromReader(OPERATION, input.path, handle, input.architecture);
							const container = await readBinaryContainerFromReader(selected.source, OPERATION, pause, input.max_structure_bytes);
							const scan = await scanToolchainMarkers(selected.source, container, input.max_scan_bytes, input.max_version_bytes, selected.fileOffset, pause);
							const { candidates, verdict } = classifyToolchainMarkers(scan.markers);
							const report = {
								artifact: {
									path: input.path,
									sha256: handle.sha256,
									bytes: handle.size
								},
								format: container.format,
								bits: container.bits,
								byte_order: container.byte_order,
								architecture: binaryMetadataArchitecture(container.architecture) ?? null,
								...selected.selection === null ? {} : { selected_slice: selected.selection },
								verdict,
								candidates,
								markers: scan.markers,
								coverage: scan.coverage,
								limitations: [
									...LIMITATIONS,
									...scan.coverage.reason === null ? [] : [scan.coverage.reason],
									...container.section_names_limitation === undefined ? [] : [container.section_names_limitation]
								]
							};
							return nativeToolchainSchema.parse(report);
						});
						return ok(report);
					});
				} catch (cause) {
					return err(nativeToolchainFailure(cause, input, snapshot));
				}
			}
		};
		nativeToolchainFailure = (cause, input, snapshot) => {
			return projectOfflineArtifactFailure(cause, {
				providerId: NATIVE_TOOLCHAIN_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "ELF, Mach-O or PE image",
				fallbackMessage: "Native toolchain identification failed.",
				recognise: (failure) => {
					if (failure instanceof ZstandardFrameAllowanceError) return projectZstandardFrameAllowance(OPERATION, failure);
					return nativeStructureConstraint(OPERATION, failure);
				},
				fileSize: (failure) => parseLimitConstraint(OPERATION, "file-size", decodeLimit("native-toolchain", failure.message, {
					name: "max_file_bytes",
					maximum: input.max_file_bytes
				}, { cause: failure }), {
					retryable: false,
					limit: nativeToolchainFileLimit(input.max_file_bytes)
				})
			}, snapshot);
		};
	})))();
}

// dist/composition/binaryDiagnostics/nativeToolchain.js
var createNativeToolchainService;
function init_nativeToolchain() {
	return (init_nativeToolchain = __esmMin((() => {
		init_NativeToolchainService();
		init_NativeToolchainProvider();
		createNativeToolchainService = () => new NativeToolchainService(new NativeToolchainProvider());
	})))();
}

init_nativeToolchain();
export { createNativeToolchainService };