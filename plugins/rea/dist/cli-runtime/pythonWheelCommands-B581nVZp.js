import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { ArtifactOperationError, Budget, decodeLimit, decodeStrictUtf8, errorMessage, fixedCeilingConstraint, init_analysisErrorCore, init_artifactOperationError, init_budget, init_coverage, init_errorMessage, init_parseFailure, init_strictUtf8, joinCoverageStatus, malformedInput, unrecognizedInput } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactReaderFailure, ArtifactResourceScope, RandomAccessZipReader, ZIP_READER_OPTIONS, Zip64TailReader, accountZipMemberRegion, assertArtifactReadActive, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactOperationFailure, init_ArtifactReader, init_ArtifactResourceScope, init_RandomAccessZipReader, init_StableArtifactFailure, init_Zip64TailReader, init_ZipArtifactReader, init_boundedZipMember, init_readStableArtifact, init_resources, init_zipMemberRegion, isZipFileEntry, readBoundedZipMember, throwZipPackageFailure, translateArtifactFailure, withStableArtifactHandle, zipDirectoryRecords, zipEntryNameLimitations, zipEntryPath, zipListingCoverage, zipLocalRecord, zipMemberSize } from "./resources-CK9M-Lve.js";
import { addAbortListener } from "node:events";
import { createHash } from "node:crypto";
import { ZipReader } from "@zip.js/zip.js";
import { allKeyed, init_keyedCollection, keyedBy, uniqueKeyed } from "./keyedCollection-B8NCwTK9.js";
import { contractNamed, evidencePath, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { hasZipSignature, init_zipPackageFormat } from "./zipPackageFormat-Cm6wJOeF.js";
import { artifactFileSizeConstraintFor, init_classifyProviderFailure, init_offlineArtifactFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { deliverWithService, init_contractCommandRunners } from "./contractCommandRunners-BDMjRzE2.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { init_observedFileEvidence, observedFileEvidenceFor } from "./observedFileEvidence-BEFRzJs_.js";
import { PYTHON_WHEEL_BUDGETS, PYTHON_WHEEL_FORMAT, PYTHON_WHEEL_RECORD_ALGORITHMS, expandPythonWheelFilenameTags, init_wheel, inspectPythonWheelInputSchema, parsePythonWheelFilename, pythonWheelBudgetLimit, pythonWheelEntryRole, pythonWheelLogicalPath, pythonWheelSchema } from "./pythonWheelSummarySchema-C0hbfYu9.js";
import { PYTHON_WHEEL_TOOL_CONTRACTS, init_pythonWheelToolContracts } from "./pythonWheelToolContracts-DqFqW2hB.js";

// dist/application/python/PythonWheelService.js
var OPERATION$1, PythonWheelService, validReport;
function init_PythonWheelService() {
	return (init_PythonWheelService = __esmMin((() => {
		init_ArtifactProviderService();
		init_wheel();
		init_AnalysisInput();
		init_observedFileEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_python_wheel";
		PythonWheelService = class extends ArtifactProviderService {
			inspect(rawInput, options) {
				const selectedParameters = callerAnalysisParameters(rawInput);
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectPythonWheelInputSchema,
					outputSchema: pythonWheelSchema,
					provider: this.provider,
					invalidOutputMessage: "Python wheel provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: observedFileEvidenceFor(OPERATION$1, selectedParameters)
				}, rawInput, options);
			}
		};
		validReport = (report, input) => {
			const sources = [
				report.metadata,
				report.wheel,
				report.record
			].flatMap((member) => member === null ? [] : [member.source.bytes]);
			if (report.artifact.bytes > input.max_file_bytes || report.coverage.entries > input.max_entries || report.coverage.verified_bytes > input.max_verified_bytes || sources.some((bytes) => bytes > input.max_metadata_bytes)) return false;
			const states = Object.values(report.record_states).reduce((total, count) => total + count, 0);
			return report.coverage.entries === report.contents.length && states === report.contents.length;
		};
	})))();
}

