import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisResourceConstraintError, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { createHash } from "node:crypto";
import { BinaryReader, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { ArtifactReaderFailure, ArtifactResourceScope, assertArtifactReadActive, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactReader, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources, yieldArtifactRead } from "./resources-CK9M-Lve.js";
import { allKeyed, firstKeyed, init_keyedCollection, keyedBy } from "./keyedCollection-B8NCwTK9.js";
import { elfArchitecture, init_elfFixedHeader } from "./elfFixedHeader-BzaHd_aX.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { KERNEL_MODULE_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { init_nativeStructureBudget, nativeStructureConstraint } from "./nativeStructureBudget-KP1zkyME.js";
import { elfObjectTypeName, elfReadBudgetLimit, init_elfNotes, init_elfReadBudgets } from "./peResources-uBUMet7x.js";
import { KERNEL_MODULE_READ_BUDGETS, MAX_KERNEL_MODULE_RAW_BYTES, MODULE_SIGNATURE_MAGIC, init_kernelModule as init_kernelModule$1, inspectKernelModuleInputSchema, kernelModuleModinfoLimit, kernelModuleSchema } from "./binaryDiagnosticsToolContracts-DHY5exyd.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { elfSectionFitsFile, elfSectionLocation, init_elfImage, readElfImageFromReader } from "./elfImage-CrjAbJ7-.js";
import { artifactRangeLocation, init_artifactRange, insideArtifact } from "./artifactRange-Ro2Btpjf.js";
import { init_observedFileEvidence, observedFileEvidence } from "./observedFileEvidence-BEFRzJs_.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { init_elfArtifactInspection, inspectElfArtifact } from "./elfArtifactInspection-BMcknDR-.js";
import { init_KernelCompressionCodec, kernelCompressionCodecAt } from "./KernelCompressionCodec-BW6uSgLB.js";

// dist/application/binaryDiagnostics/KernelModuleService.js
var OPERATION$1, KernelModuleService, rangesOf, sectionStatusConsistent, entrySectionConsistent, modinfoConsistent, versionsConsistent, signatureConsistent, sizedConsistent, insideRange, rawHexMatches, boundedTextEntryConsistent, ksymtabStringsConsistent, kcrctabConsistent, extendedSectionMetaConsistent, extendedVersionsConsistent, metadataAbsent, validReport;
function init_KernelModuleService() {
	return (init_KernelModuleService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_artifactRange();
		init_observedFileEvidence();
		init_elfNotes();
		init_kernelModule$1();
		init_elfFixedHeader();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_kernel_module";
		KernelModuleService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectKernelModuleInputSchema,
					outputSchema: kernelModuleSchema,
					provider: this.provider,
					retainCompletedReport: true,
					invalidOutputMessage: "Kernel module provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: (value, identity, parameters) => {
						const architecture = value.machine === null ? undefined : elfArchitecture(value.machine);
						return observedFileEvidence(value, identity, OPERATION$1, parameters, rangesOf(value).map(artifactRangeLocation), {
							format: value.applicability === "unsupported" ? "file" : "elf",
							...architecture === undefined ? {} : { architecture }
						});
					}
				}, rawInput, options);
			}
		};
		rangesOf = (report) => {
			const found = [];
			const add = (range) => {
				if (range !== null && range !== undefined) found.push(range);
			};
			add(report.modinfo?.location);
			for (const entry of report.modinfo?.entries ?? []) add(entry.location);
			add(report.versions?.location);
			for (const entry of report.versions?.entries ?? []) add(entry.location);
			add(report.extended_versions?.names_section.location);
			add(report.extended_versions?.crcs_section.location);
			for (const entry of report.extended_versions?.entries ?? []) {
				add(entry.crc_location);
				add(entry.name_location);
			}
			add(report.this_module?.location);
			add(report.init_text?.location);
			add(report.exit_text?.location);
			for (const section of report.ksymtab?.sections ?? []) add(section.location);
			add(report.ksymtab?.strings?.location);
			for (const entry of report.ksymtab?.strings?.entries ?? []) add(entry.location);
			add(report.ksymtab?.kcrctab?.location);
			for (const entry of report.ksymtab?.kcrctab?.entries ?? []) add(entry.location);
			add(report.ksymtab?.kcrctab_gpl?.location);
			for (const entry of report.ksymtab?.kcrctab_gpl?.entries ?? []) add(entry.location);
			add(report.signature?.magic);
			add(report.signature?.info?.location);
			add(report.signature?.pkcs7?.location);
			return found;
		};
		sectionStatusConsistent = (status, reason, entries) => status === "malformed" || status === "unsupported" ? reason !== null && entries.length === 0 : reason === null && (status === "present" || entries.length === 0);
		entrySectionConsistent = ({ status, reason, location, sha256, entries }) => {
			if (!sectionStatusConsistent(status, reason, entries)) return false;
			if (status === "malformed" || status === "unsupported") return true;
			return status === "present" ? location !== null && sha256 !== null : location === null && sha256 === null;
		};
		modinfoConsistent = (modinfo, input) => {
			if (!entrySectionConsistent(modinfo)) return false;
			return modinfo.entries.every((entry, index) => {
				if (entry.index !== index) return false;
				if (new Set(entry.omitted_fields).size !== entry.omitted_fields.length) return false;
				for (const field of ["key", "value"]) {
					const text = entry[field];
					if (entry.omitted_fields.includes(field) && text !== null) return false;
					const maximum = field === "key" ? input.max_modinfo_key_bytes : input.max_modinfo_value_bytes;
					if (text !== null && text.length > maximum) return false;
				}
				if (!rawHexMatches(entry.location, entry.raw_hex)) return false;
				if (entry.status === "observed") return entry.reason === null && (entry.key !== null || entry.omitted_fields.includes("key")) && (entry.value !== null || entry.omitted_fields.includes("value"));
				return entry.reason !== null;
			});
		};
		versionsConsistent = (versions) => {
			if (versions.layout === null || versions.entry_bytes !== 64) return false;
			if (!entrySectionConsistent(versions)) return false;
			const width = versions.layout === "elf64_unsigned_long_name56" ? 16 : 8;
			return versions.entries.every((entry, index) => {
				if (entry.index !== index || entry.crc_hex.length !== width) return false;
				if (entry.location.bytes !== 64) return false;
				if (entry.status === "observed") return entry.reason === null && entry.name !== null;
				return entry.reason !== null && entry.name === null;
			});
		};
		signatureConsistent = (signature, fileBytes) => {
			if (signature.status === "absent") return signature.reason === null && signature.magic === null && signature.info === null && signature.pkcs7 === null;
			if (signature.magic === null || signature.magic.bytes !== "~Module signature appended~\n".length || signature.magic.offset !== fileBytes - "~Module signature appended~\n".length) return false;
			if (signature.status === "present") {
				const info = signature.info;
				const pkcs7 = signature.pkcs7;
				if (signature.reason !== null || info === null || pkcs7 === null) return false;
				return info.id_type === 2 && info.algo === 0 && info.hash === 0 && info.signer_len === 0 && info.key_id_len === 0 && info.pad.every((value) => value === 0) && info.sig_len > 0 && info.sig_len === pkcs7.location.bytes && pkcs7.location.offset + pkcs7.location.bytes === info.location.offset && signature.magic.offset === info.location.offset + info.location.bytes && info.location.bytes === 12 && info.sig_len < info.location.offset;
			}
			if (signature.pkcs7 !== null || signature.reason === null) return false;
			if (signature.status === "unsupported") return signature.reason === "signature_id_type_not_pkcs7" && signature.info !== null;
			return signature.reason === "signature_trailer_truncated" ? signature.info === null : signature.info !== null;
		};
		sizedConsistent = (section) => {
			if (section.status === "absent" || section.status === "unknown") return section.location === null && section.bytes === null && section.compressed === null;
			if (section.location === null) return section.bytes === null;
			return section.bytes === section.location.bytes && section.compressed !== null;
		};
		insideRange = (parent) => (child) => {
			if (child.offset < parent.offset) return false;
			const relativeOffset = child.offset - parent.offset;
			return relativeOffset <= parent.bytes && child.bytes <= parent.bytes - relativeOffset;
		};
		rawHexMatches = (location, rawHex) => {
			const rawFits = location.bytes <= MAX_KERNEL_MODULE_RAW_BYTES;
			if (rawFits) return rawHex !== null && rawHex.length === location.bytes * 2;
			return rawHex === null;
		};
		boundedTextEntryConsistent = (location, text, rawHex, status, reason, omitted) => {
			if (!rawHexMatches(location, rawHex)) return false;
			if (status === "observed") return reason === null && (omitted ? text === null && location.bytes > 4096 : text !== null && text.length > 0 && text.length <= 4096);
			return reason !== null && text === null && !omitted;
		};
		ksymtabStringsConsistent = (strings) => {
			if (!entrySectionConsistent(strings)) return false;
			const sectionLocation = strings.location;
			return strings.entries.every((entry, index) => entry.index === index && sectionLocation !== null && insideRange(sectionLocation)(entry.location) && boundedTextEntryConsistent(entry.location, entry.value, entry.raw_hex, entry.status, entry.reason, entry.omitted));
		};
		kcrctabConsistent = (table) => {
			if (table.entry_bytes !== null || table.entries.length !== 0) return false;
			if (table.status === "absent" || table.status === "unknown") return table.location === null && table.sha256 === null && table.reason === null;
			if (table.status === "malformed") return table.reason === "kcrctab_section_not_file_backed" && table.location === null && table.sha256 === null;
			return table.status === "unsupported" && (table.reason === "kcrctab_section_compressed" || table.reason === "kcrctab_layout_unsupported") && table.location !== null && table.sha256 !== null;
		};
		extendedSectionMetaConsistent = (meta, isCrcs) => {
			if (meta.status === "absent" || meta.status === "unknown") return meta.location === null && meta.sha256 === null && meta.count === null && meta.reason === null;
			if (meta.status === "malformed" || meta.status === "unsupported") {
				if (meta.reason === null || meta.count !== null) return false;
				const expectedNotBacked = isCrcs ? "version_ext_crcs_not_file_backed" : "version_ext_names_not_file_backed";
				const expectedCompressed = isCrcs ? "version_ext_crcs_compressed" : "version_ext_names_compressed";
				if (meta.status === "malformed") {
					if (meta.reason === expectedNotBacked) return meta.location === null && meta.sha256 === null;
					if (isCrcs && meta.reason === "version_ext_crcs_size_not_multiple") return meta.location !== null && meta.sha256 !== null;
					return false;
				}
				return meta.reason === expectedCompressed && meta.location !== null && meta.sha256 !== null;
			}
			if (meta.location === null || meta.sha256 === null || meta.reason !== null) return false;
			if (isCrcs && meta.count !== null && meta.location.bytes !== meta.count * 4) return false;
			return true;
		};
		extendedVersionsConsistent = (ext) => {
			if (ext.entry_crc_bytes !== 4) return false;
			if (!extendedSectionMetaConsistent(ext.names_section, false) || !extendedSectionMetaConsistent(ext.crcs_section, true)) return false;
			if (!sectionStatusConsistent(ext.status, ext.reason, ext.entries)) return false;
			if (ext.status === "absent") return ext.names_section.status === "absent" && ext.crcs_section.status === "absent";
			if (ext.status === "unknown") return ext.names_section.status === "unknown" || ext.crcs_section.status === "unknown";
			if (ext.status === "malformed" && ext.reason === "version_ext_names_missing") return ext.names_section.status === "absent" && ext.crcs_section.status === "present";
			if (ext.status === "malformed" && ext.reason === "version_ext_crcs_missing") return ext.crcs_section.status === "absent" && ext.names_section.status === "present";
			if (ext.status === "malformed" && ext.reason === "version_ext_count_mismatch") return ext.names_section.status === "present" && ext.crcs_section.status === "present" && ext.names_section.count !== null && ext.crcs_section.count !== null && ext.names_section.count !== ext.crcs_section.count;
			if (ext.status !== "present") return true;
			const namesLocation = ext.names_section.location;
			const crcsLocation = ext.crcs_section.location;
			if (ext.names_section.status !== "present" || ext.crcs_section.status !== "present" || namesLocation === null || crcsLocation === null || ext.names_section.count !== ext.entries.length || ext.crcs_section.count !== ext.entries.length || crcsLocation.bytes !== ext.entries.length * 4) return false;
			return ext.entries.every((entry, index) => entry.index === index && insideRange(crcsLocation)(entry.crc_location) && insideRange(namesLocation)(entry.name_location) && entry.crc_location.bytes === 4 && entry.crc_location.offset === crcsLocation.offset + index * 4 && boundedTextEntryConsistent(entry.name_location, entry.name, entry.name_raw_hex, entry.status, entry.reason, entry.omitted));
		};
		metadataAbsent = (report) => report.modinfo === null && report.versions === null && (report.extended_versions === null || report.extended_versions === undefined) && report.this_module === null && report.ksymtab === null && report.init_text === null && report.exit_text === null && report.signature === null;
		validReport = (report, input) => {
			if (report.artifact.bytes > input.max_file_bytes || report.coverage.examined_entries > input.max_entries || !rangesOf(report).every(insideArtifact(report.artifact.bytes))) return false;
			if (report.applicability === "unsupported") return report.coverage.status === "unsupported" && report.coverage.examined_entries === 0 && report.compression !== null && report.next_probe?.operation === "external_decompression" && report.format === null && report.byte_order === null && report.machine === null && report.type === null && report.type_name === null && metadataAbsent(report);
			if (report.format === null || report.byte_order === null || report.machine === null || report.type === null || report.type_name !== elfObjectTypeName(report.type) || report.compression !== null || report.next_probe !== null) return false;
			if (report.applicability === "not_applicable") return report.coverage.status === "not_applicable" && report.coverage.examined_entries === 0 && report.type !== 1 && metadataAbsent(report);
			if (report.applicability !== "applicable") return false;
			if (report.coverage.status !== "complete" && report.coverage.status !== "partial" || report.modinfo === null || report.versions === null || report.extended_versions === null || report.this_module === null || report.this_module.layout !== "unknown" || report.ksymtab === null || report.init_text === null || report.exit_text === null || report.signature === null) return false;
			const ksymtabStringEntries = report.ksymtab.strings === undefined ? 0 : report.ksymtab.strings.entries.length;
			const kcrctabEntries = report.ksymtab.kcrctab === undefined ? 0 : report.ksymtab.kcrctab.entries.length;
			const kcrctabGplEntries = report.ksymtab.kcrctab_gpl === undefined ? 0 : report.ksymtab.kcrctab_gpl.entries.length;
			const extendedVersionEntries = report.extended_versions === undefined ? 0 : report.extended_versions.entries.length;
			if (report.coverage.examined_entries !== report.modinfo.entries.length + report.versions.entries.length + report.ksymtab.sections.length + ksymtabStringEntries + kcrctabEntries + kcrctabGplEntries + extendedVersionEntries) return false;
			if (!report.ksymtab.sections.every((section) => section.name === null === (section.reason !== null))) return false;
			if (report.type !== 1) return false;
			return modinfoConsistent(report.modinfo, input) && versionsConsistent(report.versions) && (report.extended_versions === undefined || extendedVersionsConsistent(report.extended_versions)) && (report.ksymtab.strings === undefined || ksymtabStringsConsistent(report.ksymtab.strings)) && (report.ksymtab.kcrctab === undefined || kcrctabConsistent(report.ksymtab.kcrctab)) && (report.ksymtab.kcrctab_gpl === undefined || kcrctabConsistent(report.ksymtab.kcrctab_gpl)) && signatureConsistent(report.signature, report.artifact.bytes) && sizedConsistent(report.init_text) && sizedConsistent(report.exit_text);
		};
	})))();
}

