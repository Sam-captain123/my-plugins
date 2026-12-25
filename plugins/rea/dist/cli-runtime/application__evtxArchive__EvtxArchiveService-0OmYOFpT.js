import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { ArtifactOperationError, init_analysisErrorCore, init_artifactOperationError, init_sha256Hex, parameterFileSizeConstraint, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { crc32 } from "node:zlib";
import { BinaryReader, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_StableArtifactFailure, init_readStableArtifact, init_resources, projectStableArtifactFailure, readStableArtifact } from "./resources-CK9M-Lve.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { classifyProviderFailure, init_classifyProviderFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { completeProviderEvidence, init_ProviderOperationExecution } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { hasEvtxHeader, init_evtxArchiveFormat } from "./artifactFormatRecognition-CWUFNz9M.js";
import { callerAnalysisParameters, init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { EVTX_ARCHIVE_CHUNK_BYTES, EVTX_ARCHIVE_MAX_DIAGNOSTICS, EVTX_ARCHIVE_OPERATION, EVTX_ARCHIVE_PROVIDER, init_evtxArchive } from "./playwrightTraceSummarySchemas-D2_hm8EB.js";
import { evtxArchiveBudgetLimit, init_evtxArchiveQuery, inspectEvtxArchiveInputSchema } from "./applicationToolContracts-Cr4DaHwf.js";

// dist/domain/evtxArchive/parseEvtxArchive.js
var CHUNK_MAGIC, EMPTY_CHUNK_SLOT, RECORD_ENDPOINTS, FILE_HEADER_BYTES, NO_HEADER_CHECKSUM, CHUNK_HEADER_BYTES, RECORD_HEADER_BYTES, RECORD_MIN_BYTES, RECORD_MAGIC, WINDOWS_EPOCH_OFFSET_MS, digest, readers, reader, readRecordId, timestamp, chunkHeaderChecksum, diagnose, readChunk, coverage, LIMITATIONS, recordPage, withIds, parseEvtxArchive;
function init_parseEvtxArchive() {
	return (init_parseEvtxArchive = __esmMin((() => {
		init_evtxArchiveFormat();
		init_binaryContainer();
		init_sha256Hex();
		init_result();
		init_evtxArchive();
		CHUNK_MAGIC = "ElfChnk\0";
		EMPTY_CHUNK_SLOT = Buffer.alloc(EVTX_ARCHIVE_CHUNK_BYTES);
		RECORD_ENDPOINTS = ["first", "last"];
		FILE_HEADER_BYTES = 128;
		NO_HEADER_CHECKSUM = 4;
		CHUNK_HEADER_BYTES = 512;
		RECORD_HEADER_BYTES = 24;
		RECORD_MIN_BYTES = RECORD_HEADER_BYTES + 4;
		RECORD_MAGIC = 10794;
		WINDOWS_EPOCH_OFFSET_MS = 116444736e5;
		digest = (prefix, ...parts) => `${prefix}_${sha256Hex(parts.join("\0"))}`;
		readers = new WeakMap();
		reader = (bytes) => {
			const cached = readers.get(bytes);
			if (cached !== undefined) return cached;
			const created = new BinaryReader(bytes, true, "evtx");
			readers.set(bytes, created);
			return created;
		};
		readRecordId = (reading, offset) => reading.word(offset, 64).toString();
		timestamp = (bytes, offset) => {
			const ticks = reader(bytes).word(offset, 64);
			if (ticks === 0n) return {
				milliseconds: null,
				iso: null
			};
			const milliseconds = Number(ticks / 10000n) - WINDOWS_EPOCH_OFFSET_MS;
			const fraction = (ticks % 10000000n).toString().padStart(7, "0");
			return {
				milliseconds,
				iso: new Date(milliseconds).toISOString().replace(/\.\d{3}Z$/u, `.${fraction}Z`)
			};
		};
		chunkHeaderChecksum = (chunk, reading) => {
			if ((reading.u32(120) & NO_HEADER_CHECKSUM) !== 0) return "not-checked";
			const prefixCrc = crc32(chunk.subarray(0, 120));
			const checksum = crc32(chunk.subarray(128, CHUNK_HEADER_BYTES), prefixCrc);
			return checksum === reading.u32(124) ? "matched" : "mismatched";
		};
		diagnose = (state, chunkNumber, ordinal, code, message) => {
			if (state.diagnostics.length >= 1e4) {
				state.diagnosticsSuppressed = true;
				return;
			}
			state.diagnostics.push({
				chunk_number: chunkNumber,
				ordinal,
				code,
				message
			});
		};
		readChunk = (chunk, chunkNumber, ordinal, state) => {
			let cursor = CHUNK_HEADER_BYTES;
			let first = null;
			let last = null;
			let firstTs = null;
			let events = 0;
			let truncation = null;
			const startOrdinal = state.records;
			let lastCursor = 0;
			const reading = reader(chunk);
			const freeSpaceOffset = reading.u32(48);
			const validOffset = freeSpaceOffset >= CHUNK_HEADER_BYTES && freeSpaceOffset <= chunk.length;
			if (!validOffset) diagnose(state, chunkNumber, startOrdinal, "invalid-chunk", `Invalid free-space offset ${freeSpaceOffset}; the record region is unknown.`);
			const recordLimit = validOffset ? freeSpaceOffset : CHUNK_HEADER_BYTES;
			const lastRecordOffset = reading.u32(44);
			const empty = lastRecordOffset === 0 && chunk.subarray(CHUNK_HEADER_BYTES, recordLimit).every((byte) => byte === 0);
			const validLast = lastRecordOffset >= CHUNK_HEADER_BYTES && lastRecordOffset + RECORD_HEADER_BYTES <= recordLimit;
			if (validOffset && !empty && !validLast) diagnose(state, chunkNumber, startOrdinal, "invalid-chunk", `Invalid last-record offset ${lastRecordOffset}; the record region is unknown.`);
			while (validLast && cursor <= lastRecordOffset) {
				if (cursor + RECORD_HEADER_BYTES > recordLimit || reading.u32(cursor) !== RECORD_MAGIC) {
					truncation = `Unexpected bytes at byte ${cursor} before the chunk's free space.`;
					break;
				}
				const size = reading.u32(cursor + 4);
				if (size < RECORD_MIN_BYTES || cursor + size > recordLimit || cursor < lastRecordOffset && cursor + size > lastRecordOffset) {
					truncation = `Record at byte ${cursor} declares ${size} bytes, inconsistent with the declared last-record or free-space offset.`;
					break;
				}
				if (reading.u32(cursor + size - 4) !== size) {
					truncation = `Record at byte ${cursor} has a trailing size that disagrees with its ${size}-byte header extent.`;
					break;
				}
				const recordOrdinal = startOrdinal + events;
				const recordIdValue = reading.word(cursor + 8, 64);
				const recordId = recordIdValue.toString();
				if (state.maxRecordId === null || recordIdValue > state.maxRecordId) state.maxRecordId = recordIdValue;
				if (recordOrdinal >= state.offset && state.events.length < state.maxRecords) {
					const written = timestamp(chunk, cursor + 16);
					state.events.push({
						event_id: digest("evtx_event", state.artifactDigest, chunkNumber, cursor),
						ordinal: recordOrdinal,
						chunk_number: chunkNumber,
						chunk_offset: cursor,
						event_record_id: recordId,
						/** Header time; the XML `SystemTime` is not decoded in this step. */
						header_timestamp_ms: written.milliseconds,
						header_timestamp: written.iso,
						record_bytes: size
					});
				}
				if (events === 0) {
					first = recordId;
					firstTs = timestamp(chunk, cursor + 16).milliseconds;
				}
				last = recordId;
				lastCursor = cursor;
				events += 1;
				cursor += size;
			}
			if (truncation !== null) diagnose(state, chunkNumber, startOrdinal + events, "truncated-record", truncation);
			const unexamined = truncation === null && validOffset && validLast && chunk.subarray(cursor, recordLimit).some((byte) => byte !== 0);
			if (unexamined) diagnose(state, chunkNumber, startOrdinal + events, "invalid-chunk", `Non-zero bytes between byte ${cursor} and the free-space offset ${recordLimit} were not inventoried; the declared last record does not reach the end of the used region.`);
			state.records += events;
			const stated = {
				first: readRecordId(reading, 24),
				last: readRecordId(reading, 32)
			};
			const observed = {
				first,
				last: truncation === null && !unexamined ? last : null
			};
			for (const endpoint of RECORD_ENDPOINTS) {
				const seen = observed[endpoint];
				if (seen !== null && stated[endpoint] !== seen) diagnose(state, chunkNumber, null, `${endpoint}-record-id-mismatch`, `Chunk at position ${chunkNumber} states its ${endpoint} record identifier is ${stated[endpoint]}, but the ${endpoint} record reads ${seen}.`);
				else if (validOffset && empty && stated[endpoint] !== "0") diagnose(state, chunkNumber, null, `${endpoint}-record-id-mismatch`, `Chunk at position ${chunkNumber} states its ${endpoint} record identifier is ${stated[endpoint]}, but the chunk contains no records.`);
			}
			const lastTs = truncation === null && !unexamined && events > 0 ? timestamp(chunk, lastCursor + 16).milliseconds : null;
			return {
				chunk_number: chunkNumber,
				ordinal,
				bytes: chunk.length,
				first_event_record_id: first,
				last_event_record_id: truncation === null && !unexamined ? last : null,
				first_timestamp_ms: firstTs,
				last_timestamp_ms: lastTs,
				events,
				checksum: chunkHeaderChecksum(chunk, reading)
			};
		};
		coverage = (complete) => ({
			scope: "record-headers",
			status: complete ? "complete-within-scope" : "partial",
			event_xml: "not-decoded",
			typed_payload_values: "not-decoded",
			templates: "not-resolved",
			record_checksums: "not-verified",
			network: "not-contacted"
		});
		LIMITATIONS = [
			"Record headers and chunk structure are inventoried; embedded event XML is not decoded in this step.",
			"Channel, provider, event ID, level and EventData values live in the XML and are therefore absent here.",
			"File and chunk header checksums are evaluated when enabled; per-record integrity and template resolution are not verified."
		];
		recordPage = (state) => {
			const end = state.offset + state.events.length;
			return {
				offset: state.offset,
				limit: state.maxRecords,
				returned: state.events.length,
				total: state.records,
				next_offset: end < state.records ? end : null
			};
		};
		withIds = (diagnostics, artifactDigest) => diagnostics.map((entry, index) => ({
			...entry,
			diagnostic_id: digest("evtx_diagnostic", artifactDigest, index, entry.code)
		}));
		parseEvtxArchive = (bytes, artifact, options) => {
			const state = {
				artifactDigest: artifact.sha256,
				events: [],
				diagnostics: [],
				offset: options.offset,
				maxRecords: options.maxRecords,
				records: 0,
				maxRecordId: null,
				diagnosticsSuppressed: false
			};
			let limitations = LIMITATIONS;
			const finish = (fileVersion = {
				major: 0,
				minor: 0,
				header_block_bytes: 0,
				chunk_count: 0,
				physical_chunk_count: 0
			}, chunks = [], page = recordPage(state), complete = false) => ok({
				archive_id: digest("evtx_archive", artifact.sha256),
				format: "evtx",
				artifact,
				file_version: fileVersion,
				chunks,
				events: state.events,
				page,
				diagnostics: withIds(state.diagnostics, artifact.sha256),
				summary: {
					chunks: chunks.length,
					events: state.records,
					diagnostics: state.diagnostics.length
				},
				source_coverage: coverage(complete),
				limitations: [...limitations]
			});
			if (!hasEvtxHeader(bytes)) {
				diagnose(state, null, null, "not-an-evtx-file", "The file does not start with the ElfFile signature.");
				return finish();
			}
			if (bytes.length < FILE_HEADER_BYTES) {
				diagnose(state, null, null, "invalid-header", "The EVTX file header is truncated before its 128-byte extent.");
				return finish();
			}
			const header = reader(bytes);
			const headerBlockBytes = header.u16(40);
			const declaredChunkCount = header.u32(42);
			if (headerBlockBytes < FILE_HEADER_BYTES) diagnose(state, null, null, "invalid-header", `The file header states a ${headerBlockBytes}-byte header block, which is smaller than its own 128-byte header.`);
			const flags = header.u32(120);
			if ((flags & NO_HEADER_CHECKSUM) === 0 && crc32(bytes.subarray(0, 120)) !== header.u32(124)) diagnose(state, null, null, "file-header-checksum-mismatch", "The file header stores a checksum that does not match its first 120 bytes.");
			if ((flags & 1) !== 0) diagnose(state, null, null, "file-header-dirty", "The file header marks the log dirty (not cleanly closed); its chunk count and tail records may be stale.");
			if ((flags & 2) !== 0) limitations = [...LIMITATIONS, "The file header marks the log full; if it wrapped, earlier records may have been overwritten and file order may not be oldest first."];
			const chunkCount = headerBlockBytes < FILE_HEADER_BYTES ? 0 : Math.max(0, Math.floor((bytes.length - headerBlockBytes) / EVTX_ARCHIVE_CHUNK_BYTES));
			const slot = (index) => {
				const start = headerBlockBytes + index * EVTX_ARCHIVE_CHUNK_BYTES;
				return bytes.subarray(start, start + EVTX_ARCHIVE_CHUNK_BYTES);
			};
			const unusedSlots = new Set();
			for (let index = declaredChunkCount; index < chunkCount; index += 1) if (slot(index).equals(EMPTY_CHUNK_SLOT)) unusedSlots.add(index);
			const usedSlotCount = chunkCount - unusedSlots.size;
			const firstChunkNumber = header.word(8, 64);
			const lastChunkNumber = header.word(16, 64);
			const spanMatches = declaredChunkCount === 0 ? firstChunkNumber === 0n && (lastChunkNumber === 18446744073709551615n || lastChunkNumber === 0n && usedSlotCount === 0) : lastChunkNumber - firstChunkNumber + 1n === BigInt(declaredChunkCount);
			if (!spanMatches) diagnose(state, null, null, "chunk-number-mismatch", `The file header states first and last chunk numbers ${firstChunkNumber} and ${lastChunkNumber}, which do not span the declared ${declaredChunkCount} chunk(s).`);
			if (headerBlockBytes < FILE_HEADER_BYTES) return finish();
			const headerDiagnostics = state.diagnostics.length;
			if (declaredChunkCount !== usedSlotCount) diagnose(state, null, null, "chunk-count-mismatch", `The file header declares ${declaredChunkCount} chunks, but ${usedSlotCount} complete chunk-sized slots are present, not counting zero-filled slots after the declared chunks.`);
			if (headerBlockBytes > bytes.length) diagnose(state, null, null, "invalid-header", `The ${headerBlockBytes}-byte header block extends beyond the file.`);
			else if ((bytes.length - headerBlockBytes) % 65536 !== 0) diagnose(state, chunkCount, null, "invalid-chunk", "The final chunk is incomplete and was not inventoried.");
			const chunks = [];
			for (let index = 0; index < chunkCount; index += 1) {
				if (unusedSlots.has(index)) continue;
				const chunk = slot(index);
				if (chunk.toString("latin1", 0, 8) !== CHUNK_MAGIC) {
					diagnose(state, index, null, "invalid-chunk", "Chunk does not start with the ElfChnk signature and was skipped.");
					continue;
				}
				const inventory = readChunk(chunk, index, index, state);
				if (inventory.checksum === "mismatched") diagnose(state, index, null, "chunk-checksum-mismatch", `Chunk at position ${index} stores a header checksum that does not match its bytes.`);
				chunks.push(inventory);
			}
			const nextRecordId = header.word(24, 64);
			if (!state.diagnosticsSuppressed && state.diagnostics.length === headerDiagnostics && state.maxRecordId !== null && nextRecordId !== state.maxRecordId + 1n) diagnose(state, null, null, "next-record-id-mismatch", `The file header states the next record identifier is ${nextRecordId}, but the highest observed record identifier is ${state.maxRecordId}.`);
			if (state.diagnosticsSuppressed) state.diagnostics.push({
				chunk_number: null,
				ordinal: null,
				code: "diagnostic-limit-reached",
				message: `More than ${EVTX_ARCHIVE_MAX_DIAGNOSTICS} diagnostics; the rest were summarised.`
			});
			const complete = state.diagnostics.length === 0 && chunks.length === usedSlotCount;
			const page = recordPage(state);
			if (page.next_offset !== null) state.diagnostics.push({
				chunk_number: null,
				ordinal: page.next_offset,
				code: "record-limit-reached",
				message: `Listed ${page.returned} of ${page.total} records at max_records=${page.limit}; repeat with offset=${page.next_offset} for the next records.`
			});
			return finish({
				major: header.u16(38),
				minor: header.u16(36),
				header_block_bytes: headerBlockBytes,
				chunk_count: declaredChunkCount,
				physical_chunk_count: chunkCount
			}, chunks, page, complete);
		};
	})))();
}

// dist/application/evtxArchive/EvtxArchiveService.js
var readFailure, readArchive, inspectEvtxArchiveEvidence;
function init_EvtxArchiveService() {
	return (init_EvtxArchiveService = __esmMin((() => {
		init_resources();
		init_analysisErrorCore();
		init_artifactOperationError();
		init_evidence();
		init_evtxArchive();
		init_evtxArchiveQuery();
		init_parseEvtxArchive();
		init_result();
		init_classifyProviderFailure();
		init_AnalysisInput();
		init_ProviderOperationExecution();
		readFailure = (failure, input) => classifyProviderFailure(failure, {
			providerId: EVTX_ARCHIVE_PROVIDER.id,
			operation: EVTX_ARCHIVE_OPERATION,
			file: {
				path: input.path,
				description: "event log",
				fileSize: (refusal, details) => parameterFileSizeConstraint(EVTX_ARCHIVE_OPERATION, refusal.message, evtxArchiveBudgetLimit("max_file_bytes", input.max_file_bytes), refusal.observedBytes, details)
			},
			unclassified: (unrecognised, details) => new ArtifactOperationError(EVTX_ARCHIVE_OPERATION, "io", undefined, "Event log read failed.", {
				...details,
				cause: unrecognised
			})
		});
		readArchive = async (input, resources, signal) => {
			try {
				const source = await resources.run(() => readStableArtifact(input.path, input.max_file_bytes, signal, undefined, resources));
				return ok(source);
			} catch (failure) {
				return err(projectStableArtifactFailure(failure, readFailure(failure, input), input.path, EVTX_ARCHIVE_PROVIDER.id, EVTX_ARCHIVE_OPERATION));
			}
		};
		inspectEvtxArchiveEvidence = async (rawInput, resources, options = {}) => {
			const admitted = parseAnalysisInput(EVTX_ARCHIVE_OPERATION, rawInput, inspectEvtxArchiveInputSchema, options.signal);
			if (!admitted.ok) return admitted;
			const callerParameters = callerAnalysisParameters(rawInput);
			const input = admitted.value;
			const source = await readArchive(input, resources, options.signal);
			if (!source.ok) return source;
			const { bytes, sha256 } = source.value;
			const artifact = {
				path: input.path,
				sha256,
				bytes: bytes.length
			};
			const result = parseEvtxArchive(bytes, artifact, {
				offset: input.offset,
				maxRecords: input.max_records
			});
			if (!result.ok) return result;
			const archive = result.value;
			const evidence = createEvidence({
				path: input.path,
				format: "file",
				sha256
			}, EVTX_ARCHIVE_PROVIDER, {
				operation: EVTX_ARCHIVE_OPERATION,
				predicateType: "rea.evtx-archive-inventory",
				parameters: callerParameters(input),
				result: archive,
				confidence: "observed",
				limitations: archive.limitations,
				locations: [{
					kind: "artifact-path",
					path: input.path
				}]
			});
			const completed = completeProviderEvidence(evidence, options.signal);
			return completed.ok ? ok({
				evidence: completed.value,
				observation: artifact
			}) : completed;
		};
	})))();
}

init_EvtxArchiveService();
export { inspectEvtxArchiveEvidence };