// dist/python/PythonWheelProviderIdentity.js
var PYTHON_WHEEL_PROVIDER_IDENTITY;
function init_PythonWheelProviderIdentity() {
	return (init_PythonWheelProviderIdentity = __esmMin((() => {
		PYTHON_WHEEL_PROVIDER_IDENTITY = {
			id: "rea-python-wheel",
			name: "REA Python wheel reader",
			version: "1"
		};
	})))();
}

// dist/domain/python/wheelMetadataText.js
/**
* Split CSV text into rows as Python's `csv.reader` does with its default
* dialect, which is what installers read RECORD with. A quote opens a quoted
* field only at the start of a field; elsewhere it is an ordinary character.
* Inside a quoted field `""` is one quote. Each row yields its first three
* fields and its field count, so a row of many fields is not retained.
*/
function* csvRows(text) {
	let fields = [];
	let count = 0;
	let field = "";
	let quoted = false;
	let fieldStarted = false;
	let rowStarted = false;
	const endField = () => {
		if (count < RECORD_FIELDS) fields.push(field);
		count += 1;
		field = "";
		fieldStarted = false;
	};
	for (let index = 0; index < text.length; index += 1) {
		const char = text[index];
		if (quoted) {
			if (char !== "\"") field += char;
			else if (text[index + 1] === "\"") {
				field += "\"";
				index += 1;
			} else quoted = false;
			continue;
		}
		if (char === "\n" || char === "\r") {
			if (char === "\r" && text[index + 1] === "\n") index += 1;
			if (rowStarted) {
				endField();
				yield {
					fields,
					count
				};
			}
			fields = [];
			count = 0;
			rowStarted = false;
			continue;
		}
		rowStarted = true;
		if (char === ",") endField();
		else if (char === "\"" && !fieldStarted) {
			quoted = true;
			fieldStarted = true;
		} else {
			field += char;
			fieldStarted = true;
		}
	}
	if (rowStarted) {
		endField();
		yield {
			fields,
			count
		};
	}
}
/**
* Read RECORD rows one at a time, so a caller accounts for each row it keeps
* before the next is built. A row needs exactly three fields and a nonempty
* path; a hash field that is neither empty nor `algorithm=digest` is also
* malformed. A malformed row yields undefined.
*/
function* pythonWheelRecordRows(text) {
	for (const { fields, count } of csvRows(text)) {
		const [path, hash, size] = fields;
		const equals = hash?.indexOf("=") ?? -1;
		if (count !== RECORD_FIELDS || path === undefined || path === "" || hash === undefined || size === undefined || hash !== "" && (equals <= 0 || equals === hash.length - 1)) {
			yield undefined;
			continue;
		}
		yield {
			path,
			algorithm: hash === "" ? null : hash.slice(0, equals).toLowerCase(),
			digest: hash === "" ? null : hash.slice(equals + 1).replace(/=+$/u, ""),
			size: /^\d{1,15}$/u.test(size) ? Number(size) : null
		};
	}
}
var parsePythonWheelHeaders, pythonWheelHeaderValue, pythonWheelHeaderValues, parsePythonWheelEntryPoints, RECORD_FIELDS;
function init_wheelMetadataText() {
	return (init_wheelMetadataText = __esmMin((() => {
		init_keyedCollection();
		parsePythonWheelHeaders = (text) => {
			const folded = [];
			let unparsedLines = 0;
			for (const line of text.split(/\r\n|\r|\n/u)) {
				if (line === "") break;
				const last = folded.at(-1);
				if (line.startsWith(" ") || line.startsWith("	")) {
					if (last === undefined) unparsedLines += 1;
					else last.lines.push(line.trim());
					continue;
				}
				const colon = line.indexOf(":");
				const name = colon === -1 ? "" : line.slice(0, colon);
				if (!/^[\x21-\x39\x3b-\x7e]+$/u.test(name)) {
					unparsedLines += 1;
					continue;
				}
				folded.push({
					name: name.toLowerCase(),
					lines: [line.slice(colon + 1).trim()]
				});
			}
			const fields = folded.map(({ name, lines }) => ({
				name,
				value: lines.join("\n").trim()
			}));
			return {
				fields: keyedBy(fields, ({ name }) => name),
				unparsedLines
			};
		};
		pythonWheelHeaderValue = (fields, name, repeated) => {
			const selected = uniqueKeyed(fields, name);
			if (!selected.ok) {
				repeated.push(name);
				return null;
			}
			return selected.value === undefined || selected.value.value === "" ? null : selected.value.value;
		};
		pythonWheelHeaderValues = (fields, name) => allKeyed(fields, name).flatMap(({ value }) => value === "" ? [] : [value]);
		parsePythonWheelEntryPoints = (text) => {
			const entries = [];
			let unparsedLines = 0;
			let group;
			for (const raw of text.split(/\r\n|\r|\n/u)) {
				const line = raw.trim();
				if (line === "" || line.startsWith("#") || line.startsWith(";")) continue;
				if (line.startsWith("[")) {
					const name = line.endsWith("]") ? line.slice(1, -1).trim() : "";
					group = name === "" ? undefined : name;
					if (group === undefined) unparsedLines += 1;
					continue;
				}
				const equals = line.indexOf("=");
				const name = equals === -1 ? "" : line.slice(0, equals).trim();
				if (group === undefined || name === "") {
					unparsedLines += 1;
					continue;
				}
				entries.push({
					group,
					name,
					value: line.slice(equals + 1).trim()
				});
			}
			return {
				entries,
				unparsedLines
			};
		};
		RECORD_FIELDS = 3;
	})))();
}