// dist/native/elf/KernelModuleParser.js
var MAGIC, SIGNATURE_HASH_CHUNK_BYTES, STRING_SCAN_CHECKPOINT_BYTES, hashStoredBytes, MODULE_CODECS, exceeds, rawHex, baseLimitations, headerFacts, unsupportedCompression, moduleCompressionReport, notApplicable, parseModinfoStored, versionsRecordLayout, parseVersionsStored, presence, sized, parseSignatureTrailer, readSourceRange, parseSignatureFromSource, signatureLimitation, locateStoredSection, omittedTextLimitation, decodeU32CrcEntries, findNextNul, advancePastNulPadding, parseKsymtabStrings, parseKcrctabSection, extendedVersionsReport, readExtendedVersionNames, readExtendedVersionCrcs, closeIncompleteExtendedVersions, scanExtendedVersionNames, pairExtendedVersions, parseExtendedVersions, prepareKernelModule, finalizeKernelModule, parseKernelModuleFromHandle;
function init_KernelModuleParser() {
	return (init_KernelModuleParser = __esmMin((() => {
		init_resources();
		init_keyedCollection();
		init_elfNotes();
		init_kernelModule$1();
		init_binaryContainer();
		init_elfImage();
		init_KernelCompressionCodec();
		MAGIC = Buffer.from(MODULE_SIGNATURE_MAGIC, "latin1");
		SIGNATURE_HASH_CHUNK_BYTES = 1 << 20;
		STRING_SCAN_CHECKPOINT_BYTES = 1 << 16;
		hashStoredBytes = async (bytes, pause) => {
			const hash = createHash("sha256");
			for (let offset = 0; offset < bytes.length; offset += STRING_SCAN_CHECKPOINT_BYTES) {
				if (offset > 0) await pause();
				hash.update(bytes.subarray(offset, offset + STRING_SCAN_CHECKPOINT_BYTES));
			}
			return hash.digest("hex");
		};
		MODULE_CODECS = [
			"gzip",
			"xz",
			"zstd"
		];
		exceeds = (examined, maxEntries) => {
			if (examined > maxEntries) throw new ArtifactReaderFailure("limit", `Kernel module entries exceed the ${String(maxEntries)}-entry budget.`, { boundary: "capacity" });
		};
		rawHex = (bytes) => bytes.length > 4096 ? null : bytes.toString("hex");
		baseLimitations = () => [
			"This workflow does not execute the module, resolve imported symbols, or validate an appended signature.",
			"struct module in .gnu.linkonce.this_module is kernel-version specific and is not decoded.",
			"struct kernel_symbol records in __ksymtab* use kernel-version-specific PREL32 or pointer relocations that are not resolved, so decoded __ksymtab_strings are not assigned symbol, namespace, or GPL-visibility roles.",
			"__kcrctab and __kcrctab_gpl retain stored ranges and digests without interpreting their unproven CRC or relocation layout.",
			"Both classic __versions and CONFIG_EXTENDED_MODVERSIONS (__version_ext_names paired with __version_ext_crcs u32 CRCs) are decoded; their absence in this ELF image does not prove another container or kernel config lacks symbol versioning.",
			"Metadata strings use a byte-preserving Latin1 projection; their original text encoding is unobserved."
		];
		headerFacts = (image) => {
			const { type } = image.elf;
			return {
				format: image.bits === 64 ? "elf64" : "elf32",
				byte_order: image.byte_order,
				machine: image.elf.machine,
				type,
				type_name: elfObjectTypeName(type)
			};
		};
		unsupportedCompression = (artifact, compression) => ({
			artifact,
			format: null,
			byte_order: null,
			machine: null,
			type: null,
			type_name: null,
			applicability: "unsupported",
			compression,
			next_probe: {
				operation: "external_decompression",
				rationale: `Decompress this ${compression.codec} container with an external ${compression.codec} utility into a separate file, then call inspect_kernel_module on the decompressed file. REA does not decode ${compression.codec} containers.`
			},
			modinfo: null,
			versions: null,
			extended_versions: null,
			this_module: null,
			ksymtab: null,
			init_text: null,
			exit_text: null,
			signature: null,
			coverage: {
				status: "unsupported",
				examined_entries: 0
			},
			limitations: [
				...baseLimitations(),
				"gzip, xz, and zstd kernel-module containers are not decoded. The existing ELF section decoder does not cover these whole-file codecs.",
				"A compressed container is not proof the payload is a kernel module."
			]
		});
		moduleCompressionReport = (bytes, artifact) => {
			const codec = kernelCompressionCodecAt(bytes, 0, MODULE_CODECS);
			return codec === null ? null : unsupportedCompression(artifact, {
				codec,
				status: "unsupported"
			});
		};
		notApplicable = (artifact, facts) => ({
			artifact,
			...facts,
			applicability: "not_applicable",
			compression: null,
			next_probe: null,
			modinfo: null,
			versions: null,
			extended_versions: null,
			this_module: null,
			ksymtab: null,
			init_text: null,
			exit_text: null,
			signature: null,
			coverage: {
				status: "not_applicable",
				examined_entries: 0
			},
			limitations: [...baseLimitations(), "Kernel module metadata is defined for ET_REL objects. This ELF type is not applicable, so .modinfo, __versions, CONFIG_EXTENDED_MODVERSIONS, __ksymtab*/__kcrctab*, and the signature trailer were not examined."]
		});
		parseModinfoStored = async (stored, location, compressed, use, examined, input, pause) => {
			if (compressed) return {
				status: "unsupported",
				location,
				sha256: await hashStoredBytes(stored, pause),
				entries: [],
				reason: "modinfo_section_compressed"
			};
			const entries = [];
			let largestKeyBytes = 0;
			let largestValueBytes = 0;
			let at = 0;
			while (at < stored.length) {
				if (stored[at] === 0) {
					at += 1;
					continue;
				}
				const end = stored.indexOf(0, at);
				const terminated = end >= 0;
				const stop = terminated ? end : stored.length;
				const record = stored.subarray(at, stop);
				const raw = stored.subarray(at, terminated ? end + 1 : stored.length);
				examined.scanned += 1;
				examined.returned += 1;
				exceeds(examined.scanned, input.max_entries);
				const separator = record.indexOf(61);
				let key = null;
				let value = null;
				const omittedFields = [];
				let reason = terminated ? null : "unterminated_modinfo_entry";
				if (separator < 0) reason ??= "modinfo_missing_separator";
				else {
					const keyBytes = record.subarray(0, separator);
					const valueBytes = record.subarray(separator + 1);
					largestKeyBytes = Math.max(largestKeyBytes, keyBytes.length);
					largestValueBytes = Math.max(largestValueBytes, valueBytes.length);
					if (keyBytes.length === 0) reason ??= "modinfo_empty_key";
					if (keyBytes.length > input.max_modinfo_key_bytes) omittedFields.push("key");
					if (valueBytes.length > input.max_modinfo_value_bytes) omittedFields.push("value");
					if (keyBytes.length > 0 && keyBytes.length <= input.max_modinfo_key_bytes) key = keyBytes.toString("latin1");
					if (valueBytes.length <= input.max_modinfo_value_bytes) value = valueBytes.toString("latin1");
				}
				entries.push({
					index: entries.length,
					location: {
						offset: location.offset + at,
						bytes: raw.length
					},
					key,
					value,
					raw_sha256: await hashStoredBytes(raw, pause),
					raw_hex: rawHex(raw),
					status: reason === null ? "observed" : "malformed",
					reason,
					omitted_fields: omittedFields
				});
				if (!terminated) break;
				at = end + 1;
			}
			const omissionLimits = [];
			for (const [field, selected, required] of [[
				"key",
				input.max_modinfo_key_bytes,
				largestKeyBytes
			], [
				"value",
				input.max_modinfo_value_bytes,
				largestValueBytes
			]]) {
				if (required > selected) {
					omissionLimits.push(kernelModuleModinfoLimit(field, selected));
					use.limitations.push(`.modinfo ${field} text exceeds max_modinfo_${field}_bytes=${String(selected)} bytes. Omitted fields keep their source range and digest; omission does not establish malformed syntax. Retry inspect_kernel_module with max_modinfo_${field}_bytes at least ${String(required)}; modinfo.omission_limits records the control. Applies on the next call without a REA restart; input, entry and raw-hex budgets do not change.`);
				}
			}
			return {
				status: "present",
				location,
				sha256: await hashStoredBytes(stored, pause),
				entries,
				reason: null,
				...omissionLimits.length === 0 ? {} : { omission_limits: omissionLimits }
			};
		};
		versionsRecordLayout = (bits) => ({
			layout: bits === 64 ? "elf64_unsigned_long_name56" : "elf32_unsigned_long_name60",
			entry_bytes: 64
		});
		parseVersionsStored = async (stored, location, compressed, bits, little, examined, maxEntries, pause) => {
			const { layout, entry_bytes: entryBytes } = versionsRecordLayout(bits);
			const sha256 = await hashStoredBytes(stored, pause);
			const finish = (status, reason, entries = []) => ({
				status,
				layout,
				entry_bytes: entryBytes,
				location,
				sha256,
				entries,
				reason
			});
			if (compressed) return finish("unsupported", "versions_section_compressed");
			if (stored.length % entryBytes !== 0) return finish("malformed", "versions_size_not_multiple");
			const nameBytes = bits === 64 ? 56 : 60;
			const crcBytes = bits === 64 ? 8 : 4;
			const reader = new BinaryReader(stored, little, "elf");
			const count = stored.length / entryBytes;
			exceeds(examined.scanned + count, maxEntries);
			const entries = [];
			for (let index = 0; index < count; index += 1) {
				const start = index * entryBytes;
				const record = stored.subarray(start, start + entryBytes);
				const crc = reader.word(start, bits);
				const nameField = record.subarray(crcBytes, crcBytes + nameBytes);
				const end = nameField.indexOf(0);
				entries.push({
					index,
					location: {
						offset: location.offset + start,
						bytes: entryBytes
					},
					crc_hex: crc.toString(16).padStart(crcBytes * 2, "0"),
					name: end < 0 ? null : nameField.subarray(0, end).toString("latin1"),
					status: end < 0 ? "malformed" : "observed",
					reason: end < 0 ? "version_name_unterminated" : null
				});
			}
			examined.scanned += count;
			examined.returned += count;
			return finish("present", null, entries);
		};
		presence = (section, namesComplete, fileLength) => {
			if (section === undefined) return {
				status: namesComplete ? "absent" : "unknown",
				location: null
			};
			if (section.type === 8 || !elfSectionFitsFile(section, fileLength)) return {
				status: "present",
				location: null
			};
			const location = elfSectionLocation(section);
			if (section.compressed) return {
				status: "unsupported",
				location
			};
			return {
				status: "present",
				location
			};
		};
		sized = (fileLength, section, namesComplete, limitations, label) => {
			if (section === undefined) return {
				status: namesComplete ? "absent" : "unknown",
				location: null,
				bytes: null,
				compressed: null
			};
			if (!elfSectionFitsFile(section, fileLength) || section.type === 8) {
				limitations.push(`${label} is declared but not file-backed, so its size is unknown.`);
				return {
					status: "present",
					location: null,
					bytes: null,
					compressed: null
				};
			}
			const location = elfSectionLocation(section);
			if (section.compressed) limitations.push(`${label} is stored compressed. The reported size is the file-backed storage size; the decoded size is unknown.`);
			return {
				status: "present",
				location,
				bytes: location?.bytes ?? null,
				compressed: section.compressed
			};
		};
		parseSignatureTrailer = (fileLength, tail) => {
			if (fileLength < MAGIC.length || !tail.subarray(tail.length - MAGIC.length).equals(MAGIC)) return {
				done: true,
				signature: {
					status: "absent",
					magic: null,
					info: null,
					pkcs7: null,
					reason: null
				}
			};
			const magic = {
				offset: fileLength - MAGIC.length,
				bytes: MAGIC.length
			};
			if (magic.offset < 12) return {
				done: true,
				signature: {
					status: "malformed",
					magic,
					info: null,
					pkcs7: null,
					reason: "signature_trailer_truncated"
				}
			};
			const infoOffset = magic.offset - 12;
			const infoSlice = tail.subarray(tail.length - MAGIC.length - 12, tail.length - MAGIC.length);
			const footer = new BinaryReader(infoSlice, false, "elf");
			const info = {
				location: {
					offset: infoOffset,
					bytes: 12
				},
				algo: footer.u8(0),
				hash: footer.u8(1),
				id_type: footer.u8(2),
				signer_len: footer.u8(3),
				key_id_len: footer.u8(4),
				pad: [
					footer.u8(5),
					footer.u8(6),
					footer.u8(7)
				],
				sig_len: footer.u32(8)
			};
			const isPkcs7 = info.id_type === 2;
			if (info.sig_len >= infoOffset || isPkcs7 && info.sig_len === 0) return {
				done: true,
				signature: {
					status: "malformed",
					magic,
					info,
					pkcs7: null,
					reason: "signature_length_inconsistent"
				}
			};
			if (!isPkcs7) return {
				done: true,
				signature: {
					status: "unsupported",
					magic,
					info,
					pkcs7: null,
					reason: "signature_id_type_not_pkcs7"
				}
			};
			const parametersNonzero = info.algo !== 0 || info.hash !== 0 || info.signer_len !== 0 || info.key_id_len !== 0 || info.pad.some((value) => value !== 0);
			if (parametersNonzero) return {
				done: true,
				signature: {
					status: "malformed",
					magic,
					info,
					pkcs7: null,
					reason: "signature_parameters_nonzero"
				}
			};
			return {
				done: false,
				magic,
				info,
				pkcs7Offset: infoOffset - info.sig_len,
				pkcs7Bytes: info.sig_len
			};
		};
		readSourceRange = async (source, offset, length) => {
			if (length === 0) return Buffer.alloc(0);
			const { prefix } = source;
			if (prefix !== undefined && offset + length <= prefix.length) return prefix.subarray(offset, offset + length);
			const bytes = await source.readRange(offset, length);
			if (bytes.length !== length) throw new ArtifactReaderFailure("integrity", "Kernel module ended before the admitted file range.", { integrityCheck: "read-coverage" });
			return bytes;
		};
		parseSignatureFromSource = async (source, signal) => {
			const tailLen = Math.min(source.size, MAGIC.length + 12);
			const tail = await readSourceRange(source, source.size - tailLen, tailLen);
			const trailer = parseSignatureTrailer(source.size, tail);
			if (trailer.done) return trailer.signature;
			const hash = createHash("sha256");
			const end = trailer.pkcs7Offset + trailer.pkcs7Bytes;
			for (let offset = trailer.pkcs7Offset; offset < end;) {
				assertArtifactReadActive(signal);
				const length = Math.min(end - offset, SIGNATURE_HASH_CHUNK_BYTES);
				hash.update(await readSourceRange(source, offset, length));
				offset += length;
			}
			return {
				status: "present",
				magic: trailer.magic,
				info: trailer.info,
				pkcs7: {
					location: {
						offset: trailer.pkcs7Offset,
						bytes: trailer.pkcs7Bytes
					},
					sha256: hash.digest("hex")
				},
				reason: null
			};
		};
		signatureLimitation = (signature) => {
			if (signature?.status === "absent") return "No '~Module signature appended~' trailer was present. That is not proof the module is unsigned in another container.";
			if (signature?.status === "present") return "PKCS#7 bytes are identified by the module_signature trailer and hashed. Certificate chain, signer, and digest coverage are unobserved.";
			return "The appended signature trailer was not accepted as an unvalidated PKCS#7 range.";
		};
		locateStoredSection = (section, fileLength, use, malformedReason) => {
			const location = section === undefined ? null : elfSectionLocation(section);
			if (section !== undefined && section.type !== 8 && location !== null && elfSectionFitsFile(section, fileLength)) return {
				ready: true,
				location,
				compressed: section.compressed
			};
			const status = section !== undefined ? "malformed" : use.namesComplete ? "absent" : "unknown";
			return {
				ready: false,
				status,
				report: {
					location: null,
					sha256: null,
					entries: [],
					reason: section === undefined ? null : malformedReason
				}
			};
		};
		omittedTextLimitation = (limitations, sectionName, count) => {
			if (count > 0) limitations.push(`${String(count)} ${sectionName} entry/entries exceed ${String(MAX_KERNEL_MODULE_RAW_BYTES)} bytes and had text omitted while retaining source range and SHA-256; omission does not establish malformed syntax.`);
		};
		decodeU32CrcEntries = (stored, baseOffset, little) => {
			const count = stored.length / 4;
			const reader = new BinaryReader(stored, little, "elf");
			const entries = [];
			for (let index = 0; index < count; index += 1) {
				const start = index * 4;
				const crc = reader.u32(start);
				entries.push({
					index,
					location: {
						offset: baseOffset + start,
						bytes: 4
					},
					crc_hex: crc.toString(16).padStart(8, "0")
				});
			}
			return entries;
		};
		findNextNul = async (bytes, start, checkpoint, pause) => {
			let at = start;
			while (at < bytes.length) {
				if (at >= checkpoint.next) {
					await pause();
					checkpoint.next = at + STRING_SCAN_CHECKPOINT_BYTES;
				}
				const stop = Math.min(bytes.length, checkpoint.next);
				const relative = bytes.subarray(at, stop).indexOf(0);
				if (relative >= 0) return at + relative;
				at = stop;
			}
			return -1;
		};
		advancePastNulPadding = async (bytes, start, checkpoint, pause) => {
			let at = start;
			while (at < bytes.length && bytes[at] === 0) {
				if (at >= checkpoint.next) {
					await pause();
					checkpoint.next = at + STRING_SCAN_CHECKPOINT_BYTES;
				}
				at += 1;
			}
			if (at >= checkpoint.next) {
				await pause();
				checkpoint.next = at + STRING_SCAN_CHECKPOINT_BYTES;
			}
			return at;
		};
		parseKsymtabStrings = async (source, section, fileLength, use, examined, maxEntries, pause) => {
			const loc = locateStoredSection(section, fileLength, use, "ksymtab_strings_section_not_file_backed");
			if (!loc.ready) {
				if (loc.status === "malformed") use.limitations.push("__ksymtab_strings is declared but not file-backed, so exported symbol strings could not be read.");
				return {
					status: loc.status,
					...loc.report
				};
			}
			const stored = await readSourceRange(source, loc.location.offset, loc.location.bytes);
			const sha256 = await hashStoredBytes(stored, pause);
			const finish = (status, reason, entries = []) => ({
				status,
				location: loc.location,
				sha256,
				entries,
				reason
			});
			if (loc.compressed) {
				use.limitations.push("__ksymtab_strings is stored compressed and is not inflated.");
				return finish("unsupported", "ksymtab_strings_section_compressed");
			}
			const entries = [];
			const checkpoint = { next: STRING_SCAN_CHECKPOINT_BYTES };
			let omittedCount = 0;
			let unterminated = false;
			let at = 0;
			while (at < stored.length) {
				if (at >= checkpoint.next) {
					await pause();
					checkpoint.next = at + STRING_SCAN_CHECKPOINT_BYTES;
				}
				if (stored[at] === 0) {
					at = await advancePastNulPadding(stored, at, checkpoint, pause);
					if (at >= stored.length) break;
				}
				const end = await findNextNul(stored, at, checkpoint, pause);
				const terminated = end >= 0;
				const stop = terminated ? end : stored.length;
				const textBytes = stored.subarray(at, stop);
				const raw = stored.subarray(at, terminated ? end + 1 : stored.length);
				examined.scanned += 1;
				examined.returned += 1;
				exceeds(examined.scanned, maxEntries);
				const omitted = terminated && textBytes.length > 4096;
				if (omitted) omittedCount += 1;
				if (!terminated) unterminated = true;
				entries.push({
					index: entries.length,
					location: {
						offset: loc.location.offset + at,
						bytes: raw.length
					},
					value: terminated && !omitted ? textBytes.toString("latin1") : null,
					raw_sha256: await hashStoredBytes(raw, pause),
					raw_hex: rawHex(raw),
					status: terminated ? "observed" : "malformed",
					reason: terminated ? null : "ksymtab_string_unterminated",
					omitted
				});
				if (!terminated) break;
				at = end + 1;
			}
			omittedTextLimitation(use.limitations, "__ksymtab_strings", omittedCount);
			if (unterminated) use.limitations.push("__ksymtab_strings ended without a terminating NUL byte.");
			return finish("present", null, entries);
		};
		parseKcrctabSection = async (source, section, label, fileLength, use, pause) => {
			const loc = locateStoredSection(section, fileLength, use, "kcrctab_section_not_file_backed");
			if (!loc.ready) {
				if (loc.status === "malformed") use.limitations.push(label + " is declared but not file-backed, so its stored bytes could not be read.");
				return {
					status: loc.status,
					entry_bytes: null,
					...loc.report
				};
			}
			const stored = await readSourceRange(source, loc.location.offset, loc.location.bytes);
			const reason = loc.compressed ? "kcrctab_section_compressed" : "kcrctab_layout_unsupported";
			use.limitations.push(loc.compressed ? label + " is stored compressed and is not inflated." : label + " layout is unproven: literal CRCs, native-width words and relative references are not distinguished.");
			return {
				status: "unsupported",
				entry_bytes: null,
				location: loc.location,
				sha256: await hashStoredBytes(stored, pause),
				entries: [],
				reason
			};
		};
		extendedVersionsReport = (status, namesSection, crcsSection, reason, entries = []) => ({
			status,
			entry_crc_bytes: 4,
			names_section: namesSection,
			crcs_section: crcsSection,
			entries,
			reason
		});
		readExtendedVersionNames = async (source, loc, use, pause) => {
			if (!loc.ready) {
				if (loc.status === "malformed") use.limitations.push("__version_ext_names is declared but not file-backed, so extended modversions names could not be read.");
				return {
					ready: false,
					meta: {
						status: loc.status,
						location: loc.report.location,
						sha256: loc.report.sha256,
						count: null,
						reason: loc.report.reason
					}
				};
			}
			const stored = await readSourceRange(source, loc.location.offset, loc.location.bytes);
			const sha256 = await hashStoredBytes(stored, pause);
			if (loc.compressed) {
				use.limitations.push("__version_ext_names is stored compressed and is not inflated.");
				return {
					ready: false,
					meta: {
						status: "unsupported",
						location: loc.location,
						sha256,
						count: null,
						reason: "version_ext_names_compressed"
					}
				};
			}
			return {
				ready: true,
				stored,
				location: loc.location,
				meta: {
					status: "present",
					location: loc.location,
					sha256,
					count: null,
					reason: null
				}
			};
		};
		readExtendedVersionCrcs = async (source, loc, use, pause) => {
			const entryCrcBytes = 4;
			if (!loc.ready) {
				if (loc.status === "malformed") use.limitations.push("__version_ext_crcs is declared but not file-backed, so extended modversions CRCs could not be read.");
				return {
					ready: false,
					meta: {
						status: loc.status,
						location: loc.report.location,
						sha256: loc.report.sha256,
						count: null,
						reason: loc.report.reason
					}
				};
			}
			const stored = await readSourceRange(source, loc.location.offset, loc.location.bytes);
			const sha256 = await hashStoredBytes(stored, pause);
			if (loc.compressed) {
				use.limitations.push("__version_ext_crcs is stored compressed and is not inflated.");
				return {
					ready: false,
					meta: {
						status: "unsupported",
						location: loc.location,
						sha256,
						count: null,
						reason: "version_ext_crcs_compressed"
					}
				};
			}
			if (stored.length % entryCrcBytes !== 0) {
				use.limitations.push(`__version_ext_crcs byte size (${String(stored.length)}) is not a multiple of ${String(entryCrcBytes)}; extended modversions were withheld.`);
				return {
					ready: false,
					meta: {
						status: "malformed",
						location: loc.location,
						sha256,
						count: null,
						reason: "version_ext_crcs_size_not_multiple"
					}
				};
			}
			return {
				ready: true,
				stored,
				location: loc.location,
				meta: {
					status: "present",
					location: loc.location,
					sha256,
					count: stored.length / entryCrcBytes,
					reason: null
				}
			};
		};
		closeIncompleteExtendedVersions = (namesMeta, crcsMeta, use) => {
			if (namesMeta.status === "absent") use.limitations.push("__version_ext_crcs is declared without __version_ext_names; CONFIG_EXTENDED_MODVERSIONS requires both sections.");
			else if (crcsMeta.status === "absent") use.limitations.push("__version_ext_names is declared without __version_ext_crcs; CONFIG_EXTENDED_MODVERSIONS requires both sections.");
			else if (namesMeta.status === "unknown" || crcsMeta.status === "unknown") use.limitations.push("Section names are incomplete, so the missing CONFIG_EXTENDED_MODVERSIONS section is unknown rather than absent.");
			if (namesMeta.status === "malformed") return extendedVersionsReport("malformed", namesMeta, crcsMeta, namesMeta.reason);
			if (crcsMeta.status === "malformed") return extendedVersionsReport("malformed", namesMeta, crcsMeta, crcsMeta.reason);
			if (namesMeta.status === "unsupported") return extendedVersionsReport("unsupported", namesMeta, crcsMeta, namesMeta.reason);
			if (crcsMeta.status === "unsupported") return extendedVersionsReport("unsupported", namesMeta, crcsMeta, crcsMeta.reason);
			if (namesMeta.status === "absent") return extendedVersionsReport("malformed", namesMeta, crcsMeta, "version_ext_names_missing");
			if (crcsMeta.status === "absent") return extendedVersionsReport("malformed", namesMeta, crcsMeta, "version_ext_crcs_missing");
			return extendedVersionsReport("unknown", namesMeta, crcsMeta, null);
		};
		scanExtendedVersionNames = async (namesStored, crcCount, examined, maxEntries, pause) => {
			const checkpoint = { next: STRING_SCAN_CHECKPOINT_BYTES };
			const spans = [];
			let at = 0;
			while (spans.length < crcCount && at < namesStored.length) {
				if (at >= checkpoint.next) {
					await pause();
					checkpoint.next = at + STRING_SCAN_CHECKPOINT_BYTES;
				}
				const end = await findNextNul(namesStored, at, checkpoint, pause);
				const terminated = end >= 0;
				const stop = terminated ? end : namesStored.length;
				spans.push({
					start: at,
					raw: namesStored.subarray(at, terminated ? end + 1 : namesStored.length),
					content: namesStored.subarray(at, stop),
					terminated
				});
				at = terminated ? end + 1 : namesStored.length;
			}
			let extraNames = 0;
			while (at < namesStored.length) {
				if (at >= checkpoint.next) {
					await pause();
					checkpoint.next = at + STRING_SCAN_CHECKPOINT_BYTES;
				}
				if (namesStored[at] === 0) {
					at = await advancePastNulPadding(namesStored, at, checkpoint, pause);
					if (at >= namesStored.length) break;
				}
				const end = await findNextNul(namesStored, at, checkpoint, pause);
				extraNames += 1;
				exceeds(examined.scanned + crcCount + extraNames, maxEntries);
				if (end < 0) break;
				at = end + 1;
			}
			return {
				spans,
				nameCount: spans.length + extraNames
			};
		};
		pairExtendedVersions = async (names, crcs, spans, little, use, examined, pause) => {
			const crcEntries = decodeU32CrcEntries(crcs.stored, crcs.location.offset, little);
			const entries = [];
			let omittedCount = 0;
			let malformedCount = 0;
			let hashedBytes = 0;
			let nextHashedCheckpoint = STRING_SCAN_CHECKPOINT_BYTES;
			for (let index = 0; index < crcEntries.length; index += 1) {
				const crcEntry = crcEntries[index];
				const span = spans[index];
				hashedBytes += span.raw.length;
				if (hashedBytes >= nextHashedCheckpoint) {
					await pause();
					nextHashedCheckpoint = hashedBytes + STRING_SCAN_CHECKPOINT_BYTES;
				}
				const omitted = span.terminated && span.content.length > 0 && span.content.length > 4096;
				const reason = !span.terminated ? "version_ext_name_unterminated" : span.content.length === 0 ? "version_ext_empty_name" : null;
				if (reason !== null) malformedCount += 1;
				if (omitted) omittedCount += 1;
				entries.push({
					index,
					crc_hex: crcEntry.crc_hex,
					crc_location: crcEntry.location,
					name: reason === null && !omitted ? span.content.toString("latin1") : null,
					name_location: {
						offset: names.location.offset + span.start,
						bytes: span.raw.length
					},
					name_sha256: await hashStoredBytes(span.raw, pause),
					name_raw_hex: rawHex(span.raw),
					status: reason === null ? "observed" : "malformed",
					reason,
					omitted
				});
			}
			examined.scanned += entries.length;
			examined.returned += entries.length;
			omittedTextLimitation(use.limitations, "__version_ext_names", omittedCount);
			if (malformedCount > 0) use.limitations.push(`${String(malformedCount)} CONFIG_EXTENDED_MODVERSIONS entry/entries had empty or unterminated symbol names.`);
			return extendedVersionsReport("present", {
				...names.meta,
				count: crcEntries.length
			}, {
				...crcs.meta,
				count: crcEntries.length
			}, null, entries);
		};
		parseExtendedVersions = async (source, namesSection, crcsSection, fileLength, little, use, examined, maxEntries, pause) => {
			const entryCrcBytes = 4;
			const namesLoc = locateStoredSection(namesSection, fileLength, use, "version_ext_names_not_file_backed");
			const crcsLoc = locateStoredSection(crcsSection, fileLength, use, "version_ext_crcs_not_file_backed");
			if (!namesLoc.ready && namesLoc.status !== "malformed" && !crcsLoc.ready && crcsLoc.status !== "malformed") {
				const emptyMeta = {
					status: namesLoc.status,
					location: null,
					sha256: null,
					count: null,
					reason: null
				};
				return extendedVersionsReport(namesLoc.status, emptyMeta, emptyMeta, null);
			}
			if (namesLoc.ready && !namesLoc.compressed && crcsLoc.ready && !crcsLoc.compressed && crcsLoc.location.bytes % entryCrcBytes === 0) {
				exceeds(examined.scanned + crcsLoc.location.bytes / entryCrcBytes, maxEntries);
			}
			const names = await readExtendedVersionNames(source, namesLoc, use, pause);
			const crcs = await readExtendedVersionCrcs(source, crcsLoc, use, pause);
			if (!names.ready || !crcs.ready) return closeIncompleteExtendedVersions(names.meta, crcs.meta, use);
			const crcCount = crcs.stored.length / entryCrcBytes;
			exceeds(examined.scanned + crcCount, maxEntries);
			const { spans, nameCount } = await scanExtendedVersionNames(names.stored, crcCount, examined, maxEntries, pause);
			if (nameCount !== crcCount) {
				examined.scanned += Math.max(crcCount, nameCount);
				exceeds(examined.scanned, maxEntries);
				use.limitations.push(`CONFIG_EXTENDED_MODVERSIONS count mismatch: __version_ext_names has ${String(nameCount)} entry/entries while __version_ext_crcs has ${String(crcCount)} u32 CRC(s); paired entries were withheld.`);
				return extendedVersionsReport("malformed", {
					...names.meta,
					count: nameCount
				}, {
					...crcs.meta,
					count: crcCount
				}, "version_ext_count_mismatch");
			}
			return pairExtendedVersions(names, crcs, spans, little, use, examined, pause);
		};
		prepareKernelModule = (image) => {
			const facts = headerFacts(image);
			const sections = image.sections.filter((section) => section.format === "elf");
			const namesComplete = image.section_names_limitation === undefined && sections.every((section) => section.name !== null);
			const limitations = baseLimitations();
			if (image.section_names_limitation !== undefined) limitations.push(image.section_names_limitation);
			const use = {
				namesComplete,
				limitations
			};
			const examined = {
				scanned: 0,
				returned: 0
			};
			let duplicateSections = false;
			const byName = keyedBy(sections, ({ name }) => name);
			const firstNamedSection = (name) => {
				if (allKeyed(byName, name).length > 1) {
					duplicateSections = true;
					limitations.push(`Multiple ${name} sections are declared; the first is examined.`);
				}
				return firstKeyed(byName, name, "Linux's module loader (find_sec) reads the first section with the name.");
			};
			const modinfoSection = firstNamedSection(".modinfo");
			const versionsSection = firstNamedSection("__versions");
			const extVersionNamesSection = firstNamedSection("__version_ext_names");
			const extVersionCrcsSection = firstNamedSection("__version_ext_crcs");
			const ksymtabStringsSection = firstNamedSection("__ksymtab_strings");
			const kcrctabSection = firstNamedSection("__kcrctab");
			const kcrctabGplSection = firstNamedSection("__kcrctab_gpl");
			return {
				facts,
				sections,
				namesComplete,
				limitations,
				use,
				examined,
				duplicateSections: () => duplicateSections,
				modinfoSection,
				versionsSection,
				extVersionNamesSection,
				extVersionCrcsSection,
				ksymtabStringsSection,
				kcrctabSection,
				kcrctabGplSection,
				firstNamedSection
			};
		};
		finalizeKernelModule = (fileLength, artifact, input, prepared, modinfo, versions, extendedVersions, ksymtabStrings, kcrctab, kcrctabGpl, signature) => {
			const { facts, sections, namesComplete, limitations, examined, firstNamedSection } = prepared;
			const modulePresence = presence(firstNamedSection(".gnu.linkonce.this_module"), namesComplete, fileLength);
			const ksymtabNamed = sections.filter((section) => section.name?.startsWith("__ksymtab") === true);
			const ksymtabSections = ksymtabNamed.filter((section) => section.type !== 8 && elfSectionFitsFile(section, fileLength));
			const unbacked = ksymtabNamed.length - ksymtabSections.length;
			if (unbacked > 0) limitations.push(`${String(unbacked)} __ksymtab* section(s) are declared but not file-backed, so their ranges are unknown.`);
			const ksymtab = ksymtabSections.flatMap((section) => {
				const location = elfSectionLocation(section);
				if (section.name === null || location === null) return [];
				const fitsName = section.name.length <= 256;
				return [{
					name: fitsName ? section.name : null,
					location,
					compressed: section.compressed,
					reason: fitsName ? null : "ksymtab_name_exceeds_limit"
				}];
			});
			examined.scanned += ksymtab.length;
			examined.returned += ksymtab.length;
			exceeds(examined.scanned, input.max_entries);
			const otherKcrctab = sections.some((section) => section.name?.startsWith("__kcrctab") === true && section.name !== "__kcrctab" && section.name !== "__kcrctab_gpl");
			if (otherKcrctab) limitations.push("Additional __kcrctab* sections beyond __kcrctab and __kcrctab_gpl were declared and are not decoded.");
			if (!namesComplete) limitations.push("Section names are incomplete, so a missing .modinfo, __versions, __version_ext_names, __version_ext_crcs, this_module, __ksymtab, __ksymtab_strings, __kcrctab, __kcrctab_gpl, .init.text, or .exit.text section is unknown rather than absent.");
			if (modinfo.status === "absent") limitations.push("No .modinfo section was declared.");
			if (versions.status === "absent") limitations.push("No __versions section was declared.");
			limitations.push(signatureLimitation(signature));
			const initText = sized(fileLength, firstNamedSection(".init.text"), namesComplete, limitations, ".init.text");
			const exitText = sized(fileLength, firstNamedSection(".exit.text"), namesComplete, limitations, ".exit.text");
			const sectionIncomplete = (section) => section.status !== "present" && section.status !== "absent" || section.entries.some((entry) => entry.status !== "observed");
			const kcrctabIncomplete = (section) => section.status !== "present" && section.status !== "absent";
			const coveragePartial = !namesComplete || prepared.duplicateSections() || unbacked > 0 || ksymtab.some((section) => section.reason !== null) || sectionIncomplete(modinfo) || modinfo.entries.some((entry) => entry.omitted_fields.length > 0) || sectionIncomplete(versions) || sectionIncomplete(extendedVersions) || extendedVersions.entries.some((entry) => entry.omitted) || sectionIncomplete(ksymtabStrings) || ksymtabStrings.entries.some((entry) => entry.omitted) || kcrctabIncomplete(kcrctab) || kcrctabIncomplete(kcrctabGpl) || modulePresence.status === "unsupported" || modulePresence.status === "present" && modulePresence.location === null || initText?.status === "present" && initText.bytes === null || exitText?.status === "present" && exitText.bytes === null || signature?.status === "malformed" || signature?.status === "unsupported";
			return {
				artifact,
				...facts,
				applicability: "applicable",
				compression: null,
				next_probe: null,
				modinfo,
				versions,
				extended_versions: extendedVersions,
				this_module: {
					status: modulePresence.status,
					location: modulePresence.location,
					layout: "unknown"
				},
				ksymtab: {
					status: namesComplete ? "observed" : "unknown",
					sections: ksymtab,
					strings: ksymtabStrings,
					kcrctab,
					kcrctab_gpl: kcrctabGpl
				},
				init_text: initText,
				exit_text: exitText,
				signature,
				coverage: {
					status: coveragePartial ? "partial" : "complete",
					examined_entries: examined.returned
				},
				limitations
			};
		};
		parseKernelModuleFromHandle = async (source, artifact, input, signal, pause = () => yieldArtifactRead(signal)) => {
			assertArtifactReadActive(signal);
			const magicProbe = await readSourceRange(source, 0, Math.min(source.size, 8));
			const compressed = moduleCompressionReport(magicProbe, artifact);
			if (compressed !== null) return compressed;
			const image = await readElfImageFromReader(source, "inspect_kernel_module", pause, { structureBytes: input.max_structure_bytes });
			const facts = headerFacts(image);
			if (facts.type !== 1) return notApplicable(artifact, facts);
			const prepared = prepareKernelModule(image);
			const little = image.byte_order === "little";
			const modinfoLoc = locateStoredSection(prepared.modinfoSection, source.size, prepared.use, "modinfo_section_not_file_backed");
			const modinfo = modinfoLoc.ready ? await parseModinfoStored(await readSourceRange(source, modinfoLoc.location.offset, modinfoLoc.location.bytes), modinfoLoc.location, modinfoLoc.compressed, prepared.use, prepared.examined, input, pause) : {
				status: modinfoLoc.status,
				...modinfoLoc.report
			};
			const versionsLoc = locateStoredSection(prepared.versionsSection, source.size, prepared.use, "versions_section_not_file_backed");
			const versions = versionsLoc.ready ? await parseVersionsStored(await readSourceRange(source, versionsLoc.location.offset, versionsLoc.location.bytes), versionsLoc.location, versionsLoc.compressed, image.bits, little, prepared.examined, input.max_entries, pause) : {
				status: versionsLoc.status,
				...versionsRecordLayout(image.bits),
				...versionsLoc.report
			};
			const extendedVersions = await parseExtendedVersions(source, prepared.extVersionNamesSection, prepared.extVersionCrcsSection, source.size, little, prepared.use, prepared.examined, input.max_entries, pause);
			const ksymtabStrings = await parseKsymtabStrings(source, prepared.ksymtabStringsSection, source.size, prepared.use, prepared.examined, input.max_entries, pause);
			const kcrctab = await parseKcrctabSection(source, prepared.kcrctabSection, "__kcrctab", source.size, prepared.use, pause);
			const kcrctabGpl = await parseKcrctabSection(source, prepared.kcrctabGplSection, "__kcrctab_gpl", source.size, prepared.use, pause);
			const signature = await parseSignatureFromSource(source, signal);
			return finalizeKernelModule(source.size, artifact, input, prepared, modinfo, versions, extendedVersions, ksymtabStrings, kcrctab, kcrctabGpl, signature);
		};
	})))();
}

