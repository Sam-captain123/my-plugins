import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisError, AnalysisOutputError, ParseFailureError, decodeLimit, init_analysisErrorBase, init_analysisErrorCore, init_parseFailure } from "./cliOutput-BEhRRYpR.js";
import { crc32 } from "node:zlib";
import { BinaryReader, BinaryResourceFailure, groupByNonNullKey, hasElfMagic, init_appendToMapList, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, init_zstandardFrameAllowance, isParseLimit, parseLimitConstraint, zstandardFrameAllowanceCause } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactReaderFailure, ArtifactResourceScope, artifactFileCompletion, assertArtifactReadActive, closeArtifactScope, completedStableArtifactStream, init_ArtifactFileOperation, init_ArtifactReader, init_ArtifactResourceScope, init_StableArtifactFailure, init_readStableArtifact, init_resources, selectedFileRequirement, streamStableArtifact, yieldArtifactRead } from "./resources-CK9M-Lve.js";
import { BINARY_ARCHITECTURES, init_binaryTargetTypes } from "./binaryTargetTypes-WbbORHmu.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { elfArchitecture, init_elfFixedHeader, readElfFixedHeader } from "./elfFixedHeader-BzaHd_aX.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { ELF_DEBUG_LINK_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { completeProviderEvidence, init_ProviderOperationExecution, retainCompletedArtifactEvidence } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { hex32Digits, init_hex32Literal } from "./espNvs-gr-7Fxn9.js";
import { callerAnalysisParameters, init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { init_nativeStructureBudget, nativeStructureConstraint } from "./nativeStructureBudget-KP1zkyME.js";
import { elfObjectTypeName, elfReadBudgetLimit, init_elfNotes, init_elfReadBudgets } from "./peResources-uBUMet7x.js";
import { DEFAULT_ELF_DEBUG_CANDIDATE_BYTES, ELF_DEBUG_LINK_CANDIDATE_BUDGET_LIMITATION, ELF_DEBUG_LINK_CANDIDATE_COMPARISON_INCOMPLETE_LIMITATION, ELF_DEBUG_LINK_CANDIDATE_INCOMPLETE_LIMITATION, ELF_DEBUG_LINK_CANDIDATE_PREFIX_LIMITATION, ELF_DEBUG_LINK_CANDIDATE_UNREADABLE_LIMITATION, ELF_DEBUG_LINK_CANNOT_VERIFY_LIMITATION, ELF_DEBUG_LINK_LIMITATIONS, ELF_DEBUG_LINK_MULTIPLE_BUILD_IDS_LIMITATION, ELF_DEBUG_LINK_NAME_SEGMENT_LIMITATION, ELF_DEBUG_LINK_READ_BUDGETS, ELF_DEBUG_LINK_UNAVAILABLE_CHECK_LIMITATION, MAX_ELF_DEBUG_LINK_NAME_BYTES, debugFileNameIsSingleSegment, deriveDebugFileLookupPaths, elfDebugCandidateBudgetLimit, elfDebugLinkSchema, init_elfDebugLink as init_elfDebugLink$1, inspectElfDebugLinkInputSchema } from "./binaryDiagnosticsToolContracts-DHY5exyd.js";
import { bufferByteSource, init_byteSource, readByteSourceSlice } from "./byteSource-CdH7Tnnx.js";
import { init_elfSectionNameTable, sharedElfSectionNameDecoder } from "./elfSectionNameTable-BmXW7Ggz.js";
import { elfSectionFitsFile, elfSectionLocation, init_elfImage, readElfImage, readElfImageCooperative, readElfImageFromReader } from "./elfImage-CrjAbJ7-.js";
import { init_artifactRange, insideArtifact } from "./artifactRange-Ro2Btpjf.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { init_ElfNoteParser, readElfBuildIds, readElfBuildIdsFromHandle } from "./ElfNoteParser-wQ9BRNjF.js";
import { init_elfArtifactInspection, readElfArtifact } from "./elfArtifactInspection-BMcknDR-.js";
import { elfNoteLimitConstraint, init_elfNoteLimitConstraint } from "./elfNoteLimitConstraint-2Dn2GUqo.js";

// dist/domain/native/elfDebugLinkEvidence.js
var elfDebugLinkRanges, createElfDebugLinkEvidence;
function init_elfDebugLinkEvidence() {
	return (init_elfDebugLinkEvidence = __esmMin((() => {
		init_binaryTargetTypes();
		init_elfFixedHeader();
		init_evidence();
		elfDebugLinkRanges = (report) => [
			report.debuglink.location,
			report.debugaltlink.location,
			report.debugdata.location
		].filter((range) => range !== null);
		createElfDebugLinkEvidence = (report, provider, parameters) => {
			const architecture = BINARY_ARCHITECTURES.find((supported) => supported === elfArchitecture(report.machine));
			return createEvidence({
				path: report.artifact.path,
				format: "elf",
				sha256: report.artifact.sha256,
				...architecture === undefined ? {} : { architecture }
			}, provider, {
				operation: "inspect_elf_debug_link",
				parameters,
				result: report,
				confidence: "observed",
				limitations: report.limitations,
				locations: [
					{
						kind: "artifact-path",
						path: report.artifact.path
					},
					...report.candidate === null ? [] : [{
						kind: "artifact-path",
						path: report.candidate.path
					}],
					...elfDebugLinkRanges(report).map((range) => ({
						kind: "file-offset-range",
						start: range.offset,
						end: range.offset + range.bytes
					}))
				]
			});
		};
	})))();
}

// dist/application/binaryDiagnostics/ElfDebugLinkService.js
var OPERATION$1, ElfDebugLinkService, nameLiterals, commonLinkConsistency, debuglinkConsistent, altConsistent, debugdataConsistent, buildIdConsistent, checkStatusAgrees, unreadableAgrees, verificationAgrees, MALFORMED_CANDIDATE_BUILD_ID_REASONS, candidateAgrees, examinedAgrees, coverageAgrees, CANDIDATE_VERIFICATION_LIMITATION_CODES, limitationAgrees, lookupAgrees, validReport;
function init_ElfDebugLinkService() {
	return (init_ElfDebugLinkService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_artifactRange();
		init_analysisErrorCore();
		init_elfNotes();
		init_elfDebugLink$1();
		init_elfDebugLinkEvidence();
		init_result();
		init_ProviderOperationExecution();
		init_AnalysisInput();
		OPERATION$1 = "inspect_elf_debug_link";
		ElfDebugLinkService = class extends BinaryDiagnosticService {
			async inspect(rawInput, options) {
				const input = parseAnalysisInput(OPERATION$1, rawInput, inspectElfDebugLinkInputSchema, options?.signal);
				if (!input.ok) return input;
				const parameters = callerAnalysisParameters(rawInput)(input.value);
				const result = await this.provider.inspect(input.value, options);
				const report = elfDebugLinkSchema.safeParse(result.ok ? result.value : result.error.partialObservation);
				if (!report.success || report.data.artifact.path !== input.value.path || !validReport(report.data, input.value, result.ok ? "complete" : "partial")) {
					if (!result.ok) return result;
					return err(new AnalysisOutputError(OPERATION$1, "ELF debug-link provider returned malformed output or changed artifact identity."));
				}
				const evidence = createElfDebugLinkEvidence(report.data, this.provider.identity, parameters);
				if (!result.ok) {
					retainCompletedArtifactEvidence(result.error, evidence);
					return result;
				}
				return completeProviderEvidence(evidence, options?.signal);
			}
		};
		nameLiterals = (name) => name === null || name.encoding === "latin1" && name.trust === "observed-untrusted";
		commonLinkConsistency = (section, identifier, prefix) => {
			const { location, filename, reason, status } = section;
			if (!nameLiterals(filename)) return false;
			const hasLocation = location !== null;
			const noNameOrIdentifier = filename === null && identifier === null;
			if (status === "absent" || status === "unknown") return !hasLocation && noNameOrIdentifier && reason === null;
			if (status === "present") return hasLocation && filename !== null && identifier !== null && reason === null;
			if (status === "unsupported") return hasLocation && noNameOrIdentifier && reason === `${prefix}_section_compressed`;
			if (reason === `${prefix}_duplicate_section` || reason === `${prefix}_not_file_backed`) return !hasLocation && noNameOrIdentifier;
			return hasLocation ? undefined : false;
		};
		debuglinkConsistent = (section) => {
			const common = commonLinkConsistency(section, section.crc32_hex, "debuglink");
			if (common !== undefined) return common;
			if (section.reason === "debuglink_empty_name" || section.reason === "debuglink_name_exceeds_limit") return section.filename === null && section.crc32_hex !== null;
			if (section.reason === "debuglink_unterminated_name" || section.reason === "debuglink_truncated") return section.filename === null && section.crc32_hex === null;
			return false;
		};
		altConsistent = (section) => {
			const common = commonLinkConsistency(section, section.build_id_hex, "debugaltlink");
			if (common !== undefined) return common;
			if (section.reason === "debugaltlink_unterminated_name") return section.filename === null && section.build_id_hex === null;
			if (section.reason === "debugaltlink_missing_build_id") return section.build_id_hex === null;
			if (section.reason === "debugaltlink_empty_name") return section.filename === null;
			if (section.reason === "debugaltlink_name_exceeds_limit") return section.filename === null;
			if (section.reason === "debugaltlink_build_id_exceeds_limit") return section.filename !== null && section.build_id_hex === null;
			return false;
		};
		debugdataConsistent = (section) => {
			if (section.status === "absent" || section.status === "unknown") return section.location === null && section.xz_magic === null && section.reason === null;
			if (section.status === "present") return section.location !== null && section.xz_magic === true && section.reason === null;
			if (section.status === "unsupported") return section.reason === "debugdata_section_compressed" && section.location !== null && section.xz_magic === null;
			if (section.reason === "debugdata_duplicate_section" || section.reason === "debugdata_not_file_backed") return section.location === null && section.xz_magic === null;
			if (section.reason === "debugdata_truncated" || section.reason === "debugdata_not_xz") return section.location !== null && section.xz_magic === false;
			return false;
		};
		buildIdConsistent = (buildId) => {
			if (buildId.status === "observed") return buildId.hex !== null && buildId.reason === null && buildId.ids.length === 1 && buildId.ids[0] === buildId.hex;
			if (buildId.status === "absent") return buildId.hex === null && buildId.ids.length === 0 && buildId.reason === null;
			if (buildId.status === "unknown") return buildId.hex === null && (buildId.reason === "build_id_exceeds_limit" || buildId.reason === "note_tables_unsupported" || buildId.reason === "note_tables_malformed" && buildId.ids.length === 0);
			return buildId.hex === null && buildId.ids.length >= 2 && buildId.reason === "multiple_build_ids";
		};
		checkStatusAgrees = (status, left, right, reason) => {
			if (status === "match") return left !== null && left === right && reason === null;
			if (status === "mismatch") return left !== null && right !== null && left !== right && reason === null;
			return reason !== null;
		};
		unreadableAgrees = (report, verification) => verification.status === "cannot_verify" && verification.reason === "candidate_unreadable" && verification.crc32.status === "unavailable" && verification.crc32.reason === "candidate_unreadable" && verification.crc32.expected_hex === report.debuglink.crc32_hex && verification.crc32.observed_hex === null && verification.build_id.status === "unavailable" && verification.build_id.reason === "candidate_unreadable" && verification.build_id.binary_hex === (report.build_id.status === "observed" ? report.build_id.hex : null) && verification.build_id.candidate_hex === null;
		verificationAgrees = (report, verification) => {
			const crc = verification.crc32;
			const build = verification.build_id;
			if (report.candidate === null) return unreadableAgrees(report, verification);
			if (verification.reason === "candidate_unreadable" || crc.reason === "candidate_unreadable" || build.reason === "candidate_unreadable") return false;
			if (!checkStatusAgrees(crc.status, crc.expected_hex, crc.observed_hex, crc.reason)) return false;
			if (!checkStatusAgrees(build.status, build.binary_hex, build.candidate_hex, build.reason)) return false;
			if (crc.status === "unavailable") {
				if (crc.reason !== "debuglink_crc_absent" || crc.expected_hex !== null) return false;
				if (report.debuglink.crc32_hex !== null) return false;
			} else if (crc.expected_hex !== report.debuglink.crc32_hex) return false;
			if (build.status === "match" || build.status === "mismatch") {
				if (report.build_id.status !== "observed" || build.binary_hex !== report.build_id.hex) return false;
			} else if (build.reason === "binary_build_id_absent" && report.build_id.status !== "absent") return false;
			else if (build.reason === "binary_build_id_unknown" && report.build_id.status !== "unknown") return false;
			else if (build.reason === "binary_build_id_conflict" && report.build_id.status !== "conflict") return false;
			else if ((build.reason === "candidate_not_elf" || build.reason === "candidate_build_id_absent" || build.reason === "candidate_build_id_unknown" || build.reason === "candidate_build_id_conflict" || build.reason === "candidate_elf_malformed") && report.build_id.status !== "observed") return false;
			const mismatches = (crc.status === "mismatch" ? 1 : 0) + (build.status === "mismatch" ? 1 : 0);
			const matches = (crc.status === "match" ? 1 : 0) + (build.status === "match" ? 1 : 0);
			if (mismatches === 2) return verification.status === "does_not_match" && verification.reason === "crc32_and_build_id_mismatch";
			if (crc.status === "mismatch") return verification.status === "does_not_match" && verification.reason === "crc32_mismatch";
			if (build.status === "mismatch") return verification.status === "does_not_match" && verification.reason === "build_id_mismatch";
			if (matches > 0) return verification.status === "matches" && verification.reason === null;
			return verification.status === "cannot_verify" && verification.reason === "no_comparable_identity";
		};
		MALFORMED_CANDIDATE_BUILD_ID_REASONS = new Set([
			"candidate_elf_malformed",
			"binary_build_id_absent",
			"binary_build_id_unknown",
			"binary_build_id_conflict"
		]);
		candidateAgrees = (candidate, buildIdReason) => {
			const headerMissing = candidate.format === null;
			if (headerMissing !== (candidate.byte_order === null)) return false;
			const notElf = candidate.debug_info === "not_elf" && candidate.symtab === "not_elf";
			const malformedHeader = headerMissing && MALFORMED_CANDIDATE_BUILD_ID_REASONS.has(buildIdReason ?? "") && candidate.debug_info === "unknown" && candidate.symtab === "unknown";
			if (malformedHeader) return true;
			if (headerMissing !== notElf) return false;
			if (!headerMissing && (candidate.debug_info === "not_elf" || candidate.symtab === "not_elf")) return false;
			return true;
		};
		examinedAgrees = (report) => {
			const found = [
				report.debuglink,
				report.debugaltlink,
				report.debugdata
			].filter((section) => section.status !== "absent" && section.status !== "unknown").length;
			if (report.coverage.examined_sections < found) return false;
			const allAbsent = report.debuglink.status === "absent" && report.debugaltlink.status === "absent" && report.debugdata.status === "absent";
			return !allAbsent || report.coverage.examined_sections === 0;
		};
		coverageAgrees = (report) => {
			const unknown = report.debuglink.status === "unknown" || report.debugaltlink.status === "unknown" || report.debugdata.status === "unknown" || report.build_id.status === "unknown";
			if (unknown && report.coverage.status !== "partial") return false;
			return true;
		};
		CANDIDATE_VERIFICATION_LIMITATION_CODES = [
			"candidate_prefix_only",
			"candidate_budget_exceeded",
			"candidate_unreadable",
			"unavailable_check",
			"cannot_verify"
		];
		limitationAgrees = (report, codes) => {
			if (report.limitations.length === 0 || !codes.has("standing_caveats")) return false;
			const filename = report.debuglink.filename?.text ?? null;
			const segmentLimited = filename !== null && !debugFileNameIsSingleSegment(filename);
			if (segmentLimited !== codes.has("name_not_single_segment")) return false;
			if (report.build_id.status === "conflict" !== codes.has("multiple_build_ids")) return false;
			const verification = report.verification;
			if (verification === null) return !CANDIDATE_VERIFICATION_LIMITATION_CODES.some((code) => codes.has(code));
			if (verification.reason === "candidate_unreadable" !== codes.has("candidate_unreadable")) return false;
			const partialMatch = verification.status === "matches" && (verification.crc32.status === "unavailable" || verification.build_id.status === "unavailable");
			if (partialMatch !== codes.has("unavailable_check")) return false;
			return verification.status === "cannot_verify" === codes.has("cannot_verify");
		};
		lookupAgrees = (report) => {
			if (!report.lookup_paths.every((entry) => entry.trust === "observed-untrusted")) return false;
			const expected = deriveDebugFileLookupPaths({
				binaryPath: report.artifact.path,
				debuglinkName: report.debuglink.filename?.text ?? null,
				buildIdHex: report.build_id.status === "observed" ? report.build_id.hex : null,
				altBuildIdHex: report.debugaltlink.build_id_hex
			});
			return JSON.stringify(report.lookup_paths) === JSON.stringify(expected);
		};
		validReport = (report, input, outcome) => {
			if (report.artifact.bytes > input.max_file_bytes || report.type_name !== elfObjectTypeName(report.type) || !elfDebugLinkRanges(report).every(insideArtifact(report.artifact.bytes)) || report.build_id.ids.length > input.max_entries) return false;
			const codes = new Set(report.limitation_codes);
			if (!debuglinkConsistent(report.debuglink) || !altConsistent(report.debugaltlink) || !debugdataConsistent(report.debugdata) || !buildIdConsistent(report.build_id) || !examinedAgrees(report) || !coverageAgrees(report) || !lookupAgrees(report) || !limitationAgrees(report, codes)) return false;
			const { candidate, verification } = report;
			const readIncomplete = codes.has("candidate_read_incomplete");
			const comparisonIncomplete = codes.has("candidate_comparison_incomplete");
			if (input.candidate_path === undefined) return candidate === null && verification === null && !readIncomplete && !comparisonIncomplete;
			if (candidate !== null && (candidate.path !== input.candidate_path || candidate.bytes > (input.max_candidate_bytes ?? 0xffffffff))) return false;
			if (verification === null) {
				if (outcome === "complete") return false;
				if (candidate === null) return readIncomplete && !comparisonIncomplete;
				return comparisonIncomplete && !readIncomplete && candidate.format === null && candidate.byte_order === null && candidate.debug_info === "unknown" && candidate.symtab === "unknown";
			}
			if (readIncomplete || comparisonIncomplete || !verificationAgrees(report, verification)) return false;
			if (candidate === null) return !codes.has("candidate_prefix_only");
			const streamed = candidate.bytes > input.max_file_bytes;
			if (streamed !== codes.has("candidate_prefix_only") || streamed && candidate.format !== null && (candidate.debug_info !== "unknown" || candidate.symtab !== "unknown")) return false;
			return candidateAgrees(candidate, verification.build_id.reason);
		};
	})))();
}