// dist/python/PythonWheelParser.js
var WHEEL_LIMITATIONS, BASE_LIMITATIONS, wrapZipFailure, RECORD_STATE_COUNTS, isRecordAlgorithm, hashMember, parsePythonWheel;
function init_PythonWheelParser() {
	return (init_PythonWheelParser = __esmMin((() => {
		init_budget();
		init_coverage();
		init_parseFailure();
		init_wheel();
		init_wheelMetadataText();
		init_strictUtf8();
		init_zipMemberRegion();
		init_zipPackageFormat();
		init_resources();
		WHEEL_LIMITATIONS = {
			memberRoles: "Member roles are derived from path names in the ZIP; what an installer places or an interpreter loads is not observed.",
			recordMeaning: "A verified member matches the digest this wheel's own RECORD declares; that does not establish who built the wheel or that it matches a file published by an index.",
			notAWheelName: "The selected file name is not a wheel file name ({distribution}-{version}(-{build})?-{python}-{abi}-{platform}.whl); name components were not read.",
			noDistInfo: "No .dist-info directory is present; wheel metadata was not decoded.",
			ambiguousDistInfo: (directories) => `More than one .dist-info directory is present (${directories.map((name) => JSON.stringify(name)).join(", ")}); wheel metadata was not decoded.`,
			missingMember: (path) => `${JSON.stringify(path)} is not present.`,
			duplicateMember: (path) => `More than one ZIP member is named ${JSON.stringify(path)}; it was not decoded.`,
			encryptedMember: (path) => `${JSON.stringify(path)} is encrypted and was not extracted.`,
			notUtf8: (path) => `${JSON.stringify(path)} is not valid UTF-8 text; it was not decoded.`,
			repeatedFields: (path, names) => `${JSON.stringify(path)} declares single-use field(s) ${names.join(", ")} more than once; each was left unread.`,
			unparsedLines: (path, count) => `${String(count)} line(s) of ${JSON.stringify(path)} are not in the expected form and were omitted.`,
			malformedRecordRows: (count) => `${String(count)} RECORD row(s) do not have a path, an empty or algorithm=digest hash, and a size; they were omitted.`,
			duplicateRecordRows: (count) => `${String(count)} RECORD row(s) repeat an earlier row's path; each member was compared with the first row for its path.`,
			rowsWithoutMemberOmitted: (omitted, kept) => `${String(omitted)} further RECORD row(s) name no member; rows_without_member lists the first ${String(kept)}, bounded by max_entries.`,
			duplicatePath: (path) => `More than one ZIP member has the logical path ${JSON.stringify(path)}; each was compared with the RECORD row for that path.`,
			tagMismatch: "The compatibility tags in the file name differ from the Tag fields in WHEEL.",
			noRecord: "RECORD was not decoded, so no member was compared with a recorded digest.",
			verificationSkipped: "max_verified_bytes is 0, so no member was hashed against RECORD.",
			verificationStopped: (members, budget) => `${String(members)} member(s) were not hashed because the ${String(budget)}-byte max_verified_bytes budget was exhausted; raise max_verified_bytes to verify them.`,
			unsizedMembers: (members) => `${String(members)} member(s) declare no usable uncompressed size and were not hashed.`,
			encryptedMembers: (members) => `${String(members)} encrypted member(s) were not extracted or hashed.`,
			signatures: (members) => `RECORD signature member(s) ${members.map((name) => JSON.stringify(name)).join(", ")} are present and were not verified.`
		};
		BASE_LIMITATIONS = [
			"This workflow reads the wheel ZIP and its .dist-info metadata without installing, importing, or executing the package, resolving dependencies, or contacting an index.",
			"Metadata fields, requirements and entry points are recorded as declared; they do not establish runtime behavior or package safety.",
			WHEEL_LIMITATIONS.memberRoles,
			WHEEL_LIMITATIONS.recordMeaning,
			"Directory ZIP markers are omitted from contents; only file members are listed."
		];
		wrapZipFailure = (cause, compressionMethod) => throwZipPackageFailure(cause, PYTHON_WHEEL_FORMAT, "Python wheel", compressionMethod);
		RECORD_STATE_COUNTS = {
			verified: "verified",
			"hash-mismatch": "hash_mismatch",
			"size-mismatch": "size_mismatch",
			"no-hash": "no_hash",
			"unsupported-algorithm": "unsupported_algorithm",
			"not-listed": "not_listed",
			"record-signature": "record_signature",
			"not-verified": "not_verified"
		};
		isRecordAlgorithm = (algorithm) => PYTHON_WHEEL_RECORD_ALGORITHMS.includes(algorithm);
		hashMember = async (member, algorithm, declared, signal, zipSignal) => {
			const hash = createHash(algorithm);
			let bytes = 0;
			let refusal;
			const writable = new WritableStream({ write: (chunk) => {
				try {
					assertArtifactReadActive(signal);
					bytes += chunk.length;
					if (bytes > declared) throw malformedInput(PYTHON_WHEEL_FORMAT, `ZIP member ${JSON.stringify(member.path)} expands beyond its declared ${String(declared)}-byte size.`);
					hash.update(chunk);
				} catch (cause) {
					refusal ??= { cause };
					throw cause;
				}
			} });
			try {
				await member.entry.getData(writable, {
					checkSignature: true,
					...zipSignal === undefined ? {} : { signal: zipSignal }
				});
			} catch (cause) {
				if (refusal !== undefined) throw refusal.cause;
				return wrapZipFailure(cause, member.entry.compressionMethod);
			}
			return {
				digest: hash.digest("base64url"),
				bytes
			};
		};
		parsePythonWheel = async (source, artifact, input, signal) => {
			if (source.size !== artifact.bytes) throw malformedInput(PYTHON_WHEEL_FORMAT, "Selected artifact length disagrees with the retained bytes.");
			if (!hasZipSignature(source.prefix)) throw unrecognizedInput(PYTHON_WHEEL_FORMAT, "Selected file is not a ZIP archive (Python wheel).");
			const reader = new ZipReader(new Zip64TailReader(new RandomAccessZipReader(source, artifact.path)), ZIP_READER_OPTIONS);
			const limitations = [...BASE_LIMITATIONS];
			const zipAbort = signal === undefined ? undefined : new AbortController();
			const zipSignal = zipAbort?.signal;
			const onAbort = () => zipAbort?.abort(new ArtifactReaderFailure("cancelled", "Artifact read cancelled", { cause: signal?.reason }));
			const subscription = signal && addAbortListener(signal, onAbort);
			try {
				assertArtifactReadActive(signal);
				const entries = [];
				try {
					for await (const { entry, declaredEntries } of zipDirectoryRecords(reader)) {
						assertArtifactReadActive(signal);
						if (entries.length >= input.max_entries) throw decodeLimit(PYTHON_WHEEL_FORMAT, `Python wheel ZIP declares ${String(declaredEntries)} entries, above the ${String(input.max_entries)}-entry budget.`, {
							name: "max_entries",
							maximum: input.max_entries,
							required: declaredEntries
						});
						entries.push(entry);
					}
				} catch (cause) {
					return wrapZipFailure(cause);
				}
				assertArtifactReadActive(signal);
				const directoryOffset = reader.directoryOffset;
				const listing = zipListingCoverage(directoryOffset === undefined ? undefined : await accountZipMemberRegion(entries.map(zipLocalRecord), directoryOffset, (at, length) => source.readRange(at, length)));
				limitations.push(...listing.limitations);
				const files = [];
				const contents = [];
				const membersByPath = new Map();
				const recordNames = new Set();
				for (const entry of entries) {
					if (!isZipFileEntry(entry)) continue;
					const sourceName = zipEntryPath(entry);
					const path = pythonWheelLogicalPath(sourceName);
					if (path === "") continue;
					for (const limitation of zipEntryNameLimitations(entry)) limitations.push(`ZIP member ${JSON.stringify(sourceName)}: ${limitation}`);
					const member = {
						entry,
						name: sourceName,
						path,
						index: contents.length
					};
					files.push(member);
					recordNames.add(sourceName).add(path);
					const sharing = membersByPath.get(path);
					if (sharing === undefined) membersByPath.set(path, [member]);
					else sharing.push(member);
					contents.push({
						name: sourceName,
						path,
						uncompressed_size: zipMemberSize(entry.uncompressedSize),
						compressed_size: zipMemberSize(entry.compressedSize),
						role: pythonWheelEntryRole(path),
						encrypted: entry.encrypted === true,
						record: "not-verified"
					});
				}
				const filename = parsePythonWheelFilename(artifact.path) ?? null;
				if (filename === null) limitations.push(WHEEL_LIMITATIONS.notAWheelName);
				const distInfoDirectories = [...new Set(files.flatMap(({ path }) => {
					const slash = path.indexOf("/");
					const head = slash === -1 ? "" : path.slice(0, slash);
					return head.endsWith(".dist-info") ? [head] : [];
				}))];
				const distInfo = distInfoDirectories.length === 1 ? distInfoDirectories[0] : null;
				if (distInfoDirectories.length === 0) limitations.push(WHEEL_LIMITATIONS.noDistInfo);
				else if (distInfo === null) limitations.push(WHEEL_LIMITATIONS.ambiguousDistInfo(distInfoDirectories));
				let examinedMetadataBytes = 0;
				/** Read one .dist-info text member; every reason it is absent is recorded. */
				const readText = async (name, required) => {
					if (distInfo === null) return undefined;
					const path = `${distInfo}/${name}`;
					const members = membersByPath.get(path);
					if (members === undefined) {
						if (required) limitations.push(WHEEL_LIMITATIONS.missingMember(path));
						return undefined;
					}
					const member = members.length === 1 ? members[0] : undefined;
					if (member === undefined) {
						limitations.push(WHEEL_LIMITATIONS.duplicateMember(path));
						return undefined;
					}
					if (member.entry.encrypted) {
						limitations.push(WHEEL_LIMITATIONS.encryptedMember(path));
						return undefined;
					}
					const maximum = input.max_metadata_bytes;
					let bytes;
					try {
						bytes = await readBoundedZipMember(member.entry, zipSignal, maximum, (requiredBytes) => decodeLimit(PYTHON_WHEEL_FORMAT, `${JSON.stringify(path)} exceeds the ${String(maximum)}-byte budget.`, {
							name: "max_metadata_bytes",
							maximum,
							...requiredBytes === undefined ? {} : { required: requiredBytes }
						}));
					} catch (cause) {
						return wrapZipFailure(cause, member.entry.compressionMethod);
					}
					examinedMetadataBytes += bytes.length;
					try {
						return {
							path,
							bytes: bytes.length,
							text: decodeStrictUtf8(bytes, "strip-signature")
						};
					} catch {
						limitations.push(WHEEL_LIMITATIONS.notUtf8(path));
						return {
							path,
							bytes: bytes.length,
							text: undefined
						};
					}
				};
				const noteUnparsed = (path, count) => {
					if (count > 0) limitations.push(WHEEL_LIMITATIONS.unparsedLines(path, count));
				};
				const noteRepeated = (path, names) => {
					if (names.length > 0) limitations.push(WHEEL_LIMITATIONS.repeatedFields(path, names));
				};
				let metadata = null;
				const metadataText = await readText("METADATA", true);
				if (metadataText?.text !== undefined) {
					const { fields, unparsedLines } = parsePythonWheelHeaders(metadataText.text);
					noteUnparsed(metadataText.path, unparsedLines);
					const repeated = [];
					const single = (name) => pythonWheelHeaderValue(fields, name, repeated);
					metadata = {
						source: {
							path: metadataText.path,
							bytes: metadataText.bytes
						},
						metadata_version: single("metadata-version"),
						name: single("name"),
						version: single("version"),
						summary: single("summary"),
						requires_python: single("requires-python"),
						license: single("license"),
						license_expression: single("license-expression"),
						requires_dist: pythonWheelHeaderValues(fields, "requires-dist"),
						provides_extra: pythonWheelHeaderValues(fields, "provides-extra")
					};
					noteRepeated(metadataText.path, repeated);
				}
				let wheel = null;
				const wheelText = await readText("WHEEL", true);
				if (wheelText?.text !== undefined) {
					const { fields, unparsedLines } = parsePythonWheelHeaders(wheelText.text);
					noteUnparsed(wheelText.path, unparsedLines);
					const repeated = [];
					const single = (name) => pythonWheelHeaderValue(fields, name, repeated);
					const purelib = single("root-is-purelib")?.toLowerCase();
					wheel = {
						source: {
							path: wheelText.path,
							bytes: wheelText.bytes
						},
						wheel_version: single("wheel-version"),
						generator: single("generator"),
						root_is_purelib: purelib === "true" ? true : purelib === "false" ? false : null,
						build: single("build"),
						tags: pythonWheelHeaderValues(fields, "tag")
					};
					noteRepeated(wheelText.path, repeated);
					if (filename !== null && wheel.tags.length > 0) {
						const named = new Set(expandPythonWheelFilenameTags(filename));
						const declared = new Set(wheel.tags);
						if (named.size !== declared.size || [...named].some((tag) => !declared.has(tag))) limitations.push(WHEEL_LIMITATIONS.tagMismatch);
					}
				}
				let entryPoints = [];
				const entryPointsText = await readText("entry_points.txt", false);
				if (entryPointsText?.text !== undefined) {
					const { entries: declared, unparsedLines } = parsePythonWheelEntryPoints(entryPointsText.text);
					noteUnparsed(entryPointsText.path, unparsedLines);
					entryPoints = declared;
				}
				const signatureMembers = distInfo === null ? [] : ["RECORD.jws", "RECORD.p7s"].map((name) => `${distInfo}/${name}`).filter((path) => membersByPath.has(path));
				if (signatureMembers.length > 0) limitations.push(WHEEL_LIMITATIONS.signatures(signatureMembers));
				let record = null;
				let recordRows;
				const recordText = await readText("RECORD", true);
				if (recordText?.text !== undefined) {
					const firstRows = new Map();
					const withoutMember = new Set();
					let rows = 0;
					let malformedRows = 0;
					let repeatedRows = 0;
					let withoutMemberOmitted = 0;
					for (const row of pythonWheelRecordRows(recordText.text)) {
						if (row === undefined) {
							malformedRows += 1;
							continue;
						}
						rows += 1;
						if (firstRows.has(row.path)) repeatedRows += 1;
						else if (recordNames.has(row.path)) firstRows.set(row.path, row);
						else if (withoutMember.has(row.path)) repeatedRows += 1;
						else if (withoutMember.size < input.max_entries) withoutMember.add(row.path);
						else withoutMemberOmitted += 1;
					}
					if (malformedRows > 0) limitations.push(WHEEL_LIMITATIONS.malformedRecordRows(malformedRows));
					if (repeatedRows > 0) limitations.push(WHEEL_LIMITATIONS.duplicateRecordRows(repeatedRows));
					if (withoutMemberOmitted > 0) limitations.push(WHEEL_LIMITATIONS.rowsWithoutMemberOmitted(withoutMemberOmitted, withoutMember.size));
					recordRows = firstRows;
					record = {
						source: {
							path: recordText.path,
							bytes: recordText.bytes
						},
						rows,
						rows_without_member: [...withoutMember],
						rows_without_member_omitted: withoutMemberOmitted,
						signature_members: signatureMembers
					};
				} else limitations.push(WHEEL_LIMITATIONS.noRecord);
				const budget = new Budget(input.max_verified_bytes);
				let stoppedByBudget = 0;
				let unsized = 0;
				let encrypted = 0;
				const recordState = async (member) => {
					if (recordRows === undefined) return "not-verified";
					const row = recordRows.get(member.name) ?? recordRows.get(member.path);
					if (row === undefined) return signatureMembers.includes(member.path) ? "record-signature" : "not-listed";
					if (row.algorithm === null || row.digest === null) return "no-hash";
					if (!isRecordAlgorithm(row.algorithm)) return "unsupported-algorithm";
					if (member.entry.encrypted) {
						encrypted += 1;
						return "not-verified";
					}
					const declared = zipMemberSize(member.entry.uncompressedSize);
					if (declared === null) {
						unsized += 1;
						return "not-verified";
					}
					if (row.size !== null && row.size !== declared) return "size-mismatch";
					if (input.max_verified_bytes === 0) return "not-verified";
					if (!budget.tryCharge(declared)) {
						stoppedByBudget += 1;
						return "not-verified";
					}
					const hashed = await hashMember(member, row.algorithm, declared, signal, zipSignal);
					if (row.size !== null && row.size !== hashed.bytes) return "size-mismatch";
					return hashed.digest === row.digest ? "verified" : "hash-mismatch";
				};
				const recordStates = {
					verified: 0,
					hash_mismatch: 0,
					size_mismatch: 0,
					no_hash: 0,
					unsupported_algorithm: 0,
					not_listed: 0,
					record_signature: 0,
					not_verified: 0
				};
				for (const member of files) {
					const state = await recordState(member);
					contents[member.index].record = state;
					recordStates[RECORD_STATE_COUNTS[state]] += 1;
				}
				for (const [path, members] of membersByPath) if (members.length > 1 && members.some(({ name }) => recordRows?.has(name) === true || recordRows?.has(path))) limitations.push(WHEEL_LIMITATIONS.duplicatePath(path));
				const skipped = recordRows !== undefined && input.max_verified_bytes === 0;
				if (skipped) limitations.push(WHEEL_LIMITATIONS.verificationSkipped);
				if (stoppedByBudget > 0) limitations.push(WHEEL_LIMITATIONS.verificationStopped(stoppedByBudget, input.max_verified_bytes));
				if (unsized > 0) limitations.push(WHEEL_LIMITATIONS.unsizedMembers(unsized));
				if (encrypted > 0) limitations.push(WHEEL_LIMITATIONS.encryptedMembers(encrypted));
				const unhashed = skipped || stoppedByBudget > 0 || unsized > 0 || encrypted > 0;
				const topLevel = [...new Set(files.flatMap(({ path }) => {
					const slash = path.indexOf("/");
					const head = slash === -1 ? path : path.slice(0, slash);
					return slash !== -1 && (head.endsWith(".dist-info") || head.endsWith(".data")) ? [] : [head];
				}))];
				return {
					artifact: {
						path: artifact.path,
						sha256: artifact.sha256,
						bytes: artifact.bytes
					},
					filename,
					dist_info: distInfo,
					metadata,
					wheel,
					entry_points: entryPoints,
					record,
					record_states: recordStates,
					top_level: topLevel,
					contents,
					coverage: {
						status: unhashed ? joinCoverageStatus([listing.status, "partial"]) : listing.status,
						entries: contents.length,
						examined_metadata_bytes: examinedMetadataBytes,
						verified_bytes: budget.used
					},
					limitations
				};
			} finally {
				subscription?.[Symbol.dispose]();
				await reader.close().catch(() => undefined);
			}
		};
	})))();
}