// dist/native/elf/KernelModuleProvider.js
var OPERATION, KernelModuleProvider, kernelModuleFailure;
function init_KernelModuleProvider() {
	return (init_KernelModuleProvider = __esmMin((() => {
		init_elfArtifactInspection();
		init_resources();
		init_analysisErrorCore();
		init_classifyProviderFailure();
		init_kernelModule$1();
		init_elfReadBudgets();
		init_investigationProviders();
		init_nativeStructureBudget();
		init_KernelModuleParser();
		OPERATION = "inspect_kernel_module";
		KernelModuleProvider = class {
			identity = KERNEL_MODULE_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, KERNEL_MODULE_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				return inspectElfArtifact(this.#resources, input, options, (handle, artifact) => parseKernelModuleFromHandle(handle, artifact, input, options?.signal), (cause, observed) => kernelModuleFailure(cause, input, observed.identity, observed.completed));
			}
		};
		kernelModuleFailure = (cause, input, observed, completed) => {
			return projectOfflineArtifactFailure(cause, {
				providerId: KERNEL_MODULE_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "kernel module",
				fallbackMessage: "Kernel module inspection failed.",
				recognise: (failure, origin) => {
					const structure = nativeStructureConstraint(OPERATION, failure);
					if (structure !== undefined) return structure;
					if (origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure && failure.reason === "limit") {
						const textBudget = failure.boundary === "memory";
						return new AnalysisResourceConstraintError(OPERATION, failure.boundary ?? "memory", failure.message, {
							max_file_bytes: input.max_file_bytes,
							max_entries: input.max_entries
						}, {
							cause: failure,
							...failure.boundary === undefined ? {} : textBudget ? failure.fixedAllowance === undefined ? {} : {
								retryable: false,
								fixedAllowance: failure.fixedAllowance
							} : {
								retryable: false,
								limit: elfReadBudgetLimit(KERNEL_MODULE_READ_BUDGETS, failure.boundary === "file-size" ? "max_file_bytes" : "max_entries", failure.boundary === "file-size" ? input.max_file_bytes : input.max_entries, failure.boundary === "file-size" && failure.observedBytes !== undefined && failure.observedBytes <= BigInt(Number.MAX_SAFE_INTEGER) ? failure.observedBytes : undefined)
							}
						});
					}
					return undefined;
				}
			}, observed, completed);
		};
	})))();
}

// dist/composition/binaryDiagnostics/kernelModule.js
var createKernelModuleService;
function init_kernelModule() {
	return (init_kernelModule = __esmMin((() => {
		init_KernelModuleService();
		init_KernelModuleProvider();
		createKernelModuleService = () => new KernelModuleService(new KernelModuleProvider());
	})))();
}

init_kernelModule();
export { createKernelModuleService };