import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { _ as init_analysisErrorCore, s as AnalysisOutputError } from "./analysisErrorCore-b9O9_YS5.js";
import { An as parameterBudgetSchema, E as signedAfterPackingExplanationSchema, En as init_parameterBudget, J as init_nativeOperations, K as NATIVE_INVENTORY_OPERATIONS, d as analysisErrorRecoverySchema, kn as parameterBudgetLimitFor, m as init_analysisErrorRecovery, w as init_artifactIntegrity } from "./appleBundleTypes-uuQCYmRH.js";
import { c as err, i as init_budget, l as init_result, r as Budget, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { E as machoKnownX86_64Subtype, T as machoKnownArm64Subtype, en as init_parseFailureAnalysisError, rn as parseLimitConstraint, tn as isParseLimit, y as init_machoCpuIdentity } from "./zstandardFrameWire-BY5jijya.js";
import { A as ParseFailureError, C as init_setJsonProperty, D as init_isRecord, Dt as knownCoverageStatusSchema, H as absoluteLocalPathStringSchema, I as malformedInput, M as decodeLimit, O as isRecord, P as init_parseFailure, Tt as init_coverage, U as init_localPath, V as unsupportedInput, l as jsonValueSchema, o as init_jsonValue, s as jsonObjectSchema, w as setJsonProperty, wt as coverageStatusSchema } from "./jsonValue-CgKR-vlZ.js";
import { D as compositeKey, E as compareUnicodeCodePoints, L as init_fixedAllowanceRemediation, O as init_unicodeCodePointOrder, P as fixedAllowanceOptions } from "./jsonSerialization-6957i1gK.js";
import { n as jsonValueByteLength, t as init_jsonValueByteLength } from "./jsonValueByteLength-BXgP5t-5.js";
import { $ as BINARY_ARCHITECTURES, Mt as relationshipCoverageSchema, S as init_evidence, T as providerSchema, it as init_binaryTargetTypes, kt as init_relationshipCoverage } from "./evidence-bhL2B3g7.js";
import { r as init_appendToMapList, t as appendToMapList } from "./appendToMapList-C1fxnYcs.js";
import { i as nativeAddressInputSchema, n as init_nativeAddress, r as nativeAddressCoordinateInputSchema } from "./nativeAddress-cYYRi5QA.js";
import { A as init_nativeCallReference, C as analysisStringSchema, H as addressCoordinate, K as init_nativeSymbol, M as nativeCallReferenceSchema, N as init_procedureInfo, P as procedureIdentitySchema, R as functionBodySchema, W as init_addressCoordinate, q as nativeSymbolMetadataSchema, v as init_nativeValueFlow, w as init_nativeString, y as nativePcodeOperationSchema, z as init_functionBody } from "./functionDossier-BrZPbc6k.js";
import { n as init_coverageAccumulator, r as knownCoverage, t as CoverageAccumulator } from "./coverageAccumulator-DrJiVDYd.js";
import { z } from "zod";
import { DOMParser, onErrorStopParsing } from "@xmldom/xmldom";
import { SaxesParser } from "saxes";

// dist/domain/boundedList.js
var boundedList, byteBoundedList, BoundedListCollector, describeBoundedList;
function init_boundedList() {
	return (init_boundedList = __esmMin((() => {
		init_jsonValueByteLength();
		boundedList = (items, maximum, omitted = 0) => ({
			items: items.slice(0, maximum),
			omitted: omitted + Math.max(0, items.length - maximum)
		});
		byteBoundedList = (items, maximumBytes) => {
			let bytes = 2;
			let kept = 0;
			for (const item of items) {
				const added = jsonValueByteLength(item, maximumBytes - bytes) + Number(kept > 0);
				if (bytes + added > maximumBytes) break;
				bytes += added;
				kept += 1;
			}
			return {
				items: items.slice(0, kept),
				omitted: items.length - kept
			};
		};
		BoundedListCollector = class {
			maximum;
			#items = [];
			#omitted = 0;
			constructor(maximum) {
				this.maximum = maximum;
			}
			push(item) {
				if (this.#items.length < this.maximum) this.#items.push(item);
				else this.#omitted += 1;
			}
			/** Whether a retained item equals `item`; omitted items are not kept. */
			retains(item) {
				return this.#items.includes(item);
			}
			toList() {
				return {
					items: [...this.#items],
					omitted: this.#omitted
				};
			}
		};
		describeBoundedList = (list, separator) => {
			if (list.omitted === 0) return list.items.join(separator);
			const rest = `and ${String(list.omitted)} more`;
			return list.items.length === 0 ? rest : `${list.items.join(separator)}${separator}${rest}`;
		};
	})))();
}

// dist/domain/native/nativeProviderOutput.js
var MAX_CONTRACT_ISSUES, jsonKind, valueAt, locatedIssues, outputContractDiagnostics, invalidNativeOutput;
function init_nativeProviderOutput() {
	return (init_nativeProviderOutput = __esmMin((() => {
		init_boundedList();
		init_result();
		init_analysisErrorCore();
		MAX_CONTRACT_ISSUES = 16;
		jsonKind = (value) => value === null ? "null" : Array.isArray(value) ? "array" : value === undefined ? "missing" : typeof value;
		valueAt = (value, path) => {
			let current = value;
			for (const key of path) {
				if (typeof current !== "object" || current === null) return undefined;
				if (typeof key === "symbol") return undefined;
				current = current[key];
			}
			return current;
		};
		locatedIssues = (issues, prefix = [], branches = []) => issues.flatMap((issue) => {
			const path = [...prefix, ...issue.path];
			return issue.code === "invalid_union" && issue.errors.length > 0 ? issue.errors.flatMap((option, index) => locatedIssues(option, path, [...branches, index])) : [{
				issue,
				path,
				branches
			}];
		});
		outputContractDiagnostics = (cause, value) => {
			const located = boundedList(locatedIssues(cause.issues), MAX_CONTRACT_ISSUES);
			return {
				contract_issue_count: located.items.length + located.omitted,
				contract_issues: located.items.map(({ issue, path, branches }) => ({
					path: path.map((key) => typeof key === "number" ? key : String(key)),
					code: issue.code,
					...branches.length === 0 ? {} : { union_branches: [...branches] },
					...issue.code === "invalid_type" ? {
						expected: issue.expected,
						...value === undefined ? {} : { received: jsonKind(valueAt(value, path)) }
					} : {}
				}))
			};
		};
		invalidNativeOutput = (operation, expected, cause) => err(new AnalysisOutputError(operation, `Provider returned an invalid ${expected}`, {
			cause,
			diagnostics: outputContractDiagnostics(cause)
		}));
	})))();
}

// dist/domain/analysisErrorProjectionSchema.js
var categorySchema, remediationSchema, common, genericDetails, generic, analysisInputErrorProjectionSchema, analysisResourceErrorProjectionSchema, evidenceIntegrityErrorProjectionSchema, projectedErrors, analysisErrorProjectionSchema;
function init_analysisErrorProjectionSchema() {
	return (init_analysisErrorProjectionSchema = __esmMin((() => {
		init_analysisErrorRecovery();
		init_artifactIntegrity();
		init_jsonValue();
		categorySchema = z.enum([
			"invalid_input",
			"unsupported_provider",
			"unsupported_target",
			"integrity_mismatch",
			"partial",
			"cancelled",
			"timeout",
			"resource_constraint",
			"unavailable",
			"execution_failure"
		]);
		remediationSchema = z.object({ action: z.string().min(1) }).strict();
		common = {
			category: categorySchema,
			message: z.string().min(1),
			retryable: z.boolean(),
			retry_class: z.enum([
				"same_call",
				"change_first",
				"never",
				"unknown_outcome"
			]).optional(),
			remediation: remediationSchema,
			recovery: analysisErrorRecoverySchema.optional()
		};
		genericDetails = z.record(z.string(), jsonValueSchema).optional();
		generic = (code) => z.object({
			code: z.literal(code),
			...common,
			details: genericDetails
		}).strict();
		analysisInputErrorProjectionSchema = generic("invalid_request");
		analysisResourceErrorProjectionSchema = generic("resource_constraint");
		evidenceIntegrityErrorProjectionSchema = generic("evidence_integrity_mismatch");
		projectedErrors = z.discriminatedUnion("code", [
			analysisInputErrorProjectionSchema,
			generic("access_denied"),
			generic("artifact_changed"),
			generic("unreadable_output"),
			generic("capability_unavailable"),
			generic("unsupported_target"),
			generic("provider_unavailable"),
			generic("provider_timeout"),
			analysisResourceErrorProjectionSchema,
			generic("cancelled"),
			z.object({
				code: z.literal("artifact_integrity_mismatch"),
				...common,
				details: z.union([
					z.object({
						logical_path: z.string(),
						declared_sha256: z.string().nullable(),
						calculated_sha256: z.string().nullable(),
						unpacked: z.boolean(),
						signing_explanation: signedAfterPackingExplanationSchema.exactOptional()
					}).catchall(jsonValueSchema),
					z.object({
						logical_path: z.string(),
						algorithm: z.literal("md5"),
						declared_md5: z.string().regex(/^[a-f0-9]{32}$/u),
						calculated_md5: z.string().regex(/^[a-f0-9]{32}$/u).nullable(),
						unpacked: z.boolean()
					}).catchall(jsonValueSchema),
					z.object({
						logical_path: z.string(),
						algorithm: z.enum(["dfu-crc32", "crc32"]),
						declared_crc32: z.string().regex(/^[a-f0-9]{8}$/u),
						calculated_crc32: z.string().regex(/^[a-f0-9]{8}$/u).nullable(),
						unpacked: z.boolean()
					}).catchall(jsonValueSchema)
				])
			}).strict(),
			generic("artifact_operation_failed"),
			evidenceIntegrityErrorProjectionSchema,
			generic("partial"),
			generic("target_integrity_mismatch"),
			generic("input_conflict"),
			generic("host_io_failed"),
			generic("process_capture_failed"),
			generic("cleanup_incomplete"),
			generic("revision_conflict"),
			generic("configuration_invalid"),
			generic("target_unavailable"),
			generic("execution_failure")
		]);
		analysisErrorProjectionSchema = projectedErrors;
	})))();
}

// dist/domain/native/nativeCallGraph.js
var nativeCallGraphNodeSchema, nativeCallGraphSchema;
function init_nativeCallGraph() {
	return (init_nativeCallGraph = __esmMin((() => {
		init_analysisErrorProjectionSchema();
		init_relationshipCoverage();
		nativeCallGraphNodeSchema = z.discriminatedUnion("status", [z.object({
			address: z.string(),
			status: z.literal("ok"),
			calls: z.array(z.string()),
			relationship_coverage: relationshipCoverageSchema,
			limitations: z.array(z.string()).optional()
		}), z.object({
			address: z.string(),
			status: z.literal("error"),
			error: analysisErrorProjectionSchema
		})]);
		nativeCallGraphSchema = z.strictObject({
			graph: z.record(z.string(), z.array(nativeCallGraphNodeSchema)),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/native/nativeObservation.js
var containingProcedureResolutionSchema, traceContainingProcedureSchema, parseContainingProcedureResolution, nativeAddressListSchema, nativeObservationSourceSchemas, parseRelatedAddresses;
function init_nativeObservation() {
	return (init_nativeObservation = __esmMin((() => {
		init_nativeProviderOutput();
		init_procedureInfo();
		init_analysisErrorCore();
		init_result();
		init_nativeCallGraph();
		containingProcedureResolutionSchema = z.discriminatedUnion("found", [z.object({
			query_address: z.string(),
			found: z.literal(true),
			procedure: procedureIdentitySchema
		}), z.object({
			query_address: z.string(),
			found: z.literal(false),
			procedure: z.null(),
			reason: z.enum(["outside_segments", "not_in_procedure"])
		})]);
		traceContainingProcedureSchema = z.union([containingProcedureResolutionSchema, z.strictObject({
			query_address: z.string(),
			status: z.literal("unavailable"),
			provider_id: z.string(),
			reason: z.string()
		})]);
		parseContainingProcedureResolution = (value) => {
			const parsed = containingProcedureResolutionSchema.safeParse(value);
			return parsed.success ? ok(parsed.data) : err(new AnalysisOutputError("resolve_containing_procedure", "expected a containing-procedure resolution", { cause: parsed.error }));
		};
		nativeAddressListSchema = z.array(z.string());
		nativeObservationSourceSchemas = {
			procedure_address: z.string(),
			procedure_callees: nativeAddressListSchema,
			procedure_callers: nativeAddressListSchema,
			xrefs: nativeAddressListSchema,
			resolve_containing_procedure: containingProcedureResolutionSchema,
			get_call_graph: nativeCallGraphSchema
		};
		parseRelatedAddresses = (value, relation, operation = relation === "callees" ? "procedure_callees" : "procedure_callers") => {
			const parsed = z.array(z.string()).safeParse(value);
			return parsed.success ? ok(parsed.data) : invalidNativeOutput(operation, `${relation} list`, parsed.error);
		};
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

// dist/domain/xmlDocument.js
/** Direct child elements in document order. An empty namespace selects unqualified elements. */
function* iterateXmlChildElements(element, local, namespace) {
	for (let child = element.firstChild; child !== null; child = child.nextSibling) {
		if (isXmlElement(child) && (local === undefined || child.localName === local) && (namespace === undefined || (child.namespaceURI ?? "") === namespace)) yield child;
	}
}
var XML_LINE_ENDING, parseTrueFalseText, isXmlElement, isUnqualifiedXmlElement, xmlChildElements, xmlChildrenNamed, xmlFirstChildNamed, xmlFirstChildTrimmedText, xmlTrimmedAttribute, xmlDirectText, xmlTrimmedDirectText, XML_FORMAT, XML_ELEMENT_DEPTH_LIMIT, XML_ELEMENT_DEPTH_ALLOWANCE, xmlDepthRecovery, notWellFormed, unsupportedDoctype, isXmlFailure, xmlDepthLimit, isXmlElementDepthLimit, xmlElementDepthConstraint, xmlFailure, declaresInternalSubset, NAME_START, NAME_MORE, XML_ELEMENT_OPENING, XML_OPENING, opensLikeXml, PUBID, SPACE, EXTERNAL_DOCTYPE, checkXmlSyntax, isWellFormedXml, xmlElementRanges, xmlAttributeQuoteRanges, StopXmlNodeCount, parseXmlDocumentWithinNodeLimit, parseXmlDocument, buildXmlDocument, literalValue, declaredDocumentType;
function init_xmlDocument() {
	return (init_xmlDocument = __esmMin((() => {
		init_result();
		init_parseFailure();
		init_fixedAllowanceRemediation();
		init_parseFailureAnalysisError();
		XML_LINE_ENDING = /\r\n?|\n/gu;
		parseTrueFalseText = (value) => {
			const folded = value?.toLowerCase();
			if (folded === "true") return true;
			if (folded === "false") return false;
			return null;
		};
		isXmlElement = (node) => node !== null && node.nodeType === 1;
		isUnqualifiedXmlElement = (node) => isXmlElement(node) && node.namespaceURI === null;
		xmlChildElements = (element) => [...iterateXmlChildElements(element)];
		xmlChildrenNamed = (element, local, namespace) => [...iterateXmlChildElements(element, local, namespace)];
		xmlFirstChildNamed = (element, local, namespace) => iterateXmlChildElements(element, local, namespace).next().value;
		xmlFirstChildTrimmedText = (element, local) => xmlFirstChildNamed(element, local)?.textContent?.trim() || null;
		xmlTrimmedAttribute = (element, name) => element.getAttribute(name)?.trim() || null;
		xmlDirectText = (node) => {
			const parts = [];
			for (let child = node.firstChild; child !== null; child = child.nextSibling) {
				if (child.nodeType === 3 || child.nodeType === 4) parts.push(child.nodeValue ?? "");
			}
			return parts.join("");
		};
		xmlTrimmedDirectText = (element) => element === undefined ? null : xmlDirectText(element).trim() || null;
		XML_FORMAT = "xml";
		XML_ELEMENT_DEPTH_LIMIT = 1024;
		XML_ELEMENT_DEPTH_ALLOWANCE = {
			name: "The XML element depth allowance",
			kind: "parser",
			limit: XML_ELEMENT_DEPTH_LIMIT,
			unit: "levels"
		};
		xmlDepthRecovery = fixedAllowanceOptions(XML_ELEMENT_DEPTH_ALLOWANCE.name, XML_ELEMENT_DEPTH_ALLOWANCE.kind, {
			limit: XML_ELEMENT_DEPTH_ALLOWANCE.limit,
			unit: XML_ELEMENT_DEPTH_ALLOWANCE.unit
		});
		notWellFormed = (cause) => malformedInput(XML_FORMAT, `XML is not well-formed${cause instanceof Error ? `: ${cause.message}` : ""}`, { cause });
		unsupportedDoctype = (field) => unsupportedInput(XML_FORMAT, field === "doctype" ? "XML document types are unsupported" : "XML document type internal subsets are unsupported", { field });
		isXmlFailure = (cause) => cause instanceof ParseFailureError && cause.failure.format === XML_FORMAT && (cause.kind === "malformed" || cause.kind === "unsupported" || cause.kind === "limit");
		xmlDepthLimit = (depth) => decodeLimit(XML_FORMAT, `XML element depth exceeds ${String(XML_ELEMENT_DEPTH_LIMIT)}. This release has no runtime override for this ceiling.`, {
			name: "xml-element-depth",
			maximum: XML_ELEMENT_DEPTH_LIMIT,
			required: depth
		});
		isXmlElementDepthLimit = (cause) => isParseLimit(cause, XML_FORMAT) && cause.failure.limit.name === "xml-element-depth";
		xmlElementDepthConstraint = (operation, path, cause) => {
			if (!isXmlElementDepthLimit(cause)) return undefined;
			return parseLimitConstraint(operation, "memory", cause, {
				...path === undefined ? {} : { path },
				...xmlDepthRecovery
			});
		};
		xmlFailure = (cause) => isXmlFailure(cause) ? cause : notWellFormed(cause);
		declaresInternalSubset = (declaration) => declaration.replace(/"[^"]*"|'[^']*'/gu, "").includes("[");
		NAME_START = String.raw`:A-Z_a-z\u{C0}-\u{D6}\u{D8}-\u{F6}\u{F8}-\u{2FF}\u{370}-\u{37D}\u{37F}-\u{1FFF}\u{200C}\u{200D}\u{2070}-\u{218F}\u{2C00}-\u{2FEF}\u{3001}-\u{D7FF}\u{F900}-\u{FDCF}\u{FDF0}-\u{FFFD}\u{10000}-\u{EFFFF}`;
		NAME_MORE = String.raw`\-.0-9\u{B7}\u{300}-\u{36F}\u{203F}\u{2040}`;
		XML_ELEMENT_OPENING = String.raw`<[${NAME_START}][${NAME_START}${NAME_MORE}]*(?=[ \t\r\n]|/?>)`;
		XML_OPENING = new RegExp(`^(?:<\\?xml\\b|<!DOCTYPE\\b|${XML_ELEMENT_OPENING})`, "u");
		opensLikeXml = (source) => XML_OPENING.test(source);
		PUBID = String.raw`\n\r a-zA-Z0-9\-()+,./:=?;!*#@$_%`;
		SPACE = String.raw`[ \t\r\n]`;
		EXTERNAL_DOCTYPE = new RegExp(`^${SPACE}+[${NAME_START}][${NAME_START}${NAME_MORE}]*` + `(?:${SPACE}+(?:SYSTEM|PUBLIC${SPACE}+(?:"[${PUBID}']*"|'[${PUBID}]*'))` + `${SPACE}+(?:"[^"]*"|'[^']*'))?${SPACE}*$`, "u");
		checkXmlSyntax = (source, doctype, listen, nameSupported) => {
			const syntax = new SaxesParser({
				xmlns: true,
				defaultXMLVersion: "1.0",
				forceXMLVersion: true
			});
			let depth = 0;
			const openHandlers = [];
			const closeHandlers = [];
			syntax.on("opentagstart", (tag) => {
				depth += 1;
				if (depth > 1024) throw xmlDepthLimit(depth);
				for (const handler of openHandlers) handler(tag);
			});
			syntax.on("closetag", (...args) => {
				for (const handler of closeHandlers) handler(...args);
				if (depth > 0) depth -= 1;
			});
			const install = syntax.on.bind(syntax);
			const remove = syntax.off.bind(syntax);
			syntax.on = ((name, handler) => {
				if (name === "opentagstart") {
					openHandlers.push(handler);
					return;
				}
				if (name === "closetag") {
					closeHandlers.push(handler);
					return;
				}
				install(name, handler);
			});
			syntax.off = ((name) => {
				if (name === "opentagstart") {
					openHandlers.length = 0;
					return;
				}
				if (name === "closetag") {
					closeHandlers.length = 0;
					return;
				}
				remove(name);
			});
			listen?.(syntax);
			const checkName = (name) => {
				if (nameSupported !== undefined && !nameSupported(name)) throw notWellFormed();
			};
			if (nameSupported !== undefined) {
				syntax.on("opentagstart", (tag) => checkName(tag.name));
				syntax.on("attribute", (attribute) => checkName(attribute.name));
				syntax.on("processinginstruction", (instruction) => checkName(instruction.target));
			}
			if (doctype !== "allow") syntax.on("doctype", (declaration) => {
				if (doctype === "reject") throw unsupportedDoctype("doctype");
				if (declaresInternalSubset(declaration)) throw unsupportedDoctype("internal-subset");
				if (!EXTERNAL_DOCTYPE.test(declaration)) throw notWellFormed();
				checkName(declaration.trimStart().split(/[ \t\r\n]/u, 1)[0] ?? "");
			});
			syntax.write(source).close();
		};
		isWellFormedXml = (source, policy) => {
			try {
				checkXmlSyntax(source, policy.doctype, undefined, policy.nameSupported);
				return true;
			} catch {
				return false;
			}
		};
		xmlElementRanges = (source, select, policy) => {
			const ranges = [];
			let start = 0;
			let selectedDepth = 0;
			try {
				checkXmlSyntax(source, policy.doctype, (syntax) => {
					syntax.on("opentagstart", () => {
						if (selectedDepth > 0) selectedDepth += 1;
						else start = source.lastIndexOf("<", syntax.position - 1);
					});
					syntax.on("opentag", (tag) => {
						if (selectedDepth > 0) return;
						const picked = select({
							uri: tag.uri,
							local: tag.local,
							attribute: (uri, local) => Object.values(tag.attributes).find((attribute) => attribute.uri === uri && attribute.local === local)?.value
						});
						if (picked) selectedDepth = 1;
					});
					syntax.on("closetag", () => {
						if (selectedDepth === 0) return;
						selectedDepth -= 1;
						if (selectedDepth === 0) ranges.push({
							start,
							end: syntax.position
						});
					});
				});
				return ok(ranges);
			} catch (cause) {
				return err(xmlFailure(cause));
			}
		};
		xmlAttributeQuoteRanges = (source) => {
			const ranges = [];
			let reader;
			try {
				checkXmlSyntax(source, "allow", (syntax) => {
					reader = syntax;
					syntax.on("attribute", () => {
						const end = syntax.position - 1;
						const quote = source[end];
						if (quote !== "\"" && quote !== "'") throw notWellFormed();
						const start = source.lastIndexOf(quote, end - 1);
						if (start < 0) throw notWellFormed();
						ranges.push({
							start,
							end
						});
					});
				});
				return ok(ranges);
			} catch (cause) {
				return err({
					error: xmlFailure(cause),
					ranges,
					examined: Math.max(0, (reader?.position ?? 0) - 1)
				});
			}
		};
		StopXmlNodeCount = class extends Error {};
		parseXmlDocumentWithinNodeLimit = (source, policy) => {
			let nodes = 0;
			let doctypeSeen = false;
			let failure;
			const count = () => {
				nodes += 1;
				if (nodes > policy.maximumNodes) throw new StopXmlNodeCount();
			};
			try {
				checkXmlSyntax(source, "allow", (syntax) => {
					syntax.on("error", (cause) => {
						throw notWellFormed(cause);
					});
					syntax.on("doctype", () => {
						doctypeSeen = true;
					});
					syntax.on("opentagstart", count);
					syntax.on("attribute", count);
					syntax.on("text", count);
					syntax.on("cdata", count);
					syntax.on("comment", count);
					syntax.on("processinginstruction", count);
				});
			} catch (cause) {
				if (cause instanceof StopXmlNodeCount) return err({
					kind: "node-limit",
					maximum: policy.maximumNodes,
					required: nodes
				});
				if (!isXmlFailure(cause)) throw cause;
				failure = cause;
			}
			if (doctypeSeen) return err(unsupportedDoctype("doctype"));
			return failure === undefined ? buildXmlDocument(source, policy.lineEndings) : err(failure);
		};
		parseXmlDocument = (source, policy) => {
			try {
				checkXmlSyntax(source, policy.doctype, undefined, policy.nameSupported);
			} catch (cause) {
				return err(xmlFailure(cause));
			}
			return buildXmlDocument(source, policy.lineEndings);
		};
		buildXmlDocument = (source, lineEndings) => {
			try {
				return ok(new DOMParser({
					normalizeLineEndings: lineEndings === "preserve" ? (text) => text : (text) => text.replace(XML_LINE_ENDING, "\n"),
					onError: onErrorStopParsing
				}).parseFromString(source, "application/xml"));
			} catch (cause) {
				return err(xmlFailure(cause));
			}
		};
		literalValue = (literal) => literal === "" ? null : literal.slice(1, -1);
		declaredDocumentType = (document) => {
			const doctype = document.doctype;
			if (doctype === null) return undefined;
			const publicId = literalValue(doctype.publicId);
			return {
				name: doctype.name,
				publicId: publicId === null ? null : publicId.replace(/[ \r\n]+/gu, " ").replace(/^ | $/gu, ""),
				systemId: literalValue(doctype.systemId)
			};
		};
	})))();
}

// dist/domain/firmware/firmwareSvdXml.js
var readSvdDeviceElement, readSvdPeripherals, createSvdExpansionCharge;
function init_firmwareSvdXml() {
	return (init_firmwareSvdXml = __esmMin((() => {
		init_budget();
		init_parseFailure();
		init_result();
		init_xmlDocument();
		init_firmwareSvdBudgets();
		readSvdDeviceElement = (xml, maximumNodes, limitLabel = "ceiling") => {
			const parsed = parseXmlDocumentWithinNodeLimit(xml, {
				maximumNodes,
				lineEndings: "normalize"
			});
			if (!parsed.ok) {
				const failure = parsed.error;
				return "kind" in failure && failure.kind === "node-limit" ? err(decodeLimit("cmsis-svd", `svd_xml exceeded the ${String(failure.maximum)}-node XML ${limitLabel}`, {
					name: "max_svd_xml_nodes",
					maximum: failure.maximum
				})) : err(failure);
			}
			const root = parsed.value.documentElement;
			return root === null || root.localName !== "device" ? err(malformedInput("cmsis-svd", "CMSIS-SVD root element must be <device>.")) : ok(root);
		};
		readSvdPeripherals = (xml, options) => {
			const maxXmlNodes = options?.maxXmlNodes ?? SVD_PARAMETER_BUDGETS.max_svd_xml_nodes.default_value;
			const maxExpandedChars = options?.maxExpandedChars ?? SVD_PARAMETER_BUDGETS.max_svd_expanded_chars.default_value;
			const root = readSvdDeviceElement(xml, maxXmlNodes);
			if (!root.ok) return root;
			return ok({
				peripheralsEl: xmlFirstChildNamed(root.value, "peripherals"),
				maxExpandedChars
			});
		};
		createSvdExpansionCharge = (maximum, detail) => {
			const budget = new Budget(maximum);
			return (chars) => budget.tryCharge(chars) ? null : decodeLimit("cmsis-svd", detail(), {
				name: "max_svd_expanded_chars",
				maximum,
				required: budget.used + chars
			});
		};
	})))();
}

// dist/domain/firmware/firmwareLiteralPoolRegions.js
function* parseRegisterTemplatesSteps(registersEl, cursor) {
	const rootChildren = [];
	const stack = [{
		el: registersEl,
		isRoot: true,
		name: null,
		derivedFrom: null,
		relOffset: 0,
		ownSizeBits: null,
		dim: 1,
		dimIncrement: 0,
		dimIndex: null,
		parentChildren: rootChildren,
		entered: false,
		parsedChildren: rootChildren
	}];
	while (stack.length > 0) {
		cursor.stepsSinceYield += 1;
		if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
			cursor.stepsSinceYield = 0;
			yield "step";
		}
		const frame = stack[stack.length - 1];
		if (!frame.entered) {
			frame.entered = true;
			const pendingSubframes = [];
			for (let node = frame.el.firstChild; node !== null; node = node.nextSibling) {
				cursor.stepsSinceYield += 1;
				if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
					cursor.stepsSinceYield = 0;
					yield "step";
				}
				if (node.nodeType !== 1) continue;
				const child = node;
				if (child.localName === "register") {
					const reg = parseRegisterTemplate(child);
					if (reg !== null) frame.parsedChildren.push(reg);
					continue;
				}
				if (child.localName !== "cluster") continue;
				const offsetText = xmlFirstChildTrimmedText(child, "addressOffset");
				if (offsetText === null) continue;
				const clusterOffset = parseUnsigned32(offsetText);
				if (clusterOffset === null) continue;
				const ownSizeText = xmlFirstChildTrimmedText(child, "size");
				const ownSizeBits = ownSizeText !== null ? parseUnsigned32(ownSizeText) : null;
				if (ownSizeText !== null && (ownSizeBits === null || ownSizeBits === 0)) {
					continue;
				}
				const dimText = xmlFirstChildTrimmedText(child, "dim");
				const dimIndex = xmlFirstChildTrimmedText(child, "dimIndex");
				let dim = 1;
				let dimIncrement = 0;
				if (dimText !== null) {
					const parsedDim = parseUnsigned32(dimText);
					const incText = xmlFirstChildTrimmedText(child, "dimIncrement");
					const parsedInc = incText !== null ? parseUnsigned32(incText) : null;
					if (parsedDim === null || parsedDim === 0 || parsedInc === null || parsedInc === 0) {
						continue;
					}
					dim = parsedDim;
					dimIncrement = parsedInc;
				}
				pendingSubframes.push({
					el: child,
					isRoot: false,
					name: xmlFirstChildTrimmedText(child, "name"),
					derivedFrom: trimmedAttrCaseInsensitive(child, "derivedfrom"),
					relOffset: clusterOffset,
					ownSizeBits,
					dim,
					dimIncrement,
					dimIndex: dimText !== null ? dimIndex : null,
					parentChildren: frame.parsedChildren,
					entered: false,
					parsedChildren: []
				});
			}
			for (let i = pendingSubframes.length - 1; i >= 0; i -= 1) {
				stack.push(pendingSubframes[i]);
			}
			continue;
		}
		stack.pop();
		if (frame.isRoot || frame.parsedChildren.length === 0 && frame.derivedFrom === null) {
			continue;
		}
		let childFrames = 0n;
		let childHasDerived = frame.derivedFrom !== null;
		for (const c of frame.parsedChildren) {
			childFrames += c.expandedFrames;
			if (c.hasDerivedRef) childHasDerived = true;
		}
		const dimBig = BigInt(frame.dim);
		frame.parentChildren.push({
			kind: "cluster",
			name: frame.name,
			derivedFrom: frame.derivedFrom,
			relOffset: frame.relOffset,
			ownSizeBits: frame.ownSizeBits,
			dim: frame.dim,
			dimIncrement: frame.dimIncrement,
			dimIndex: frame.dimIndex,
			children: frame.parsedChildren,
			expandedFrames: dimBig * (1n + childFrames),
			hasDerivedRef: childHasDerived
		});
	}
	return rootChildren;
}
function* resolvePeripheralLayoutSteps(startName, byName, deviceDefaultBits, memo, unnamedCounter, treeBudget, cursor) {
	const existing = memo.get(startName);
	if (existing !== undefined) return existing;
	const chain = [];
	const inChain = new Set();
	let current = startName;
	let baseLayout = makeEmptyLayout(deviceDefaultBits);
	while (current !== null) {
		cursor.stepsSinceYield += 1;
		if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
			cursor.stepsSinceYield = 0;
			yield "step";
		}
		const cached = memo.get(current);
		if (cached !== undefined) {
			baseLayout = cached;
			break;
		}
		if (inChain.has(current)) {
			baseLayout = makeEmptyLayout(deviceDefaultBits);
			break;
		}
		const entry = byName.get(current);
		if (entry === undefined) {
			baseLayout = makeEmptyLayout(deviceDefaultBits);
			break;
		}
		chain.push(entry);
		inChain.add(current);
		current = entry.derivedFrom;
	}
	let running = baseLayout;
	for (let i = chain.length - 1; i >= 0; i -= 1) {
		cursor.stepsSinceYield += 1;
		if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
			cursor.stepsSinceYield = 0;
			yield "step";
		}
		const node = chain[i];
		const effectiveDefaultBits = node.ownSizeBits ?? running.effectiveDefaultBits ?? deviceDefaultBits;
		const blocks = node.hasDeclaredBlocks ? node.ownBlocks : running.blocks;
		let regTree = node.hasDeclaredBlocks && node.ownRegTemplates === null ? null : running.regTree;
		if (node.ownRegTemplates !== null) {
			const ownerId = treeBudget.nextOwnerId += 1;
			for (let t = 0; t < node.ownRegTemplates.length; t += 1) {
				cursor.stepsSinceYield += 1;
				if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
					cursor.stepsSinceYield = 0;
					yield "step";
				}
				const tmpl = node.ownRegTemplates[t];
				const key = tmpl.name !== null ? `N:${tmpl.name}` : `U:${String(unnamedCounter.nextId += 1)}`;
				const updatedTree = upsertRegNode(regTree, key, tmpl, ownerId, treeBudget);
				if (updatedTree === null) return null;
				regTree = updatedTree;
			}
		}
		const next = {
			effectiveDefaultBits,
			blocks,
			regTree
		};
		treeBudget.memoizedFrames += BigInt(next.blocks.length) + (next.regTree?.totalFrames ?? 0n);
		if (treeBudget.memoizedFrames >= MAX_MEASURABLE_SVD_WORK) {
			return null;
		}
		memo.set(node.name, next);
		running = next;
	}
	return running;
}
function* measureTemplateIntervalsSteps(item, env, cursor) {
	if (item.kind === "register") {
		return registerFactsIntervals(resolveRegisterItemFacts(item, {
			scopeItems: env.scopeItems,
			peripheral: env.peripheral,
			defaultBits: env.defaultBits
		}, env.resolverCtx));
	}
	const bitsKey = env.defaultBits ?? 0;
	if (!item.hasDerivedRef) {
		const cached = env.cache.get(item)?.get(bitsKey);
		if (cached !== undefined) return cached;
	}
	const stack = [{
		cluster: item,
		scopeItems: env.scopeItems,
		bits: env.defaultBits,
		resolved: null,
		entered: false
	}];
	const localSums = new Map();
	let rootResult = 0n;
	while (stack.length > 0) {
		cursor.stepsSinceYield += 1;
		if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
			cursor.stepsSinceYield = 0;
			yield "step";
		}
		const top = stack[stack.length - 1];
		const topKey = top.bits ?? 0;
		if (!top.cluster.hasDerivedRef && env.cache.get(top.cluster)?.has(topKey) === true) {
			const val = env.cache.get(top.cluster).get(topKey);
			stack.pop();
			if (stack.length === 0) rootResult = val;
			continue;
		}
		if (!top.entered) {
			top.entered = true;
			top.resolved = resolveClusterItemFacts(top.cluster, {
				scopeItems: top.scopeItems,
				peripheral: env.peripheral,
				defaultBits: top.bits
			}, env.resolverCtx);
			if (top.resolved === null) {
				localSums.set(top, 0n);
				stack.pop();
				if (stack.length === 0) rootResult = 0n;
				continue;
			}
			const effBits = top.resolved.clusterBits;
			const children = top.resolved.children;
			for (let i = children.length - 1; i >= 0; i -= 1) {
				const ch = children[i];
				if (ch.kind === "cluster") {
					const chKey = effBits ?? 0;
					if (ch.hasDerivedRef || env.cache.get(ch)?.has(chKey) !== true) {
						stack.push({
							cluster: ch,
							scopeItems: children,
							bits: effBits,
							resolved: null,
							entered: false
						});
					}
				}
			}
			continue;
		}
		stack.pop();
		const resolved = top.resolved;
		const effBits = resolved.clusterBits;
		const children = resolved.children;
		let childSum = 0n;
		for (const ch of children) {
			cursor.stepsSinceYield += 1;
			if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
				cursor.stepsSinceYield = 0;
				yield "step";
			}
			if (ch.kind === "register") {
				childSum += registerFactsIntervals(resolveRegisterItemFacts(ch, {
					scopeItems: children,
					peripheral: env.peripheral,
					defaultBits: effBits
				}, env.resolverCtx));
			} else if (!ch.hasDerivedRef) {
				childSum += env.cache.get(ch).get(effBits ?? 0);
			} else {
				childSum += yield* measureTemplateIntervalsSteps(ch, {
					scopeItems: children,
					peripheral: env.peripheral,
					defaultBits: effBits,
					cache: env.cache,
					resolverCtx: env.resolverCtx
				}, cursor);
			}
		}
		const total = BigInt(top.cluster.dim) * childSum;
		if (!top.cluster.hasDerivedRef) {
			let byBits = env.cache.get(top.cluster);
			if (byBits === undefined) {
				byBits = new Map();
				env.cache.set(top.cluster, byBits);
			}
			byBits.set(topKey, total);
		}
		localSums.set(top, total);
		if (stack.length === 0) rootResult = total;
	}
	if (!item.hasDerivedRef) {
		return env.cache.get(item).get(bitsKey);
	}
	return rootResult;
}
function* measureRegTreeIntervalsSteps(peripheral, caches, cursor) {
	const root = peripheral.regTree;
	const defaultBits = peripheral.effectiveDefaultBits;
	if (root === null) return 0n;
	const bitsKey = defaultBits ?? 0;
	if (!root.hasDerivedRef) {
		const existing = caches.treeCache.get(root)?.get(bitsKey);
		if (existing !== undefined) return existing;
	}
	const stack = [{
		node: root,
		entered: false
	}];
	const nodeSums = new Map();
	while (stack.length > 0) {
		cursor.stepsSinceYield += 1;
		if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
			cursor.stepsSinceYield = 0;
			yield "step";
		}
		const top = stack[stack.length - 1];
		if (!top.node.hasDerivedRef && caches.treeCache.get(top.node)?.has(bitsKey) === true) {
			stack.pop();
			continue;
		}
		if (!top.entered) {
			top.entered = true;
			if (top.node.right !== null && (top.node.right.hasDerivedRef || caches.treeCache.get(top.node.right)?.has(bitsKey) !== true)) {
				stack.push({
					node: top.node.right,
					entered: false
				});
			}
			if (top.node.left !== null && (top.node.left.hasDerivedRef || caches.treeCache.get(top.node.left)?.has(bitsKey) !== true)) {
				stack.push({
					node: top.node.left,
					entered: false
				});
			}
			continue;
		}
		stack.pop();
		const ownIntervals = yield* measureTemplateIntervalsSteps(top.node.item, {
			scopeItems: null,
			peripheral,
			defaultBits,
			cache: caches.itemCache,
			resolverCtx: caches.resolverCtx
		}, cursor);
		const leftIntervals = top.node.left === null ? 0n : top.node.left.hasDerivedRef ? nodeSums.get(top.node.left) ?? 0n : caches.treeCache.get(top.node.left).get(bitsKey);
		const rightIntervals = top.node.right === null ? 0n : top.node.right.hasDerivedRef ? nodeSums.get(top.node.right) ?? 0n : caches.treeCache.get(top.node.right).get(bitsKey);
		const sum = ownIntervals + leftIntervals + rightIntervals;
		if (!top.node.hasDerivedRef) {
			let byBits = caches.treeCache.get(top.node);
			if (byBits === undefined) {
				byBits = new Map();
				caches.treeCache.set(top.node, byBits);
			}
			byBits.set(bitsKey, sum);
		} else {
			nodeSums.set(top.node, sum);
		}
	}
	return root.hasDerivedRef ? nodeSums.get(root) ?? 0n : caches.treeCache.get(root).get(bitsKey);
}
function* collectRegTreeTemplatesSteps(root, cursor) {
	if (root === null) return [];
	const items = [];
	const stack = [];
	let cur = root;
	while (cur !== null || stack.length > 0) {
		while (cur !== null) {
			cursor.stepsSinceYield += 1;
			if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
				cursor.stepsSinceYield = 0;
				yield "step";
			}
			stack.push(cur);
			cur = cur.left;
		}
		const popped = stack.pop();
		items.push(popped.item);
		cur = popped.right;
	}
	return items;
}
function* materializeRegTemplatesSteps(rootTemplates, peripheral, resolverCtx, cursor) {
	if (rootTemplates.length === 0) return [];
	const descriptors = [];
	const stack = [{
		items: rootTemplates,
		isRootScope: true,
		baseOffset: 0,
		defaultBits: peripheral.effectiveDefaultBits
	}];
	while (stack.length > 0) {
		cursor.stepsSinceYield += 1;
		if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
			cursor.stepsSinceYield = 0;
			yield "step";
		}
		const frame = stack.pop();
		const scopeItems = frame.isRootScope ? null : frame.items;
		for (let i = frame.items.length - 1; i >= 0; i -= 1) {
			cursor.stepsSinceYield += 1;
			if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
				cursor.stepsSinceYield = 0;
				yield "step";
			}
			const item = frame.items[i];
			if (item.kind === "register") {
				const offset = frame.baseOffset + item.relOffset;
				if (offset > 0xffffffff) continue;
				const facts = resolveRegisterItemFacts(item, {
					scopeItems,
					peripheral,
					defaultBits: frame.defaultBits
				}, resolverCtx);
				if (facts === null) continue;
				const { bitWidth, dim, dimIncrement } = facts;
				if (bitWidth === null || bitWidth === 0) continue;
				const singleBytes = Math.ceil(bitWidth / 8);
				if (singleBytes <= 0) continue;
				if (dim === null) {
					descriptors.push({
						offset,
						size: singleBytes,
						count: 1,
						stride: 0
					});
					continue;
				}
				const inc = dimIncrement ?? singleBytes;
				if (inc < singleBytes) continue;
				if (inc === singleBytes) {
					descriptors.push({
						offset,
						size: Math.min(4294967296, dim * singleBytes),
						count: 1,
						stride: 0
					});
				} else {
					descriptors.push({
						offset,
						size: singleBytes,
						count: dim,
						stride: inc
					});
				}
				continue;
			}
			const clusterFacts = resolveClusterItemFacts(item, {
				scopeItems,
				peripheral,
				defaultBits: frame.defaultBits
			}, resolverCtx);
			if (clusterFacts === null) continue;
			for (let idx = item.dim - 1; idx >= 0; idx -= 1) {
				cursor.stepsSinceYield += 1;
				if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
					cursor.stepsSinceYield = 0;
					yield "step";
				}
				const instBase = frame.baseOffset + item.relOffset + idx * item.dimIncrement;
				if (instBase <= 0xffffffff) {
					stack.push({
						items: clusterFacts.children,
						isRootScope: false,
						baseOffset: instBase,
						defaultBits: clusterFacts.clusterBits
					});
				}
			}
		}
	}
	return descriptors;
}
function* buildDisjointSegmentsSteps(intervals) {
	if (intervals.length === 0) return [];
	const owners = [];
	const ownersByName = new Map();
	const indexed = [];
	const coords = new Set();
	for (let i = 0; i < intervals.length; i += 1) {
		if (i > 0 && i % SVD_COOPERATIVE_STEP === 0) yield "step";
		const iv = intervals[i];
		let byBase = ownersByName.get(iv.name);
		if (byBase === undefined) {
			byBase = new Map();
			ownersByName.set(iv.name, byBase);
		}
		let ownerId = byBase.get(iv.peripheralBase);
		if (ownerId === undefined) {
			ownerId = owners.length;
			owners.push({
				name: iv.name,
				baseAddress: iv.peripheralBase
			});
			byBase.set(iv.peripheralBase, ownerId);
		}
		indexed.push({
			ownerId,
			startAddress: iv.startAddress,
			endAddress: iv.endAddress,
			span: iv.endAddress - iv.startAddress
		});
		coords.add(iv.startAddress);
		coords.add(iv.endAddress);
	}
	const starts = [...indexed].sort((a, b) => a.startAddress - b.startAddress || a.endAddress - b.endAddress);
	const ends = [...indexed].sort((a, b) => a.endAddress - b.endAddress || a.startAddress - b.startAddress);
	const points = [...coords].sort((a, b) => a - b);
	const bucketsBySpan = new Map();
	const inHeap = new Set();
	const spanHeap = new MinNumberHeap();
	const segments = [];
	let startIdx = 0;
	let endIdx = 0;
	for (let i = 0; i + 1 < points.length; i += 1) {
		if (i > 0 && i % SVD_COOPERATIVE_STEP === 0 || spanHeap.ops >= SVD_COOPERATIVE_STEP) {
			spanHeap.ops = 0;
			yield "step";
		}
		const segStart = points[i];
		const segEnd = points[i + 1];
		while (endIdx < ends.length && ends[endIdx].endAddress <= segStart) {
			const iv = ends[endIdx];
			const bucket = bucketsBySpan.get(iv.span);
			if (bucket !== undefined) {
				const nextCount = (bucket.get(iv.ownerId) ?? 0) - 1;
				if (nextCount <= 0) {
					bucket.delete(iv.ownerId);
				} else {
					bucket.set(iv.ownerId, nextCount);
				}
			}
			endIdx += 1;
		}
		while (startIdx < starts.length && starts[startIdx].startAddress <= segStart) {
			const iv = starts[startIdx];
			if (iv.endAddress > segStart) {
				let bucket = bucketsBySpan.get(iv.span);
				if (bucket === undefined) {
					bucket = new Map();
					bucketsBySpan.set(iv.span, bucket);
				}
				bucket.set(iv.ownerId, (bucket.get(iv.ownerId) ?? 0) + 1);
				if (!inHeap.has(iv.span)) {
					inHeap.add(iv.span);
					spanHeap.push(iv.span);
				}
			}
			startIdx += 1;
		}
		while (spanHeap.peek() !== undefined) {
			const minSpan = spanHeap.peek();
			const bucket = bucketsBySpan.get(minSpan);
			if (bucket === undefined || bucket.size === 0) {
				spanHeap.pop();
				inHeap.delete(minSpan);
				bucketsBySpan.delete(minSpan);
			} else {
				break;
			}
		}
		const activeSpan = spanHeap.peek();
		if (activeSpan === undefined) continue;
		const activeBucket = bucketsBySpan.get(activeSpan);
		const match = activeBucket.size > 1 ? null : owners[activeBucket.keys().next().value];
		const prev = segments[segments.length - 1];
		const sameMatch = prev !== undefined && prev.endAddress === segStart && (prev.match === null && match === null || prev.match !== null && match !== null && prev.match.name === match.name && prev.match.baseAddress === match.baseAddress);
		if (sameMatch && prev !== undefined) {
			segments[segments.length - 1] = {
				startAddress: prev.startAddress,
				endAddress: segEnd,
				match: prev.match
			};
		} else {
			segments.push({
				startAddress: segStart,
				endAddress: segEnd,
				match
			});
		}
	}
	return segments;
}
function* collectRawSvdPeripheralsSteps(peripheralsEl, cursor) {
	const rawEntries = [];
	const byName = new Map();
	for (let node = peripheralsEl.firstChild; node !== null; node = node.nextSibling) {
		cursor.stepsSinceYield += 1;
		if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
			cursor.stepsSinceYield = 0;
			yield "step";
		}
		if (node.nodeType !== 1) continue;
		const periphEl = node;
		if (periphEl.localName !== "peripheral") continue;
		const name = xmlFirstChildTrimmedText(periphEl, "name");
		const baseText = xmlFirstChildTrimmedText(periphEl, "baseAddress");
		if (name === null || baseText === null) continue;
		const baseAddress = parseUnsigned32(baseText);
		if (baseAddress === null) continue;
		if (byName.has(name)) {
			return err(malformedInput("cmsis-svd", `CMSIS-SVD declares duplicate <peripheral> name ${JSON.stringify(name)}.`));
		}
		const rawDerived = periphEl.getAttribute("derivedFrom");
		const derivedAttr = (rawDerived ?? "").trim();
		const derivedFrom = derivedAttr.length > 0 ? derivedAttr : null;
		const sizeText = xmlFirstChildTrimmedText(periphEl, "size");
		const ownSizeBits = sizeText !== null ? parseUnsigned32(sizeText) : null;
		const hasDeclaredBlocks = xmlChildrenNamed(periphEl, "addressBlock").length > 0;
		const ownBlocks = extractAddressBlockDescriptors(periphEl);
		let ownRegTemplates = null;
		const registersEl = xmlFirstChildNamed(periphEl, "registers");
		if (registersEl !== undefined) {
			ownRegTemplates = yield* parseRegisterTemplatesSteps(registersEl, cursor);
		}
		const entry = {
			name,
			baseAddress,
			derivedFrom,
			ownSizeBits,
			hasDeclaredBlocks,
			ownBlocks,
			ownRegTemplates
		};
		rawEntries.push(entry);
		byName.set(name, entry);
	}
	return ok({
		rawEntries,
		byName
	});
}
function* expandSvdIntervalsSteps(rawEntries, memo, resolverCtx, cursor) {
	const intervals = [];
	for (const entry of rawEntries) {
		const resolved = memo.get(entry.name);
		if (resolved === undefined) continue;
		let regDescriptors = [];
		if (resolved.regTree !== null) {
			const mergedTemplates = yield* collectRegTreeTemplatesSteps(resolved.regTree, cursor);
			regDescriptors = yield* materializeRegTemplatesSteps(mergedTemplates, resolved, resolverCtx, cursor);
		}
		const periphIntervals = [];
		for (const source of [resolved.blocks, regDescriptors]) {
			for (const desc of source) {
				for (let idx = 0; idx < desc.count; idx += 1) {
					cursor.stepsSinceYield += 1;
					if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
						cursor.stepsSinceYield = 0;
						yield "step";
					}
					const relOffset = desc.offset + idx * desc.stride;
					const startAddress = entry.baseAddress + relOffset;
					if (startAddress >= 4294967296) break;
					const endAddress = Math.min(4294967296, startAddress + desc.size);
					if (endAddress <= startAddress) continue;
					periphIntervals.push({
						name: entry.name,
						peripheralBase: entry.baseAddress,
						startAddress,
						endAddress
					});
				}
			}
		}
		for (const iv of coalescePeripheralIntervals(periphIntervals)) {
			intervals.push(iv);
		}
	}
	return intervals;
}
function* measurePeripheralWorkSteps(rawEntries, byName, state, cursor) {
	for (let i = 0; i < rawEntries.length; i += 1) {
		cursor.stepsSinceYield += 1;
		if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
			cursor.stepsSinceYield = 0;
			yield "step";
		}
		const resolved = yield* resolvePeripheralLayoutSteps(rawEntries[i].name, byName, state.deviceDefaultBits, state.memo, state.unnamedCounter, state.treeBudget, cursor);
		if (resolved === null) {
			const lowerBound = state.treeBudget.memoizedFrames > state.treeBudget.maxNodes ? state.treeBudget.memoizedFrames : state.treeBudget.maxNodes + 1n;
			return {
				totalRequired: lowerBound,
				cappedAtCeiling: true
			};
		}
	}
	const caches = {
		treeCache: new WeakMap(),
		itemCache: new WeakMap(),
		resolverCtx: state.resolverCtx
	};
	let totalFrames = 0n;
	let totalIntervals = 0n;
	for (let i = 0; i < rawEntries.length; i += 1) {
		cursor.stepsSinceYield += 1;
		if (cursor.stepsSinceYield >= SVD_COOPERATIVE_STEP) {
			cursor.stepsSinceYield = 0;
			yield "step";
		}
		const resolved = state.memo.get(rawEntries[i].name);
		if (resolved === undefined) continue;
		totalIntervals += BigInt(resolved.blocks.length);
		if (resolved.regTree !== null) {
			totalFrames += resolved.regTree.totalFrames;
			totalIntervals += yield* measureRegTreeIntervalsSteps(resolved, caches, cursor);
		}
		if (totalFrames >= MAX_MEASURABLE_SVD_WORK || totalIntervals >= MAX_MEASURABLE_SVD_WORK) {
			return {
				totalRequired: totalFrames > totalIntervals ? totalFrames : totalIntervals,
				cappedAtCeiling: true
			};
		}
	}
	return {
		totalRequired: totalFrames > totalIntervals ? totalFrames : totalIntervals,
		cappedAtCeiling: false
	};
}
/** Cooperative generator parsing CMSIS-SVD `<peripheral>` spans and multi-hop `derivedFrom` chains. */
function* parseSvdPeripheralSpansSteps(svdXml, maxSvdNodes = SVD_PARAMETER_BUDGETS.max_svd_xml_nodes.default_value) {
	const root = readSvdDeviceElement(svdXml, maxSvdNodes, "budget");
	if (!root.ok) return root;
	const peripheralsEl = xmlFirstChildNamed(root.value, "peripherals");
	if (peripheralsEl === undefined) return ok(EMPTY_SVD_PERIPHERAL_PROFILE);
	const devSizeText = xmlFirstChildTrimmedText(root.value, "size");
	const deviceDefaultBits = devSizeText !== null ? parseUnsigned32(devSizeText) : null;
	const cursor = { stepsSinceYield: 0 };
	const rawResult = yield* collectRawSvdPeripheralsSteps(peripheralsEl, cursor);
	if (!rawResult.ok) return rawResult;
	const { rawEntries, byName } = rawResult.value;
	const memo = new Map();
	const unnamedCounter = { nextId: 0 };
	const treeBudget = {
		maxNodes: BigInt(maxSvdNodes),
		allocatedNodes: 0n,
		memoizedFrames: 0n,
		nextOwnerId: 0
	};
	const resolverCtx = {
		memo,
		scopeIndexCache: new WeakMap(),
		treeDimIndexCache: new WeakMap()
	};
	const { totalRequired, cappedAtCeiling } = yield* measurePeripheralWorkSteps(rawEntries, byName, {
		deviceDefaultBits,
		memo,
		unnamedCounter,
		treeBudget,
		resolverCtx
	}, cursor);
	if (totalRequired > BigInt(maxSvdNodes)) {
		return err(decodeLimit("cmsis-svd", `svd_xml peripheral inheritance and register clusters expand to ${cappedAtCeiling ? "at least " : ""}${String(totalRequired)} items, exceeding max_svd_xml_nodes (${String(maxSvdNodes)}).`, {
			name: "max_svd_xml_nodes",
			maximum: maxSvdNodes,
			...cappedAtCeiling ? {} : { required: Number(totalRequired) }
		}));
	}
	const intervals = yield* expandSvdIntervalsSteps(rawEntries, memo, resolverCtx, cursor);
	const segments = yield* buildDisjointSegmentsSteps(intervals);
	return ok({
		peripheralCount: rawEntries.length,
		intervals,
		segments
	});
}
var EMPTY_SVD_PERIPHERAL_PROFILE, CLASSIFICATION_CACHE_CAPACITY, SVD_COOPERATIVE_STEP, parseUnsigned32, extractAddressBlockDescriptors, trimmedAttrCaseInsensitive, parseRegisterTemplate, avlHeight, syncAvlNode, ownAvlNode, rotateAvlRight, rotateAvlLeft, rebalanceAvlNode, upsertRegNode, makeEmptyLayout, MAX_MEASURABLE_SVD_WORK, MAX_SVD_DERIVED_ITEM_DEPTH, MAX_INDEXED_DIM_LOOKUP_COUNT, expandTemplateDimTokens, formatTemplateDimName, findAvlItemExact, buildScopeLookupMap, lookupInScopeItems, lookupInRegTree, lookupSingleDerivedHop, resolveRegisterItemFacts, resolveClusterItemFacts, registerFactsIntervals, MinNumberHeap, coalescePeripheralIntervals, parseSvdPeripheralSpans, CORTEX_M_EXACT_REGISTERS, CORTEX_M_PPB_RANGES, classifyCortexMPpbBlock, findSvdMatch, nonMmioClassification, classifyExplicitSvdMatch, classifyThumbArchitecturalFallback, classifyXtensaArchitecturalFallback, isWithinMappedImage, classifyLoadedConstant, createConstantClassifier;
function init_firmwareLiteralPoolRegions() {
	return (init_firmwareLiteralPoolRegions = __esmMin((() => {
		init_parseFailure();
		init_result();
		init_xmlDocument();
		init_firmwareSvdXml();
		init_firmwareMmio();
		init_firmwareSvdBudgets();
		EMPTY_SVD_PERIPHERAL_PROFILE = Object.freeze({
			peripheralCount: 0,
			intervals: [],
			segments: []
		});
		CLASSIFICATION_CACHE_CAPACITY = 65536;
		SVD_COOPERATIVE_STEP = 16384;
		parseUnsigned32 = (raw) => {
			const normalized = raw.trim();
			let parsed = Number.NaN;
			if (/^0x[0-9a-fA-F]+$/u.test(normalized)) {
				const sig = stripSvdLeadingZeros(normalized.slice(2));
				if (sig.length > 8) return null;
				parsed = Number.parseInt(sig, 16);
			} else if (/^[0-9]+$/u.test(normalized)) {
				const sig = stripSvdLeadingZeros(normalized);
				if (sig.length > 10) return null;
				parsed = Number.parseInt(sig, 10);
			}
			if (!Number.isSafeInteger(parsed) || parsed < 0 || parsed > 0xffffffff) {
				return null;
			}
			return parsed;
		};
		extractAddressBlockDescriptors = (peripheralEl) => {
			const blocks = [];
			for (const block of xmlChildrenNamed(peripheralEl, "addressBlock")) {
				const usage = (xmlFirstChildTrimmedText(block, "usage") ?? "").toLowerCase();
				if (usage === "reserved") continue;
				const offsetText = xmlFirstChildTrimmedText(block, "offset");
				const sizeText = xmlFirstChildTrimmedText(block, "size");
				if (offsetText === null || sizeText === null) continue;
				const blockOffset = parseUnsigned32(offsetText);
				const blockSize = parseUnsigned32(sizeText);
				if (blockOffset === null || blockSize === null || blockSize === 0) continue;
				blocks.push({
					offset: blockOffset,
					size: blockSize,
					count: 1,
					stride: 0
				});
			}
			return blocks;
		};
		trimmedAttrCaseInsensitive = (element, attrLower) => {
			for (let i = 0; i < element.attributes.length; i += 1) {
				const attr = element.attributes.item(i);
				if (attr === null) continue;
				if ((attr.localName ?? attr.name).toLowerCase() === attrLower) {
					const trimmed = attr.value.trim();
					return trimmed.length > 0 ? trimmed : null;
				}
			}
			return null;
		};
		parseRegisterTemplate = (regEl) => {
			const offsetText = xmlFirstChildTrimmedText(regEl, "addressOffset");
			if (offsetText === null) return null;
			const relOffset = parseUnsigned32(offsetText);
			if (relOffset === null) return null;
			const name = xmlFirstChildTrimmedText(regEl, "name");
			const derivedFrom = trimmedAttrCaseInsensitive(regEl, "derivedfrom");
			const ownSizeText = xmlFirstChildTrimmedText(regEl, "size");
			const ownSizeBits = ownSizeText !== null ? parseUnsigned32(ownSizeText) : null;
			if (ownSizeText !== null && (ownSizeBits === null || ownSizeBits === 0)) {
				return null;
			}
			const dimText = xmlFirstChildTrimmedText(regEl, "dim");
			const dimIndex = xmlFirstChildTrimmedText(regEl, "dimIndex");
			if (dimText === null) {
				return {
					kind: "register",
					name,
					derivedFrom,
					relOffset,
					ownSizeBits,
					dim: null,
					dimIncrement: null,
					dimIndex: null,
					expandedFrames: 1n,
					hasDerivedRef: derivedFrom !== null
				};
			}
			const dim = parseUnsigned32(dimText);
			if (dim === null || dim === 0) return null;
			const incText = xmlFirstChildTrimmedText(regEl, "dimIncrement");
			const dimIncrement = incText !== null ? parseUnsigned32(incText) : null;
			if (incText !== null && (dimIncrement === null || dimIncrement === 0)) {
				return null;
			}
			return {
				kind: "register",
				name,
				derivedFrom,
				relOffset,
				ownSizeBits,
				dim,
				dimIncrement,
				dimIndex,
				expandedFrames: 1n,
				hasDerivedRef: derivedFrom !== null
			};
		};
		avlHeight = (node) => node === null ? 0 : node.height;
		syncAvlNode = (node) => {
			const hl = avlHeight(node.left);
			const hr = avlHeight(node.right);
			node.height = (hl > hr ? hl : hr) + 1;
			node.totalFrames = node.item.expandedFrames + (node.left?.totalFrames ?? 0n) + (node.right?.totalFrames ?? 0n);
			node.hasDerivedRef = node.item.hasDerivedRef || (node.left?.hasDerivedRef ?? false) || (node.right?.hasDerivedRef ?? false);
			return node;
		};
		ownAvlNode = (node, ownerId, budget) => {
			if (node.ownerId === ownerId) return node;
			if (budget.allocatedNodes + 1n > budget.maxNodes) return null;
			budget.allocatedNodes += 1n;
			return {
				ownerId,
				key: node.key,
				height: node.height,
				item: node.item,
				left: node.left,
				right: node.right,
				totalFrames: node.totalFrames,
				hasDerivedRef: node.hasDerivedRef
			};
		};
		rotateAvlRight = (y, ownerId, budget) => {
			const x = ownAvlNode(y.left, ownerId, budget);
			if (x === null) return null;
			y.left = x.right;
			syncAvlNode(y);
			x.right = y;
			return syncAvlNode(x);
		};
		rotateAvlLeft = (x, ownerId, budget) => {
			const y = ownAvlNode(x.right, ownerId, budget);
			if (y === null) return null;
			x.right = y.left;
			syncAvlNode(x);
			y.left = x;
			return syncAvlNode(y);
		};
		rebalanceAvlNode = (node, ownerId, budget) => {
			syncAvlNode(node);
			const balance = avlHeight(node.left) - avlHeight(node.right);
			if (balance > 1) {
				const left = node.left;
				if (avlHeight(left.left) < avlHeight(left.right)) {
					const ownedLeft = ownAvlNode(left, ownerId, budget);
					if (ownedLeft === null) return null;
					const rotated = rotateAvlLeft(ownedLeft, ownerId, budget);
					if (rotated === null) return null;
					node.left = rotated;
				}
				return rotateAvlRight(node, ownerId, budget);
			}
			if (balance < -1) {
				const right = node.right;
				if (avlHeight(right.right) < avlHeight(right.left)) {
					const ownedRight = ownAvlNode(right, ownerId, budget);
					if (ownedRight === null) return null;
					const rotated = rotateAvlRight(ownedRight, ownerId, budget);
					if (rotated === null) return null;
					node.right = rotated;
				}
				return rotateAvlLeft(node, ownerId, budget);
			}
			return node;
		};
		upsertRegNode = (node, key, item, ownerId, budget) => {
			if (node === null) {
				if (budget.allocatedNodes + 1n > budget.maxNodes) return null;
				budget.allocatedNodes += 1n;
				return {
					ownerId,
					key,
					height: 1,
					item,
					left: null,
					right: null,
					totalFrames: item.expandedFrames,
					hasDerivedRef: item.hasDerivedRef
				};
			}
			const owned = ownAvlNode(node, ownerId, budget);
			if (owned === null) return null;
			if (key === owned.key) {
				owned.item = item;
				return syncAvlNode(owned);
			}
			if (key < owned.key) {
				const nextLeft = upsertRegNode(owned.left, key, item, ownerId, budget);
				if (nextLeft === null) return null;
				owned.left = nextLeft;
			} else {
				const nextRight = upsertRegNode(owned.right, key, item, ownerId, budget);
				if (nextRight === null) return null;
				owned.right = nextRight;
			}
			return rebalanceAvlNode(owned, ownerId, budget);
		};
		makeEmptyLayout = (defaultBits) => ({
			effectiveDefaultBits: defaultBits,
			blocks: [],
			regTree: null
		});
		MAX_MEASURABLE_SVD_WORK = BigInt(SVD_PARAMETER_BUDGETS.max_svd_xml_nodes.maximum) + 1n;
		MAX_SVD_DERIVED_ITEM_DEPTH = 64;
		MAX_INDEXED_DIM_LOOKUP_COUNT = 1024;
		expandTemplateDimTokens = (dim, dimIndexRaw) => {
			if (dimIndexRaw !== null && dimIndexRaw.length > 0) {
				if (dimIndexRaw.includes(",")) {
					const parts = dimIndexRaw.split(",", dim + 1);
					if (parts.length === dim) return parts.map((p) => p.trim());
				}
				const numMatch = /^(\d+)-(\d+)$/u.exec(dimIndexRaw.trim());
				if (numMatch?.[1] && numMatch[2]) {
					const start = Number(numMatch[1]);
					const end = Number(numMatch[2]);
					if (end >= start && end - start + 1 === dim) {
						return Array.from({ length: dim }, (_, i) => String(start + i));
					}
				}
				const alphaMatch = /^([A-Za-z])-([A-Za-z])$/u.exec(dimIndexRaw.trim());
				if (alphaMatch?.[1] && alphaMatch[2]) {
					const start = alphaMatch[1].codePointAt(0);
					const end = alphaMatch[2].codePointAt(0);
					if (end >= start && end - start + 1 === dim) {
						return Array.from({ length: dim }, (_, i) => String.fromCodePoint(start + i));
					}
				}
			}
			return Array.from({ length: dim }, (_, i) => String(i));
		};
		formatTemplateDimName = (rawName, token) => rawName.includes("%s") ? rawName.replaceAll("%s", () => token) : `${rawName}${token}`;
		findAvlItemExact = (root, targetName) => {
			const key = `N:${targetName}`;
			let cur = root;
			while (cur !== null) {
				if (key === cur.key) return cur.item;
				cur = key < cur.key ? cur.left : cur.right;
			}
			return null;
		};
		buildScopeLookupMap = (items) => {
			const map = new Map();
			for (const item of items) {
				if (item.name === null) continue;
				if (!map.has(item.name)) {
					map.set(item.name, {
						item,
						matchedExpandedInstance: false
					});
				}
				const dimCount = item.kind === "register" ? item.dim : item.dim > 1 ? item.dim : null;
				if (dimCount !== null && dimCount > 0 && dimCount <= MAX_INDEXED_DIM_LOOKUP_COUNT) {
					const tokens = expandTemplateDimTokens(dimCount, item.dimIndex);
					for (const token of tokens) {
						const expanded = formatTemplateDimName(item.name, token);
						if (!map.has(expanded)) {
							map.set(expanded, {
								item,
								matchedExpandedInstance: expanded !== item.name
							});
						}
					}
				}
			}
			return map;
		};
		lookupInScopeItems = (items, targetName, ctx) => {
			let index = ctx.scopeIndexCache.get(items);
			if (index === undefined) {
				index = buildScopeLookupMap(items);
				ctx.scopeIndexCache.set(items, index);
			}
			return index.get(targetName) ?? null;
		};
		lookupInRegTree = (root, targetName, ctx) => {
			if (root === null) return null;
			const exact = findAvlItemExact(root, targetName);
			if (exact !== null) {
				return {
					item: exact,
					matchedExpandedInstance: false
				};
			}
			let dimIndex = ctx.treeDimIndexCache.get(root);
			if (dimIndex === undefined) {
				const collected = [];
				const stack = [];
				let cur = root;
				while (cur !== null || stack.length > 0) {
					while (cur !== null) {
						stack.push(cur);
						cur = cur.left;
					}
					const popped = stack.pop();
					const dimCount = popped.item.kind === "register" ? popped.item.dim : popped.item.dim > 1 ? popped.item.dim : null;
					if (dimCount !== null && dimCount > 0 && dimCount <= MAX_INDEXED_DIM_LOOKUP_COUNT) {
						collected.push(popped.item);
					}
					cur = popped.right;
				}
				dimIndex = buildScopeLookupMap(collected);
				ctx.treeDimIndexCache.set(root, dimIndex);
			}
			return dimIndex.get(targetName) ?? null;
		};
		lookupSingleDerivedHop = (ref, state, ctx) => {
			if (!ref.includes(".")) {
				if (state.scopeItems !== null) {
					const localHit = lookupInScopeItems(state.scopeItems, ref, ctx);
					if (localHit !== null) {
						return {
							hit: localHit,
							scopeItems: state.scopeItems,
							peripheral: state.peripheral,
							defaultBits: state.defaultBits
						};
					}
				}
				const rootHit = lookupInRegTree(state.peripheral.regTree, ref, ctx);
				if (rootHit === null) return null;
				return {
					hit: rootHit,
					scopeItems: null,
					peripheral: state.peripheral,
					defaultBits: state.peripheral.effectiveDefaultBits
				};
			}
			const parts = ref.split(".").filter((p) => p.length > 0);
			if (parts.length === 0) return null;
			let curPeripheral = state.peripheral;
			let curBits = state.defaultBits;
			let curItems = null;
			let startIdx = 0;
			const siblingHit = state.scopeItems !== null ? lookupInScopeItems(state.scopeItems, parts[0], ctx) : null;
			if (siblingHit !== null && siblingHit.item.kind === "cluster") {
				if (parts.length === 1) {
					return {
						hit: siblingHit,
						scopeItems: state.scopeItems,
						peripheral: curPeripheral,
						defaultBits: curBits
					};
				}
				curBits = siblingHit.item.ownSizeBits ?? curBits;
				curItems = siblingHit.item.children;
				startIdx = 1;
			} else {
				const rootFirst = lookupInRegTree(curPeripheral.regTree, parts[0], ctx);
				if (rootFirst !== null && rootFirst.item.kind === "cluster") {
					if (parts.length === 1) {
						return {
							hit: rootFirst,
							scopeItems: null,
							peripheral: curPeripheral,
							defaultBits: curPeripheral.effectiveDefaultBits
						};
					}
					curBits = rootFirst.item.ownSizeBits ?? curPeripheral.effectiveDefaultBits;
					curItems = rootFirst.item.children;
					startIdx = 1;
				} else {
					const targetPeriph = ctx.memo.get(parts[0]);
					if (targetPeriph === undefined || parts.length < 2) return null;
					curPeripheral = targetPeriph;
					curBits = targetPeriph.effectiveDefaultBits;
					const secondHit = lookupInRegTree(targetPeriph.regTree, parts[1], ctx);
					if (secondHit === null) return null;
					if (parts.length === 2) {
						return {
							hit: secondHit,
							scopeItems: null,
							peripheral: curPeripheral,
							defaultBits: curBits
						};
					}
					if (secondHit.item.kind !== "cluster") return null;
					curBits = secondHit.item.ownSizeBits ?? curBits;
					curItems = secondHit.item.children;
					startIdx = 2;
				}
			}
			if (curItems === null) return null;
			for (let idx = startIdx; idx < parts.length; idx += 1) {
				const stepHit = lookupInScopeItems(curItems, parts[idx], ctx);
				if (stepHit === null) return null;
				if (idx === parts.length - 1) {
					return {
						hit: stepHit,
						scopeItems: curItems,
						peripheral: curPeripheral,
						defaultBits: curBits
					};
				}
				if (stepHit.item.kind !== "cluster") return null;
				curBits = stepHit.item.ownSizeBits ?? curBits;
				curItems = stepHit.item.children;
			}
			return null;
		};
		resolveRegisterItemFacts = (item, state, ctx) => {
			if (item.derivedFrom === null) {
				return {
					bitWidth: item.ownSizeBits ?? state.defaultBits,
					dim: item.dim,
					dimIncrement: item.dimIncrement
				};
			}
			let resolvedBits = item.ownSizeBits;
			let resolvedDim = item.dim;
			let resolvedInc = item.dimIncrement;
			let allowInheritedDim = item.dim === null;
			let curRef = item.derivedFrom;
			let curState = state;
			const visited = new Set([item]);
			let hops = 0;
			while (curRef !== null) {
				hops += 1;
				if (hops > MAX_SVD_DERIVED_ITEM_DEPTH) return null;
				const hop = lookupSingleDerivedHop(curRef, curState, ctx);
				if (hop === null || hop.hit.item.kind !== "register") return null;
				const target = hop.hit.item;
				if (visited.has(target)) return null;
				visited.add(target);
				resolvedBits ??= target.ownSizeBits;
				if (hop.hit.matchedExpandedInstance) {
					allowInheritedDim = false;
				} else if (allowInheritedDim && resolvedDim === null && target.dim !== null) {
					resolvedDim = target.dim;
					resolvedInc ??= target.dimIncrement;
				}
				curState = hop;
				curRef = target.derivedFrom;
			}
			return {
				bitWidth: resolvedBits ?? curState.defaultBits ?? state.defaultBits,
				dim: resolvedDim,
				dimIncrement: resolvedInc
			};
		};
		resolveClusterItemFacts = (item, state, ctx) => {
			if (item.derivedFrom === null) {
				return {
					clusterBits: item.ownSizeBits ?? state.defaultBits,
					children: item.children
				};
			}
			const chainNewestFirst = [item];
			const visited = new Set([item]);
			let curRef = item.derivedFrom;
			let curState = state;
			while (curRef !== null) {
				if (chainNewestFirst.length > MAX_SVD_DERIVED_ITEM_DEPTH) return null;
				const hop = lookupSingleDerivedHop(curRef, curState, ctx);
				if (hop === null || hop.hit.item.kind !== "cluster") return null;
				const target = hop.hit.item;
				if (visited.has(target)) return null;
				visited.add(target);
				chainNewestFirst.push(target);
				curState = hop;
				curRef = target.derivedFrom;
			}
			let resolvedBits = null;
			for (const cl of chainNewestFirst) {
				resolvedBits ??= cl.ownSizeBits;
			}
			const baseCluster = chainNewestFirst[chainNewestFirst.length - 1];
			let mergedChildren;
			if (chainNewestFirst.length === 2 && item.children.length === 0) {
				mergedChildren = baseCluster.children;
			} else {
				const out = [];
				const byNameIdx = new Map();
				for (let idx = chainNewestFirst.length - 1; idx >= 0; idx -= 1) {
					for (const ch of chainNewestFirst[idx].children) {
						if (ch.name !== null) {
							const prevIdx = byNameIdx.get(ch.name);
							if (prevIdx !== undefined) {
								out[prevIdx] = ch;
								continue;
							}
							byNameIdx.set(ch.name, out.length);
						}
						out.push(ch);
					}
				}
				mergedChildren = out;
			}
			return {
				clusterBits: resolvedBits ?? curState.defaultBits ?? state.defaultBits,
				children: mergedChildren
			};
		};
		registerFactsIntervals = (facts) => {
			if (facts === null) return 0n;
			const { bitWidth, dim, dimIncrement } = facts;
			if (bitWidth === null || bitWidth === 0) return 0n;
			const singleBytes = Math.ceil(bitWidth / 8);
			if (singleBytes <= 0) return 0n;
			if (dim === null) return 1n;
			const inc = dimIncrement ?? singleBytes;
			if (inc < singleBytes) return 0n;
			return inc === singleBytes ? 1n : BigInt(dim);
		};
		MinNumberHeap = class {
			#items = [];
			ops = 0;
			peek() {
				return this.#items[0];
			}
			push(value) {
				this.#items.push(value);
				let idx = this.#items.length - 1;
				while (idx > 0) {
					this.ops += 1;
					const parent = idx - 1 >>> 1;
					if (this.#items[idx] >= this.#items[parent]) break;
					const tmp = this.#items[parent];
					this.#items[parent] = this.#items[idx];
					this.#items[idx] = tmp;
					idx = parent;
				}
			}
			pop() {
				if (this.#items.length === 0) return undefined;
				const top = this.#items[0];
				const last = this.#items.pop();
				if (this.#items.length > 0) {
					this.#items[0] = last;
					this.#siftDown(0);
				}
				return top;
			}
			#siftDown(start) {
				let idx = start;
				const len = this.#items.length;
				while (true) {
					this.ops += 1;
					const left = idx * 2 + 1;
					const right = left + 1;
					let smallest = idx;
					if (left < len && this.#items[left] < this.#items[smallest]) {
						smallest = left;
					}
					if (right < len && this.#items[right] < this.#items[smallest]) {
						smallest = right;
					}
					if (smallest === idx) break;
					const tmp = this.#items[idx];
					this.#items[idx] = this.#items[smallest];
					this.#items[smallest] = tmp;
					idx = smallest;
				}
			}
		};
		coalescePeripheralIntervals = (raw) => {
			if (raw.length <= 1) return raw;
			raw.sort((a, b) => a.startAddress - b.startAddress || a.endAddress - b.endAddress);
			const out = [raw[0]];
			for (let i = 1; i < raw.length; i += 1) {
				const next = raw[i];
				const prev = out[out.length - 1];
				if (next.startAddress < prev.endAddress) {
					if (next.endAddress > prev.endAddress) {
						out[out.length - 1] = {
							name: prev.name,
							peripheralBase: prev.peripheralBase,
							startAddress: prev.startAddress,
							endAddress: next.endAddress
						};
					}
				} else {
					out.push(next);
				}
			}
			return out;
		};
		parseSvdPeripheralSpans = (svdXml, maxSvdNodes = SVD_PARAMETER_BUDGETS.max_svd_xml_nodes.default_value) => {
			const steps = parseSvdPeripheralSpansSteps(svdXml, maxSvdNodes);
			let next = steps.next();
			while (!next.done) next = steps.next();
			return next.value;
		};
		CORTEX_M_EXACT_REGISTERS = new Map([
			[0xe000ed08, "SCB.VTOR"],
			[0xe000ed0c, "SCB.AIRCR"],
			[0xe000ed88, "SCB.CPACR"]
		]);
		CORTEX_M_PPB_RANGES = [
			{
				start: 0xe0000000,
				end: 0xe0000fff,
				name: "ITM"
			},
			{
				start: 0xe0001000,
				end: 0xe0001fff,
				name: "DWT"
			},
			{
				start: 0xe0002000,
				end: 0xe0002fff,
				name: "FPB"
			},
			{
				start: 0xe000e004,
				end: 0xe000e00f,
				name: "SCB"
			},
			{
				start: 0xe000e010,
				end: 0xe000e01f,
				name: "SysTick"
			},
			{
				start: 0xe000e100,
				end: 0xe000e13f,
				name: "NVIC"
			},
			{
				start: 0xe000e180,
				end: 0xe000e1bf,
				name: "NVIC"
			},
			{
				start: 0xe000e200,
				end: 0xe000e23f,
				name: "NVIC"
			},
			{
				start: 0xe000e280,
				end: 0xe000e2bf,
				name: "NVIC"
			},
			{
				start: 0xe000e300,
				end: 0xe000e33f,
				name: "NVIC"
			},
			{
				start: 0xe000e380,
				end: 0xe000e3bf,
				name: "NVIC"
			},
			{
				start: 0xe000e400,
				end: 0xe000e5ef,
				name: "NVIC"
			},
			{
				start: 0xe000ed00,
				end: 0xe000ed8f,
				name: "SCB"
			},
			{
				start: 0xe000ed90,
				end: 0xe000edbb,
				name: "MPU"
			},
			{
				start: 0xe000edc0,
				end: 0xe000edc7,
				name: "MPU"
			},
			{
				start: 0xe000edd0,
				end: 0xe000ede3,
				name: "SAU"
			},
			{
				start: 0xe000edf0,
				end: 0xe000edff,
				name: "CoreDebug"
			},
			{
				start: 0xe000ef00,
				end: 0xe000ef03,
				name: "NVIC"
			},
			{
				start: 0xe000ef34,
				end: 0xe000ef4b,
				name: "FPU"
			},
			{
				start: 0xe000ef50,
				end: 0xe000ef7b,
				name: "SCB"
			},
			{
				start: 0xe0040000,
				end: 0xe0040fff,
				name: "TPIU"
			},
			{
				start: 0xe0041000,
				end: 0xe0041fff,
				name: "ETM"
			}
		];
		classifyCortexMPpbBlock = (value) => {
			const exact = CORTEX_M_EXACT_REGISTERS.get(value);
			if (exact !== undefined) return exact;
			let low = 0;
			let high = CORTEX_M_PPB_RANGES.length - 1;
			while (low <= high) {
				const mid = low + high >>> 1;
				const range = CORTEX_M_PPB_RANGES[mid];
				if (value < range.start) {
					high = mid - 1;
				} else if (value > range.end) {
					low = mid + 1;
				} else {
					return range.name;
				}
			}
			return null;
		};
		findSvdMatch = (value, svdProfile) => {
			const segments = svdProfile.segments;
			let low = 0;
			let high = segments.length - 1;
			while (low <= high) {
				const mid = low + high >>> 1;
				const seg = segments[mid];
				if (value < seg.startAddress) {
					high = mid - 1;
				} else if (value >= seg.endAddress) {
					low = mid + 1;
				} else {
					return seg.match ?? "ambiguous";
				}
			}
			return undefined;
		};
		nonMmioClassification = (regionKind) => ({
			regionKind,
			svdAmbiguous: false,
			architecturalBlock: null,
			svdPeripheral: null,
			svdRegisterOffset: null,
			mmioBaseAddress: null
		});
		classifyExplicitSvdMatch = (u32, isa, svdMatch) => {
			const svdRegisterOffset = formatHexAddress(u32 - svdMatch.baseAddress);
			if (isa === "arm-thumb" && u32 >= 0xe0000000 && u32 <= 0xe00fffff) {
				return {
					regionKind: "cortex_m_ppb_scs",
					svdAmbiguous: false,
					architecturalBlock: classifyCortexMPpbBlock(u32),
					svdPeripheral: svdMatch.name,
					svdRegisterOffset,
					mmioBaseAddress: svdMatch.baseAddress
				};
			}
			const regionKind = isa === "arm-thumb" ? "cortex_m_peripheral" : isa === "xtensa" ? "esp_peripheral" : "svd_peripheral";
			return {
				regionKind,
				svdAmbiguous: false,
				architecturalBlock: null,
				svdPeripheral: svdMatch.name,
				svdRegisterOffset,
				mmioBaseAddress: svdMatch.baseAddress
			};
		};
		classifyThumbArchitecturalFallback = (u32) => {
			const fallbackPage = (u32 & 0xfffff000) >>> 0;
			if (u32 >= 0xe0000000 && u32 <= 0xe00fffff) {
				return {
					regionKind: "cortex_m_ppb_scs",
					svdAmbiguous: false,
					architecturalBlock: classifyCortexMPpbBlock(u32),
					svdPeripheral: null,
					svdRegisterOffset: null,
					mmioBaseAddress: fallbackPage
				};
			}
			if (u32 >= 0x40000000 && u32 <= 0x5fffffff) {
				return {
					regionKind: "cortex_m_peripheral",
					svdAmbiguous: false,
					architecturalBlock: null,
					svdPeripheral: null,
					svdRegisterOffset: null,
					mmioBaseAddress: fallbackPage
				};
			}
			if (u32 >= 536870912 && u32 <= 0x3fffffff) {
				return nonMmioClassification("cortex_m_sram");
			}
			return null;
		};
		classifyXtensaArchitecturalFallback = (u32) => {
			const isEspPeriphBus = u32 >= 0x3ff00000 && u32 <= 0x3ff7ffff || u32 >= 0x60000000 && u32 <= 0x600fffff;
			if (isEspPeriphBus) {
				return {
					regionKind: "esp_peripheral",
					svdAmbiguous: false,
					architecturalBlock: null,
					svdPeripheral: null,
					svdRegisterOffset: null,
					mmioBaseAddress: (u32 & 0xfffff000) >>> 0
				};
			}
			if (u32 >= 0x3ff80000 && u32 <= 0x3fffffff) {
				return nonMmioClassification("esp_sram_rtc");
			}
			return null;
		};
		isWithinMappedImage = (value, isa, baseAddress, fileBytes) => {
			const candidate = isa === "arm-thumb" ? (value & ~1) >>> 0 : value >>> 0;
			const start = BigInt(baseAddress >>> 0);
			const end = start + BigInt(fileBytes);
			const target = BigInt(candidate);
			return target >= start && target < end;
		};
		classifyLoadedConstant = (options) => {
			const u32 = options.value >>> 0;
			const svdMatch = findSvdMatch(u32, options.svdProfile);
			if (svdMatch === "ambiguous") {
				const ppb = options.isa === "arm-thumb" ? classifyThumbArchitecturalFallback(u32) : null;
				return ppb?.regionKind === "cortex_m_ppb_scs" ? {
					...ppb,
					svdAmbiguous: true
				} : {
					regionKind: "svd_peripheral",
					svdAmbiguous: true,
					architecturalBlock: null,
					svdPeripheral: null,
					svdRegisterOffset: null,
					mmioBaseAddress: (u32 & 0xfffff000) >>> 0
				};
			}
			if (svdMatch !== undefined) {
				return classifyExplicitSvdMatch(u32, options.isa, svdMatch);
			}
			if (isWithinMappedImage(u32, options.isa, options.baseAddress, options.fileBytes)) {
				return nonMmioClassification("mapped_image");
			}
			if (options.isa === "arm-thumb") {
				const thumbMatch = classifyThumbArchitecturalFallback(u32);
				if (thumbMatch !== null) return thumbMatch;
			} else if (options.isa === "xtensa") {
				const xtensaMatch = classifyXtensaArchitecturalFallback(u32);
				if (xtensaMatch !== null) return xtensaMatch;
			}
			return nonMmioClassification("other");
		};
		createConstantClassifier = (context) => {
			const cache = new Map();
			return (value) => {
				const u32 = value >>> 0;
				const hit = cache.get(u32);
				if (hit !== undefined) return hit;
				const computed = classifyLoadedConstant({
					value: u32,
					isa: context.isa,
					baseAddress: context.baseAddress,
					fileBytes: context.fileBytes,
					svdProfile: context.svdProfile
				});
				if (cache.size >= CLASSIFICATION_CACHE_CAPACITY) cache.clear();
				cache.set(u32, computed);
				return computed;
			};
		};
	})))();
}

// dist/domain/native/nativeReferenceMmio.js
var nativeReferenceMmioSchema, MAX_TARGET_OFFSET, attributeNativeReferenceTarget;
function init_nativeReferenceMmio() {
	return (init_nativeReferenceMmio = __esmMin((() => {
		init_firmwareMmio();
		init_firmwareLiteralPoolRegions();
		init_addressCoordinate();
		nativeReferenceMmioSchema = z.strictObject({
			region_kind: firmwareMmioRegionKindSchema,
			attribution_basis: firmwareMmioAttributionBasisSchema,
			architectural_block: z.string().min(1).nullable()
		}).describe("Region of the reference target taken from the architecture memory map, never from a peripheral profile. Address-map attribution is a convention, not proof of what the device maps there; other means outside every known region. Omitted when the processor is unsupported, the address space is not the default one, or the target is above 32 bits.");
		MAX_TARGET_OFFSET = 4294967295n;
		attributeNativeReferenceTarget = (isCortexM, targetAddress) => {
			if (!isCortexM) return undefined;
			const coordinate = addressCoordinate(targetAddress);
			if (coordinate === null || coordinate.space !== null || coordinate.offset > MAX_TARGET_OFFSET) return undefined;
			const classification = classifyLoadedConstant({
				value: Number(coordinate.offset),
				isa: "arm-thumb",
				baseAddress: 0,
				fileBytes: 0,
				svdProfile: EMPTY_SVD_PERIPHERAL_PROFILE
			});
			return {
				region_kind: classification.regionKind,
				attribution_basis: mmioAttributionBasis(classification.regionKind, false),
				architectural_block: classification.architecturalBlock
			};
		};
	})))();
}

// dist/domain/native/nativeInstruction.js
var nativeInstructionInputSchema, baseReference, instructionReference, nativeInstructionSchema, nativeCallTargetsSchema;
function init_nativeInstruction() {
	return (init_nativeInstruction = __esmMin((() => {
		init_nativeReferenceMmio();
		nativeInstructionInputSchema = z.strictObject({
			address: z.string().min(1),
			document: z.string().optional()
		});
		baseReference = z.strictObject({
			target_address: z.string(),
			type: z.string(),
			call: z.boolean(),
			jump: z.boolean(),
			indirect: z.boolean(),
			computed: z.boolean(),
			operand_index: z.int(),
			source_address: z.string().min(1).nullable().optional(),
			data: z.boolean().nullable().optional(),
			read: z.boolean().nullable().optional(),
			write: z.boolean().nullable().optional(),
			primary: z.boolean().nullable().optional().describe("Provider primary-reference status, not proof of literal addressing or a runtime access. Null or omission means unavailable."),
			provenance: z.string().min(1).nullable().optional().describe("Provider subsystem reporting this reference; null or omission means unavailable."),
			source: z.string().min(1).nullable().optional().describe("Provider reference origin, such as analysis, default, imported or user_defined; null or omission means unavailable.")
		});
		instructionReference = baseReference.extend({ mmio: nativeReferenceMmioSchema.optional() });
		nativeInstructionSchema = z.strictObject({
			address: z.string(),
			status: z.enum([
				"decoded",
				"not-instruction-boundary",
				"data",
				"not-in-listing",
				"outside-memory"
			]).describe("decoded is an instruction at the address; not-instruction-boundary is inside a listed instruction; data is defined data; outside-memory is outside the program's memory. Ghidra's not-in-listing means the address is in memory with no listed instruction or defined data; no decode was attempted, and memory may be uninitialized."),
			procedure: z.string().nullable(),
			containing_instruction: z.strictObject({
				address: z.string().min(1),
				length: z.int().positive(),
				mnemonic: z.string().min(1),
				raw_disassembly: z.string().min(1),
				provenance: z.string().min(1)
			}).optional().describe("Provider-observed listed instruction containing the exact requested interior address. Its address and length describe the containing instruction; the query address remains unchanged. Present when status is not-instruction-boundary. This does not imply a function, alternate decode, reachability, or runtime execution."),
			containing_data: z.strictObject({
				address: z.string().min(1),
				length: z.int().positive().describe("Observed object length in bytes; a dynamic type may not have a fixed size."),
				type_id: z.string().min(1),
				provenance: z.string().min(1)
			}).optional().describe("Provider-observed containing defined data object, including its start and type identity; the selected address remains unchanged. Inspect its start with inspect_native_data_type for its layout. This does not choose a field or union member or prove runtime use. Present when status is data."),
			architecture: z.string(),
			mode: z.string().describe("Provider-reported mode label. Per-address decoder context, when available, is reported separately; a program-wide label does not establish runtime encoding mode."),
			decoder_context: z.array(z.strictObject({
				register: z.string().min(1),
				value: z.string().min(1).nullable(),
				source: z.string().min(1)
			})).optional().describe("Observed per-address decoder context. Null means no value was available; omission means the provider does not expose this facet for the program architecture. The separate mode field retains the program language variant."),
			bytes: z.string().nullable(),
			length: z.int().positive().nullable(),
			mnemonic: z.string().nullable(),
			raw_disassembly: z.string().nullable(),
			operands: z.array(z.strictObject({
				index: z.int().nonnegative(),
				raw: z.string(),
				provider_type: z.int(),
				components: z.array(z.strictObject({
					kind: z.enum([
						"register",
						"immediate",
						"address",
						"unknown"
					]),
					text: z.string(),
					value: z.string().nullable(),
					bit_width: z.int().nonnegative().nullable()
				})),
				memory_addressing: z.literal("unavailable")
			})),
			flow: z.strictObject({
				kind: z.enum([
					"call",
					"jump",
					"return",
					"fallthrough",
					"terminal",
					"unavailable"
				]),
				conditional: z.boolean(),
				computed: z.boolean(),
				direct_destinations: z.array(z.string()),
				classification_evidence: z.array(z.strictObject({
					source: z.string().min(1),
					value: z.string().min(1)
				})).optional().describe("Observed provider facts used to classify flow; a provider that does not expose them omits the field.")
			}),
			references: z.array(instructionReference),
			incoming_references: z.array(instructionReference).nullable().optional().describe("Static references to this exact code or data address, excluding synthetic entry-point references. An empty array means the provider examined the address and found none; null or omission means unavailable. Analyzer references do not prove literal addressing or runtime access."),
			limitations: z.array(z.string())
		});
		nativeCallTargetsSchema = z.strictObject({
			call_site: z.string(),
			procedure: z.string().nullable(),
			status: z.enum([
				"direct",
				"resolved-indirect",
				"ambiguous",
				"unresolved",
				"not-call",
				"unavailable"
			]),
			mechanism: z.enum([
				"direct",
				"computed",
				"indirect",
				"unavailable"
			]),
			targets: z.array(z.strictObject({
				address: z.string(),
				procedure: z.string().nullable(),
				status: z.enum([
					"direct",
					"resolved-indirect",
					"candidate"
				]),
				basis: z.literal("provider-reference"),
				references: z.array(baseReference)
			})),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/native/nativeInventory.js
var addressedValueSchema, nativeInventoryRowsSchemas, nativeInventoryOperationSchema, analysisBookmarkSchema;
function init_nativeInventory() {
	return (init_nativeInventory = __esmMin((() => {
		init_nativeOperations();
		init_nativeSymbol();
		init_nativeString();
		init_result();
		init_analysisErrorCore();
		init_nativeProviderOutput();
		addressedValueSchema = z.object({
			address: z.string(),
			value: z.string(),
			symbol: nativeSymbolMetadataSchema.exactOptional(),
			objc_class_label: z.literal("hopper_legacy_class_object").exactOptional(),
			procedure: z.object({
				external: z.boolean(),
				thunk: z.boolean(),
				thunk_target: z.string().nullable()
			}).exactOptional(),
			string: z.object({
				encoding: z.string(),
				termination: z.enum(["missing", "present_or_not_required"]),
				byte_length: z.number().int().min(0)
			}).exactOptional(),
			matched_aliases: z.array(z.string()).min(1).exactOptional().describe("Procedure search only: the procedure's secondary names that matched. value stays its primary name.")
		});
		nativeInventoryRowsSchemas = {
			names: z.array(addressedValueSchema),
			strings: z.array(analysisStringSchema)
		};
		nativeInventoryOperationSchema = z.enum(NATIVE_INVENTORY_OPERATIONS);
		analysisBookmarkSchema = z.strictObject({
			address: z.string(),
			name: z.string().nullable()
		});
	})))();
}

// dist/domain/native/pseudocodeAbsence.js
var pseudocodeAbsenceSchema;
function init_pseudocodeAbsence() {
	return (init_pseudocodeAbsence = __esmMin((() => {
		pseudocodeAbsenceSchema = z.discriminatedUnion("kind", [z.strictObject({
			kind: z.literal("provider-failure"),
			reason: z.string().min(1)
		}), z.strictObject({
			kind: z.literal("not-in-export"),
			reason: z.string().min(1)
		})]);
	})))();
}

// dist/domain/binaryMetadataArchitecture.js
var binaryMetadataArchitecture;
function init_binaryMetadataArchitecture() {
	return (init_binaryMetadataArchitecture = __esmMin((() => {
		init_binaryTargetTypes();
		binaryMetadataArchitecture = (architecture) => {
			switch (architecture) {
				case "386": return "x86";
				case "amd64": return "x86_64";
				case "ppc": return "powerpc";
				default: return BINARY_ARCHITECTURES.find((supported) => supported === architecture);
			}
		};
	})))();
}

// dist/domain/apple/machoTargetSelection.js
var machoTargetSelectionSchema, profileMachoTargetSelection, MACHO_CPU_TYPES, machoSliceArchitectureSchema, machoSliceNamesSubtypeOnly, machoSliceFamily, machoSliceSubtypeSelector, machoSelectionAnswersArchitecture, metadataReportAnswersSelection, machoTargetSelectionMatchesArchitecture, machoSelectionContainsRange, machoTargetSelectionMatchesFormat, sameMachoTargetSelection, metadataReportSubjectFormat, metadataReportSubjectFacts, selectedSliceAgreesWithReport;
function init_machoTargetSelection() {
	return (init_machoTargetSelection = __esmMin((() => {
		init_binaryMetadataArchitecture();
		init_machoCpuIdentity();
		machoTargetSelectionSchema = z.strictObject({
			kind: z.literal("macho-selected-image-v1"),
			container: z.enum(["thin", "fat"]),
			offset: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
			byte_length: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
			cpu_type: z.number().int().nonnegative().max(0xffffffff),
			cpu_subtype: z.number().int().nonnegative().max(0xffffffff),
			container_table_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable()
		}).superRefine((selection, context) => {
			const problem = selection.container === "thin" ? selection.offset !== 0 || selection.container_table_sha256 !== null ? "A thin Mach-O selection has offset 0 and container_table_sha256 null" : undefined : selection.container_table_sha256 === null ? "A fat Mach-O selection requires the container_table_sha256 of its fat header table" : undefined;
			if (problem !== undefined) context.addIssue({
				code: "custom",
				message: problem
			});
		});
		profileMachoTargetSelection = (profile) => {
			const raw = profile?.parameters.target_selection;
			if (raw === undefined) return undefined;
			const parsed = machoTargetSelectionSchema.safeParse(raw);
			return parsed.success ? parsed.data : undefined;
		};
		MACHO_CPU_TYPES = {
			x86: 7,
			x86_64: 16777223,
			arm: 12,
			arm64: 16777228
		};
		machoSliceArchitectureSchema = z.enum([
			"x86",
			"x86_64",
			"arm",
			"arm64",
			"arm64e",
			"arm64e.x1"
		]).describe("Architecture of the slice to read from a universal (FAT) Mach-O. Required for universal files and rejected for every other image. A CPU family with one slice is selected by its family name; arm64e and arm64e.x1 each read only a slice of that subtype, as lipo -thin does. When several slices share a family, the value must name the slice's subtype: arm64 reads the arm64 or arm64v8 slice, and x86_64 the x86_64 slice but not x86_64h; capability bits are ignored. A value that matches no slice or several is refused.");
		machoSliceNamesSubtypeOnly = (architecture) => architecture === "arm64e" || architecture === "arm64e.x1";
		machoSliceFamily = (architecture) => machoSliceNamesSubtypeOnly(architecture) ? "arm64" : architecture;
		machoSliceSubtypeSelector = (cpuType, cpuSubtype) => {
			if (cpuType === MACHO_CPU_TYPES.arm64) switch (machoKnownArm64Subtype(cpuSubtype)) {
				case "arm64":
				case "arm64v8": return "arm64";
				case "arm64e": return "arm64e";
				case "arm64e.x1": return "arm64e.x1";
				default: return undefined;
			}
			if (cpuType === MACHO_CPU_TYPES.x86_64) return machoKnownX86_64Subtype(cpuSubtype) === "x86_64" ? "x86_64" : undefined;
			return undefined;
		};
		machoSelectionAnswersArchitecture = (selection, architecture) => selection === null || selection === undefined || architecture === undefined ? (selection === null || selection === undefined) === (architecture === undefined) : selection.cpu_type === MACHO_CPU_TYPES[machoSliceFamily(architecture)] && (!machoSliceNamesSubtypeOnly(architecture) || machoSliceSubtypeSelector(selection.cpu_type, selection.cpu_subtype) === architecture);
		metadataReportAnswersSelection = (report, input) => report.artifact.path === input.path && machoSelectionAnswersArchitecture(report.selected_slice, input.architecture);
		machoTargetSelectionMatchesArchitecture = (selection, architecture) => {
			const cpuTypes = MACHO_CPU_TYPES;
			return cpuTypes[architecture] === selection.cpu_type;
		};
		machoSelectionContainsRange = (selection, fileBytes, offset, bytes) => selection.offset + selection.byte_length <= fileBytes && offset >= selection.offset && bytes <= selection.offset + selection.byte_length - offset;
		machoTargetSelectionMatchesFormat = (selection, format) => selection.container === (format === "mach-o" ? "thin" : "fat");
		sameMachoTargetSelection = (left, right) => left !== undefined && right !== undefined && left.container === right.container && left.offset === right.offset && left.byte_length === right.byte_length && left.cpu_type === right.cpu_type && left.cpu_subtype === right.cpu_subtype && left.container_table_sha256 === right.container_table_sha256;
		metadataReportSubjectFormat = (report) => report.format === "wasm" ? "file" : report.format !== "macho" ? report.format : report.selected_slice === undefined ? "mach-o" : "mach-o-universal";
		metadataReportSubjectFacts = (report) => {
			const architecture = report.architecture === null ? undefined : binaryMetadataArchitecture(report.architecture);
			return {
				format: metadataReportSubjectFormat(report),
				...architecture === undefined ? {} : { architecture }
			};
		};
		selectedSliceAgreesWithReport = (selection, format, architecture) => selection.container === "fat" && format === "macho" && architecture !== undefined && machoTargetSelectionMatchesArchitecture(selection, architecture);
	})))();
}

// dist/domain/native/inventoryCoverage.js
var inventoryDiscoveryCoverageSchema, overviewInventoryCoverageSchema, withOverviewInventoryCoverage;
function init_inventoryCoverage() {
	return (init_inventoryCoverage = __esmMin((() => {
		init_isRecord();
		inventoryDiscoveryCoverageSchema = z.literal("unknown");
		overviewInventoryCoverageSchema = z.strictObject({
			scope: z.literal("provider_inventory"),
			discovery_coverage: inventoryDiscoveryCoverageSchema
		});
		withOverviewInventoryCoverage = (overview) => isRecord(overview) ? {
			...overview,
			inventory_coverage: {
				scope: "provider_inventory",
				discovery_coverage: "unknown"
			}
		} : overview;
	})))();
}

// dist/domain/native/nativeOperationFacts.js
var factContract, listNamesFact, listProceduresFact, exportBodyMetadataSchema, decompileExportInventoryFact, searchProceduresFact, listStringsFact, searchStringsFact, resolveContainingProcedureFact;
function init_nativeOperationFacts() {
	return (init_nativeOperationFacts = __esmMin((() => {
		init_functionBody();
		init_nativeInventory();
		init_nativeObservation();
		factContract = (operation, subject, schema) => Object.freeze({
			operation,
			subject,
			schema
		});
		listNamesFact = factContract("list_names", "name inventory", nativeInventoryRowsSchemas.names);
		listProceduresFact = factContract("list_procedures", "procedure inventory", nativeInventoryRowsSchemas.names);
		exportBodyMetadataSchema = z.strictObject({
			body: functionBodySchema,
			limitations: z.array(z.string())
		});
		decompileExportInventoryFact = factContract("list_procedures", "procedure inventory for decompile export", z.array(nativeInventoryRowsSchemas.names.element.extend({ export_body_metadata: exportBodyMetadataSchema.exactOptional() })));
		searchProceduresFact = factContract("search_procedures", "procedure search result", nativeInventoryRowsSchemas.names);
		listStringsFact = factContract("list_strings", "string inventory", nativeInventoryRowsSchemas.strings);
		searchStringsFact = factContract("search_strings", "string search result", nativeInventoryRowsSchemas.strings);
		resolveContainingProcedureFact = factContract("resolve_containing_procedure", "containing-procedure resolution", containingProcedureResolutionSchema);
	})))();
}

// dist/domain/apple/bundleResourceRoot.js
var appleBundleLayoutSchema, bundleResourceRootSchema, bundleResourceBoundResultSchema;
function init_bundleResourceRoot() {
	return (init_bundleResourceRoot = __esmMin((() => {
		appleBundleLayoutSchema = z.enum([
			"contents",
			"root",
			"versioned-framework",
			"flattened-framework"
		]);
		bundleResourceRootSchema = z.strictObject({
			caller_path: z.string().min(1),
			canonical_path: z.string().min(1),
			info_plist_path: z.string().min(1),
			layout: appleBundleLayoutSchema,
			executable_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable()
		});
		bundleResourceBoundResultSchema = (executableSha256, fields) => z.union([z.strictObject({
			target_sha256: executableSha256,
			resource_root: bundleResourceRootSchema.optional(),
			...fields
		}), z.strictObject({
			target_sha256: z.null(),
			resource_root: bundleResourceRootSchema,
			...fields
		})]);
	})))();
}

// dist/domain/apple/plistUid.js
var plistUidValues, markPlistDictionary, copyPlistUidIdentity, plistUidValue;
function init_plistUid() {
	return (init_plistUid = __esmMin((() => {
		plistUidValues = new WeakMap();
		markPlistDictionary = (value, uid) => {
			plistUidValues.set(value, uid);
		};
		copyPlistUidIdentity = (source, projected) => {
			if (plistUidValues.has(source)) plistUidValues.set(projected, plistUidValues.get(source));
		};
		plistUidValue = (value) => {
			if (value === null || typeof value !== "object" || Array.isArray(value)) return undefined;
			if (plistUidValues.has(value)) return plistUidValues.get(value);
			const fields = Object.keys(value);
			if (fields.length !== 1) return undefined;
			const key = fields[0];
			if (key !== "CF$UID") return undefined;
			const descriptor = Object.getOwnPropertyDescriptor(value, key);
			return typeof descriptor?.value === "number" ? descriptor.value : undefined;
		};
	})))();
}

// dist/domain/apple/plistNumbers.js
var incompletePlistNumberLimitation, isSafePlistInteger, createPlistNumberCollector, withoutDecodedPlistIntegers, resolvePlistNumberSource, createPlistNumberProjection;
function init_plistNumbers() {
	return (init_plistNumbers = __esmMin((() => {
		init_plistUid();
		incompletePlistNumberLimitation = "Property-list number metadata could not be completely observed; decoded numbers may lose integer precision and exact integer/real association is unavailable.";
		isSafePlistInteger = (value) => value >= BigInt(Number.MIN_SAFE_INTEGER) && value <= BigInt(Number.MAX_SAFE_INTEGER);
		createPlistNumberCollector = () => {
			const integers = new Map();
			const reals = new Set();
			let unsafeIntegerLiterals = 0;
			return {
				integer: (exact) => {
					if (isSafePlistInteger(exact)) return;
					unsafeIntegerLiterals++;
					const rounded = Number(exact);
					integers.set(rounded, (integers.get(rounded) ?? new Set()).add(exact.toString()));
				},
				real: (value) => {
					reals.add(value);
				},
				result: (incomplete = false) => ({
					integers,
					reals,
					unsafeIntegerLiterals,
					incomplete
				})
			};
		};
		withoutDecodedPlistIntegers = (literals, decimals) => {
			const integers = new Map([...literals.integers].map(([rounded, set]) => [rounded, new Set(set)]));
			for (const decimal of decimals) {
				const rounded = Number(BigInt(decimal));
				const candidates = integers.get(rounded);
				candidates?.delete(decimal);
				if (candidates?.size === 0) integers.delete(rounded);
			}
			return {
				...literals,
				integers
			};
		};
		resolvePlistNumberSource = (value, literals, sourceDecimal) => {
			if (literals === undefined || literals.incomplete) return { kind: "unknown" };
			const decimals = literals.integers.get(value);
			const real = literals.reals.has(value);
			const integer = sourceDecimal === undefined ? decimals !== undefined : decimals?.has(sourceDecimal) === true;
			if (real) return { kind: integer ? "unknown" : "real" };
			if (!integer) return { kind: "unknown" };
			const decimal = sourceDecimal ?? (decimals?.size === 1 ? [...decimals][0] : undefined);
			return decimal === undefined ? { kind: "unknown" } : {
				kind: "integer",
				decimal
			};
		};
		createPlistNumberProjection = (literals) => {
			let exactIntegerCount = 0;
			let ambiguousNumberCount = 0;
			const mapNumber = (item) => {
				if (Number.isSafeInteger(item) || !Number.isInteger(item)) return item;
				const source = resolvePlistNumberSource(item, literals);
				if (source.kind !== "integer") {
					if (source.kind === "unknown") ambiguousNumberCount += 1;
					return item;
				}
				exactIntegerCount += 1;
				return {
					$plist_type: "integer",
					decimal: source.decimal
				};
			};
			const map = (item) => {
				if (typeof item === "number") return mapNumber(item);
				if (Array.isArray(item)) return item.map(map);
				if (item !== null && typeof item === "object") {
					const marker = plistUidValue(item);
					const reference = marker !== undefined;
					if (reference) {
						if (typeof marker === "number" && !Number.isSafeInteger(marker) && (literals.integers.has(marker) || !literals.reals.has(marker))) ambiguousNumberCount += 1;
						return item;
					}
					const projected = Object.fromEntries(Object.entries(item).map(([key, child]) => [key, map(child)]));
					copyPlistUidIdentity(item, projected);
					return projected;
				}
				return item;
			};
			return {
				project: map,
				limitations: (decodedExactIntegers = 0) => [
					...literals.incomplete ? [incompletePlistNumberLimitation] : [],
					...literals.unsafeIntegerLiterals === 0 ? [] : [`${String(literals.unsafeIntegerLiterals)} observed integer literal(s) in the original archive exceed the exact range of a JSON number. Decoded numbers may lose integer precision unless represented as { "$plist_type": "integer", "decimal": "<exact digits>" }; the original archive bytes retain those literals.`],
					...exactIntegerCount + decodedExactIntegers === 0 ? [] : [`${String(exactIntegerCount + decodedExactIntegers)} unambiguous integer value(s) are reported with exact decimal text as { "$plist_type": "integer", "decimal": "<exact digits>" }.`],
					...ambiguousNumberCount === 0 ? [] : [`${String(ambiguousNumberCount)} number(s) beyond the exact integer range remain as decoded because their source integer/real type or reference marker cannot be associated unambiguously; integer precision loss remains possible.`]
				]
			};
		};
	})))();
}

// dist/domain/apple/interfaceBuilderKeyedArchive.js
var objectNode, connection, APPKIT_SINGLE_OBJECT_ANNOTATION_CONNECTORS, isUIKitRuntimeConnectionClass, isInterfaceBuilderConnectionClass, isSourceLessAppKitAnnotationConnector, interfaceBuilderConnectionFieldNames, interfaceBuilderRuntimeClassName, requireInterfaceBuilderArchive, parseInterfaceBuilderRecords, archiveUid, HIERARCHY_KEY, keyedArchiveTable, parseKeyedArchive, record, firstString, archivedKindBases, classifyObject, classifyConnection, OMIT_JSON_VALUE, UNSERIALIZABLE_JSON_VALUE, sanitizeJsonValue, jsonSafeRecord;
function init_interfaceBuilderKeyedArchive() {
	return (init_interfaceBuilderKeyedArchive = __esmMin((() => {
		init_plistUid();
		init_jsonValue();
		init_parseFailure();
		init_setJsonProperty();
		objectNode = z.strictObject({
			id: z.string().min(1),
			kind: z.enum([
				"view_controller",
				"view",
				"control",
				"constraint",
				"layout_guide",
				"resource",
				"placeholder",
				"external_object",
				"other"
			]),
			class_name: z.string().nullable(),
			name: z.string().min(1),
			attributes: jsonObjectSchema
		});
		connection = z.strictObject({
			id: z.string().min(1),
			kind: z.enum([
				"outlet",
				"action",
				"segue",
				"other"
			]),
			source_id: z.string().min(1),
			destination_id: z.string().nullable(),
			label: z.string().nullable(),
			attributes: jsonObjectSchema
		});
		APPKIT_SINGLE_OBJECT_ANNOTATION_CONNECTORS = new Set([
			"NSIBHelpConnector",
			"NSNibAXAttributeConnector",
			"NSIBUserDefinedRuntimeAttributesConnector"
		]);
		isUIKitRuntimeConnectionClass = (className) => /^UIRuntime\w*Connection$/u.test(className);
		isInterfaceBuilderConnectionClass = (className) => isUIKitRuntimeConnectionClass(className) || className.startsWith("NS") && className.endsWith("Connector");
		isSourceLessAppKitAnnotationConnector = (className, values) => APPKIT_SINGLE_OBJECT_ANNOTATION_CONNECTORS.has(className) && !Object.hasOwn(values, "NSSource");
		interfaceBuilderConnectionFieldNames = (className) => isUIKitRuntimeConnectionClass(className) ? {
			source: "UISource",
			destination: "UIDestination",
			label: "UILabel"
		} : {
			source: "NSSource",
			destination: "NSDestination",
			label: "NSLabel"
		};
		interfaceBuilderRuntimeClassName = (archivedClass, authoredName) => {
			switch (archivedClass) {
				case "NSClassSwapper":
				case "NSCustomObject":
				case "NSCustomResource": return authoredName("NSClassName") ?? archivedClass;
				case "UIClassSwapper": return authoredName("UIClassName") ?? archivedClass;
				default: return archivedClass;
			}
		};
		requireInterfaceBuilderArchive = (value) => {
			const root = record(value);
			if (root.$archiver === "NSKeyedArchiver" && Array.isArray(root.$objects)) return;
			if ([
				"objects",
				"connections",
				"hierarchy",
				"classes"
			].some((facet) => Object.hasOwn(root, `com.apple.ibtool.document.${facet}`))) return;
			throw malformedInput("interface-builder-archive", "Property list is not a recognized Interface Builder archive");
		};
		parseInterfaceBuilderRecords = (value) => {
			requireInterfaceBuilderArchive(value);
			const root = record(value);
			const keyed = parseKeyedArchive(root);
			if (keyed !== null) return keyed;
			const objectsRaw = record(root["com.apple.ibtool.document.objects"]);
			const connectionsRaw = record(root["com.apple.ibtool.document.connections"]);
			const hierarchyRaw = root["com.apple.ibtool.document.hierarchy"];
			const classesRaw = record(root["com.apple.ibtool.document.classes"]);
			const objects = [];
			const connections = [];
			let omittedConnections = 0;
			const objectEntries = Object.entries(objectsRaw);
			for (const [id, raw] of objectEntries.slice(0, 2e4)) {
				const attributes = record(raw);
				const className = firstString(attributes["customClass"], attributes["class"], attributes["isa"]);
				const label = firstString(attributes["label"], attributes["title"], attributes["name"], className);
				const carried = new Set();
				if (attributes["customClass"] === className) carried.add("customClass");
				if (attributes["label"] === label) carried.add("label");
				if (attributes["objectID"] === id) carried.add("objectID");
				const name = label ?? id;
				const nodeAttributes = jsonSafeRecord(attributes, carried);
				const node = {
					id,
					kind: classifyObject(className),
					class_name: className,
					name,
					attributes: nodeAttributes
				};
				objects.push(id.length === 0 || name.length === 0 ? objectNode.parse(node) : node);
			}
			for (const [sourceId, rawConnections] of Object.entries(connectionsRaw)) {
				if (!Array.isArray(rawConnections)) continue;
				for (const [index, raw] of rawConnections.entries()) {
					if (connections.length >= 4e4) {
						omittedConnections += rawConnections.length - index;
						break;
					}
					const item = record(raw);
					const type = firstString(item.type, item.connectionType) ?? "unknown";
					const destination = firstString(item["destination-id"], item.destinationId);
					const label = firstString(item.label, item.selector, item.identifier);
					const conn = {
						id: `${sourceId}:connection:${index}`,
						kind: classifyConnection(type),
						source_id: sourceId,
						destination_id: destination,
						label,
						attributes: jsonSafeRecord(item)
					};
					connections.push(sourceId.length === 0 ? connection.parse(conn) : conn);
				}
			}
			return {
				objects,
				connections,
				hierarchy: Array.isArray(hierarchyRaw) ? hierarchyRaw : [],
				classes: classesRaw,
				objectCount: objectEntries.length,
				omittedObjects: Math.max(0, objectEntries.length - 2e4),
				omittedConnections,
				unresolvedConnections: 0,
				omittedHierarchyReferences: 0
			};
		};
		archiveUid = (value) => {
			const uid = plistUidValue(value);
			return uid !== undefined && Number.isInteger(uid) ? uid : undefined;
		};
		HIERARCHY_KEY = /(?:subviews|contentview|childviewcontrollers|children|views)$/iu;
		keyedArchiveTable = (objectTable) => {
			const classFactsByUid = new Map();
			const parseClassFacts = (value) => {
				const descriptor = record(value);
				const rawSuperclasses = Array.isArray(descriptor.$classes) ? descriptor.$classes : [];
				if (!Object.hasOwn(descriptor, "$classname") && rawSuperclasses.length === 0) return null;
				return {
					name: firstString(descriptor.$classname),
					rawSuperclasses,
					superclasses: rawSuperclasses.filter((name) => typeof name === "string")
				};
			};
			const classFactsForUid = (uid) => {
				const cached = classFactsByUid.get(uid);
				if (cached !== undefined) return cached;
				if (!Number.isInteger(uid) || uid < 0 || uid >= objectTable.length) return null;
				const facts = parseClassFacts(objectTable[uid]);
				if (facts !== null) classFactsByUid.set(uid, facts);
				return facts;
			};
			const classFactsOfReference = (reference) => {
				const uid = archiveUid(reference);
				return uid === undefined ? parseClassFacts(reference) : classFactsForUid(uid);
			};
			const classFactsOfObject = (value) => classFactsOfReference(record(value).$class);
			const classNameOf = (value) => classFactsOfObject(value)?.name ?? null;
			const archivedString = (target) => {
				if (typeof target === "string") return target;
				const text = record(target)["NS.string"];
				return typeof text === "string" && /^NS(?:Mutable)?String$/u.test(classNameOf(target) ?? "") ? text : undefined;
			};
			const objectReference = (...values) => {
				for (const value of values) {
					const uid = archiveUid(value);
					if (uid !== undefined && uid !== 0 && Object.hasOwn(record(objectTable[uid]), "$class")) return String(uid);
				}
				return null;
			};
			const reference = (uid) => {
				const target = uid === 0 ? null : objectTable[uid];
				if (target === undefined || target === null) return null;
				if (typeof target !== "object") return target;
				const string = archivedString(target);
				if (string !== undefined) return string;
				return {
					archiveUID: uid,
					className: classNameOf(target)
				};
			};
			const resolve = (value) => {
				const uid = archiveUid(value);
				if (uid !== undefined) return reference(uid);
				if (Array.isArray(value)) return value.map(resolve);
				if (typeof value !== "object" || value === null) return value;
				return Object.fromEntries(Object.entries(value).flatMap(([key, child]) => {
					return key === "$class" ? [] : [[key, resolve(child)]];
				}));
			};
			const hierarchy = (start) => {
				let omittedReferences = 0;
				const visited = new Set();
				const root = [];
				const pending = [{
					value: start,
					output: root
				}];
				while (pending.length > 0) {
					const entry = pending.pop();
					if (entry === undefined) break;
					const { value: reference, output } = entry;
					const uid = archiveUid(reference);
					if (uid === 0) continue;
					const value = uid === undefined ? reference : objectTable[uid];
					if (uid !== undefined) {
						if (value === undefined) {
							omittedReferences += 1;
							continue;
						}
						if (visited.has(uid)) continue;
						visited.add(uid);
					}
					if (value === null || typeof value !== "object") continue;
					let container = value;
					if (uid !== undefined && !Array.isArray(value)) {
						const item = record(value);
						container = item;
						if (archivedArrayClass(item.$class)) {
							const members = item["NS.objects"];
							if (!Array.isArray(members)) continue;
							container = members;
						}
					}
					if (Array.isArray(container)) {
						for (let index = container.length - 1; index >= 0; index -= 1) {
							const child = container[index];
							if (child !== undefined) pending.push({
								value: child,
								output
							});
						}
						continue;
					}
					let children = output;
					if (uid === undefined) {
						omittedReferences += 1;
					} else {
						children = [];
						output.push({
							objectID: String(uid),
							children
						});
					}
					for (const [key, child] of Object.entries(container).reverse()) if (HIERARCHY_KEY.test(key)) pending.push({
						value: child,
						output: children
					});
				}
				return {
					items: root,
					omittedReferences
				};
			};
			const archivedArrayClass = (classReference) => {
				const superclasses = classFactsOfReference(classReference)?.superclasses ?? [];
				return superclasses.includes("NSArray") || superclasses.includes("NSMutableArray");
			};
			const classTable = () => Object.fromEntries(objectTable.flatMap((_, uid) => {
				const facts = classFactsForUid(uid);
				return facts === null || facts.name === null ? [] : [[facts.name, { superclasses: facts.rawSuperclasses }]];
			}));
			return {
				resolve,
				hierarchy,
				classFactsOfObject,
				classTable,
				objectReference
			};
		};
		parseKeyedArchive = (root) => {
			if (root.$archiver !== "NSKeyedArchiver" || !Array.isArray(root.$objects)) return null;
			const objectTable = root.$objects;
			const { resolve, hierarchy: toHierarchy, classFactsOfObject, classTable, objectReference } = keyedArchiveTable(objectTable);
			const objects = [];
			const connections = [];
			let objectCount = 0;
			let omittedConnections = 0;
			let unresolvedConnections = 0;
			for (const [index, raw] of objectTable.entries()) {
				if (index === 0) continue;
				const resolved = record(resolve(raw));
				const classFacts = classFactsOfObject(raw);
				const archivedClassName = classFacts?.name ?? null;
				if (archivedClassName === null && !Object.hasOwn(record(raw), "$class")) continue;
				objectCount += 1;
				const fields = { ...resolved };
				const className = interfaceBuilderRuntimeClassName(archivedClassName, (field) => firstString(fields[field]));
				if (className !== archivedClassName) fields.interface_builder_archived_class_name = archivedClassName;
				if (className === null) fields.$class = record(raw).$class;
				const objectId = String(index);
				const kind = classifyObject(className, classFacts?.superclasses ?? []);
				let safeAttributes;
				const getSafeAttributes = () => {
					safeAttributes ??= jsonSafeRecord(fields);
					return safeAttributes;
				};
				if (objects.length < 2e4) objects.push({
					id: objectId,
					kind,
					class_name: className,
					name: firstString(fields.label, fields.title, fields.identifier, fields.accessibilityLabel, className) ?? `object ${String(index)}`,
					attributes: getSafeAttributes()
				});
				if (className !== null && (isInterfaceBuilderConnectionClass(className) || (classFacts?.superclasses.includes("NSNibConnector") ?? false))) {
					const controlAction = /ControlConnector/iu.test(className);
					const uiKit = isUIKitRuntimeConnectionClass(className);
					const connectionFields = interfaceBuilderConnectionFieldNames(className);
					if (isSourceLessAppKitAnnotationConnector(className, fields)) continue;
					const rawFields = record(raw);
					const source = uiKit ? objectReference(rawFields[connectionFields.source]) : objectReference(controlAction ? rawFields.destination : rawFields.source, rawFields[connectionFields.source], controlAction ? rawFields.to : rawFields.from, controlAction ? rawFields.target : rawFields.owner);
					if (source === null) {
						unresolvedConnections += 1;
						continue;
					}
					const kind = controlAction ? "action" : classifyConnection(className);
					if (connections.length < 4e4) {
						const parsedConnection = {
							id: `archive:${objectId}`,
							kind,
							source_id: source,
							destination_id: uiKit ? objectReference(rawFields[connectionFields.destination]) : objectReference(controlAction ? rawFields.source : rawFields.destination, rawFields[connectionFields.destination], controlAction ? rawFields.from : rawFields.to, controlAction ? rawFields.owner : rawFields.target),
							label: uiKit ? firstString(fields[connectionFields.label]) : firstString(fields.label, fields[connectionFields.label], fields.selector, fields.identifier, fields.action),
							attributes: getSafeAttributes()
						};
						connections.push(source.length === 0 ? connection.parse(parsedConnection) : parsedConnection);
					} else omittedConnections += 1;
				}
			}
			const top = record(root.$top);
			const hierarchy = toHierarchy(Object.hasOwn(top, "UINibTopLevelObjectsKey") ? top.UINibTopLevelObjectsKey : top.root);
			const classes = classTable();
			return {
				objects,
				connections,
				hierarchy: hierarchy.items,
				classes,
				objectCount,
				omittedObjects: Math.max(0, objectCount - 2e4),
				omittedConnections,
				unresolvedConnections,
				omittedHierarchyReferences: hierarchy.omittedReferences
			};
		};
		record = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null) ? value : {};
		firstString = (...values) => {
			for (const value of values) if (typeof value === "string" && value.length > 0) return value;
			return null;
		};
		archivedKindBases = [
			["view_controller", [
				"UIViewController",
				"NSViewController",
				"NSWindowController"
			]],
			["control", ["UIControl", "NSControl"]],
			["view", [
				"UIView",
				"NSView",
				"UIWindow",
				"NSWindow"
			]]
		];
		classifyObject = (className, classChain = []) => {
			if (isInterfaceBuilderConnectionClass(className ?? "") || classChain.includes("NSNibConnector")) return "other";
			for (const [kind, bases] of archivedKindBases) if (bases.some((base) => classChain.includes(base))) return kind;
			const value = className?.toLowerCase() ?? "";
			if (value.includes("constraint")) return "constraint";
			if (value.includes("layoutguide")) return "layout_guide";
			if (value.includes("placeholder") || value.includes("firstresponder") || value === "uiproxyobject") return "placeholder";
			if (value.includes("external")) return "external_object";
			if (value.includes("viewcontroller") || value.includes("windowcontroller")) return "view_controller";
			if (value.includes("button") || value.includes("control") || value.includes("textfield") || value.includes("slider") || value.includes("menuitem") || value.includes("colorwell")) return "control";
			if (value.includes("view") || value.includes("window") || value.includes("cell")) return "view";
			if (value.includes("image") || value.includes("color") || value.includes("font")) return "resource";
			return "other";
		};
		classifyConnection = (type) => {
			const value = type.toLowerCase();
			if (value.includes("outlet")) return "outlet";
			if (value.includes("action") || value.includes("eventconnection")) return "action";
			if (value.includes("segue")) return "segue";
			return "other";
		};
		OMIT_JSON_VALUE = Symbol("omit-json-value");
		UNSERIALIZABLE_JSON_VALUE = Symbol("unserializable-json-value");
		sanitizeJsonValue = (item, seen) => {
			let current = item;
			if (current !== null && (typeof current === "object" || typeof current === "function")) {
				const toJson = current.toJSON;
				if (typeof toJson === "function") current = toJson.call(current);
			}
			if (current === null) return null;
			const kind = typeof current;
			if (kind === "string" || kind === "boolean") return current;
			if (kind === "number") return Number.isFinite(current) ? current : null;
			if (kind === "undefined" || kind === "function" || kind === "symbol") return OMIT_JSON_VALUE;
			if (kind === "bigint") return UNSERIALIZABLE_JSON_VALUE;
			const obj = current;
			if (seen.has(obj)) return UNSERIALIZABLE_JSON_VALUE;
			seen.add(obj);
			try {
				if (Array.isArray(obj)) {
					const out = new Array(obj.length);
					for (let index = 0; index < obj.length; index += 1) {
						const sanitized = sanitizeJsonValue(obj[index], seen);
						if (sanitized === UNSERIALIZABLE_JSON_VALUE) return UNSERIALIZABLE_JSON_VALUE;
						out[index] = sanitized === OMIT_JSON_VALUE ? null : sanitized;
					}
					return out;
				}
				const out = {};
				for (const [key, entry] of Object.entries(obj)) {
					const sanitized = sanitizeJsonValue(entry, seen);
					if (sanitized === UNSERIALIZABLE_JSON_VALUE) return UNSERIALIZABLE_JSON_VALUE;
					if (sanitized === OMIT_JSON_VALUE) continue;
					setJsonProperty(out, key, sanitized);
				}
				return out;
			} finally {
				seen.delete(obj);
			}
		};
		jsonSafeRecord = (value, omitKeys) => {
			const out = {};
			const seen = new Set();
			for (const [key, item] of Object.entries(value)) {
				if (omitKeys?.has(key) === true) continue;
				try {
					const sanitized = sanitizeJsonValue(item, seen);
					if (sanitized === OMIT_JSON_VALUE || sanitized === UNSERIALIZABLE_JSON_VALUE) continue;
					setJsonProperty(out, key, sanitized);
				} catch (cause) {
					void cause;
					seen.clear();
				}
			}
			return out;
		};
	})))();
}

// dist/domain/objcClassSymbol.js
var objcClassSymbol, objcSymbolLeaf;
function init_objcClassSymbol() {
	return (init_objcClassSymbol = __esmMin((() => {
		objcClassSymbol = (name) => {
			const leaf = objcSymbolLeaf(name);
			const match = /^_?(OBJC_(META)?CLASS_\$_([^\s]+))$/u.exec(leaf);
			if (match?.[1] === undefined || match[3] === undefined) return undefined;
			return {
				name: match[3],
				symbol: match[1],
				metaclass: match[2] !== undefined
			};
		};
		objcSymbolLeaf = (name) => {
			const namespace = name.lastIndexOf("::");
			return namespace < 0 ? name : name.slice(namespace + 2);
		};
	})))();
}

// dist/domain/targetApplicability.js
var targetApplicabilityRefusal;
function init_targetApplicability() {
	return (init_targetApplicability = __esmMin((() => {
		targetApplicabilityRefusal = (applicability, target) => !applicability.kinds.includes(target.kind) ? {
			code: "target_kind_unsupported",
			reason: applicability.reason
		} : !applicability.formats.includes(target.format) ? {
			code: "target_format_unsupported",
			reason: applicability.reason
		} : undefined;
	})))();
}

// dist/domain/swiftSymbolClassification.js
var LEGACY_CATEGORIES, NOMINAL_CATEGORIES, classifySwiftSymbol, SWIFT_MANGLING_PREFIXES, isSwiftMangledSymbolName, isSwiftSymbolName, identifierEnd, filePrivateDiscriminatorEnd;
function init_swiftSymbolClassification() {
	return (init_swiftSymbolClassification = __esmMin((() => {
		LEGACY_CATEGORIES = [
			["_TtC", "classes"],
			["_TtV", "structs"],
			["_TtO", "enums"],
			["_TtP", "protocols"],
			["_TtE", "extensions"]
		];
		NOMINAL_CATEGORIES = new Map([
			["C", "classes"],
			["V", "structs"],
			["O", "enums"],
			["P", "protocols"]
		]);
		classifySwiftSymbol = (name) => {
			const prefix = /^_?(?:\$[sS]|_T0)/u.exec(name);
			if (prefix === null) {
				if (!name.startsWith("_Tt")) return undefined;
				return {
					category: LEGACY_CATEGORIES.find(([prefix]) => name.startsWith(prefix))?.[1] ?? null,
					protocolIdentity: name.startsWith("_TtP")
				};
			}
			const mangling = name.slice(prefix[0].length);
			let offset = identifierEnd(mangling, 0);
			if (offset === undefined) return {
				category: null,
				protocolIdentity: false
			};
			let category = null;
			let protocolIdentity = false;
			for (;;) {
				const end = identifierEnd(mangling, offset);
				if (end === undefined) {
					protocolIdentity = category === "protocols" && mangling.slice(offset) === "Mp";
					if (mangling.charAt(offset) === "0" || mangling.startsWith("AA", offset)) category = null;
					break;
				}
				const kindOffset = filePrivateDiscriminatorEnd(mangling, end) ?? end;
				const kind = mangling.charAt(kindOffset);
				const nominal = NOMINAL_CATEGORIES.get(kind);
				if (nominal === undefined) {
					if (mangling.slice(kindOffset) === "Mp") {
						category = "protocols";
						protocolIdentity = true;
					} else if (kind === "E" && category !== null) category = "extensions";
					break;
				}
				category = nominal;
				offset = kindOffset + 1;
			}
			return {
				category,
				protocolIdentity
			};
		};
		SWIFT_MANGLING_PREFIXES = [
			"_T0",
			"$S",
			"_$S",
			"$s",
			"_$s",
			"@__swiftmacro_",
			"$e",
			"_$e"
		];
		isSwiftMangledSymbolName = (name) => SWIFT_MANGLING_PREFIXES.some((prefix) => name.startsWith(prefix));
		isSwiftSymbolName = (name) => isSwiftMangledSymbolName(name) || classifySwiftSymbol(name) !== undefined;
		identifierEnd = (mangling, offset, initial) => {
			const lengthToken = /^[1-9][0-9]*/u.exec(mangling.slice(offset))?.[0];
			if (lengthToken === undefined) return undefined;
			const start = offset + lengthToken.length;
			if (initial !== undefined && mangling.charAt(start) !== initial) return undefined;
			const end = start + Number(lengthToken);
			if (!Number.isSafeInteger(end) || end > mangling.length || !/^[A-Za-z_][A-Za-z0-9_]*$/u.test(mangling.slice(start, end))) return undefined;
			return end;
		};
		filePrivateDiscriminatorEnd = (mangling, offset) => {
			const end = identifierEnd(mangling, offset, "_");
			if (end === undefined || !mangling.startsWith("LL", end)) return undefined;
			return end + 2;
		};
	})))();
}

// dist/domain/native/objcSwiftMetadata.js
var APPLE_DISPATCH_TARGET_APPLICABILITY, isAppleDispatchMetadataTarget, objcMethodTypeSchema, objcPropertyAttributeSchema, objcMethodSchema, objcPropertySchema, objcProtocolSchema, objcClassSchema, nativeMetadataLocationSchema, nativeMetadataDecodeSchema, nativeMetadataEvidenceSchema, objcIvarSchema, objcProtocolRecordSchema, objcDispatchImplementationSchema, objcMethodSymbolOwner, parseObjcMethodSymbol, projectObjcClassMethods, objcCategorySchema, machoImportBindingSchema, swiftConformanceSchema, swiftDispatchSlotSchema, relativePointerSchema, swiftSymbolSchema, nativeMetadataCoverageSchema, objcClassImportIdentitySchema, objcClassImportBindingCoverageSchema, objcClassDiscoveryCoverageSchema, swiftDeclKindSchema, swiftDeclSchema, dbOperationSchema, dbSaveResultSchema, objcSwiftMetadataSchema, DEFAULT_DISPATCH_METADATA_INPUT_BYTES, MAXIMUM_DISPATCH_METADATA_INPUT_BYTES, MAX_DISPATCH_METADATA_RECORDS, DEFAULT_DISPATCH_METADATA_RECORDS, nativeDispatchMetadataInputSchema, dispatchMetadataInputAdmissionSchema, nativeDispatchMetadataResultSchema, inspectNativeDispatchMetadata, parseMetadataAddress;
function init_objcSwiftMetadata() {
	return (init_objcSwiftMetadata = __esmMin((() => {
		init_objcClassSymbol();
		init_coverage();
		init_binaryTargetTypes();
		init_evidence();
		init_targetApplicability();
		init_swiftSymbolClassification();
		init_nativeCallReference();
		init_machoTargetSelection();
		init_nativeAddress();
		init_unicodeCodePointOrder();
		APPLE_DISPATCH_TARGET_APPLICABILITY = {
			kinds: ["executable"],
			formats: ["mach-o", "mach-o-universal"],
			reason: "Binary Apple metadata requires Mach-O; other providers can report symbol-only metadata"
		};
		isAppleDispatchMetadataTarget = (target) => targetApplicabilityRefusal(APPLE_DISPATCH_TARGET_APPLICABILITY, target) === undefined;
		objcMethodTypeSchema = z.enum([
			"instance",
			"class",
			"ivar_getter",
			"ivar_setter"
		]);
		objcPropertyAttributeSchema = z.strictObject({
			name: z.string().min(1),
			value: z.string()
		});
		objcMethodSchema = z.strictObject({
			selector: z.string().min(1),
			method_type: objcMethodTypeSchema,
			address: z.int().nullable().describe("Unique unqualified implementation address; null if unknown, ambiguous, or not a safe integer."),
			is_required: z.boolean().nullable(),
			is_optional: z.boolean().nullable()
		});
		objcPropertySchema = z.strictObject({
			name: z.string().min(1),
			type_encoding: z.string().nullable(),
			attributes: z.array(objcPropertyAttributeSchema),
			atomicity: z.enum(["atomic", "nonatomic"]).nullable(),
			is_readonly: z.boolean().nullable(),
			getter: z.string().nullable(),
			setter: z.string().nullable()
		});
		objcProtocolSchema = z.strictObject({
			name: z.string().min(1),
			methods: z.array(objcMethodSchema).default([]),
			optional_methods: z.array(objcMethodSchema).default([]),
			properties: z.array(objcPropertySchema).default([])
		});
		objcClassSchema = z.strictObject({
			name: z.string().min(1),
			super_class: z.string().nullable(),
			is_meta_class: z.boolean().nullable(),
			is_root_class: z.boolean().nullable(),
			methods: z.array(objcMethodSchema).default([]),
			properties: z.array(objcPropertySchema).default([]),
			protocols: z.array(z.string()).default([]),
			ivar_count: z.int().nonnegative().nullable(),
			instance_size: z.int().nonnegative().nullable(),
			location: z.object({
				address: z.string().nullable(),
				file_offset: z.int().nonnegative().nullable()
			}).optional(),
			superclass_address: z.string().nullable().optional(),
			metaclass_address: z.string().nullable().optional(),
			decode: z.object({
				status: z.enum([
					"decoded",
					"partial",
					"unsupported",
					"invalid"
				]),
				reason: z.string().nullable()
			}).optional(),
			evidence: z.array(z.object({
				kind: z.literal("binary_metadata"),
				description: z.string(),
				location: z.object({
					address: z.string().nullable(),
					file_offset: z.int().nonnegative().nullable()
				}),
				artifact_path: z.string(),
				artifact_sha256: z.string()
			})).optional()
		});
		nativeMetadataLocationSchema = z.strictObject({
			address: z.string().nullable(),
			file_offset: z.int().nonnegative().nullable()
		});
		nativeMetadataDecodeSchema = z.strictObject({
			status: z.enum([
				"decoded",
				"partial",
				"unsupported",
				"invalid"
			]),
			reason: z.string().nullable()
		});
		nativeMetadataEvidenceSchema = z.strictObject({
			kind: z.enum([
				"binary_metadata",
				"interface_builder_resource",
				"symbol",
				"reference",
				"decompiler"
			]),
			description: z.string().min(1),
			provider: providerSchema.optional(),
			location: nativeMetadataLocationSchema,
			/** Preserve a provider's source value when it does not establish a location. */
			reported_address: z.string().optional(),
			call_reference: nativeCallReferenceSchema.exactOptional(),
			artifact_path: z.string().min(1).nullable().default(null),
			artifact_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable().default(null)
		});
		objcIvarSchema = z.strictObject({
			class_name: z.string().min(1),
			name: z.string().min(1),
			type_encoding: z.string().nullable(),
			offset: z.int().nonnegative().nullable(),
			size: z.int().nonnegative().nullable().default(null),
			alignment: z.int().positive().nullable().default(null),
			location: nativeMetadataLocationSchema,
			decode: nativeMetadataDecodeSchema,
			evidence: z.array(nativeMetadataEvidenceSchema).min(1)
		});
		objcProtocolRecordSchema = z.strictObject({
			name: z.string(),
			adopted_protocols: z.array(z.string()),
			methods: z.array(objcMethodSchema),
			optional_methods: z.array(objcMethodSchema),
			location: nativeMetadataLocationSchema,
			decode: nativeMetadataDecodeSchema,
			evidence: z.array(nativeMetadataEvidenceSchema).min(1)
		});
		objcDispatchImplementationSchema = z.strictObject({
			class_name: z.string().min(1),
			selector: z.string().min(1),
			method_type: z.enum(["instance", "class"]),
			implementation_address: z.string().nullable(),
			/** Category that adds this method, when it is not defined by the class itself. */
			category: z.string().nullable().optional(),
			location: nativeMetadataLocationSchema,
			decode: nativeMetadataDecodeSchema,
			evidence: z.array(nativeMetadataEvidenceSchema).min(1)
		});
		objcMethodSymbolOwner = (owner) => {
			const categoryOwner = /^([^()]+)\(([^()]+)\)$/u.exec(owner);
			return {
				class_name: categoryOwner?.[1] ?? owner,
				...categoryOwner?.[2] === undefined ? {} : { category: categoryOwner[2] }
			};
		};
		parseObjcMethodSymbol = (symbol) => {
			const match = /^([+-])\[([^\s\]]+)\s+([^\]]+)\]$/u.exec(symbol);
			if (match?.[1] === undefined || !match[2] || !match[3]) return undefined;
			return {
				...objcMethodSymbolOwner(match[2]),
				reported_owner: match[2],
				selector: match[3],
				method_type: match[1] === "+" ? "class" : "instance"
			};
		};
		projectObjcClassMethods = (implementations) => {
			const methods = new Map();
			for (const implementation of implementations) {
				const key = compositeKey([implementation.selector, implementation.method_type]);
				const address = parseMetadataAddress(implementation.implementation_address);
				const previous = methods.get(key);
				if (previous !== undefined) {
					if (previous.address !== address) previous.address = null;
					continue;
				}
				methods.set(key, {
					selector: implementation.selector,
					method_type: implementation.method_type,
					address,
					is_required: null,
					is_optional: null
				});
			}
			return [...methods.values()];
		};
		objcCategorySchema = z.strictObject({
			name: z.string().min(1),
			/** Extended class; external classes come from the category's bind symbol. */
			class_name: z.string().min(1).nullable(),
			class_source: z.enum([
				"local",
				"external",
				"unresolved"
			]),
			instance_methods: z.array(z.string()),
			class_methods: z.array(z.string()),
			protocols: z.array(z.string()),
			properties: z.array(objcPropertySchema),
			location: nativeMetadataLocationSchema,
			decode: nativeMetadataDecodeSchema,
			evidence: z.array(nativeMetadataEvidenceSchema).min(1)
		});
		machoImportBindingSchema = z.strictObject({
			requested_address: z.string().min(1),
			symbol: z.string().min(1),
			binding_source: z.enum([
				"chained",
				"bind",
				"weak",
				"lazy"
			]),
			library_ordinal: z.number().int().min(-3).max(Number.MAX_SAFE_INTEGER),
			library: z.string().nullable(),
			weak: z.boolean(),
			addend: z.string().regex(/^-?\d+$/u)
		});
		swiftConformanceSchema = z.strictObject({
			type_name: z.string().min(1).nullable(),
			/** Raw three-bit Swift ABI type-reference kind. */
			type_reference_kind: z.number().int().min(0).max(7),
			/** Address of the descriptor, class-name string, or resolved ObjC class reference. */
			type_reference_target: nativeMetadataLocationSchema.optional(),
			type_binding: machoImportBindingSchema.nullable().optional(),
			protocol_name: z.string().min(1).nullable(),
			/** Resolved protocol descriptor address, retained when its bytes are unavailable. */
			protocol_target: nativeMetadataLocationSchema.optional(),
			protocol_binding: machoImportBindingSchema.nullable().optional(),
			module: z.string().nullable(),
			witness_table: nativeMetadataLocationSchema,
			location: nativeMetadataLocationSchema,
			decode: nativeMetadataDecodeSchema,
			evidence: z.array(nativeMetadataEvidenceSchema).min(1)
		});
		swiftDispatchSlotSchema = z.strictObject({
			owner: z.string().min(1),
			table_kind: z.enum(["witness_table", "class_vtable"]),
			slot_index: z.int().nonnegative(),
			requirement: z.string().nullable(),
			implementation: z.string().nullable(),
			implementation_address: z.string().nullable(),
			implementation_binding: machoImportBindingSchema.nullable().optional(),
			thunk_address: z.string().nullable(),
			location: nativeMetadataLocationSchema,
			decode: nativeMetadataDecodeSchema,
			evidence: z.array(nativeMetadataEvidenceSchema).min(1)
		});
		relativePointerSchema = z.strictObject({
			field: nativeMetadataLocationSchema,
			target: nativeMetadataLocationSchema,
			displacement: z.int(),
			indirectable: z.boolean(),
			indirect: z.boolean().nullable(),
			encoding_tag: z.number().int().nonnegative().optional(),
			binding: machoImportBindingSchema.optional(),
			decode: nativeMetadataDecodeSchema,
			evidence: z.array(nativeMetadataEvidenceSchema).min(1)
		});
		swiftSymbolSchema = z.strictObject({
			mangled_name: z.string().min(1),
			address: z.string().min(1).nullable(),
			decode: nativeMetadataDecodeSchema,
			evidence: z.array(nativeMetadataEvidenceSchema).min(1)
		});
		nativeMetadataCoverageSchema = z.strictObject({
			facet: z.string().min(1),
			status: z.enum([
				...knownCoverageStatusSchema.options,
				"unsupported",
				"not_requested"
			]),
			reason: z.string().nullable(),
			examined: z.int().nonnegative(),
			decoded: z.int().nonnegative()
		});
		objcClassImportIdentitySchema = machoImportBindingSchema.omit({ requested_address: true });
		objcClassImportBindingCoverageSchema = nativeMetadataCoverageSchema.extend({
			facet: z.literal("objc_class_import_bindings"),
			/** `unknown` when the caller did not state whether the candidates are complete. */
			status: z.enum([...nativeMetadataCoverageSchema.shape.status.options, "unknown"]),
			examined: z.number().int().nonnegative(),
			decoded: z.number().int().nonnegative()
		});
		objcClassDiscoveryCoverageSchema = nativeMetadataCoverageSchema.pick({
			status: true,
			reason: true
		}).extend({ status: z.enum([
			...nativeMetadataCoverageSchema.shape.status.options,
			"unknown",
			"not_applicable"
		]) });
		swiftDeclKindSchema = z.enum([
			"class",
			"struct",
			"enum",
			"actor"
		]);
		swiftDeclSchema = z.strictObject({
			kind: swiftDeclKindSchema,
			name: z.string().min(1),
			qualified_name: z.string().min(1).nullable(),
			module: z.string().min(1).nullable(),
			generic: z.boolean(),
			/** A private or local declaration context was omitted from `qualified_name`. */
			anonymous_context: z.boolean(),
			accessor_address: z.string().min(1).nullable(),
			location: nativeMetadataLocationSchema,
			decode: nativeMetadataDecodeSchema,
			evidence: z.array(nativeMetadataEvidenceSchema).min(1)
		});
		dbOperationSchema = z.enum([
			"save",
			"readback",
			"open_database",
			"close_database",
			"export",
			"import"
		]);
		dbSaveResultSchema = z.strictObject({
			operation: dbOperationSchema,
			succeeded: z.boolean(),
			preserved_names: z.int().nonnegative().default(0),
			preserved_comments: z.int().nonnegative().default(0),
			preserved_bookmarks: z.int().nonnegative().default(0),
			database_path: z.string().nullable(),
			error: z.string().nullable()
		});
		objcSwiftMetadataSchema = z.strictObject({
			objc_classes: z.array(objcClassSchema).default([]),
			objc_protocols: z.array(objcProtocolSchema).default([]),
			objc_categories: z.array(objcCategorySchema).default([]),
			swift_decls: z.array(swiftDeclSchema).default([]),
			objc_ivars: z.array(objcIvarSchema).default([]),
			objc_protocol_records: z.array(objcProtocolRecordSchema).default([]),
			objc_dispatch_implementations: z.array(objcDispatchImplementationSchema).default([]),
			swift_conformances: z.array(swiftConformanceSchema).default([]),
			swift_dispatch_slots: z.array(swiftDispatchSlotSchema).default([]),
			swift_symbols: z.array(swiftSymbolSchema).default([]),
			objc_class_import_bindings: z.array(machoImportBindingSchema).optional(),
			objc_class_import_binding_coverage: objcClassImportBindingCoverageSchema.optional(),
			target_selection: machoTargetSelectionSchema.optional(),
			relative_pointers: z.array(relativePointerSchema).default([]),
			coverage: z.array(nativeMetadataCoverageSchema).default([]),
			db_save_result: dbSaveResultSchema.nullable()
		});
		DEFAULT_DISPATCH_METADATA_INPUT_BYTES = 64 * 1024 * 1024;
		MAXIMUM_DISPATCH_METADATA_INPUT_BYTES = 1024 * 1024 * 1024;
		MAX_DISPATCH_METADATA_RECORDS = 2e4;
		DEFAULT_DISPATCH_METADATA_RECORDS = 5e3;
		nativeDispatchMetadataInputSchema = z.strictObject({
			max_records: z.number().int().min(1).max(MAX_DISPATCH_METADATA_RECORDS).default(DEFAULT_DISPATCH_METADATA_RECORDS),
			objc_class_import_addresses: z.array(z.string()).max(MAX_DISPATCH_METADATA_RECORDS).describe("Optional exact pointer-slot addresses from the selected name inventory; used to report decoded Objective-C class import bindings.").optional(),
			objc_class_import_addresses_complete: z.boolean().describe("Whether the candidate addresses include every selected class-label row. false keeps binding coverage partial when the existing record budget truncates the scan; omitted makes binding coverage unknown.").optional(),
			max_input_bytes: z.number().int().min(1).max(MAXIMUM_DISPATCH_METADATA_INPUT_BYTES).optional().describe("Largest target file REA reads into memory for binary metadata, in bytes. Omitted: 67108864 (64 MiB). The whole file counts, including every slice of a universal Mach-O. At most 1073741824 (1 GiB).")
		});
		dispatchMetadataInputAdmissionSchema = z.strictObject({
			maximum_bytes: z.number().int().min(1).max(MAXIMUM_DISPATCH_METADATA_INPUT_BYTES),
			source: z.enum(["default", "caller"]),
			retained_bytes: z.number().int().nonnegative()
		});
		nativeDispatchMetadataResultSchema = z.strictObject({
			target_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			target_architecture: z.enum(BINARY_ARCHITECTURES).nullable().optional(),
			provider: z.strictObject({
				id: z.string().min(1),
				name: z.string().min(1),
				version: z.string().nullable()
			}),
			analysis_profile_digest: z.string().min(1).nullable(),
			/** Present when REA read the target bytes itself; symbol-only inventories have none. */
			input_admission: dispatchMetadataInputAdmissionSchema.exactOptional(),
			result: objcSwiftMetadataSchema
		});
		inspectNativeDispatchMetadata = (names, maxRecords) => {
			const symbolEvidence = (entry, address) => [{
				kind: "symbol",
				description: `Provider symbol ${entry.name}`,
				location: {
					address,
					file_offset: null
				},
				...address === null ? { reported_address: entry.address } : {},
				artifact_path: null,
				artifact_sha256: null
			}];
			const classNames = new Set();
			const implementations = new Map();
			const swiftSymbols = [];
			const examinedNames = names.slice(0, maxRecords);
			for (const entry of examinedNames) {
				const parsedAddress = nativeAddressInputSchema.safeParse(entry.address);
				const address = parsedAddress.success ? parsedAddress.data : null;
				const sourceAddress = parsedAddress.success ? entry.address : null;
				const classSymbol = objcClassSymbol(entry.name);
				if (classSymbol !== undefined) classNames.add(classSymbol.name);
				const method = parseObjcMethodSymbol(entry.name);
				if (method !== undefined) {
					const { method_type: methodType, selector, class_name: className, category } = method;
					const key = parsedAddress.success ? compositeKey([
						className,
						category ?? null,
						selector,
						methodType,
						parsedAddress.data
					]) : Symbol();
					const evidence = symbolEvidence(entry, sourceAddress);
					const previous = implementations.get(key);
					if (previous !== undefined) previous.evidence.push(...evidence);
					else implementations.set(key, {
						class_name: className,
						...category === undefined ? {} : { category },
						selector,
						method_type: methodType,
						implementation_address: address,
						location: {
							address,
							file_offset: null
						},
						decode: {
							status: "partial",
							reason: "symbol_name_only"
						},
						evidence
					});
					classNames.add(className);
				}
				if (isSwiftSymbolName(entry.name)) swiftSymbols.push({
					mangled_name: entry.name,
					address,
					decode: {
						status: "partial",
						reason: "mangled_symbol_not_demangled"
					},
					evidence: symbolEvidence(entry, sourceAddress)
				});
			}
			const implementationsByClass = new Map();
			for (const implementation of implementations.values()) {
				const candidates = implementationsByClass.get(implementation.class_name) ?? [];
				candidates.push(implementation);
				implementationsByClass.set(implementation.class_name, candidates);
			}
			const classes = [...classNames].sort().map((name) => ({
				name,
				super_class: null,
				is_meta_class: null,
				is_root_class: null,
				methods: projectObjcClassMethods(implementationsByClass.get(name) ?? []),
				properties: [],
				protocols: [],
				ivar_count: null,
				instance_size: null
			}));
			const decodedImplementations = [...implementations.values()].map((implementation) => ({
				implementation,
				sortKey: compositeKey([
					implementation.class_name,
					implementation.selector,
					implementation.method_type,
					implementation.implementation_address ?? "",
					implementation.category ?? null
				])
			})).sort((left, right) => compareUnicodeCodePoints(left.sortKey, right.sortKey)).map(({ implementation }) => implementation);
			const swift = swiftSymbols.length > 0;
			return objcSwiftMetadataSchema.parse({
				objc_classes: classes,
				objc_dispatch_implementations: decodedImplementations,
				swift_symbols: swiftSymbols,
				coverage: [
					{
						facet: "objc_class_symbols",
						status: "partial",
						reason: names.length > examinedNames.length ? "record_limit_reached_and_symbol_names_are_not_runtime_class_metadata" : "symbol_names_do_not_recover_all_runtime_class_metadata",
						examined: examinedNames.length,
						decoded: classes.length
					},
					{
						facet: "objc_dispatch_implementations",
						status: decodedImplementations.length > 0 ? "partial" : "unsupported",
						reason: names.length > examinedNames.length ? "record_limit_reached_and_only_symbolized_methods_are_resolved" : decodedImplementations.length > 0 ? "only_symbolized_methods_are_resolved" : "provider_name_inventory_has_no_supported_objc_method_symbols",
						examined: examinedNames.length,
						decoded: decodedImplementations.length
					},
					{
						facet: "objc_class_definitions",
						status: "unsupported",
						reason: "symbol_inventory_does_not_establish_class_definitions_import_origins_or_namespace_declarations",
						examined: examinedNames.length,
						decoded: 0
					},
					{
						facet: "objc_ivar_layouts",
						status: "unsupported",
						reason: "symbol_inventory_does_not_expose_runtime_ivar_layouts",
						examined: 0,
						decoded: 0
					},
					{
						facet: "swift_declarations",
						status: swift ? "partial" : "unsupported",
						reason: swift ? "symbols_are_not_demangled_declarations" : "no_swift_symbols_observed",
						examined: swiftSymbols.length,
						decoded: 0
					},
					{
						facet: "swift_dispatch_tables",
						status: "unsupported",
						reason: "provider_name_inventory_does_not_decode_witness_or_class_vtables",
						examined: 0,
						decoded: 0
					},
					{
						facet: "relative_pointers",
						status: "unsupported",
						reason: "provider_name_inventory_does_not_decode_binary_relative_pointers",
						examined: 0,
						decoded: 0
					}
				],
				db_save_result: null
			});
		};
		parseMetadataAddress = (address) => {
			const parsed = nativeAddressCoordinateInputSchema.safeParse(address);
			return parsed.success && parsed.data.space === null && parsed.data.offset <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(parsed.data.offset) : null;
		};
	})))();
}

// dist/domain/native/nativeInvestigationGraph.js
var nativeInvestigationNodeKindSchema, nativeInvestigationNodeSchema, nativeInvestigationRelationSchema, nativeInvestigationEdgeSchema, nativeInvestigationCoverageSchema, nativeInvestigationProviderSchema, nativeInvestigationGraphSchema, nativeInvestigationTraceLimitsSchema, nativeInvestigationTraceSchema, traceNativeInvestigationGraph, indexTargetActionEdges, indexInstanceImplementations, joinInterfaceBuilderDispatch;
function init_nativeInvestigationGraph() {
	return (init_nativeInvestigationGraph = __esmMin((() => {
		init_appendToMapList();
		init_coverage();
		init_coverageAccumulator();
		init_objcSwiftMetadata();
		init_jsonValue();
		nativeInvestigationNodeKindSchema = z.enum([
			"storyboard",
			"scene",
			"view_controller",
			"view",
			"control",
			"constraint",
			"layout_guide",
			"resource",
			"placeholder",
			"external_object",
			"outlet",
			"action",
			"segue",
			"objc_class",
			"objc_selector",
			"swift_declaration",
			"swift_requirement",
			"dispatch_table",
			"dispatch_slot",
			"thunk",
			"function",
			"state_value",
			"global_value",
			"field",
			"branch_condition",
			"sink",
			"unknown"
		]);
		nativeInvestigationNodeSchema = z.strictObject({
			id: z.string().min(1),
			kind: nativeInvestigationNodeKindSchema,
			name: z.string().min(1),
			location: nativeMetadataLocationSchema.nullable(),
			attributes: jsonObjectSchema,
			evidence: z.array(nativeMetadataEvidenceSchema)
		});
		nativeInvestigationRelationSchema = z.enum([
			"contains",
			"outlet_to",
			"target_action",
			"segue_to",
			"objc_dispatch",
			"swift_witness_dispatch",
			"swift_vtable_dispatch",
			"thunk_to",
			"direct_call",
			"indirect_call",
			"provider_call",
			"reads",
			"writes",
			"flows_to",
			"controls"
		]);
		nativeInvestigationEdgeSchema = z.discriminatedUnion("resolution", [z.strictObject({
			id: z.string().min(1),
			from: z.string().min(1),
			to: z.string().min(1),
			relation: nativeInvestigationRelationSchema,
			resolution: z.enum([
				"observed",
				"inferred",
				"resolved",
				"ambiguous"
			]),
			evidence: z.array(nativeMetadataEvidenceSchema).min(1),
			limitations: z.array(z.string())
		}), z.strictObject({
			id: z.string().min(1),
			from: z.string().min(1),
			to: z.null(),
			relation: nativeInvestigationRelationSchema,
			resolution: z.literal("unresolved"),
			reason: z.string().min(1),
			evidence: z.array(nativeMetadataEvidenceSchema),
			limitations: z.array(z.string())
		})]);
		nativeInvestigationCoverageSchema = z.strictObject({
			facet: z.string().min(1),
			status: z.enum([
				...coverageStatusSchema.options,
				"unsupported",
				"not_requested"
			]).describe("unknown when the producer could not tell how much of the facet it covered; omitted is then null."),
			reason: z.string().nullable(),
			examined: z.int().nonnegative(),
			omitted: z.int().nonnegative().nullable().describe("Omitted items; null when the count is unknown.")
		});
		nativeInvestigationProviderSchema = z.strictObject({
			id: z.string().min(1),
			version: z.string().nullable(),
			tool_version: z.string().min(1)
		});
		nativeInvestigationGraphSchema = z.strictObject({
			target_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			provider: nativeInvestigationProviderSchema,
			nodes: z.array(nativeInvestigationNodeSchema),
			edges: z.array(nativeInvestigationEdgeSchema),
			coverage: z.array(nativeInvestigationCoverageSchema),
			truncated: z.boolean()
		});
		nativeInvestigationTraceLimitsSchema = z.strictObject({
			max_depth: z.int().min(0).max(32).default(8),
			max_nodes: z.int().min(1).max(2e3).default(250),
			max_edges: z.int().min(1).max(5e3).default(500)
		});
		nativeInvestigationTraceSchema = z.strictObject({
			target_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			provider: nativeInvestigationProviderSchema,
			start: z.string().min(1),
			direction: z.enum(["forward", "backward"]),
			nodes: z.array(nativeInvestigationNodeSchema),
			edges: z.array(nativeInvestigationEdgeSchema),
			unresolved: z.array(nativeInvestigationEdgeSchema),
			reached_depth: z.int().nonnegative(),
			truncated: z.boolean().describe("The supplied graph was truncated or a local trace bound stopped traversal; source omissions remain unknown."),
			reason: z.string().nullable().describe("Local trace cutoff or missing start when observed; source_graph_truncated otherwise identifies an already truncated source. Source truncation is also retained in limitations when a local reason takes precedence."),
			coverage: z.array(nativeInvestigationCoverageSchema),
			limitations: z.array(z.string().min(1))
		});
		traceNativeInvestigationGraph = (graph, input) => {
			const sourceLimitations = graph.truncated ? ["The supplied graph was truncated; relationships omitted from that source remain unknown."] : [];
			const start = graph.nodes.find(({ id }) => id === input.start);
			if (start === undefined) return {
				target_sha256: graph.target_sha256,
				provider: graph.provider,
				start: input.start,
				direction: input.direction ?? "forward",
				nodes: [],
				edges: [],
				unresolved: [],
				reached_depth: 0,
				truncated: graph.truncated,
				reason: "start_node_missing",
				coverage: graph.coverage,
				limitations: [...sourceLimitations, "The requested start node is absent from the supplied graph."]
			};
			const limits = nativeInvestigationTraceLimitsSchema.parse(input.limits ?? {});
			const direction = input.direction ?? "forward";
			const nodeById = new Map(graph.nodes.map((node) => [node.id, node]));
			const visited = new Set([start.id]);
			const selectedEdges = new Map();
			const unresolved = new Map();
			const queue = [{
				id: start.id,
				depth: 0
			}];
			let reachedDepth = 0;
			let truncated = false;
			let reason = null;
			const adjacency = new Map();
			for (const edge of graph.edges) {
				const nodeId = direction === "forward" ? edge.from : edge.to;
				if (nodeId === null) continue;
				appendToMapList(adjacency, nodeId, edge);
			}
			let queueHead = 0;
			while (queueHead < queue.length) {
				const current = queue[queueHead++];
				const adjacent = adjacency.get(current.id) ?? [];
				for (const edge of adjacent) {
					const nextId = edge.resolution === "unresolved" ? null : direction === "forward" ? edge.to : edge.from;
					if (nextId !== null && !nodeById.has(nextId)) {
						truncated = true;
						reason ??= "edge_target_missing_from_graph";
						continue;
					}
					if (selectedEdges.size + unresolved.size >= limits.max_edges) {
						truncated = true;
						reason = "max_edges_reached";
						break;
					}
					if (nextId === null) {
						unresolved.set(edge.id, edge);
						continue;
					}
					const alreadyVisited = visited.has(nextId);
					if (!alreadyVisited && current.depth >= limits.max_depth) {
						truncated = true;
						reason ??= "max_depth_reached";
						continue;
					}
					if (!alreadyVisited && visited.size >= limits.max_nodes) {
						truncated = true;
						reason = "max_nodes_reached";
						break;
					}
					selectedEdges.set(edge.id, edge);
					if (alreadyVisited) continue;
					visited.add(nextId);
					reachedDepth = Math.max(reachedDepth, current.depth + 1);
					queue.push({
						id: nextId,
						depth: current.depth + 1
					});
				}
				if (reason === "max_edges_reached" || reason === "max_nodes_reached") break;
			}
			return {
				target_sha256: graph.target_sha256,
				provider: graph.provider,
				start: start.id,
				direction,
				nodes: [...visited].flatMap((id) => {
					const node = nodeById.get(id);
					return node === undefined ? [] : [node];
				}),
				edges: [...selectedEdges.values()],
				unresolved: [...unresolved.values()],
				reached_depth: reachedDepth,
				truncated: truncated || graph.truncated,
				reason: reason ?? (graph.truncated ? "source_graph_truncated" : null),
				coverage: graph.coverage,
				limitations: [
					...sourceLimitations,
					"Static analysis does not prove that an authored UI action is reachable or executed at runtime.",
					"Provider call graphs may omit unresolved indirect dispatch."
				]
			};
		};
		indexTargetActionEdges = (edges, nodes) => {
			const selectorNodesByAction = new Map();
			const edgesByAction = new Map();
			for (const edge of edges) {
				if (edge.resolution !== "observed" || edge.relation !== "target_action") continue;
				if (nodes.get(edge.to)?.kind === "objc_selector") selectorNodesByAction.set(edge.from, edge.to);
				appendToMapList(edgesByAction, edge.from, edge);
			}
			return {
				selectorNodesByAction,
				edgesByAction
			};
		};
		indexInstanceImplementations = (implementations) => {
			const bySelector = new Map();
			const bySelectorAndClass = new Map();
			for (const candidate of implementations) {
				if (candidate.method_type !== "instance") continue;
				appendToMapList(bySelector, candidate.selector, candidate);
				let byClass = bySelectorAndClass.get(candidate.selector);
				if (byClass === undefined) {
					byClass = new Map();
					bySelectorAndClass.set(candidate.selector, byClass);
				}
				appendToMapList(byClass, candidate.class_name, candidate);
			}
			return {
				bySelector,
				bySelectorAndClass
			};
		};
		joinInterfaceBuilderDispatch = (graph, metadata) => {
			const nodes = new Map(graph.nodes.map((node) => [node.id, node]));
			const edges = [...graph.edges];
			const existingEdgeIds = new Set(edges.map(({ id }) => id));
			const { selectorNodesByAction, edgesByAction } = indexTargetActionEdges(edges, nodes);
			const { bySelector, bySelectorAndClass } = indexInstanceImplementations(metadata.objc_dispatch_implementations);
			let examined = 0;
			let resolved = 0;
			let inferredWithoutOwnerClass = 0;
			for (const action of nodes.values()) {
				if (action.kind !== "action") continue;
				const selector = action.attributes.selector;
				if (typeof selector !== "string" || selector.length === 0) continue;
				const selectorNodeId = selectorNodesByAction.get(action.id);
				if (selectorNodeId === undefined) continue;
				examined += 1;
				const destinationEdge = edgesByAction.get(action.id)?.find((edge) => edge.to !== selectorNodeId && edge.to !== null && nodes.has(edge.to));
				if (destinationEdge === undefined || destinationEdge.resolution !== "observed") {
					const edgeId = `dispatch:${selectorNodeId}:${action.id}:receiver`;
					if (!existingEdgeIds.has(edgeId)) {
						existingEdgeIds.add(edgeId);
						edges.push({
							id: edgeId,
							from: selectorNodeId,
							to: null,
							relation: "objc_dispatch",
							resolution: "unresolved",
							reason: "authored_action_receiver_unresolved",
							evidence: action.evidence,
							limitations: ["The authored action has no resolved receiver; a selector match alone cannot establish its implementation."]
						});
					}
					continue;
				}
				const owner = nodes.get(destinationEdge.to);
				const declaredClass = owner?.attributes.class_name;
				const className = typeof declaredClass === "string" && declaredClass.length > 0 && owner?.kind !== "placeholder" && owner?.kind !== "external_object" ? declaredClass : null;
				const candidates = className === null ? bySelector.get(selector) ?? [] : bySelectorAndClass.get(selector)?.get(className) ?? [];
				const implementation = candidates.length === 1 ? candidates[0] : undefined;
				const edgeId = `dispatch:${selectorNodeId}:${className ?? owner?.id ?? "unknown"}:${selector}`;
				if (existingEdgeIds.has(edgeId)) continue;
				existingEdgeIds.add(edgeId);
				if (implementation === undefined || implementation.implementation_address === null) {
					edges.push({
						id: edgeId,
						from: selectorNodeId,
						to: null,
						relation: "objc_dispatch",
						resolution: "unresolved",
						reason: candidates.length > 1 ? "selector_has_multiple_candidate_implementations" : "implementation_not_resolved_from_binary_metadata_or_provider_symbols",
						evidence: [...action.evidence, ...candidates.flatMap(({ evidence }) => evidence)],
						limitations: ["A missing or ambiguous symbol match does not prove that the runtime implementation is absent."]
					});
					continue;
				}
				const functionId = `native:function:${implementation.implementation_address}`;
				if (!nodes.has(functionId)) nodes.set(functionId, {
					id: functionId,
					kind: "function",
					name: `${implementation.class_name} ${selector}`,
					location: {
						address: implementation.implementation_address,
						file_offset: null
					},
					attributes: {
						class_name: implementation.class_name,
						selector,
						method_type: implementation.method_type
					},
					evidence: implementation.evidence
				});
				edges.push({
					id: edgeId,
					from: selectorNodeId,
					to: functionId,
					relation: "objc_dispatch",
					resolution: className !== null && implementation.decode.status === "decoded" ? "resolved" : "inferred",
					evidence: [...action.evidence, ...implementation.evidence],
					limitations: className === null ? ["The selector uniquely matches a encoded or symbolized method, but the Interface Builder receiver is an unresolved placeholder; runtime dispatch was not observed."] : ["The Interface Builder target and encoded or symbolized method agree on class and selector; runtime dispatch and dynamically supplied targets were not observed."]
				});
				resolved += 1;
				if (className === null) inferredWithoutOwnerClass += 1;
			}
			return nativeInvestigationGraphSchema.parse({
				...graph,
				provider: {
					id: "rea-native-investigation",
					version: null,
					tool_version: "rea-native-investigation/1"
				},
				nodes: [...nodes.values()],
				edges,
				coverage: [...graph.coverage, {
					facet: "ui_to_objc_dispatch",
					status: (() => {
						const acc = new CoverageAccumulator().recordComplete();
						if (examined !== resolved) acc.recordOmission("unresolved native investigation graph entries");
						if (inferredWithoutOwnerClass !== 0) acc.recordOmission("inferred entries without owner class");
						return acc.finalizeKnown();
					})(),
					reason: examined === resolved && inferredWithoutOwnerClass === 0 ? null : inferredWithoutOwnerClass > 0 ? "some_action_receivers_remain_placeholders" : "some_action_implementations_not_resolved",
					examined,
					omitted: examined - resolved + inferredWithoutOwnerClass
				}]
			});
		};
	})))();
}

// dist/domain/apple/interfaceBuilderGraph.js
var interfaceBuilderDocumentSchema, interfaceBuilderAnalysisSchema, buildInterfaceBuilderAnalysis, interfaceBuilderLimitsSchema;
function init_interfaceBuilderGraph() {
	return (init_interfaceBuilderGraph = __esmMin((() => {
		init_coverageAccumulator();
		init_bundleResourceRoot();
		init_plistNumbers();
		init_interfaceBuilderKeyedArchive();
		init_nativeInvestigationGraph();
		interfaceBuilderDocumentSchema = z.strictObject({
			relative_path: z.string().min(1),
			archive_sha256: z.string().regex(/^[a-f0-9]{64}$/u),
			document_kind: z.enum(["nib", "storyboard_scene"]),
			object_count: z.int().nonnegative(),
			connection_count: z.int().nonnegative(),
			hierarchy_complete: z.boolean()
		});
		interfaceBuilderAnalysisSchema = bundleResourceBoundResultSchema(z.string().regex(/^[a-f0-9]{64}$/u), {
			documents: z.array(interfaceBuilderDocumentSchema).max(64),
			graph: nativeInvestigationGraphSchema,
			limitations: z.array(z.string())
		});
		buildInterfaceBuilderAnalysis = (input) => {
			const nodes = new Map();
			const edges = [];
			const coverage = [];
			const summaries = [];
			const numberLimitations = [];
			let truncated = false;
			let omittedGraphNodes = 0;
			for (const document of input.documents.slice(0, input.limits.max_documents)) {
				const parsed = parseInterfaceBuilderRecords(document.raw);
				const numbers = document.numberLiterals === undefined ? undefined : createPlistNumberProjection(document.numberLiterals);
				const prefix = `ib:${JSON.stringify(document.relativePath)}:`;
				const graphId = (kind, parts = []) => `${prefix}${kind}:${JSON.stringify(parts)}`;
				const rootId = `${prefix}root`;
				const objectIds = new Set(parsed.objects.map(({ id }) => id));
				const evidenceFor = (description) => [{
					kind: "interface_builder_resource",
					description,
					location: {
						address: null,
						file_offset: null
					},
					artifact_path: document.relativePath,
					artifact_sha256: document.archiveSha256
				}];
				const addNode = (node) => {
					if (nodes.has(node.id)) return true;
					if (nodes.size >= input.limits.max_objects) {
						truncated = true;
						omittedGraphNodes += 1;
						return false;
					}
					nodes.set(node.id, numbers === undefined ? node : {
						...node,
						attributes: Object.fromEntries(Object.entries(node.attributes).map(([key, value]) => [key, numbers.project(value)]))
					});
					return true;
				};
				const rootNode = {
					id: rootId,
					kind: document.documentKind === "nib" ? "scene" : "storyboard",
					name: document.relativePath,
					location: null,
					attributes: { document_kind: document.documentKind },
					evidence: evidenceFor("compiled document")
				};
				addNode(rootNode);
				let documentObjectCount = 0;
				for (const object of parsed.objects.slice(0, input.limits.max_objects)) {
					const id = graphId("object", [object.id]);
					const kind = object.kind === "other" ? "unknown" : object.kind;
					if (!addNode({
						id,
						kind,
						name: object.name,
						location: null,
						attributes: {
							...object.attributes,
							interface_builder_object_id: object.id,
							class_name: object.class_name
						},
						evidence: evidenceFor(`object ${object.id}`)
					})) {
						break;
					}
					documentObjectCount += 1;
				}
				let connectionEdgeCount = 0;
				let hierarchyEdgeCount = 0;
				let documentOmittedConnections = 0;
				let connectionObjectLimit = false;
				let documentOmittedHierarchyEdges = 0;
				let hierarchyTruncated = false;
				const objectNodeId = (objectId) => graphId("object", [objectId]);
				const connect = (category, id, from, to, relation, description, reason) => {
					const isHierarchy = category === "hierarchy";
					const missingSource = !nodes.has(from);
					const unresolvedEndpoint = !missingSource && to !== null && !nodes.has(to);
					const omit = missingSource || (isHierarchy ? hierarchyEdgeCount >= input.limits.max_objects : connectionEdgeCount >= input.limits.max_connections * 3);
					if (omit || unresolvedEndpoint) {
						truncated = true;
						if (isHierarchy) hierarchyTruncated = true;
						else if (missingSource || unresolvedEndpoint) connectionObjectLimit = true;
					}
					if (omit) {
						if (isHierarchy) documentOmittedHierarchyEdges += 1;
						else documentOmittedConnections += 1;
						return;
					}
					const endpoint = unresolvedEndpoint || to === null ? {
						to: null,
						relation,
						resolution: "unresolved",
						reason: unresolvedEndpoint ? "endpoint_omitted_by_object_limit" : reason ?? "destination_unresolved"
					} : {
						to,
						relation,
						resolution: "observed"
					};
					edges.push({
						id,
						from,
						...endpoint,
						evidence: evidenceFor(description),
						limitations: []
					});
					if (isHierarchy) hierarchyEdgeCount += 1;
					else connectionEdgeCount += 1;
				};
				let hierarchyCount = 0;
				let documentOmittedHierarchyNodes = 0;
				const visitHierarchy = (initial, initialParentId) => {
					const pending = [{
						value: initial,
						parentId: initialParentId
					}];
					while (pending.length > 0) {
						const entry = pending.pop();
						if (entry === undefined) break;
						const { value, parentId } = entry;
						if (Array.isArray(value)) {
							for (let index = value.length - 1; index >= 0; index -= 1) {
								const child = value[index];
								if (child !== undefined) pending.push({
									value: child,
									parentId
								});
							}
							continue;
						}
						if (typeof value !== "object" || value === null) continue;
						const item = record(value);
						const objectId = firstString(item.objectID, item["object-id"], item.id, typeof item.archiveUID === "number" ? String(item.archiveUID) : null);
						let nextParent = parentId;
						if (objectId !== null && hierarchyCount >= input.limits.max_objects) {
							truncated = true;
							hierarchyTruncated = true;
							documentOmittedHierarchyNodes += 1;
						} else if (objectId !== null) {
							const known = objectIds.has(objectId);
							const childId = known ? objectNodeId(objectId) : graphId("unknown", [objectId]);
							if (!known && !addNode({
								id: childId,
								kind: "unknown",
								name: firstString(item.label, item.name) ?? objectId,
								location: null,
								attributes: { interface_builder_object_id: objectId },
								evidence: evidenceFor(`hierarchy item ${objectId}`)
							})) hierarchyTruncated = true;
							connect("hierarchy", graphId("hierarchy", [parentId, childId]), parentId, childId, "contains", `hierarchy ${objectId}`);
							nextParent = childId;
							hierarchyCount += 1;
						}
						pending.push({
							value: item.children,
							parentId: nextParent
						});
					}
				};
				for (const hierarchy of parsed.hierarchy) visitHierarchy(hierarchy, rootId);
				for (const [index, item] of parsed.connections.slice(0, input.limits.max_connections).entries()) {
					const sourceId = objectNodeId(item.source_id);
					if (!nodes.has(sourceId)) addNode({
						id: sourceId,
						kind: "unknown",
						name: item.source_id,
						location: null,
						attributes: { interface_builder_object_id: item.source_id },
						evidence: evidenceFor(`connection source ${item.source_id}`)
					});
					let destinationId = null;
					if (item.destination_id !== null) {
						const id = objectNodeId(item.destination_id);
						if (objectIds.has(item.destination_id) || nodes.has(id)) destinationId = id;
					}
					if (item.kind === "action") {
						const actionId = graphId("action", [item.id]);
						const selectorId = item.label === null ? null : graphId("selector", [item.destination_id, item.label]);
						addNode({
							id: actionId,
							kind: "action",
							name: item.label ?? "unlabeled action",
							location: null,
							attributes: {
								selector: item.label,
								destination_id: item.destination_id,
								...item.attributes
							},
							evidence: evidenceFor(`action ${item.id}`)
						});
						connect("connection", graphId("action-edge", [item.id, "source"]), sourceId, actionId, "target_action", `action source ${item.source_id}`);
						if (selectorId !== null) {
							addNode({
								id: selectorId,
								kind: "objc_selector",
								name: item.label ?? "unknown selector",
								location: null,
								attributes: { destination_id: item.destination_id },
								evidence: evidenceFor(`selector ${item.label}`)
							});
							connect("connection", graphId("action-edge", [item.id, "selector"]), actionId, selectorId, "target_action", `selector ${item.label}`);
						}
						connect("connection", graphId("action-edge", [item.id, "destination"]), actionId, destinationId, "target_action", `action destination ${item.destination_id ?? "missing"}`, "destination_object_missing_or_external");
					} else if (item.kind === "outlet") {
						const outletId = graphId("outlet", [item.id]);
						addNode({
							id: outletId,
							kind: "outlet",
							name: item.label ?? item.id,
							location: null,
							attributes: item.attributes,
							evidence: evidenceFor(`outlet ${item.id}`)
						});
						connect("connection", graphId("outlet-edge", [item.id, "source"]), sourceId, outletId, "contains", `outlet source ${item.source_id}`);
						connect("connection", graphId("outlet-edge", [item.id, "destination"]), outletId, destinationId, "outlet_to", `outlet ${item.label ?? item.id}`, "destination_object_missing_or_external");
					} else if (item.kind === "segue") {
						connect("connection", graphId("segue", [index]), sourceId, destinationId, "segue_to", `segue ${item.label ?? item.id}`, "destination_scene_missing");
					} else {
						connect("connection", graphId("unknown-connection", [index]), sourceId, null, "contains", `connection type ${item.kind}`, "unsupported_connection_type");
					}
				}
				const objectsTruncated = parsed.omittedObjects > 0 || parsed.objects.length > documentObjectCount;
				const parserOmittedHierarchyReferences = parsed.omittedHierarchyReferences;
				const omittedSerializedHierarchyReferences = document.omittedSerializedHierarchyReferences ?? 0;
				const parserOmittedConnections = parsed.omittedConnections;
				const connectionsTruncated = parserOmittedConnections > 0 || parsed.connections.length > input.limits.max_connections;
				const connectionsUnresolved = parsed.unresolvedConnections > 0;
				const unsupportedConnections = parsed.connections.some(({ kind }) => kind === "other");
				const connectionReason = connectionObjectLimit ? "object_limit_reached" : connectionsTruncated || documentOmittedConnections > 0 ? "connection_limit_reached" : connectionsUnresolved ? "connection_unresolved" : unsupportedConnections ? "unsupported_connection_type" : null;
				const hierarchyReason = parserOmittedHierarchyReferences > 0 ? "archive_hierarchy_references_missing" : omittedSerializedHierarchyReferences > 0 ? "serialized_view_hierarchy_incomplete" : parsed.hierarchy.length === 0 ? "archive_hierarchy_not_decoded" : hierarchyTruncated ? "graph_limit_reached" : null;
				numberLimitations.push(...(numbers?.limitations() ?? []).map((note) => `${document.relativePath}: ${note}`));
				summaries.push({
					relative_path: document.relativePath,
					archive_sha256: document.archiveSha256,
					document_kind: document.documentKind,
					object_count: parsed.objectCount,
					connection_count: parsed.connections.length + parserOmittedConnections + parsed.unresolvedConnections,
					hierarchy_complete: hierarchyReason === null
				});
				const classCount = Object.keys(parsed.classes).length;
				coverage.push({
					facet: `objects:${document.relativePath}`,
					status: knownCoverage(!objectsTruncated, "object_limit_reached"),
					reason: objectsTruncated ? "object_limit_reached" : null,
					examined: documentObjectCount,
					omitted: parsed.omittedObjects + Math.max(0, parsed.objects.length - documentObjectCount)
				}, {
					facet: `connections:${document.relativePath}`,
					status: connectionReason === null ? "complete" : "partial",
					reason: connectionReason,
					examined: Math.min(parsed.connections.length, input.limits.max_connections),
					omitted: Math.max(0, parsed.connections.length - input.limits.max_connections) + documentOmittedConnections + parserOmittedConnections + parsed.unresolvedConnections
				}, {
					facet: `hierarchy:${document.relativePath}`,
					status: hierarchyReason === null ? "complete" : hierarchyReason === "archive_hierarchy_not_decoded" ? "unsupported" : "partial",
					reason: hierarchyReason,
					examined: hierarchyCount,
					omitted: documentOmittedHierarchyNodes + documentOmittedHierarchyEdges + parserOmittedHierarchyReferences + omittedSerializedHierarchyReferences
				}, {
					facet: `classes:${document.relativePath}`,
					status: classCount > 0 ? "complete" : "unsupported",
					reason: classCount > 0 ? null : "archive_class_table_not_decoded",
					examined: classCount,
					omitted: 0
				});
			}
			if (input.documents.length > input.limits.max_documents) {
				truncated = true;
				coverage.push({
					facet: "documents",
					status: "partial",
					reason: "document_limit_reached",
					examined: input.limits.max_documents,
					omitted: input.documents.length - input.limits.max_documents
				});
			}
			if (omittedGraphNodes > 0) coverage.push({
				facet: "graph_nodes",
				status: "partial",
				reason: "max_objects_reached",
				examined: nodes.size,
				omitted: omittedGraphNodes
			});
			return interfaceBuilderAnalysisSchema.parse({
				target_sha256: input.targetSha256,
				...input.resourceRoot === undefined ? {} : { resource_root: input.resourceRoot },
				documents: summaries,
				graph: {
					target_sha256: input.targetSha256,
					provider: {
						id: "rea-artifact-graph",
						version: "1",
						tool_version: input.toolVersion
					},
					nodes: [...nodes.values()],
					edges,
					coverage,
					truncated: truncated || coverage.some((facet) => facet.omitted > 0)
				},
				limitations: [
					...numberLimitations,
					"The graph reflects recognized Interface Builder archive fields and connections; omitted private or unrecognized archive fields remain unknown.",
					"A target-action selector is an Interface Builder observation and does not prove that the binary contains a matching implementation.",
					"Decoded constraints, runtime visibility, dynamic UI creation, and pixel geometry are not inferred from these archives."
				]
			});
		};
		interfaceBuilderLimitsSchema = z.strictObject({
			max_documents: z.int().min(1).max(64).default(64),
			max_objects: z.int().min(1).max(2e4).default(2e4),
			max_connections: z.int().min(1).max(4e4).default(4e4),
			trace: nativeInvestigationTraceLimitsSchema.default({
				max_depth: 8,
				max_nodes: 250,
				max_edges: 500
			})
		});
	})))();
}

// dist/domain/native/nativeValueTrace.js
var nativeValueTraceInputSchema, nativeValueTraceTruncationReasonSchema, nativeValueTraceTraversalSchema, nativeValueTraceSchema;
function init_nativeValueTrace() {
	return (init_nativeValueTrace = __esmMin((() => {
		init_nativeValueFlow();
		nativeValueTraceInputSchema = z.strictObject({
			procedure: z.string().min(1),
			max_depth: z.int().min(0).max(16).default(3),
			max_functions: z.int().min(1).max(64).default(16),
			max_call_sites: z.int().min(1).max(4096).default(256),
			max_nodes: z.int().min(1).max(2e4).default(5e3),
			max_edges: z.int().min(1).max(4e4).default(1e4),
			offset: z.int().min(0).default(0),
			limit: z.int().min(1).max(5e3).default(1e3)
		});
		nativeValueTraceTruncationReasonSchema = z.enum([
			"max_depth",
			"max_functions",
			"max_call_sites",
			"max_nodes",
			"max_edges",
			"node_payload_bytes",
			"provider_pcode_truncated",
			"ambiguous_call_candidates",
			"cleanup_incomplete"
		]);
		nativeValueTraceTraversalSchema = z.discriminatedUnion("status", [z.strictObject({ status: z.literal("complete") }), z.strictObject({
			status: z.literal("truncated"),
			reasons: z.array(nativeValueTraceTruncationReasonSchema).min(1)
		})]).describe("complete: no trace budget, fixed node-payload allowance, provider p-code limit, ambiguous-candidate policy or unconfirmed provider cleanup stopped or narrowed the traversal; failed analyses and unresolved calls remain in unknowns. truncated: reasons lists each observed cause in schema order.");
		nativeValueTraceSchema = z.strictObject({
			seed: z.string(),
			target_sha256: z.string(),
			nodes: z.array(z.strictObject({
				id: z.string(),
				procedure: z.string(),
				evidence_id: z.string(),
				kind: z.enum(["operation", "parameter"]),
				operation: nativePcodeOperationSchema.nullable(),
				parameter: z.strictObject({
					ordinal: z.int().nonnegative(),
					name: z.string(),
					data_type: z.string()
				}).nullable()
			})),
			edges: z.array(z.strictObject({
				source: z.string(),
				target: z.string(),
				input_index: z.int().nonnegative().nullable(),
				kind: z.enum([
					"def-use",
					"call",
					"parameter-use",
					"argument-binding",
					"return-binding"
				]),
				status: z.enum([
					"derived",
					"direct",
					"resolved-indirect",
					"candidate"
				]),
				evidence_id: z.string()
			})),
			procedures: z.array(z.strictObject({
				address: z.string(),
				depth: z.int().nonnegative(),
				evidence_id: z.string(),
				provider: z.string(),
				analysis_profile_digest: z.string().nullable()
			})),
			unknowns: z.array(z.strictObject({
				procedure: z.string(),
				address: z.string().nullable(),
				reason: z.string(),
				related_procedure: z.string().exactOptional().describe("The procedure this unknown names, such as a thunk target the trace did not examine. Omitted for other unknowns and in historical traces."),
				call_inputs: z.strictObject({
					call_node_id: z.string(),
					destination: z.string(),
					evidence_id: z.string(),
					input_indices: z.array(z.int().positive()).min(1)
				}).exactOptional().describe("Recovered CALL input positions with no recovered parameter binding after complete callee parameter examination. Index 0 is the call destination and is excluded. This does not establish formal parameters or a variadic signature. Omitted in historical traces and other unknowns.")
			})),
			total_nodes: z.int().nonnegative(),
			total_edges: z.int().nonnegative(),
			decompilations: z.int().nonnegative(),
			next_offset: z.int().nonnegative().nullable(),
			page_truncated: z.boolean().describe("This page omits retained nodes, and the edges they source, before offset or after next_offset."),
			traversal: nativeValueTraceTraversalSchema,
			truncated: z.boolean().describe("page_truncated or a truncated traversal. Read those fields to distinguish page omission from traversal truncation."),
			limitations: z.array(z.string())
		});
	})))();
}

export { isSafePlistInteger as $, analysisErrorProjectionSchema as $n, init_nativeReferenceMmio as $t, objcClassImportIdentitySchema as A, DEFAULT_MMIO_REPRESENTATION_BYTES as An, machoSliceSubtypeSelector as At, objcClassSymbol as B, isMmioRegionKind as Bn, init_binaryMetadataArchitecture as Bt, MAX_DISPATCH_METADATA_RECORDS as C, xmlChildrenNamed as Cn, MACHO_CPU_TYPES as Ct, nativeDispatchMetadataInputSchema as D, xmlFirstChildTrimmedText as Dn, machoSliceArchitectureSchema as Dt, isAppleDispatchMetadataTarget as E, xmlFirstChildNamed as En, machoSelectionContainsRange as Et, isSwiftMangledSymbolName as F, firmwareMmioReportSchema as Fn, metadataReportSubjectFacts as Ft, isInterfaceBuilderConnectionClass as G, init_firmwareSvdBudgets as Gn, init_nativeInventory as Gt, init_interfaceBuilderKeyedArchive as H, mmioAttributionBasis as Hn, pseudocodeAbsenceSchema as Ht, isSwiftSymbolName as I, formatHexAddress as In, profileMachoTargetSelection as It, requireInterfaceBuilderArchive as J, nativeAddressListSchema as Jn, init_nativeInstruction as Jt, isSourceLessAppKitAnnotationConnector as K, containingProcedureResolutionSchema as Kn, nativeInventoryOperationSchema as Kt, init_targetApplicability as L, init_firmwareMmio as Ln, sameMachoTargetSelection as Lt, projectObjcClassMethods as M, firmwareMmioAccessKindSchema as Mn, machoTargetSelectionMatchesFormat as Mt, classifySwiftSymbol as N, firmwareMmioBudgetLimit as Nn, machoTargetSelectionSchema as Nt, nativeDispatchMetadataResultSchema as O, xmlTrimmedAttribute as On, machoSliceFamily as Ot, init_swiftSymbolClassification as P, firmwareMmioRegionKindSchema as Pn, metadataReportAnswersSelection as Pt, init_plistNumbers as Q, traceContainingProcedureSchema as Qn, attributeNativeReferenceTarget as Qt, targetApplicabilityRefusal as R, inspectFirmwareMmioInputSchema as Rn, selectedSliceAgreesWithReport as Rt, MAXIMUM_DISPATCH_METADATA_INPUT_BYTES as S, xmlChildElements as Sn, withOverviewInventoryCoverage as St, inspectNativeDispatchMetadata as T, xmlElementDepthConstraint as Tn, machoSelectionAnswersArchitecture as Tt, interfaceBuilderConnectionFieldNames as U, stripSvdLeadingZeros as Un, addressedValueSchema as Ut, objcSymbolLeaf as V, mmioAccessCountsMatch as Vn, init_pseudocodeAbsence as Vt, interfaceBuilderRuntimeClassName as W, SVD_PARAMETER_BUDGETS as Wn, analysisBookmarkSchema as Wt, createPlistNumberProjection as X, parseContainingProcedureResolution as Xn, nativeInstructionInputSchema as Xt, createPlistNumberCollector as Y, nativeObservationSourceSchemas as Yn, nativeCallTargetsSchema as Yt, incompletePlistNumberLimitation as Z, parseRelatedAddresses as Zn, nativeInstructionSchema as Zt, nativeInvestigationTraceLimitsSchema as _, opensLikeXml as _n, searchProceduresFact as _t, buildInterfaceBuilderAnalysis as a, init_firmwareSvdXml as an, invalidNativeOutput as ar, plistUidValue as at, APPLE_DISPATCH_TARGET_APPLICABILITY as b, parseXmlDocumentWithinNodeLimit as bn, inventoryDiscoveryCoverageSchema as bt, interfaceBuilderDocumentSchema as c, XML_ELEMENT_OPENING as cn, boundedList as cr, bundleResourceRootSchema as ct, joinInterfaceBuilderDispatch as d, init_xmlDocument as dn, init_boundedList as dr, exportBodyMetadataSchema as dt, EMPTY_SVD_PERIPHERAL_PROFILE as en, analysisInputErrorProjectionSchema as er, resolvePlistNumberSource as et, nativeInvestigationCoverageSchema as f, isUnqualifiedXmlElement as fn, init_nativeOperationFacts as ft, nativeInvestigationProviderSchema as g, iterateXmlChildElements as gn, resolveContainingProcedureFact as gt, nativeInvestigationNodeSchema as h, isXmlElementDepthLimit as hn, listStringsFact as ht, nativeValueTraceTruncationReasonSchema as i, createSvdExpansionCharge as in, init_nativeProviderOutput as ir, markPlistDictionary as it, objcSwiftMetadataSchema as j, FIRMWARE_MMIO_BUDGETS as jn, machoTargetSelectionMatchesArchitecture as jt, objcClassDiscoveryCoverageSchema as k, xmlTrimmedDirectText as kn, machoSliceNamesSubtypeOnly as kt, interfaceBuilderLimitsSchema as l, XML_LINE_ENDING as ln, byteBoundedList as lr, init_bundleResourceRoot as lt, nativeInvestigationGraphSchema as m, isXmlElement as mn, listProceduresFact as mt, nativeValueTraceInputSchema as n, init_firmwareLiteralPoolRegions as nn, evidenceIntegrityErrorProjectionSchema as nr, copyPlistUidIdentity as nt, init_interfaceBuilderGraph as o, readSvdPeripherals as on, outputContractDiagnostics as or, appleBundleLayoutSchema as ot, nativeInvestigationEdgeSchema as p, isWellFormedXml as pn, listNamesFact as pt, isUIKitRuntimeConnectionClass as q, init_nativeObservation as qn, nativeInventoryRowsSchemas as qt, nativeValueTraceSchema as r, parseSvdPeripheralSpansSteps as rn, init_analysisErrorProjectionSchema as rr, init_plistUid as rt, interfaceBuilderAnalysisSchema as s, XML_ELEMENT_DEPTH_ALLOWANCE as sn, BoundedListCollector as sr, bundleResourceBoundResultSchema as st, init_nativeValueTrace as t, createConstantClassifier as tn, analysisResourceErrorProjectionSchema as tr, withoutDecodedPlistIntegers as tt, init_nativeInvestigationGraph as u, declaredDocumentType as un, describeBoundedList as ur, decompileExportInventoryFact as ut, nativeInvestigationTraceSchema as v, parseTrueFalseText as vn, searchStringsFact as vt, init_objcSwiftMetadata as w, xmlDirectText as wn, init_machoTargetSelection as wt, DEFAULT_DISPATCH_METADATA_INPUT_BYTES as x, xmlAttributeQuoteRanges as xn, overviewInventoryCoverageSchema as xt, traceNativeInvestigationGraph as y, parseXmlDocument as yn, init_inventoryCoverage as yt, init_objcClassSymbol as z, isLiteralPoolArchitecture as zn, binaryMetadataArchitecture as zt };