// dist/python/PythonWheelProvider.js
var OPERATION, wheelFailure, PythonWheelProvider;
function init_PythonWheelProvider() {
	return (init_PythonWheelProvider = __esmMin((() => {
		init_PythonWheelProviderIdentity();
		init_resources();
		init_parseFailureAnalysisError();
		init_analysisErrorCore();
		init_artifactOperationError();
		init_wheel();
		init_result();
		init_errorMessage();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		init_PythonWheelParser();
		OPERATION = "inspect_python_wheel";
		wheelFailure = (cause, input, identity) => {
			return projectOfflineArtifactFailure(cause, {
				providerId: PYTHON_WHEEL_PROVIDER_IDENTITY.id,
				operation: OPERATION,
				path: input.path,
				description: "Python wheel",
				recognise: (failure, origin) => {
					if (isParseLimit(failure, "python-wheel")) {
						const parameter = Object.keys(PYTHON_WHEEL_BUDGETS).find((name) => name === failure.failure.limit.name);
						return parseLimitConstraint(OPERATION, failure.failure.limit.name === "max_entries" ? "capacity" : "memory", failure, {
							path: input.path,
							retryable: false,
							...parameter === undefined ? { limit: undefined } : { limit: pythonWheelBudgetLimit(parameter, failure.failure.limit.maximum, failure.failure.limit.required) }
						});
					}
					if (origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure) {
						if (failure.reason === "limit" && failure.fixedAllowance !== undefined) return fixedCeilingConstraint(OPERATION, failure.boundary ?? "memory", failure.message, failure.fixedAllowance, { cause: failure });
						if (failure.reason === "limit" && failure.boundary === "file-size") return undefined;
						if (failure.reason !== "path" && failure.reason !== "integrity" && failure.reason !== "cancelled") return translateArtifactFailure(OPERATION, input.path, failure);
					}
					return undefined;
				},
				fileSize: artifactFileSizeConstraintFor(OPERATION, PYTHON_WHEEL_FORMAT, () => pythonWheelBudgetLimit("max_file_bytes", input.max_file_bytes)),
				unclassified: (failure) => new ArtifactOperationError(OPERATION, "io", undefined, errorMessage(failure), { cause: failure })
			}, identity);
		};
		PythonWheelProvider = class {
			identity = PYTHON_WHEEL_PROVIDER_IDENTITY;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, PYTHON_WHEEL_PROVIDER_IDENTITY, OPERATION);
			}
			async inspect(input, options) {
				let identity;
				try {
					return await this.#resources.run(async () => withStableArtifactHandle(input.path, input.max_file_bytes, {
						retainBytes: () => 4,
						signal: options?.signal,
						resourceScope: this.#resources,
						onIdentity: (verified) => {
							identity = verified;
						}
					}, async ({ prefix, size, sha256, readRange }) => ok(await parsePythonWheel({
						prefix,
						size,
						readRange
					}, {
						path: input.path,
						sha256,
						bytes: size
					}, input, options?.signal))));
				} catch (cause) {
					return err(wheelFailure(cause, input, identity));
				}
			}
		};
	})))();
}

// dist/composition/pythonWheel.js
var createPythonWheelService;
function init_pythonWheel() {
	return (init_pythonWheel = __esmMin((() => {
		init_PythonWheelService();
		init_PythonWheelProvider();
		createPythonWheelService = () => {
			const provider = new PythonWheelProvider();
			return new PythonWheelService(provider);
		};
	})))();
}

// dist/cli/pythonWheelCommands.js
var pythonWheelCommands_exports = /* @__PURE__ */ __exportAll({ registerPythonWheelCommands: () => registerPythonWheelCommands });
var registerPythonWheelCommands;
function init_pythonWheelCommands() {
	return (init_pythonWheelCommands = __esmMin((() => {
		init_pythonWheel();
		init_pythonWheelToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerPythonWheelCommands = (cli, logger) => {
			registerContractCommand(cli, logger, contractNamed(PYTHON_WHEEL_TOOL_CONTRACTS, "inspect_python_wheel"), evidencePath("Inspect Python wheel metadata, tags, entry points and RECORD digests without installing or network", "Local Python wheel (.whl)"), deliverWithService(createPythonWheelService, "rea-python-wheel"));
		};
	})))();
}

export { init_pythonWheelCommands, pythonWheelCommands_exports };