// dist/native/elf/ElfDebugLink.js
var DEBUG_SECTION_NAMES, DEBUGLINK_CRC_BYTES, LINK_NAME_SCAN_CHUNK_BYTES, XZ_MAGIC, untrustedName, continueGnuDebuglinkCrc32, isRethrownBudget, directoryBudgets, locateSection, sectionRefusalReason, readLinkName, readLinkTail, closedDebuglink, parseDebuglink, closedAlt, parseDebugaltlink, parseDebugdata, emptyBuildId, unknownBuildId, observeBuildId, ELF_DEBUG_LINK_OPERATION, finalizeElfDebugLinkReport, candidateSections, readCandidateIdentity, crcCheck, buildIdCheck, verificationOf, verifyElfDebugCandidate, debugLinkPause, prepareBuildIdNotes, parseElfDebugLinkFromHandle, verifyElfDebugCandidateCooperative, unreadableElfDebugCandidate;
function init_ElfDebugLink() {
	return (init_ElfDebugLink = __esmMin((() => {
		init_appendToMapList();
		init_hex32Literal();
		init_parseFailureAnalysisError();
		init_parseFailure();
		init_analysisErrorBase();
		init_resources();
		init_elfFixedHeader();
		init_binaryContainer();
		init_elfNotes();
		init_zstandardFrameAllowance();
		init_elfDebugLink$1();
		init_elfImage();
		init_ElfNoteParser();
		init_elfSectionNameTable();
		init_result();
		init_byteSource();
		DEBUG_SECTION_NAMES = [
			".gnu_debuglink",
			".gnu_debugaltlink",
			".gnu_debugdata"
		];
		DEBUGLINK_CRC_BYTES = 4;
		LINK_NAME_SCAN_CHUNK_BYTES = 1024 * 1024;
		XZ_MAGIC = Buffer.from([
			253,
			55,
			122,
			88,
			90,
			0
		]);
		untrustedName = (text) => ({
			text,
			encoding: "latin1",
			trust: "observed-untrusted"
		});
		continueGnuDebuglinkCrc32 = (value, chunk) => crc32(chunk, value) >>> 0;
		isRethrownBudget = (cause) => isParseLimit(cause, "elf") || isParseLimit(cause, "elf-notes") || cause instanceof BinaryResourceFailure;
		directoryBudgets = (input) => ({
			structureBytes: input.max_structure_bytes,
			sourceAndDecodedNamesBytes: input.max_file_bytes
		});
		locateSection = (fileLength, found, namesComplete) => {
			const section = found[0];
			if (section === undefined) return {
				status: namesComplete ? "absent" : "unknown",
				location: null,
				reason: null
			};
			if (found.length > 1) return {
				status: "malformed",
				location: null,
				reason: "duplicate_section"
			};
			const location = elfSectionLocation(section);
			if (section.type === 8 || location === null || !elfSectionFitsFile(section, fileLength)) return {
				status: "malformed",
				location: null,
				reason: "not_file_backed"
			};
			if (section.compressed) return {
				status: "unsupported",
				location,
				reason: "section_compressed"
			};
			return {
				status: "present",
				location,
				reason: null
			};
		};
		sectionRefusalReason = (kind, reason) => reason === null ? null : `${kind}_${reason}`;
		readLinkName = async (source, location, tailBytes) => {
			const prefixLength = Math.min(location.bytes, MAX_ELF_DEBUG_LINK_NAME_BYTES + 1 + tailBytes);
			const prefix = await readByteSourceSlice(source, location.offset, prefixLength);
			const found = prefix.indexOf(0);
			if (found >= 0 || prefix.length < prefixLength) return {
				prefix,
				nul: found
			};
			for (let offset = prefix.length; offset < location.bytes;) {
				const length = Math.min(LINK_NAME_SCAN_CHUNK_BYTES, location.bytes - offset);
				const chunk = await readByteSourceSlice(source, location.offset + offset, length);
				const nul = chunk.indexOf(0);
				if (nul >= 0) return {
					prefix,
					nul: offset + nul
				};
				if (chunk.length < length) break;
				offset += length;
			}
			return {
				prefix,
				nul: -1
			};
		};
		readLinkTail = (source, prefix, sectionOffset, offset, length) => offset + length <= prefix.length ? Promise.resolve(prefix.subarray(offset, offset + length)) : readByteSourceSlice(source, sectionOffset + offset, length);
		closedDebuglink = (status, reason, location = null) => ({
			status,
			location,
			filename: null,
			crc32_hex: null,
			reason
		});
		parseDebuglink = async (source, located, little) => {
			const { location } = located;
			if (located.status !== "present" || location === null) return closedDebuglink(located.status, sectionRefusalReason("debuglink", located.reason), location);
			const { prefix, nul } = await readLinkName(source, location, 3 + DEBUGLINK_CRC_BYTES);
			if (nul < 0) return closedDebuglink("malformed", "debuglink_unterminated_name", location);
			const crcOffset = Math.ceil((nul + 1) / 4) * 4;
			if (crcOffset + DEBUGLINK_CRC_BYTES > location.bytes) return closedDebuglink("malformed", "debuglink_truncated", location);
			const crcBytes = await readLinkTail(source, prefix, location.offset, crcOffset, DEBUGLINK_CRC_BYTES);
			if (crcBytes.length !== DEBUGLINK_CRC_BYTES) return closedDebuglink("malformed", "debuglink_truncated", location);
			const crc = new BinaryReader(crcBytes, little, "elf").u32(0);
			let reason = null;
			if (nul === 0) reason = "debuglink_empty_name";
			else if (nul > 4096) reason = "debuglink_name_exceeds_limit";
			return {
				status: reason === null ? "present" : "malformed",
				location,
				filename: reason === null ? untrustedName(prefix.toString("latin1", 0, nul)) : null,
				crc32_hex: hex32Digits(crc),
				reason
			};
		};
		closedAlt = (status, reason, location = null) => ({
			status,
			location,
			filename: null,
			build_id_hex: null,
			reason
		});
		parseDebugaltlink = async (source, located) => {
			const { location } = located;
			if (located.status !== "present" || location === null) return closedAlt(located.status, sectionRefusalReason("debugaltlink", located.reason), location);
			const { prefix, nul } = await readLinkName(source, location, 256);
			if (nul < 0) return closedAlt("malformed", "debugaltlink_unterminated_name", location);
			const buildBytes = location.bytes - (nul + 1);
			const nameTooLong = nul > MAX_ELF_DEBUG_LINK_NAME_BYTES;
			const buildTooLong = buildBytes > 256;
			const filename = nul > 0 && !nameTooLong ? untrustedName(prefix.toString("latin1", 0, nul)) : null;
			const buildHex = buildBytes === 0 || buildTooLong ? null : (await readLinkTail(source, prefix, location.offset, nul + 1, buildBytes)).toString("hex");
			let reason = null;
			if (buildBytes === 0) reason = "debugaltlink_missing_build_id";
			else if (nul === 0) reason = "debugaltlink_empty_name";
			else if (nameTooLong) reason = "debugaltlink_name_exceeds_limit";
			else if (buildTooLong) reason = "debugaltlink_build_id_exceeds_limit";
			return {
				status: reason === null ? "present" : "malformed",
				location,
				filename,
				build_id_hex: buildHex,
				reason
			};
		};
		parseDebugdata = async (source, located) => {
			const { location } = located;
			if (located.status !== "present" || location === null) return {
				status: located.status,
				location,
				xz_magic: null,
				reason: sectionRefusalReason("debugdata", located.reason)
			};
			const magicBytes = await readByteSourceSlice(source, location.offset, Math.min(location.bytes, XZ_MAGIC.length));
			if (magicBytes.length < XZ_MAGIC.length) return {
				status: "malformed",
				location,
				xz_magic: false,
				reason: "debugdata_truncated"
			};
			const magic = magicBytes.equals(XZ_MAGIC);
			return {
				status: magic ? "present" : "malformed",
				location,
				xz_magic: magic,
				reason: magic ? null : "debugdata_not_xz"
			};
		};
		emptyBuildId = (status, reason = null) => ({
			status,
			hex: null,
			ids: [],
			sources: [],
			reason
		});
		unknownBuildId = (reason, limitation) => ({
			buildId: emptyBuildId("unknown", reason),
			limitation
		});
		observeBuildId = (bytes, input, preparedNotes) => {
			let notes;
			try {
				if (preparedNotes !== undefined && !preparedNotes.ok) throw preparedNotes.error;
				notes = preparedNotes?.value ?? readElfBuildIds(bytes, input, 256);
			} catch (cause) {
				if (isRethrownBudget(cause) || zstandardFrameAllowanceCause(cause) !== undefined) throw cause;
				if (cause instanceof ParseFailureError && cause.kind !== "limit") return unknownBuildId(cause.kind === "unsupported" ? "note_tables_unsupported" : "note_tables_malformed", `ELF note tables could not be decoded: ${cause.message}`);
				throw cause;
			}
			const { sources, oversized, unreadableStorage } = notes;
			const ids = [...new Set(sources.map(({ hex }) => hex))];
			if (unreadableStorage !== null || oversized) return {
				buildId: {
					status: "unknown",
					hex: null,
					ids,
					sources,
					reason: unreadableStorage === null ? "build_id_exceeds_limit" : "note_tables_unsupported"
				},
				limitation: unreadableStorage ?? "A GNU build-id exceeds 256 bytes and was not copied."
			};
			if (ids.length === 0) return {
				buildId: emptyBuildId("absent"),
				limitation: null
			};
			if (ids.length > 1) return {
				buildId: {
					status: "conflict",
					hex: null,
					ids,
					sources,
					reason: "multiple_build_ids"
				},
				limitation: ELF_DEBUG_LINK_MULTIPLE_BUILD_IDS_LIMITATION
			};
			const hex = ids[0] ?? null;
			return {
				buildId: {
					status: "observed",
					hex,
					ids,
					sources,
					reason: null
				},
				limitation: null
			};
		};
		ELF_DEBUG_LINK_OPERATION = "inspect_elf_debug_link";
		finalizeElfDebugLinkReport = (image, examinedSections, namesComplete, artifact, debuglink, debugaltlink, debugdata, observed) => {
			const limitationCodes = ["standing_caveats"];
			const limitations = [...ELF_DEBUG_LINK_LIMITATIONS];
			if (image.section_names_limitation !== undefined) limitations.push(image.section_names_limitation);
			if (observed.limitation !== null) limitations.push(observed.limitation);
			if (observed.buildId.status === "conflict") limitationCodes.push("multiple_build_ids");
			const filename = debuglink.filename?.text ?? null;
			if (filename !== null && !debugFileNameIsSingleSegment(filename)) {
				limitationCodes.push("name_not_single_segment");
				limitations.push(ELF_DEBUG_LINK_NAME_SEGMENT_LIMITATION);
			}
			const lookup_paths = deriveDebugFileLookupPaths({
				binaryPath: artifact.path,
				debuglinkName: filename,
				buildIdHex: observed.buildId.status === "observed" ? observed.buildId.hex : null,
				altBuildIdHex: debugaltlink.build_id_hex
			});
			const coverageIncomplete = !namesComplete || observed.buildId.status === "unknown";
			return {
				artifact,
				format: image.bits === 64 ? "elf64" : "elf32",
				byte_order: image.byte_order,
				machine: image.elf.machine,
				type: image.elf.type,
				type_name: elfObjectTypeName(image.elf.type),
				debuglink,
				debugaltlink,
				debugdata,
				build_id: observed.buildId,
				lookup_paths,
				candidate: null,
				verification: null,
				coverage: {
					status: coverageIncomplete ? "partial" : "complete",
					examined_sections: examinedSections
				},
				limitation_codes: limitationCodes,
				limitations
			};
		};
		candidateSections = (image) => {
			if (image === null) return {
				debug_info: "unknown",
				symtab: "unknown"
			};
			const sections = image.sections.filter((section) => section.format === "elf");
			const namesComplete = image.section_names_limitation === undefined && sections.every((section) => section.name !== null);
			const status = (names) => {
				const named = sections.filter((section) => names.some((name) => name === section.name));
				if (named.some((section) => section.file_backed)) return "present";
				if (named.length > 0) return "unknown";
				return namesComplete ? "absent" : "unknown";
			};
			return {
				debug_info: status([".debug_info", ".zdebug_info"]),
				symtab: status([".symtab"])
			};
		};
		readCandidateIdentity = (content, totalBytes, input, preparedImage, preparedNotes) => {
			const complete = content.length === totalBytes;
			const header = readElfFixedHeader(content, totalBytes);
			if (!header.ok && hasElfMagic(content)) return {
				format: null,
				byte_order: null,
				sections: {
					debug_info: "unknown",
					symtab: "unknown"
				},
				identity: {
					notElf: false,
					elfMalformed: true,
					buildId: emptyBuildId("unknown"),
					candidateHex: null
				},
				budgetExceeded: false
			};
			if (!header.ok) return {
				format: null,
				byte_order: null,
				sections: {
					debug_info: "not_elf",
					symtab: "not_elf"
				},
				identity: {
					notElf: true,
					elfMalformed: false,
					buildId: emptyBuildId("absent"),
					candidateHex: null
				},
				budgetExceeded: false
			};
			if (!complete) return {
				format: header.value.elfClass === 64 ? "elf64" : "elf32",
				byte_order: header.value.byteOrder,
				sections: {
					debug_info: "unknown",
					symtab: "unknown"
				},
				identity: {
					notElf: false,
					elfMalformed: false,
					buildId: emptyBuildId("unknown"),
					candidateHex: null
				},
				budgetExceeded: false
			};
			let image = null;
			let imageMalformed = false;
			let imageBudgetExceeded = false;
			let frameAllowance;
			try {
				if (preparedImage !== undefined && !preparedImage.ok) throw preparedImage.error;
				image = preparedImage?.value ?? readElfImage(content, ELF_DEBUG_LINK_OPERATION, directoryBudgets(input));
			} catch (cause) {
				frameAllowance = zstandardFrameAllowanceCause(cause);
				if (frameAllowance === undefined) {
					if (cause instanceof AnalysisError) throw cause;
					if (isRethrownBudget(cause)) imageBudgetExceeded = true;
					else imageMalformed = true;
				}
			}
			let observed = null;
			if (frameAllowance === undefined) {
				try {
					observed = observeBuildId(content, input, preparedNotes);
				} catch (cause) {
					frameAllowance = zstandardFrameAllowanceCause(cause);
					if (frameAllowance === undefined && !isRethrownBudget(cause)) throw cause;
				}
			}
			const buildId = observed?.buildId ?? emptyBuildId("unknown");
			return {
				format: header.value.elfClass === 64 ? "elf64" : "elf32",
				byte_order: header.value.byteOrder,
				sections: candidateSections(image),
				identity: {
					notElf: false,
					elfMalformed: imageMalformed && observed !== null && buildId.status === "unknown",
					buildId,
					candidateHex: buildId.status === "observed" ? buildId.hex : null
				},
				budgetExceeded: imageBudgetExceeded || frameAllowance === undefined && observed === null,
				...frameAllowance === undefined ? {} : { frameAllowance }
			};
		};
		crcCheck = (expected, candidateCrc32) => {
			const observed = hex32Digits(candidateCrc32);
			if (expected === null) return {
				status: "unavailable",
				expected_hex: null,
				observed_hex: observed,
				reason: "debuglink_crc_absent"
			};
			return {
				status: expected === observed ? "match" : "mismatch",
				expected_hex: expected,
				observed_hex: observed,
				reason: null
			};
		};
		buildIdCheck = (binary, identity) => {
			const candidateHex = identity.candidateHex;
			if (binary.status === "unknown") return {
				status: "unavailable",
				binary_hex: null,
				candidate_hex: candidateHex,
				reason: "binary_build_id_unknown"
			};
			if (binary.status === "conflict") return {
				status: "unavailable",
				binary_hex: null,
				candidate_hex: candidateHex,
				reason: "binary_build_id_conflict"
			};
			if (binary.status !== "observed" || binary.hex === null) return {
				status: "unavailable",
				binary_hex: null,
				candidate_hex: candidateHex,
				reason: "binary_build_id_absent"
			};
			const binaryHex = binary.hex;
			if (identity.notElf) return {
				status: "unavailable",
				binary_hex: binaryHex,
				candidate_hex: null,
				reason: "candidate_not_elf"
			};
			if (identity.elfMalformed) return {
				status: "unavailable",
				binary_hex: binaryHex,
				candidate_hex: null,
				reason: "candidate_elf_malformed"
			};
			if (identity.buildId.status === "unknown") return {
				status: "unavailable",
				binary_hex: binaryHex,
				candidate_hex: null,
				reason: "candidate_build_id_unknown"
			};
			if (identity.buildId.status === "conflict") return {
				status: "unavailable",
				binary_hex: binaryHex,
				candidate_hex: null,
				reason: "candidate_build_id_conflict"
			};
			if (identity.buildId.status !== "observed" || candidateHex === null) return {
				status: "unavailable",
				binary_hex: binaryHex,
				candidate_hex: null,
				reason: "candidate_build_id_absent"
			};
			return {
				status: binaryHex === candidateHex ? "match" : "mismatch",
				binary_hex: binaryHex,
				candidate_hex: candidateHex,
				reason: null
			};
		};
		verificationOf = (crc, build) => {
			const crcMismatch = crc.status === "mismatch";
			const idMismatch = build.status === "mismatch";
			if (crcMismatch || idMismatch) {
				const reason = crcMismatch && idMismatch ? "crc32_and_build_id_mismatch" : crcMismatch ? "crc32_mismatch" : "build_id_mismatch";
				return {
					status: "does_not_match",
					reason,
					crc32: crc,
					build_id: build
				};
			}
			if (crc.status === "match" || build.status === "match") return {
				status: "matches",
				reason: null,
				crc32: crc,
				build_id: build
			};
			return {
				status: "cannot_verify",
				reason: "no_comparable_identity",
				crc32: crc,
				build_id: build
			};
		};
		verifyElfDebugCandidate = (report, candidate, input, preparedImage, preparedNotes) => {
			const read = readCandidateIdentity(candidate.prefix, candidate.bytes, input, preparedImage, preparedNotes);
			const crc = crcCheck(report.debuglink.crc32_hex, candidate.crc32);
			const build = buildIdCheck(report.build_id, read.identity);
			const verification = verificationOf(crc, build);
			const limitationCodes = [...report.limitation_codes];
			const limitations = [...report.limitations];
			if (candidate.prefix.length !== candidate.bytes) {
				limitationCodes.push("candidate_prefix_only");
				limitations.push(ELF_DEBUG_LINK_CANDIDATE_PREFIX_LIMITATION);
			}
			if (read.budgetExceeded) {
				limitationCodes.push("candidate_budget_exceeded");
				limitations.push(ELF_DEBUG_LINK_CANDIDATE_BUDGET_LIMITATION);
			}
			if (read.frameAllowance !== undefined) limitations.push(`Candidate ELF section names could not be decoded because ${read.frameAllowance.failure.detail}.`);
			if (verification.status === "matches" && (crc.status === "unavailable" || build.status === "unavailable")) {
				limitationCodes.push("unavailable_check");
				limitations.push(ELF_DEBUG_LINK_UNAVAILABLE_CHECK_LIMITATION);
			}
			if (verification.status === "cannot_verify") {
				limitationCodes.push("cannot_verify");
				limitations.push(ELF_DEBUG_LINK_CANNOT_VERIFY_LIMITATION);
			}
			return {
				...report,
				candidate: {
					path: candidate.path,
					sha256: candidate.sha256,
					bytes: candidate.bytes,
					format: read.format,
					byte_order: read.byte_order,
					...read.sections
				},
				verification,
				limitation_codes: limitationCodes,
				limitations
			};
		};
		debugLinkPause = (signal) => () => yieldArtifactRead(signal);
		prepareBuildIdNotes = async (source, input, decode, signal) => {
			assertArtifactReadActive(signal);
			try {
				return ok(await readElfBuildIdsFromHandle(source, input, 256, decode));
			} catch (cause) {
				assertArtifactReadActive(signal);
				return err(cause);
			}
		};
		parseElfDebugLinkFromHandle = async (source, artifact, input, signal) => {
			const pause = debugLinkPause(signal);
			const decode = sharedElfSectionNameDecoder(pause);
			let sectionNames;
			const image = await readElfImageFromReader(source, ELF_DEBUG_LINK_OPERATION, pause, directoryBudgets(input), (request) => {
				sectionNames = request;
				return decode(request);
			});
			const noteSource = {
				size: source.size,
				prefix: source.prefix,
				readRange: (offset, length) => sectionNames?.fileOffset === offset && sectionNames.raw.length === length ? Promise.resolve(sectionNames.raw) : source.readRange(offset, length)
			};
			const notes = await prepareBuildIdNotes(noteSource, input, decode, signal);
			assertArtifactReadActive(signal);
			const sections = image.sections.filter((section) => section.format === "elf");
			const namesComplete = image.section_names_limitation === undefined && sections.every((section) => section.name !== null);
			const debugSections = groupByNonNullKey(sections, ({ name }) => DEBUG_SECTION_NAMES.find((candidate) => candidate === name) ?? null);
			const locate = (name) => locateSection(source.size, debugSections.get(name) ?? [], namesComplete);
			const debuglink = await parseDebuglink(source, locate(".gnu_debuglink"), image.byte_order === "little");
			const debugaltlink = await parseDebugaltlink(source, locate(".gnu_debugaltlink"));
			const debugdata = await parseDebugdata(source, locate(".gnu_debugdata"));
			const examinedSections = DEBUG_SECTION_NAMES.reduce((count, name) => count + (debugSections.get(name)?.length ?? 0), 0);
			const observed = observeBuildId(Buffer.alloc(0), input, notes);
			return finalizeElfDebugLinkReport(image, examinedSections, namesComplete, artifact, debuglink, debugaltlink, debugdata, observed);
		};
		verifyElfDebugCandidateCooperative = async (report, candidate, input, signal) => {
			assertArtifactReadActive(signal);
			if (candidate.prefix.length !== candidate.bytes || !hasElfMagic(candidate.prefix)) return verifyElfDebugCandidate(report, candidate, input);
			const pause = debugLinkPause(signal);
			const decode = sharedElfSectionNameDecoder(pause);
			let preparedImage;
			try {
				preparedImage = ok(await readElfImageCooperative(candidate.prefix, ELF_DEBUG_LINK_OPERATION, pause, directoryBudgets(input), decode));
			} catch (cause) {
				assertArtifactReadActive(signal);
				preparedImage = err(cause);
			}
			if (!preparedImage.ok && (preparedImage.error instanceof AnalysisError || zstandardFrameAllowanceCause(preparedImage.error) !== undefined)) return verifyElfDebugCandidate(report, candidate, input, preparedImage);
			const notes = await prepareBuildIdNotes(bufferByteSource(candidate.prefix), input, decode, signal);
			assertArtifactReadActive(signal);
			return verifyElfDebugCandidate(report, candidate, input, preparedImage, notes);
		};
		unreadableElfDebugCandidate = (report) => ({
			...report,
			candidate: null,
			verification: {
				status: "cannot_verify",
				reason: "candidate_unreadable",
				crc32: {
					status: "unavailable",
					expected_hex: report.debuglink.crc32_hex,
					observed_hex: null,
					reason: "candidate_unreadable"
				},
				build_id: {
					status: "unavailable",
					binary_hex: report.build_id.status === "observed" ? report.build_id.hex : null,
					candidate_hex: null,
					reason: "candidate_unreadable"
				}
			},
			limitation_codes: [
				...report.limitation_codes,
				"candidate_unreadable",
				"cannot_verify"
			],
			limitations: [
				...report.limitations,
				ELF_DEBUG_LINK_CANDIDATE_UNREADABLE_LIMITATION,
				ELF_DEBUG_LINK_CANNOT_VERIFY_LIMITATION
			]
		});
	})))();
}

// dist/native/elf/ElfDebugLinkProvider.js
var OPERATION, ElfDebugLinkProvider, candidateFile, verifiedCandidate, incompleteCandidateObservation, unverifiedCandidateObservation, candidatePhaseObservation, ELF_HEADER_PREFIX_BYTES, candidateUnreadable, selectedPath, elfDebugLinkFailure;
function init_ElfDebugLinkProvider() {
	return (init_ElfDebugLinkProvider = __esmMin((() => {
		init_elfArtifactInspection();
		init_parseFailureAnalysisError();
		init_parseFailure();
		init_resources();
		init_classifyProviderFailure();
		init_elfDebugLink$1();
		init_result();
		init_investigationProviders();
		init_nativeStructureBudget();
		init_ElfDebugLink();
		init_elfNoteLimitConstraint();
		init_elfReadBudgets();
		OPERATION = "inspect_elf_debug_link";
		ElfDebugLinkProvider = class {
			identity = ELF_DEBUG_LINK_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, ELF_DEBUG_LINK_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				let field = "path";
				let candidatePhase;
				let candidate;
				let crc32 = 0;
				const observedImage = {};
				try {
					return await this.#resources.run(async () => {
						field = "path";
						const image = await readElfArtifact(this.#resources, input, options, observedImage, (handle, artifact) => parseElfDebugLinkFromHandle(handle, artifact, input, options?.signal));
						if (input.candidate_path === undefined) return ok(image);
						field = "candidate_path";
						candidatePhase = {
							report: image,
							path: input.candidate_path
						};
						try {
							candidate = await streamStableArtifact(input.candidate_path, input.max_candidate_bytes ?? 0xffffffff, {
								retainBytes: (size) => size <= input.max_file_bytes ? size : ELF_HEADER_PREFIX_BYTES,
								onChunk: (chunk) => {
									crc32 = continueGnuDebuglinkCrc32(crc32, chunk);
								},
								signal: options?.signal,
								resourceScope: this.#resources
							});
						} catch (cause) {
							if (!candidateUnreadable(cause)) throw cause;
							return ok(unreadableElfDebugCandidate(image));
						}
						return ok(await verifiedCandidate(candidatePhase, candidate, crc32, input, options?.signal));
					});
				} catch (cause) {
					let retained;
					if (candidatePhase !== undefined) retained = candidatePhaseObservation(candidatePhase, cause, crc32, input, candidate);
					else if (observedImage.completed !== undefined) {
						retained = input.candidate_path === undefined ? observedImage.completed : incompleteCandidateObservation(observedImage.completed);
					}
					return err(elfDebugLinkFailure(cause, input, field, {
						retained,
						imageSnapshot: candidatePhase === undefined ? observedImage.identity : undefined
					}));
				}
			}
		};
		candidateFile = (phase, candidate, crc32) => ({
			path: phase.path,
			sha256: candidate.sha256,
			bytes: candidate.size,
			crc32,
			prefix: candidate.prefix
		});
		verifiedCandidate = (phase, candidate, crc32, input, signal) => verifyElfDebugCandidateCooperative(phase.report, candidateFile(phase, candidate, crc32), input, signal);
		incompleteCandidateObservation = (report) => ({
			...report,
			limitation_codes: [...report.limitation_codes, "candidate_read_incomplete"],
			limitations: [...report.limitations, ELF_DEBUG_LINK_CANDIDATE_INCOMPLETE_LIMITATION]
		});
		unverifiedCandidateObservation = (report, candidate) => ({
			...report,
			candidate: {
				path: candidate.path,
				sha256: candidate.sha256,
				bytes: candidate.bytes,
				format: null,
				byte_order: null,
				debug_info: "unknown",
				symtab: "unknown"
			},
			limitation_codes: [...report.limitation_codes, "candidate_comparison_incomplete"],
			limitations: [...report.limitations, ELF_DEBUG_LINK_CANDIDATE_COMPARISON_INCOMPLETE_LIMITATION]
		});
		candidatePhaseObservation = (phase, cause, crc32, input, candidate) => {
			if (candidate !== undefined) return unverifiedCandidateObservation(phase.report, candidateFile(phase, candidate, crc32));
			const completed = completedStableArtifactStream(cause);
			if (completed === undefined) return incompleteCandidateObservation(phase.report);
			const file = candidateFile(phase, completed, crc32);
			if (artifactFileCompletion(cause)?.cancellation !== undefined) return unverifiedCandidateObservation(phase.report, file);
			try {
				return verifyElfDebugCandidate(phase.report, file, input);
			} catch {
				return unverifiedCandidateObservation(phase.report, file);
			}
		};
		ELF_HEADER_PREFIX_BYTES = 64;
		candidateUnreadable = (cause) => {
			if (cause instanceof ArtifactReaderFailure) return cause.cleanup === undefined && cause.reason === "integrity";
			if (!(cause instanceof Error) || !("code" in cause)) return false;
			return cause.code === "ENOENT" || cause.code === "ENOTDIR" || cause.code === "EACCES" || cause.code === "EPERM" || cause.code === "EIO";
		};
		selectedPath = (input, field) => field === "candidate_path" ? input.candidate_path ?? input.path : input.path;
		elfDebugLinkFailure = (cause, input, field, { retained, imageSnapshot }) => {
			const path = selectedPath(input, field);
			return projectOfflineArtifactFailure(cause, {
				providerId: ELF_DEBUG_LINK_PROVIDER.id,
				operation: OPERATION,
				path,
				description: field === "candidate_path" ? "debug file candidate" : "ELF image",
				field,
				fallbackMessage: "ELF debug-link inspection failed.",
				recognise: (failure) => nativeStructureConstraint(OPERATION, failure) ?? elfNoteLimitConstraint(OPERATION, failure, input, ELF_DEBUG_LINK_READ_BUDGETS),
				fileSize: (failure) => {
					const candidate = field === "candidate_path";
					const maxCandidateBytes = input.max_candidate_bytes ?? 0xffffffff;
					return parseLimitConstraint(OPERATION, "file-size", decodeLimit("elf-debug-link", failure.message, {
						name: candidate ? "max_candidate_bytes" : "max_file_bytes",
						maximum: candidate ? maxCandidateBytes : input.max_file_bytes,
						...failure.observedBytes === undefined ? {} : { required: failure.observedBytes }
					}, { cause: failure }), {
						retryable: false,
						limit: candidate ? elfDebugCandidateBudgetLimit(maxCandidateBytes, selectedFileRequirement(failure).required_value) : elfReadBudgetLimit(ELF_DEBUG_LINK_READ_BUDGETS, "max_file_bytes", input.max_file_bytes)
					});
				}
			}, imageSnapshot, retained);
		};
	})))();
}

// dist/composition/binaryDiagnostics/elfDebugLink.js
var createElfDebugLinkService;
function init_elfDebugLink() {
	return (init_elfDebugLink = __esmMin((() => {
		init_ElfDebugLinkService();
		init_ElfDebugLinkProvider();
		createElfDebugLinkService = () => new ElfDebugLinkService(new ElfDebugLinkProvider());
	})))();
}

init_elfDebugLink();
export { createElfDebugLinkService };