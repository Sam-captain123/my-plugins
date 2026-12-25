import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, canBorrowParsedJsonSnapshot, canonicalBase64Schema, coverageStatusSchema, hasUnpairedSurrogate, init_artifactReportSource, init_coverage, init_hasUnpairedSurrogate, init_immutableJson, init_localPath, init_parameterBudget, init_stringPatterns, knownCoverageStatusSchema, parameterBudgetLimit, parameterBudgetLimitFor, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_nativeDeadlines, pwntoolsTimeoutField } from "./nativeDeadlines-CppwNqXi.js";
import { init_pwntoolsResourceLimits, pwntoolsProducerLimitsField } from "./pwntoolsResourceLimits-D8RQRgUd.js";
import { ARCHITECTURE_VARIANT_NAMES, init_architectureVariant } from "./targetIdentity-c6pV2Yxi.js";
import { boundedList, byteBoundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { artifactReportContext, artifactSummaryView, artifactSummaryViewFields, boundedViewLimitations, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, producerSummarySchema, selectedReportView, summaryViewResultBase, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { anomalyRow, filterSet, indexedRow, init_byteBoundedViewRows, init_selectViewRows, itemsPageOwner, pickFields, selectByteBoundedViewRowsWithSingleRowFallback, selectViewPageWithSingleRowFallback, selectViewRows } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, createReportProjector, createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { espNvsReportSchema, hex32Literal, init_espNvs, init_hex32Literal } from "./espNvs-gr-7Fxn9.js";
import { createSummaryTextBound, init_analysisViewText, omissionNotice } from "./analysisViewText-ChzCBdBL.js";
import { analysisViewPageFields, init_analysisViewPageFields } from "./analysisViewPageFields-BRsJC2t8.js";
import { SVD_PARAMETER_BUDGETS, firmwareMmioAccessKindSchema, firmwareMmioRegionKindSchema, firmwareMmioReportSchema, init_firmwareMmio, init_firmwareSvdBudgets } from "./firmwareMmio-DSJeaJSE.js";
import { init_nativeStructureBudget, maxStructureBytesSchema } from "./nativeStructureBudget-KP1zkyME.js";
import { ELF_OBJECT_TYPE_NAMES, devicetreeSchema, init_devicetree, init_elfNotes, init_peResources, peResourcesSchema } from "./peResources-uBUMet7x.js";
import { init_namePrefixFilter, nameFilter, namePrefixesSchema } from "./namePrefixFilter-cBuRyWCz.js";
import { init_peHeaderAnomalies, peHeaderAnomaliesSchema } from "./peHeaderAnomalies-B7YGkUjz.js";
import { init_peAddressSpace, peImageBaseSchema, peVaSchema } from "./peAddressSpace-CjACc1O0.js";
import { elfNativeExportsSchema, init_nativeExports, nativeExportsSchema, peNativeExportsSchema } from "./nativeExports-DAftdSFX.js";
import { z } from "zod";

// dist/domain/native/uniffiLibrary.js
var UNIFFI_LIBRARY_FORMAT, UNIFFI_LIBRARY_BUDGETS, uniffiBudget, uniffiLibraryBudgetLimit, budget, uniffiLibraryLimitsSchema, inspectUniffiLibraryInputSchema, count$3, checksum, callableSchema, UNIFFI_METADATA_KINDS, metadataSchema, namespaceSchema, uniffiLibrarySchema;
function init_uniffiLibrary() {
	return (init_uniffiLibrary = __esmMin((() => {
		init_coverage();
		init_artifactReportSource();
		init_localPath();
		init_parameterBudget();
		init_nativeStructureBudget();
		UNIFFI_LIBRARY_FORMAT = "uniffi-library";
		UNIFFI_LIBRARY_BUDGETS = {
			max_file_bytes: {
				minimum: 64,
				maximum: 1024 * 1024 * 1024,
				default_value: 256 * 1024 * 1024
			},
			max_entries: {
				minimum: 1,
				maximum: 1048576,
				default_value: 262144
			},
			max_text_bytes: {
				minimum: 1,
				maximum: 256 * 1024 * 1024,
				default_value: 16 * 1024 * 1024
			}
		};
		uniffiBudget = (parameter) => ({
			...UNIFFI_LIBRARY_BUDGETS[parameter],
			unit: parameter === "max_entries" ? "count" : "bytes"
		});
		uniffiLibraryBudgetLimit = (parameter, effectiveValue) => parameterBudgetLimit(parameter, uniffiBudget(parameter), effectiveValue);
		budget = (name) => parameterBudgetSchema(uniffiBudget(name));
		uniffiLibraryLimitsSchema = z.strictObject({
			max_structure_bytes: maxStructureBytesSchema,
			max_file_bytes: budget("max_file_bytes").describe("Maximum selected file size in bytes; exceeding the budget fails without partial success"),
			max_entries: budget("max_entries").describe("Maximum export rows to decode; exceeding the budget fails without partial success"),
			max_text_bytes: budget("max_text_bytes").describe("Maximum export name text and reported text in bytes; exceeding the budget fails without partial success")
		});
		inspectUniffiLibraryInputSchema = uniffiLibraryLimitsSchema.extend({ path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a PE or ELF library built with UniFFI") });
		count$3 = z.int().nonnegative();
		checksum = z.int().min(0).max(65535).nullable();
		callableSchema = z.strictObject({
			name: z.string(),
			/** The exported scaffolding function. */
			symbol: z.string(),
			checksum
		});
		UNIFFI_METADATA_KINDS = ["namespace", "udl_file"];
		metadataSchema = z.strictObject({
			symbol: z.string(),
			/** The metadata buffer's leading kind code, or null when it cannot be read. */
			kind_code: z.int().min(0).max(255).nullable(),
			/** The kinds this reader decodes; others keep their code only. */
			kind: z.enum(UNIFFI_METADATA_KINDS).nullable(),
			/** The kind's string fields, in buffer order, for the kinds decoded. */
			fields: z.record(z.string(), z.string())
		});
		namespaceSchema = z.strictObject({
			name: z.string(),
			/** `ffi_<namespace>_uniffi_contract_version`'s constant return, or null. */
			contract_version: z.int().nonnegative().nullable(),
			metadata: z.array(metadataSchema),
			objects: z.array(z.strictObject({
				name: z.string(),
				constructors: z.array(callableSchema),
				methods: z.array(callableSchema),
				free: z.boolean(),
				clone: z.boolean()
			})),
			functions: z.array(callableSchema),
			callback_interfaces: z.array(z.strictObject({
				name: z.string(),
				symbol: z.string()
			})),
			/** RustBuffer, future and other runtime helpers the bindings call. */
			runtime_symbols: count$3,
			/** Namespace symbols that follow none of the known shapes. */
			unclassified_symbols: z.array(z.string())
		});
		uniffiLibrarySchema = z.strictObject({
			artifact: artifactReportSourceSchema(count$3),
			format: z.enum(["pe", "elf"]),
			architecture: z.string(),
			namespaces: z.array(namespaceSchema),
			coverage: z.strictObject({
				status: coverageStatusSchema,
				exports: count$3,
				uniffi_exports: count$3
			}),
			limitations: z.array(z.string().min(1))
		});
	})))();
}

// dist/domain/analysisView/uniffiLibraryView.js
var SUMMARY_NAMESPACES, SUMMARY_TEXT_UNITS, count$2, uniffiLibrarySummarySchema, projectUniffiLibraryView;
function init_uniffiLibraryView() {
	return (init_uniffiLibraryView = __esmMin((() => {
		init_analysisViewBase();
		init_uniffiLibrary();
		init_analysisViewParent();
		init_analysisViewText();
		init_boundedList();
		SUMMARY_NAMESPACES = 32;
		SUMMARY_TEXT_UNITS = 200;
		count$2 = z.int().nonnegative();
		uniffiLibrarySummarySchema = uniffiLibrarySchema.pick({
			artifact: true,
			format: true,
			architecture: true,
			coverage: true
		}).extend({
			namespaces: z.array(z.strictObject({
				name: z.string(),
				contract_version: z.int().nonnegative().nullable(),
				object_count: count$2,
				method_count: count$2,
				constructor_count: count$2,
				function_count: count$2,
				callback_interface_count: count$2,
				metadata_count: count$2
			})),
			namespace_count: count$2,
			text_truncated: z.boolean(),
			limitation_count: count$2
		});
		projectUniffiLibraryView = createSummaryReportProjector(uniffiLibrarySchema, "UniFFI library Evidence supports the summary view.", (parent, view, report) => {
			const text = createSummaryTextBound(SUMMARY_TEXT_UNITS);
			const listed = boundedList(report.namespaces, SUMMARY_NAMESPACES);
			const summary = {
				artifact: report.artifact,
				format: report.format,
				architecture: report.architecture,
				coverage: report.coverage,
				namespaces: listed.items.map((namespace) => ({
					name: text.clip(namespace.name),
					contract_version: namespace.contract_version,
					object_count: namespace.objects.length,
					method_count: namespace.objects.reduce((total, { methods }) => total + methods.length, 0),
					constructor_count: namespace.objects.reduce((total, { constructors }) => total + constructors.length, 0),
					function_count: namespace.functions.length,
					callback_interface_count: namespace.callback_interfaces.length,
					metadata_count: namespace.metadata.length
				})),
				namespace_count: report.namespaces.length,
				text_truncated: text.truncated,
				limitation_count: report.limitations.length
			};
			const required = [...omissionNotice(listed, "namespaces", parent.evidenceId, "omits"), ...text.truncationNotice(parent.evidenceId, "A namespace name")];
			return artifactSummaryView(parent, view, {
				operation: "inspect_uniffi_library",
				summary,
				examined: summary.namespace_count,
				reportLimitations: report.limitations,
				requiredLimitations: required
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/uniffiLibrarySummarySchema.js
var uniffiLibrarySummaryViewResultSchema;
function init_uniffiLibrarySummarySchema() {
	return (init_uniffiLibrarySummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_uniffiLibraryView();
		uniffiLibrarySummaryViewResultSchema = producerSummarySchema("inspect_uniffi_library", uniffiLibrarySummarySchema);
	})))();
}

// dist/domain/native/binaryLayout.js
var unsignedHex, index, scalar, sectionTypes, sectionTypeIs, segmentIsNull, range$2, canonicalBase64, name, inspectBinaryLayoutInputSchema, binaryLayoutObjectSchema, binaryLayoutPayloadSchema, binaryLayoutEnvelopeSchema, validateBinaryLayoutInvariants, binaryLayoutSchema, safeParseProjectedBinaryLayout, validatedImmutableLayouts, safeParseOwnedBinaryLayout, validateRelocationReferences, validatePackedRelativeTables;
function init_binaryLayout() {
	return (init_binaryLayout = __esmMin((() => {
		init_immutableJson();
		init_nativeDeadlines();
		init_pwntoolsResourceLimits();
		init_localPath();
		init_stringPatterns();
		unsignedHex = z.string().regex(/^0x(?:0|[1-9a-f][0-9a-f]{0,15})$/, { abort: true });
		index = z.int().nonnegative();
		scalar = z.union([z.string(), z.int()]);
		sectionTypes = {
			SHT_NULL: 0,
			SHT_SYMTAB: 2,
			SHT_STRTAB: 3,
			SHT_RELA: 4,
			SHT_NOBITS: 8,
			SHT_REL: 9,
			SHT_DYNSYM: 11,
			SHT_RELR: 19
		};
		sectionTypeIs = (value, name) => value === name || value === sectionTypes[name];
		segmentIsNull = (value) => value === "PT_NULL" || value === 0;
		range$2 = z.strictObject({
			offset: unsignedHex,
			bytes: unsignedHex
		});
		canonicalBase64 = canonicalBase64Schema;
		name = z.strictObject({
			display: z.string(),
			bytes_base64: canonicalBase64.nullable(),
			location: range$2.nullable(),
			unknown_reason: z.string().nullable()
		});
		inspectBinaryLayoutInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to the selected binary"),
			pwntools_timeout_ms: pwntoolsTimeoutField,
			producer_limits: pwntoolsProducerLimitsField
		});
		binaryLayoutObjectSchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string().min(1),
				sha256: z.string().regex(/^[a-f0-9]{64}$/),
				bytes: index
			}),
			format: z.literal("elf"),
			architecture: z.discriminatedUnion("machine", [
				z.strictObject({
					machine: z.enum(["EM_X86_64", "EM_AARCH64"]),
					bits: z.literal(64),
					byte_order: z.literal("little")
				}),
				z.strictObject({
					machine: z.enum(["EM_386", "EM_ARM"]),
					bits: z.literal(32),
					byte_order: z.literal("little")
				}),
				z.strictObject({
					machine: z.literal("EM_MIPS"),
					bits: z.literal(32),
					byte_order: z.enum(["little", "big"])
				})
			]),
			image_type: z.enum([
				"ET_EXEC",
				"ET_DYN",
				"ET_REL"
			]),
			entry_point: z.strictObject({
				reported_value: unsignedHex,
				meaning: z.enum([
					"linked-virtual-address",
					"not-applicable",
					"absent"
				]),
				execution_status: z.literal("unknown")
			}),
			runtime_load_base: z.null(),
			sections: z.array(z.strictObject({
				index,
				name,
				name_offset: unsignedHex,
				type: scalar,
				header_location: range$2,
				address: unsignedHex,
				offset: unsignedHex,
				size: unsignedHex,
				alignment: unsignedHex,
				flags: unsignedHex,
				link: index,
				info: index,
				entry_size: unsignedHex,
				file_backing: z.enum(["file", "none"])
			})),
			segments: z.array(z.strictObject({
				index,
				type: scalar,
				header_location: range$2,
				offset: unsignedHex,
				file_size: unsignedHex,
				memory_size: unsignedHex,
				virtual_address: unsignedHex,
				physical_address: unsignedHex,
				alignment: unsignedHex,
				flags: unsignedHex,
				file_backing: z.enum(["file", "none"]),
				permissions: z.strictObject({
					read: z.boolean(),
					write: z.boolean(),
					execute: z.boolean()
				}).nullable()
			})),
			symbols: z.array(z.strictObject({
				table_index: index,
				entry_index: index,
				name,
				name_offset: unsignedHex,
				location: range$2,
				value: unsignedHex,
				value_meaning: z.enum([
					"undefined",
					"alignment",
					"absolute-value",
					"no-address",
					"unknown-section-index",
					"section-offset",
					"tls-offset",
					"linked-virtual-address"
				]),
				size: unsignedHex,
				binding: scalar,
				type: scalar,
				visibility: scalar,
				section_index: scalar
			})),
			relocations: z.array(z.strictObject({
				section_index: index,
				entry_index: index,
				reported_offset: unsignedHex,
				target: z.discriminatedUnion("kind", [
					z.strictObject({
						kind: z.literal("section-offset"),
						section_index: index,
						offset: unsignedHex
					}),
					z.strictObject({
						kind: z.literal("linked-virtual-address"),
						address: unsignedHex
					}),
					z.strictObject({
						kind: z.literal("unknown-section"),
						reported_section_index: index,
						offset: unsignedHex,
						unknown_reason: z.enum(["undefined-section-reference", "inactive-section-header"])
					})
				]),
				location: range$2,
				type: index,
				symbol_table_index: index,
				symbol_index: index,
				symbol_reference_meaning: z.enum(["zero-symbol-value", "symbol-table-entry"]),
				addend: z.string().regex(/^-?(?:0|[1-9][0-9]{0,18})$/).nullable()
			})),
			packed_relative_relocations: z.array(z.strictObject({
				section_index: index,
				location: range$2,
				encoded_bytes_base64: canonicalBase64,
				entries: z.array(z.strictObject({
					decoded_index: index,
					reported_offset: unsignedHex
				})),
				offset_meaning: z.enum(["linked-virtual-address", "unknown"]),
				evidence_kind: z.literal("derived"),
				entry_source_locations: z.null(),
				addends: z.null()
			})),
			relocation_inventory_completeness: z.literal("unknown"),
			linkage: z.strictObject({
				needed_libraries: z.array(name),
				interpreters: z.array(name),
				got: z.array(z.strictObject({
					display_name: z.string(),
					address: unsignedHex
				})),
				plt: z.array(z.strictObject({
					display_name: z.string(),
					address: unsignedHex
				})),
				convenience_maps_completeness: z.literal("unknown"),
				runtime_library_paths: z.null()
			}),
			mitigations: z.strictObject({
				evidence_kind: z.literal("inferred"),
				position_independent: z.boolean(),
				nx_indicator: z.boolean().nullable(),
				executable_stack_indicator: z.boolean(),
				stack_canary_indicator: z.boolean(),
				relro: z.enum(["Partial", "Full"]).nullable()
			}),
			diagnostics: z.strictObject({
				stdout: z.string(),
				stderr: z.string(),
				truncated: z.boolean()
			}),
			limitations: z.array(z.string())
		});
		binaryLayoutPayloadSchema = binaryLayoutObjectSchema.omit({
			artifact: true,
			diagnostics: true
		});
		binaryLayoutEnvelopeSchema = binaryLayoutObjectSchema.pick({
			artifact: true,
			diagnostics: true
		});
		validateBinaryLayoutInvariants = (value, addIssue) => {
			const size = BigInt(value.artifact.bytes);
			const check = (offset, length, path) => {
				const start = BigInt(offset);
				const bytes = BigInt(length);
				if (start > size || bytes > size - start) addIssue({
					code: "custom",
					path,
					message: "Reported file-backed range lies outside the selected artifact."
				});
			};
			const checkLocation = (where, path) => check(where.offset, where.bytes, path);
			const checkName = (reported, path) => {
				if (reported.location !== null) checkLocation(reported.location, [...path, "location"]);
			};
			const expectedEntryMeaning = value.image_type === "ET_REL" ? "not-applicable" : value.entry_point.reported_value === "0x0" ? "absent" : "linked-virtual-address";
			if (value.entry_point.meaning !== expectedEntryMeaning) addIssue({
				code: "custom",
				path: ["entry_point", "meaning"],
				message: "Entry meaning must distinguish zero/unused fields from an actual linked address."
			});
			for (const [index, section] of value.sections.entries()) {
				if ((sectionTypeIs(section.type, "SHT_SYMTAB") || sectionTypeIs(section.type, "SHT_DYNSYM")) && !sectionTypeIs(value.sections[section.link]?.type, "SHT_STRTAB")) addIssue({
					code: "custom",
					path: [
						"sections",
						index,
						"link"
					],
					message: "Symbol tables must link to an existing string-table section."
				});
				if (section.index !== index) addIssue({
					code: "custom",
					path: [
						"sections",
						index,
						"index"
					],
					message: "Complete section order must preserve original producer indices."
				});
				checkLocation(section.header_location, [
					"sections",
					index,
					"header_location"
				]);
				checkName(section.name, [
					"sections",
					index,
					"name"
				]);
				const hasFileBytes = !sectionTypeIs(section.type, "SHT_NOBITS") && !sectionTypeIs(section.type, "SHT_NULL");
				if (section.file_backing !== (hasFileBytes ? "file" : "none")) addIssue({
					code: "custom",
					path: [
						"sections",
						index,
						"file_backing"
					],
					message: "File backing must follow the reported section type; NOBITS and unused headers have no file content."
				});
				if (hasFileBytes) check(section.offset, section.size, ["sections", index]);
			}
			for (const [index, segment] of value.segments.entries()) {
				if (segment.index !== index) addIssue({
					code: "custom",
					path: [
						"segments",
						index,
						"index"
					],
					message: "Complete segment order must preserve original producer indices."
				});
				checkLocation(segment.header_location, [
					"segments",
					index,
					"header_location"
				]);
				const hasFileBytes = !segmentIsNull(segment.type) && BigInt(segment.file_size) !== 0n;
				if (segment.file_backing !== (hasFileBytes ? "file" : "none")) addIssue({
					code: "custom",
					path: [
						"segments",
						index,
						"file_backing"
					],
					message: "File backing must follow the reported segment type and file size."
				});
				if (segmentIsNull(segment.type) !== (segment.permissions === null)) addIssue({
					code: "custom",
					path: [
						"segments",
						index,
						"permissions"
					],
					message: "Unused PT_NULL flags have no permission meaning; other segment flags retain their interpretation."
				});
				if (hasFileBytes) check(segment.offset, segment.file_size, ["segments", index]);
			}
			for (const [index, symbol] of value.symbols.entries()) {
				checkLocation(symbol.location, [
					"symbols",
					index,
					"location"
				]);
				checkName(symbol.name, [
					"symbols",
					index,
					"name"
				]);
			}
			for (const [index, relocation] of value.relocations.entries()) checkLocation(relocation.location, [
				"relocations",
				index,
				"location"
			]);
			validateRelocationReferences(value, addIssue);
			validatePackedRelativeTables(value, addIssue, checkLocation);
			for (const facet of ["needed_libraries", "interpreters"]) for (const [index, reported] of value.linkage[facet].entries()) checkName(reported, [
				"linkage",
				facet,
				index
			]);
		};
		binaryLayoutSchema = binaryLayoutObjectSchema.superRefine((value, context) => {
			validateBinaryLayoutInvariants(value, (issue) => context.addIssue(issue));
		});
		safeParseProjectedBinaryLayout = (payload, envelope) => {
			const checkedEnvelope = binaryLayoutEnvelopeSchema.safeParse(envelope);
			if (!checkedEnvelope.success) return {
				success: false,
				error: checkedEnvelope.error
			};
			const combined = {
				...payload,
				...checkedEnvelope.data
			};
			const issues = [];
			validateBinaryLayoutInvariants(combined, (issue) => {
				issues.push(issue);
			});
			if (issues.length > 0) return {
				success: false,
				error: new z.ZodError(issues)
			};
			return {
				success: true,
				data: combined
			};
		};
		validatedImmutableLayouts = new WeakSet();
		safeParseOwnedBinaryLayout = (input) => {
			if (typeof input === "object" && input !== null && validatedImmutableLayouts.has(input)) return {
				success: true,
				data: input
			};
			const parsed = binaryLayoutSchema.safeParse(input);
			if (parsed.success && canBorrowParsedJsonSnapshot(input, parsed.data)) {
				validatedImmutableLayouts.add(input);
				return {
					success: true,
					data: input
				};
			}
			return parsed;
		};
		validateRelocationReferences = (value, addIssue) => {
			const symbols = new Set(value.symbols.map((symbol) => `${symbol.table_index}:${symbol.entry_index}`));
			for (const [index, relocation] of value.relocations.entries()) {
				const owner = value.sections[relocation.section_index];
				const target = relocation.target;
				const targetMatches = value.image_type === "ET_REL" ? target.kind === "section-offset" ? target.section_index !== 0 && target.section_index === owner?.info && value.sections[target.section_index] !== undefined && !sectionTypeIs(value.sections[target.section_index]?.type, "SHT_NULL") && target.offset === relocation.reported_offset : target.kind === "unknown-section" && target.reported_section_index === owner?.info && target.offset === relocation.reported_offset && (target.reported_section_index === 0 ? target.unknown_reason === "undefined-section-reference" : sectionTypeIs(value.sections[target.reported_section_index]?.type, "SHT_NULL") && target.unknown_reason === "inactive-section-header") : target.kind === "linked-virtual-address" && target.address === relocation.reported_offset;
				if (!targetMatches) addIssue({
					code: "custom",
					path: [
						"relocations",
						index,
						"target"
					],
					message: "Relocation target must preserve its reported offset and owner reference; SHN_UNDEF and inactive headers remain unknown rather than resolved sections."
				});
				const table = value.sections[relocation.symbol_table_index];
				const tableExists = relocation.symbol_table_index !== 0 && (sectionTypeIs(table?.type, "SHT_SYMTAB") || sectionTypeIs(table?.type, "SHT_DYNSYM"));
				const positiveReferenceExists = tableExists && table !== undefined && BigInt(table.entry_size) >= (value.architecture.bits === 32 ? 16n : 24n) && BigInt(relocation.symbol_index) < BigInt(table.size) / BigInt(table.entry_size) && symbols.has(`${relocation.symbol_table_index}:${relocation.symbol_index}`);
				if (owner === undefined || !sectionTypeIs(owner.type, "SHT_REL") && !sectionTypeIs(owner.type, "SHT_RELA") || owner?.link !== relocation.symbol_table_index || relocation.symbol_table_index !== 0 && !tableExists || relocation.symbol_index !== 0 && !positiveReferenceExists || relocation.symbol_reference_meaning !== (relocation.symbol_index === 0 ? "zero-symbol-value" : "symbol-table-entry")) addIssue({
					code: "custom",
					path: ["relocations", index],
					message: "Relocation must preserve its REL/RELA owner and resolve positive symbol indices through the linked symbol table; index zero uses a zero symbol value."
				});
			}
		};
		validatePackedRelativeTables = (value, addIssue, checkLocation) => {
			for (const [tableIndex, table] of value.packed_relative_relocations.entries()) {
				checkLocation(table.location, [
					"packed_relative_relocations",
					tableIndex,
					"location"
				]);
				const encodedBytes = Buffer.byteLength(table.encoded_bytes_base64, "base64");
				if (BigInt(encodedBytes) !== BigInt(table.location.bytes)) addIssue({
					code: "custom",
					path: ["packed_relative_relocations", tableIndex],
					message: "Complete packed table bytes must match its original file range."
				});
				const section = value.sections[table.section_index];
				if (section === undefined || !sectionTypeIs(section.type, "SHT_RELR") || section.offset !== table.location.offset || section.size !== table.location.bytes) addIssue({
					code: "custom",
					path: [
						"packed_relative_relocations",
						tableIndex,
						"section_index"
					],
					message: "Packed relative evidence must retain its original RELR section identity and range."
				});
				for (const [decoded, entry] of table.entries.entries()) if (entry.decoded_index !== decoded) addIssue({
					code: "custom",
					path: [
						"packed_relative_relocations",
						tableIndex,
						"entries",
						decoded
					],
					message: "Decoded offsets must preserve upstream iterator order."
				});
			}
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/binaryLayoutSummarySchema.js
var layoutSummarySchema, binaryLayoutSummaryViewResultSchema;
function init_binaryLayoutSummarySchema() {
	return (init_binaryLayoutSummarySchema = __esmMin((() => {
		init_binaryLayout();
		init_analysisViewBase();
		layoutSummarySchema = z.strictObject({
			bytes: binaryLayoutSchema.shape.artifact.shape.bytes,
			format: binaryLayoutSchema.shape.format,
			architecture: binaryLayoutSchema.shape.architecture,
			image_type: binaryLayoutSchema.shape.image_type,
			entry: z.strictObject({
				reported_value: z.string().min(1),
				meaning: z.enum([
					"linked-virtual-address",
					"not-applicable",
					"absent"
				]),
				execution_status: z.literal("unknown")
			}),
			counts: z.strictObject({
				sections: z.int().nonnegative(),
				segments: z.int().nonnegative(),
				symbols: z.int().nonnegative(),
				relocations: z.int().nonnegative()
			}),
			limitation_count: z.int().nonnegative()
		});
		binaryLayoutSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			summary: layoutSummarySchema,
			parent_operation: z.literal("inspect_binary_layout")
		});
	})))();
}

// dist/domain/analysisView/devicetreeView.js
var devicetreeViewRequestSchema, sourceIndex$5, devicetreeViewItemsSchema, counts$2, artifact$1, header, summary, coverage$1, devicetreeSummarySchema, devicetreePageContextSchema, projectDevicetreeView;
function init_devicetreeView() {
	return (init_devicetreeView = __esmMin((() => {
		init_analysisViewBase();
		init_selectViewRows();
		init_byteBoundedViewRows();
		init_devicetree();
		init_result();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewCoverage();
		devicetreeViewRequestSchema = z.strictObject({
			kind: z.literal("devicetree"),
			collection: z.enum([
				"nodes",
				"properties",
				"reservations",
				"references"
			]),
			path: z.string().optional().describe("Exact node path; required for properties and optional for nodes"),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().max(256).default(32)
		});
		sourceIndex$5 = { source_index: z.int().nonnegative() };
		devicetreeViewItemsSchema = z.union([
			z.array(devicetreeSchema.shape.nodes.element.omit({ properties: true }).extend({
				property_count: z.int().nonnegative(),
				...sourceIndex$5
			})),
			z.array(devicetreeSchema.shape.nodes.element.shape.properties.element.extend(sourceIndex$5)),
			z.array(devicetreeSchema.shape.reservations.element.extend(sourceIndex$5)),
			z.array(devicetreeSchema.shape.references.element.extend(sourceIndex$5))
		]);
		counts$2 = {
			reservation_count: z.int().nonnegative(),
			reference_count: z.int().nonnegative(),
			unresolved_reference_count: z.int().nonnegative()
		};
		({artifact: artifact$1, header, summary, coverage: coverage$1} = devicetreeSchema.shape);
		devicetreeSummarySchema = z.strictObject({
			artifact: artifact$1,
			header,
			summary,
			coverage: coverage$1,
			...counts$2
		});
		devicetreePageContextSchema = z.strictObject({
			artifact: artifact$1,
			header,
			coverage: coverage$1,
			...counts$2,
			alias_count: z.int().nonnegative()
		});
		projectDevicetreeView = createReportProjector(devicetreeSchema, ["summary", "devicetree"], "Devicetree Evidence supports summary and devicetree views.", (parent, view, r) => {
			const context = {
				artifact: r.artifact,
				header: r.header,
				coverage: r.coverage,
				reservation_count: r.reservations.length,
				reference_count: r.references.length,
				unresolved_reference_count: r.references.filter((ref) => ref.target === null).length
			};
			const shared = {
				...artifactReportContext(parent, "inspect_devicetree", r),
				unknowns: ["Binding-specific references, address translation and runtime hardware state are not established."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, {
				...context,
				summary: r.summary
			}, r.nodes.length);
			if (view.collection === "properties" && view.path === undefined) return invalidAnalysisView("A properties page requires an exact node path.");
			if (view.path !== undefined && view.collection !== "nodes" && view.collection !== "properties") return invalidAnalysisView("path selects only nodes or properties.");
			const nodeIndex = view.path === undefined ? -1 : r.nodes.findIndex((n) => n.path === view.path);
			const node = r.nodes[nodeIndex];
			if (view.collection === "properties" && node === undefined) return invalidAnalysisView("The selected node path is absent from this Evidence.");
			const base = {
				...shared,
				kind: "devicetree",
				view,
				devicetree: {
					...context,
					alias_count: r.summary.aliases.length
				}
			};
			const page = (rows, facet, project) => ok({
				...base,
				...selectViewPageWithSingleRowFallback(rows, view, {
					matches: undefined,
					project
				}, base, facet)
			});
			if (view.collection === "properties" && node !== undefined) return page(node.properties, "devicetree property", indexedRow);
			if (view.collection === "nodes") {
				const rows = view.path === undefined ? r.nodes : node === undefined ? [] : [node];
				return page(rows, "devicetree node", ({ properties, ...entry }, index) => ({
					...indexedRow(entry, view.path === undefined ? index : nodeIndex),
					property_count: properties.length
				}));
			}
			if (view.collection === "reservations") return page(r.reservations, "devicetree reservation", indexedRow);
			return page(r.references, "devicetree reference", indexedRow);
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/devicetreeSummarySchema.js
var devicetreeSummaryViewResultSchema;
function init_devicetreeSummarySchema() {
	return (init_devicetreeSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_devicetreeView();
		devicetreeSummaryViewResultSchema = producerSummarySchema("inspect_devicetree", devicetreeSummarySchema);
	})))();
}

// dist/domain/analysisView/espNvsView.js
var espNvsViewRequestSchema, sourceIndex$4, espNvsViewItemsSchema, artifact, partition_range, coverage, namespaces, corrupt_entry_count, undecoded_page_count, espNvsSummarySchema, espNvsPageContextSchema, projectEspNvsView;
function init_espNvsView() {
	return (init_espNvsView = __esmMin((() => {
		init_analysisViewBase();
		init_byteBoundedViewRows();
		init_result();
		init_espNvs();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_selectViewRows();
		espNvsViewRequestSchema = z.strictObject({
			kind: z.literal("esp-nvs"),
			collection: z.enum([
				"entries",
				"pages",
				"namespaces",
				"anomalies"
			]),
			namespace: z.string().optional().describe("Exact NVS namespace name filter; supported only for the entries collection"),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().max(1024).default(64)
		});
		sourceIndex$4 = { source_index: z.int().nonnegative() };
		espNvsViewItemsSchema = z.union([
			z.array(espNvsReportSchema.shape.entries.element.extend(sourceIndex$4)),
			z.array(espNvsReportSchema.shape.pages.element.extend(sourceIndex$4)),
			z.array(espNvsReportSchema.shape.namespaces.element.extend(sourceIndex$4)),
			z.array(z.strictObject({
				anomaly: z.string(),
				...sourceIndex$4
			}))
		]);
		({artifact, partition_range, coverage, namespaces, corrupt_entry_count, undecoded_page_count} = espNvsReportSchema.shape);
		espNvsSummarySchema = z.strictObject({
			artifact,
			partition_range,
			coverage,
			namespaces,
			page_count: z.int().nonnegative(),
			namespace_count: z.int().nonnegative(),
			entry_count: z.int().nonnegative(),
			corrupt_entry_count,
			undecoded_page_count,
			anomaly_count: z.int().nonnegative()
		});
		espNvsPageContextSchema = espNvsSummarySchema.omit({ namespaces: true });
		projectEspNvsView = createReportProjector(espNvsReportSchema, ["summary", "esp-nvs"], "ESP-IDF NVS Evidence supports summary and esp-nvs views.", (parent, view, r) => {
			const context = {
				artifact: r.artifact,
				partition_range: r.partition_range,
				coverage: r.coverage,
				page_count: r.pages.length,
				namespace_count: r.namespaces.length,
				entry_count: r.entries.length,
				corrupt_entry_count: r.corrupt_entry_count,
				undecoded_page_count: r.undecoded_page_count,
				anomaly_count: r.anomalies.length
			};
			const shared = {
				...artifactReportContext(parent, "inspect_esp_nvs", r),
				unknowns: ["Encrypted NVS entries (XTS-AES with nvs_keys) cannot be decrypted without key material; their pages decode with every item header unreadable."]
			};
			if (view.kind === "summary") {
				const entryCount = r.entries.length + r.coverage.omitted_entries;
				return completeSummaryView(shared, view, {
					...context,
					entry_count: entryCount,
					namespaces: r.namespaces
				}, entryCount);
			}
			if (view.namespace !== undefined && view.collection !== "entries") return invalidAnalysisView("namespace filters only the entries collection.");
			const envelope = {
				...shared,
				kind: view.kind,
				view,
				nvs: context
			};
			const page = (rows, project, matches) => ok({
				...envelope,
				...selectViewPageWithSingleRowFallback(rows, view, {
					matches,
					project
				}, envelope, `ESP NVS ${view.collection}`)
			});
			switch (view.collection) {
				case "entries": return page(r.entries, indexedRow, view.namespace === undefined ? undefined : (entry) => entry.namespace === view.namespace);
				case "pages": return page(r.pages, indexedRow);
				case "namespaces": return page(r.namespaces, indexedRow);
				case "anomalies": return page(r.anomalies, anomalyRow);
			}
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/espNvsSummarySchema.js
var espNvsSummaryViewResultSchema;
function init_espNvsSummarySchema() {
	return (init_espNvsSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_espNvsView();
		espNvsSummaryViewResultSchema = producerSummarySchema("inspect_esp_nvs", espNvsSummarySchema);
	})))();
}

// dist/domain/analysisView/firmwareMmioView.js
var SUMMARY_TOP_GROUP_LIMIT, firmwareMmioViewRequestSchema, sourceIndex$3, accesses, peripheral_groups, firmwareMmioViewItemsSchema, firmwareMmioPageContextSchema, summaryGroupSchema, firmwareMmioSummarySchema, summaryGroup, readReport, matchesFilter, UNKNOWNS, projectFirmwareMmioView;
function init_firmwareMmioView() {
	return (init_firmwareMmioView = __esmMin((() => {
		init_byteBoundedViewRows();
		init_analysisViewBase();
		init_firmwareMmio();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewShape();
		init_selectViewRows();
		SUMMARY_TOP_GROUP_LIMIT = 16;
		firmwareMmioViewRequestSchema = z.strictObject({
			kind: z.literal("firmware-mmio"),
			collection: z.enum([
				"accesses",
				"peripheral_groups",
				"anomalies"
			]),
			region_kind: firmwareMmioRegionKindSchema.optional().describe("Optional exact region_kind filter."),
			peripheral_name: z.string().min(1).optional().describe("Optional exact CMSIS-SVD peripheral name filter."),
			access_kind: firmwareMmioAccessKindSchema.optional().describe("Optional exact access_kind filter; accesses only."),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().max(256).default(64)
		});
		sourceIndex$3 = { source_index: z.int().nonnegative() };
		({accesses, peripheral_groups} = firmwareMmioReportSchema.shape);
		firmwareMmioViewItemsSchema = z.union([
			z.array(accesses.element.extend(sourceIndex$3)),
			z.array(peripheral_groups.element.extend(sourceIndex$3)),
			z.array(z.strictObject({
				anomaly: z.string(),
				...sourceIndex$3
			}))
		]);
		firmwareMmioPageContextSchema = firmwareMmioReportSchema.pick({
			artifact: true,
			architecture: true,
			base_address: true,
			mmio_only: true,
			scan_range: true,
			coverage: true,
			decoder: true,
			counts: true,
			svd_profile: true
		}).extend({
			access_count: z.int().nonnegative(),
			peripheral_group_count: z.int().nonnegative(),
			anomaly_count: z.int().nonnegative()
		});
		summaryGroupSchema = peripheral_groups.element.omit({
			distinct_addresses: true,
			register_names: true,
			sample_instruction_addresses: true
		});
		firmwareMmioSummarySchema = firmwareMmioPageContextSchema.extend({ top_peripheral_groups: z.array(summaryGroupSchema).describe(`Up to ${String(SUMMARY_TOP_GROUP_LIMIT)} most-accessed peripheral groups without their address, register-name and sample lists; page complete rows with view {kind:"firmware-mmio",collection:"accesses"|"peripheral_groups"|"anomalies",offset,limit}.`) });
		summaryGroup = ({ distinct_addresses: _addresses, register_names: _names, sample_instruction_addresses: _samples, ...group }) => group;
		readReport = createAnalysisViewResultReader(firmwareMmioReportSchema);
		matchesFilter = (row, view) => (view.region_kind === undefined || row.region_kind === view.region_kind) && (view.peripheral_name === undefined || row.peripheral_name === view.peripheral_name) && (view.access_kind === undefined || "access_kind" in row && row.access_kind === view.access_kind);
		UNKNOWNS = ["Linear disassembly does not establish runtime MMU/MPU translation, peripheral clock gating, or accesses through computed pointers."];
		projectFirmwareMmioView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "firmware-mmio");
			if (view === undefined) {
				return invalidAnalysisView("Firmware MMIO Evidence supports summary and view {kind:\"firmware-mmio\",collection:\"accesses\"|\"peripheral_groups\"|\"anomalies\",offset,limit}.");
			}
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			const r = parsed.value;
			const context = {
				artifact: r.artifact,
				architecture: r.architecture,
				base_address: r.base_address,
				mmio_only: r.mmio_only,
				scan_range: r.scan_range,
				coverage: r.coverage,
				decoder: r.decoder,
				counts: r.counts,
				svd_profile: r.svd_profile,
				access_count: r.accesses.length,
				peripheral_group_count: r.peripheral_groups.length,
				anomaly_count: r.anomalies.length
			};
			const shared = {
				...artifactReportContext(parent, "inspect_firmware_mmio", r),
				unknowns: UNKNOWNS
			};
			if (view.kind === "summary") {
				return completeSummaryView(shared, view, {
					...context,
					top_peripheral_groups: selectViewRows(r.peripheral_groups, {
						offset: 0,
						limit: SUMMARY_TOP_GROUP_LIMIT
					}, undefined, summaryGroup).rows
				}, r.accesses.length);
			}
			const unsupported = view.collection === "anomalies" ? [
				"region_kind",
				"peripheral_name",
				"access_kind"
			] : view.collection === "peripheral_groups" ? ["access_kind"] : [];
			const ignored = unsupported.filter((field) => view[field] !== undefined);
			if (ignored.length > 0) {
				return invalidAnalysisView(`Firmware MMIO collection ${view.collection} does not support ${ignored.join(", ")}; filter accesses by region_kind, peripheral_name or access_kind, and peripheral_groups by region_kind or peripheral_name.`, ignored[0]);
			}
			const hasFilter = view.region_kind !== undefined || view.peripheral_name !== undefined || view.access_kind !== undefined;
			const filter = hasFilter ? (row) => matchesFilter(row, view) : undefined;
			const details = { mmio: context };
			const owner = itemsPageOwner(parent.evidenceId, `firmware MMIO ${view.collection}`, {
				...shared,
				kind: view.kind,
				view,
				...details
			});
			const page = (rows, matches, project) => selectByteBoundedViewRowsWithSingleRowFallback(rows, view, {
				matches,
				project
			}, owner);
			const selected = view.collection === "accesses" ? page(r.accesses, filter, indexedRow) : view.collection === "peripheral_groups" ? page(r.peripheral_groups, filter, indexedRow) : page(r.anomalies, undefined, anomalyRow);
			return selectedReportView(shared, view, details, selected);
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/firmwareMmioSummarySchema.js
var firmwareMmioSummaryViewResultSchema, firmwareMmioPageViewResultSchema;
function init_firmwareMmioSummarySchema() {
	return (init_firmwareMmioSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_firmwareMmioView();
		firmwareMmioSummaryViewResultSchema = producerSummarySchema("inspect_firmware_mmio", firmwareMmioSummarySchema);
		firmwareMmioPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("firmware-mmio"),
			parent_operation: z.literal("inspect_firmware_mmio"),
			view: firmwareMmioViewRequestSchema,
			mmio: firmwareMmioPageContextSchema,
			items: firmwareMmioViewItemsSchema
		});
	})))();
}

// dist/domain/firmware/firmwareVectorTable.js
var FIRMWARE_VECTOR_ARCHITECTURES, firmwareVectorArchitectureSchema, hex32, DEFAULT_VECTOR_TABLE_MAX_FILE_BYTES, MAX_VECTOR_TABLE_FILE_BYTES, DEFAULT_VECTOR_TABLE_MAX_ENTRIES, MAX_VECTOR_TABLE_ENTRIES, MAX_SVD_XML_CHARS, FIRMWARE_VECTOR_TABLE_BUDGETS, firmwareVectorBudgetLimit, inspectFirmwareVectorTableInputSchema, vectorEntryNameBasisSchema, svdInterruptNameFacts, armVectorEntrySchema, armArVectorSlotSchema, riscvTrapSlotSchema, avrVectorSlotSchema, m68kVectorEntrySchema, sharedHandlerGroupSchema, svdInterruptSummarySchema, firmwareVectorTableSchema, legacySavedVectorArchitectureSchema, legacyFirmwareVectorTableSchema, savedFirmwareVectorTableSchema, vectorTableCountsMatch;
function init_firmwareVectorTable() {
	return (init_firmwareVectorTable = __esmMin((() => {
		init_hex32Literal();
		init_architectureVariant();
		init_coverage();
		init_localPath();
		init_parameterBudget();
		init_firmwareSvdBudgets();
		FIRMWARE_VECTOR_ARCHITECTURES = [
			...ARCHITECTURE_VARIANT_NAMES,
			"arm-a-r",
			"riscv",
			"avr",
			"m68k"
		];
		firmwareVectorArchitectureSchema = z.enum(FIRMWARE_VECTOR_ARCHITECTURES);
		hex32 = hex32Literal;
		DEFAULT_VECTOR_TABLE_MAX_FILE_BYTES = 32 * 1024 * 1024;
		MAX_VECTOR_TABLE_FILE_BYTES = 64 * 1024 * 1024;
		DEFAULT_VECTOR_TABLE_MAX_ENTRIES = 256;
		MAX_VECTOR_TABLE_ENTRIES = 1024;
		MAX_SVD_XML_CHARS = 4 * 1024 * 1024;
		FIRMWARE_VECTOR_TABLE_BUDGETS = {
			max_entries: {
				minimum: 1,
				maximum: MAX_VECTOR_TABLE_ENTRIES,
				default_value: 256,
				unit: "count"
			},
			max_file_bytes: {
				minimum: 2,
				maximum: MAX_VECTOR_TABLE_FILE_BYTES,
				default_value: DEFAULT_VECTOR_TABLE_MAX_FILE_BYTES,
				unit: "bytes"
			},
			...SVD_PARAMETER_BUDGETS
		};
		firmwareVectorBudgetLimit = parameterBudgetLimitFor(FIRMWARE_VECTOR_TABLE_BUDGETS);
		inspectFirmwareVectorTableInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Local firmware binary or flash dump path to inspect without executing it."),
			architecture: firmwareVectorArchitectureSchema.describe("Explicit target profile for vector-slot decoding: an ARM M-profile variant (armv6-m, armv7-m, armv7e-m, armv8-m.base, armv8-m.main or armv8.1-m.main), arm-a-r, riscv, avr, or m68k."),
			base_address: z.string().regex(/^0x[0-9a-fA-F]{1,8}$/u, "base_address must be a 32-bit hex address such as 0x08000000").describe("Explicit 32-bit load base address corresponding to file offset 0 (for example 0x08000000 or 0x0)."),
			vector_table_offset: z.number().int().min(0).max(MAX_VECTOR_TABLE_FILE_BYTES).multipleOf(2).default(0).describe("Byte offset of the vector or trap table inside the file (4-byte aligned for 32-bit architectures, 2-byte aligned for avr). Defaults to 0."),
			avr_slot_bytes: z.number().int().min(2).max(4).multipleOf(2).optional().describe("Optional explicit AVR vector slot width in bytes (2 for <=8 KiB RJMP-only devices, 4 for >8 KiB JMP/RJMP+NOP devices). Applies only when architecture is avr."),
			max_entries: parameterBudgetSchema(FIRMWARE_VECTOR_TABLE_BUDGETS.max_entries).describe("Maximum number of vector or trap slots to decode starting at vector_table_offset."),
			svd_xml: z.string().min(1).max(MAX_SVD_XML_CHARS).optional().describe("Optional CMSIS-SVD XML document text used to bind external IRQ numbers to declared peripheral interrupt names."),
			max_svd_xml_nodes: parameterBudgetSchema(FIRMWARE_VECTOR_TABLE_BUDGETS.max_svd_xml_nodes).describe("Maximum XML nodes admitted when parsing svd_xml."),
			max_svd_expanded_chars: parameterBudgetSchema(FIRMWARE_VECTOR_TABLE_BUDGETS.max_svd_expanded_chars).describe("Maximum cumulative CMSIS-SVD peripheral and interrupt name characters expanded across IRQ bindings."),
			max_file_bytes: parameterBudgetSchema(FIRMWARE_VECTOR_TABLE_BUDGETS.max_file_bytes).describe("Maximum input file size admitted for reading.")
		});
		vectorEntryNameBasisSchema = z.enum([
			"architecture_manual",
			"explicit_profile",
			"observed_slot"
		]);
		svdInterruptNameFacts = (svd) => svd !== undefined && svd.primaryName !== null ? {
			name: svd.primaryName,
			name_basis: "explicit_profile",
			peripheral_name: svd.primaryPeripheral,
			ambiguous_profile_names: []
		} : {
			name: null,
			name_basis: "observed_slot",
			peripheral_name: null,
			ambiguous_profile_names: svd ? [...svd.ambiguousNames] : []
		};
		armVectorEntrySchema = z.strictObject({
			slot_index: z.number().int().min(0),
			file_offset: z.number().int().min(0),
			slot_address: z.string(),
			kind: z.enum([
				"initial_stack_pointer",
				"system_exception",
				"reserved",
				"external_irq"
			]),
			exception_number: z.number().int().min(1).nullable(),
			irq_number: z.number().int().min(0).nullable(),
			name: z.string().nullable(),
			name_basis: vectorEntryNameBasisSchema,
			peripheral_name: z.string().nullable(),
			ambiguous_profile_names: z.array(z.string()),
			raw_word: z.string(),
			target_code_address: z.string().nullable(),
			thumb_bit_set: z.boolean().nullable(),
			status: z.enum([
				"stack_pointer",
				"active",
				"null_entry",
				"erased_entry",
				"invalid_even_thumb_address",
				"nonzero_reserved"
			])
		});
		armArVectorSlotSchema = z.strictObject({
			slot_index: z.number().int().min(0),
			file_offset: z.number().int().min(0),
			slot_address: z.string(),
			name: z.string().nullable(),
			name_basis: vectorEntryNameBasisSchema,
			encoding: z.enum([
				"b",
				"ldr_pc_literal",
				"mov_pc_imm",
				"exception_return",
				"zero_or_erased",
				"unrecognized"
			]),
			raw_word: z.string(),
			decoded_mnemonic: z.string().nullable(),
			literal_pool_address: z.string().nullable(),
			literal_word: z.string().nullable(),
			thumb_interworking: z.boolean().nullable(),
			self_loop: z.boolean(),
			target_code_address: z.string().nullable()
		});
		riscvTrapSlotSchema = z.strictObject({
			slot_index: z.number().int().min(0),
			file_offset: z.number().int().min(0),
			slot_address: z.string(),
			cause_code: z.number().int().min(0),
			name: z.string().nullable(),
			name_basis: vectorEntryNameBasisSchema,
			peripheral_name: z.string().nullable(),
			ambiguous_profile_names: z.array(z.string()),
			encoding: z.enum([
				"jal",
				"c_j",
				"auipc_jalr",
				"zero_or_erased",
				"unrecognized"
			]),
			raw_words: z.array(z.string()),
			decoded_mnemonic: z.string().nullable(),
			target_code_address: z.string().nullable()
		});
		avrVectorSlotSchema = z.strictObject({
			slot_index: z.number().int().min(0),
			file_offset: z.number().int().min(0),
			slot_address: z.string(),
			irq_number: z.number().int().min(0).nullable(),
			name: z.string().nullable(),
			name_basis: vectorEntryNameBasisSchema,
			peripheral_name: z.string().nullable(),
			ambiguous_profile_names: z.array(z.string()),
			encoding: z.enum([
				"rjmp",
				"jmp",
				"reti",
				"zero_or_erased",
				"unrecognized"
			]),
			raw_words: z.array(z.string()),
			decoded_mnemonic: z.string().nullable(),
			target_code_address: z.string().nullable()
		});
		m68kVectorEntrySchema = z.strictObject({
			slot_index: z.number().int().min(0),
			file_offset: z.number().int().min(0),
			slot_address: z.string(),
			kind: z.enum([
				"initial_stack_pointer",
				"system_exception",
				"trap_vector",
				"reserved",
				"user_device_vector"
			]),
			vector_number: z.number().int().min(0),
			irq_number: z.number().int().min(0).nullable(),
			name: z.string().nullable(),
			name_basis: vectorEntryNameBasisSchema,
			peripheral_name: z.string().nullable(),
			ambiguous_profile_names: z.array(z.string()),
			raw_word: z.string(),
			target_code_address: z.string().nullable(),
			status: z.enum([
				"stack_pointer",
				"active",
				"null_entry",
				"erased_entry",
				"invalid_odd_code_address",
				"nonzero_reserved"
			])
		});
		sharedHandlerGroupSchema = z.strictObject({
			target_code_address: z.string(),
			slot_count: z.number().int().min(2),
			slot_indices: z.array(z.number().int().min(0))
		});
		svdInterruptSummarySchema = z.strictObject({
			supplied: z.boolean(),
			mapped_irq_count: z.number().int().min(0),
			ambiguous_irq_count: z.number().int().min(0),
			unmapped_active_irq_count: z.number().int().min(0)
		});
		firmwareVectorTableSchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string().min(1),
				sha256: z.string().regex(/^[0-9a-f]{64}$/u),
				bytes: z.number().int().min(0)
			}),
			architecture: firmwareVectorArchitectureSchema,
			base_address: z.string(),
			vector_table_offset: z.number().int().min(0),
			vector_table_address: z.string(),
			/**
			* Whether the table address meets the architecture's minimum vector-base
			* alignment (128 bytes for ARMv7-M/ARMv8-M VTOR; 32 bytes for ARMv7-A/R VBAR).
			* Null for ARMv6-M, RISC-V, AVR, and M68K.
			*/
			vtor_aligned: z.boolean().nullable(),
			examined_entries: z.number().int().min(0),
			table_file_range: z.strictObject({
				start: z.number().int().min(0),
				end: z.number().int().min(0)
			}),
			coverage: z.strictObject({
				status: knownCoverageStatusSchema,
				examined_bytes: z.number().int().min(0),
				available_from_offset_bytes: z.number().int().min(0)
			}),
			initial_stack_pointer: z.string().nullable(),
			reset_code_address: z.string().nullable(),
			trap_entry_address: z.string().nullable(),
			riscv_table_shape: z.enum([
				"vectored_jumps",
				"single_entry_or_inline",
				"empty_or_unrecognized"
			]).nullable(),
			/** Slot width in bytes observed for AVR vector tables (2 for RJMP, 4 for JMP/padded RJMP); null otherwise. */
			avr_slot_bytes: z.union([z.literal(2), z.literal(4)]).nullable(),
			arm_entries: z.array(armVectorEntrySchema),
			/** ARM M-profile slots with status `active`; counted once by the producer. */
			active_arm_entry_count: z.number().int().min(0),
			arm_ar_slots: z.array(armArVectorSlotSchema),
			/** ARM A/R-profile slots that decode to a handler address; counted once by the producer. */
			recognized_arm_ar_slot_count: z.number().int().min(0),
			riscv_slots: z.array(riscvTrapSlotSchema),
			/** RISC-V slots that decode to a jump target; counted once by the producer. */
			recognized_riscv_slot_count: z.number().int().min(0),
			avr_slots: z.array(avrVectorSlotSchema),
			/** AVR slots that decode to a non-wrapped jump target; counted once by the producer. */
			recognized_avr_slot_count: z.number().int().min(0),
			m68k_entries: z.array(m68kVectorEntrySchema),
			/** M68K vector entries with status `active`; counted once by the producer. */
			active_m68k_entry_count: z.number().int().min(0),
			shared_handler_groups: z.array(sharedHandlerGroupSchema),
			svd_interrupts: svdInterruptSummarySchema,
			anomalies: z.array(z.string()),
			limitations: z.array(z.string())
		});
		legacySavedVectorArchitectureSchema = z.enum([...ARCHITECTURE_VARIANT_NAMES, "riscv"]);
		legacyFirmwareVectorTableSchema = firmwareVectorTableSchema.omit({
			avr_slot_bytes: true,
			arm_ar_slots: true,
			recognized_arm_ar_slot_count: true,
			avr_slots: true,
			recognized_avr_slot_count: true,
			m68k_entries: true,
			active_m68k_entry_count: true
		}).extend({ architecture: legacySavedVectorArchitectureSchema }).transform((legacy) => ({
			...legacy,
			avr_slot_bytes: null,
			arm_ar_slots: [],
			recognized_arm_ar_slot_count: 0,
			avr_slots: [],
			recognized_avr_slot_count: 0,
			m68k_entries: [],
			active_m68k_entry_count: 0
		}));
		savedFirmwareVectorTableSchema = z.union([firmwareVectorTableSchema, legacyFirmwareVectorTableSchema]);
		vectorTableCountsMatch = (report) => {
			let activeArm = 0;
			for (const entry of report.arm_entries) if (entry.status === "active") activeArm += 1;
			let recognizedArmAr = 0;
			for (const slot of report.arm_ar_slots) if (slot.target_code_address !== null) recognizedArmAr += 1;
			let recognizedRiscv = 0;
			for (const slot of report.riscv_slots) if (slot.target_code_address !== null) recognizedRiscv += 1;
			let recognizedAvr = 0;
			for (const slot of report.avr_slots) if (slot.target_code_address !== null) recognizedAvr += 1;
			let activeM68k = 0;
			for (const entry of report.m68k_entries) if (entry.status === "active") activeM68k += 1;
			return activeArm === report.active_arm_entry_count && recognizedArmAr === report.recognized_arm_ar_slot_count && recognizedRiscv === report.recognized_riscv_slot_count && recognizedAvr === report.recognized_avr_slot_count && activeM68k === report.active_m68k_entry_count;
		};
	})))();
}

// dist/domain/analysisView/firmwareVectorTableView.js
var firmwareVectorTableViewRequestSchema, sourceIndex$2, indexedRows, firmwareVectorTableViewItemsSchema, firmwareVectorTableSummarySchema, primarySlotCount, projectFirmwareVectorTableView;
function init_firmwareVectorTableView() {
	return (init_firmwareVectorTableView = __esmMin((() => {
		init_analysisViewBase();
		init_byteBoundedViewRows();
		init_firmwareVectorTable();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_selectViewRows();
		firmwareVectorTableViewRequestSchema = z.strictObject({
			kind: z.literal("firmware-vector-table"),
			collection: z.enum([
				"arm_entries",
				"arm_ar_slots",
				"riscv_slots",
				"avr_slots",
				"m68k_entries",
				"shared_handler_groups",
				"anomalies"
			]),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().max(1024).default(64)
		});
		sourceIndex$2 = { source_index: z.int().nonnegative() };
		indexedRows = (row) => z.array(row.extend(sourceIndex$2));
		firmwareVectorTableViewItemsSchema = z.union([
			indexedRows(firmwareVectorTableSchema.shape.arm_entries.element),
			indexedRows(firmwareVectorTableSchema.shape.arm_ar_slots.element),
			indexedRows(firmwareVectorTableSchema.shape.riscv_slots.element),
			indexedRows(firmwareVectorTableSchema.shape.avr_slots.element),
			indexedRows(firmwareVectorTableSchema.shape.m68k_entries.element),
			indexedRows(firmwareVectorTableSchema.shape.shared_handler_groups.element),
			indexedRows(z.strictObject({ anomaly: z.string() }))
		]);
		firmwareVectorTableSummarySchema = firmwareVectorTableSchema.pick({
			artifact: true,
			architecture: true,
			base_address: true,
			vector_table_offset: true,
			vector_table_address: true,
			vtor_aligned: true,
			examined_entries: true,
			table_file_range: true,
			coverage: true,
			initial_stack_pointer: true,
			reset_code_address: true,
			trap_entry_address: true,
			riscv_table_shape: true,
			avr_slot_bytes: true,
			svd_interrupts: true
		}).extend({
			arm_entry_count: z.int().nonnegative(),
			active_arm_entry_count: z.int().nonnegative(),
			arm_ar_slot_count: z.int().nonnegative(),
			recognized_arm_ar_slot_count: z.int().nonnegative(),
			riscv_slot_count: z.int().nonnegative(),
			recognized_riscv_slot_count: z.int().nonnegative(),
			avr_slot_count: z.int().nonnegative(),
			recognized_avr_slot_count: z.int().nonnegative(),
			m68k_entry_count: z.int().nonnegative(),
			active_m68k_entry_count: z.int().nonnegative(),
			shared_handler_group_count: z.int().nonnegative(),
			anomaly_count: z.int().nonnegative()
		});
		primarySlotCount = (r) => {
			switch (r.architecture) {
				case "riscv": return r.riscv_slots.length;
				case "arm-a-r": return r.arm_ar_slots.length;
				case "avr": return r.avr_slots.length;
				case "m68k": return r.m68k_entries.length;
				default: return r.arm_entries.length;
			}
		};
		projectFirmwareVectorTableView = createReportProjector(savedFirmwareVectorTableSchema, ["summary", "firmware-vector-table"], "Firmware vector table Evidence supports summary and firmware-vector-table views.", (parent, view, r) => {
			const context = {
				artifact: r.artifact,
				architecture: r.architecture,
				base_address: r.base_address,
				vector_table_offset: r.vector_table_offset,
				vector_table_address: r.vector_table_address,
				vtor_aligned: r.vtor_aligned,
				examined_entries: r.examined_entries,
				table_file_range: r.table_file_range,
				coverage: r.coverage,
				initial_stack_pointer: r.initial_stack_pointer,
				reset_code_address: r.reset_code_address,
				trap_entry_address: r.trap_entry_address,
				riscv_table_shape: r.riscv_table_shape,
				avr_slot_bytes: r.avr_slot_bytes,
				svd_interrupts: r.svd_interrupts,
				arm_entry_count: r.arm_entries.length,
				active_arm_entry_count: r.active_arm_entry_count,
				arm_ar_slot_count: r.arm_ar_slots.length,
				recognized_arm_ar_slot_count: r.recognized_arm_ar_slot_count,
				riscv_slot_count: r.riscv_slots.length,
				recognized_riscv_slot_count: r.recognized_riscv_slot_count,
				avr_slot_count: r.avr_slots.length,
				recognized_avr_slot_count: r.recognized_avr_slot_count,
				m68k_entry_count: r.m68k_entries.length,
				active_m68k_entry_count: r.active_m68k_entry_count,
				shared_handler_group_count: r.shared_handler_groups.length,
				anomaly_count: r.anomalies.length
			};
			const shared = {
				...artifactReportContext(parent, "inspect_firmware_vector_table", r),
				unknowns: ["Runtime VTOR, VBAR, VBR, or mtvec relocations, dynamic handler table rewrites, and interrupt-controller enable/priority state are not established from static table bytes alone."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, context, primarySlotCount(r));
			const { collection } = view;
			const details = { vector_table: context };
			const owner = itemsPageOwner(parent.evidenceId, `firmware vector table ${collection}`, {
				...shared,
				kind: view.kind,
				view,
				...details
			});
			const selected = collection === "anomalies" ? selectByteBoundedViewRowsWithSingleRowFallback(r.anomalies, view, {
				matches: undefined,
				project: anomalyRow
			}, owner) : selectByteBoundedViewRowsWithSingleRowFallback(r[collection], view, {
				matches: undefined,
				project: indexedRow
			}, owner);
			return selectedReportView(shared, view, details, selected);
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/firmwareVectorTableSummarySchema.js
var firmwareVectorTableSummaryViewResultSchema;
function init_firmwareVectorTableSummarySchema() {
	return (init_firmwareVectorTableSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_firmwareVectorTableView();
		firmwareVectorTableSummaryViewResultSchema = producerSummarySchema("inspect_firmware_vector_table", firmwareVectorTableSummarySchema);
	})))();
}

// dist/domain/native/elfDependencies.js
var uint$1, range$1, MAX_INSPECT_ELF_DEPENDENCY_FILE_BYTES, MAX_INSPECT_ELF_DEPENDENCY_NEEDED, MAX_INSPECT_ELF_DEPENDENCY_VERSIONS, MAX_INSPECT_ELF_DEPENDENCY_IMPORTS, DF_FLAG_BITS, DF_1_FLAG_BITS, ELF_DEPENDENCY_SEARCH_TOKENS, ELF_DEPENDENCY_ISSUE_CODES, searchTokenSchema, decodeElfDynamicFlags, splitElfSearchPath, elfSearchPathTokens, VERSION_NAME, compareDecimal, canonicalVersionSuffix, compareVersionSuffixes, derivedElfVersionMaxima, ELF_DEPENDENCY_BUDGETS, elfDependencyBudgetLimit, inspectElfDependenciesInputSchema, flagWord, flagsSchema, searchPathSchema, stringOffset, neededEntrySchema, versionNeedSchema, versionNeedFileSchema, versionDefinitionSchema, derivedMaximumSchema, importVersionSchema, importSchema, issueSchema, coverageSchema$1, elfDependenciesReportSchema, elfDependenciesSchema;
function init_elfDependencies() {
	return (init_elfDependencies = __esmMin((() => {
		init_artifactReportSource();
		init_localPath();
		init_elfNotes();
		init_coverage();
		init_parameterBudget();
		uint$1 = z.number().int().min(0).max(0xffffffff);
		range$1 = z.strictObject({
			offset: uint$1,
			bytes: uint$1
		});
		MAX_INSPECT_ELF_DEPENDENCY_FILE_BYTES = 536870912;
		MAX_INSPECT_ELF_DEPENDENCY_NEEDED = 65536;
		MAX_INSPECT_ELF_DEPENDENCY_VERSIONS = 65536;
		MAX_INSPECT_ELF_DEPENDENCY_IMPORTS = 262144;
		DF_FLAG_BITS = [
			[1, "ORIGIN"],
			[2, "SYMBOLIC"],
			[4, "TEXTREL"],
			[8, "BIND_NOW"],
			[16, "STATIC_TLS"]
		];
		DF_1_FLAG_BITS = [
			[1, "NOW"],
			[2, "GLOBAL"],
			[4, "GROUP"],
			[8, "NODELETE"],
			[16, "LOADFLTR"],
			[32, "INITFIRST"],
			[64, "NOOPEN"],
			[128, "ORIGIN"],
			[256, "DIRECT"],
			[512, "TRANS"],
			[1024, "INTERPOSE"],
			[2048, "NODEFLIB"],
			[4096, "NODUMP"],
			[8192, "CONFALT"],
			[16384, "ENDFILTEE"],
			[32768, "DISPRELDNE"],
			[65536, "DISPRELPND"],
			[131072, "NODIRECT"],
			[262144, "IGNMULDEF"],
			[524288, "NOKSYMS"],
			[1048576, "NOHDR"],
			[2097152, "EDITED"],
			[4194304, "NORELOC"],
			[8388608, "SYMINTPOSE"],
			[16777216, "GLOBAUDIT"],
			[33554432, "SINGLETON"],
			[67108864, "STUB"],
			[0x8000000, "PIE"],
			[268435456, "KMOD"],
			[536870912, "WEAKFILTER"],
			[0x40000000, "NOCOMMON"]
		];
		ELF_DEPENDENCY_SEARCH_TOKENS = [
			"$ORIGIN",
			"$LIB",
			"$PLATFORM"
		];
		ELF_DEPENDENCY_ISSUE_CODES = [
			"malformed_entry",
			"name_unreadable",
			"table_unavailable",
			"version_unresolved"
		];
		searchTokenSchema = z.enum(ELF_DEPENDENCY_SEARCH_TOKENS);
		decodeElfDynamicFlags = (raw, bits) => {
			const word = BigInt(raw);
			const names = [];
			let unrecognized = word;
			for (const [mask, name] of bits) {
				const bit = BigInt(mask);
				if ((word & bit) !== 0n) {
					names.push(name);
					unrecognized &= ~bit;
				}
			}
			return {
				raw,
				names,
				unrecognized: Number(unrecognized)
			};
		};
		splitElfSearchPath = (raw) => raw.split(":");
		elfSearchPathTokens = (raw) => {
			const found = [];
			const seen = new Set();
			const pattern = /\$(?:\{(ORIGIN|LIB|PLATFORM)\}|(ORIGIN|LIB|PLATFORM)\b)/g;
			for (const match of raw.matchAll(pattern)) {
				const name = match[1] ?? match[2];
				if (name === undefined) continue;
				const token = `$${name}`;
				if (seen.has(token)) continue;
				seen.add(token);
				found.push(token);
			}
			return found;
		};
		VERSION_NAME = /^(.*)_([0-9]+(?:\.[0-9]+)*)$/u;
		compareDecimal = (a, b) => {
			if (a.length !== b.length) return a.length < b.length ? -1 : 1;
			return a === b ? 0 : a < b ? -1 : 1;
		};
		canonicalVersionSuffix = (suffix) => {
			const components = suffix.split(".").map((component) => component.replace(/^0+(?=.)/u, ""));
			let length = components.length;
			while (length > 1 && components[length - 1] === "0") length -= 1;
			return components.slice(0, length).join(".");
		};
		compareVersionSuffixes = (left, right) => {
			if (left === right) return 0;
			const componentEnd = (value, start) => {
				const dot = value.indexOf(".", start);
				return dot === -1 ? value.length : dot;
			};
			let l = 0;
			let r = 0;
			while (l < left.length && r < right.length) {
				const lEnd = componentEnd(left, l);
				const rEnd = componentEnd(right, r);
				const order = compareDecimal(left.slice(l, lEnd), right.slice(r, rEnd));
				if (order !== 0) return order;
				l = lEnd + 1;
				r = rEnd + 1;
			}
			if (l < left.length) return left === "0" ? 0 : 1;
			if (r < right.length) return right === "0" ? 0 : -1;
			return 0;
		};
		derivedElfVersionMaxima = (names) => {
			const best = new Map();
			for (const name of names) {
				const match = VERSION_NAME.exec(name);
				if (match === null || match[1] === undefined || match[2] === undefined) continue;
				const namespace = match[1];
				if (namespace.length === 0) continue;
				const suffix = canonicalVersionSuffix(match[2]);
				const current = best.get(namespace);
				if (current === undefined || compareVersionSuffixes(suffix, current.suffix) > 0) best.set(namespace, {
					maximum: name,
					suffix
				});
			}
			return [...best.entries()].map(([namespace, value]) => ({
				namespace,
				maximum: value.maximum,
				evidence_kind: "derived"
			}));
		};
		ELF_DEPENDENCY_BUDGETS = {
			max_file_bytes: {
				minimum: 64,
				maximum: MAX_INSPECT_ELF_DEPENDENCY_FILE_BYTES,
				default_value: 67108864,
				unit: "bytes"
			},
			max_needed: {
				minimum: 1,
				maximum: MAX_INSPECT_ELF_DEPENDENCY_NEEDED,
				default_value: 1024,
				unit: "count"
			},
			max_versions: {
				minimum: 1,
				maximum: MAX_INSPECT_ELF_DEPENDENCY_VERSIONS,
				default_value: 4096,
				unit: "count"
			},
			max_imports: {
				minimum: 1,
				maximum: MAX_INSPECT_ELF_DEPENDENCY_IMPORTS,
				default_value: 65536,
				unit: "count"
			}
		};
		elfDependencyBudgetLimit = (parameter, effectiveValue) => parameterBudgetLimit(parameter, ELF_DEPENDENCY_BUDGETS[parameter], effectiveValue);
		inspectElfDependenciesInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to an ELF32/ELF64 ET_EXEC or ET_DYN image"),
			max_file_bytes: parameterBudgetSchema(ELF_DEPENDENCY_BUDGETS.max_file_bytes).describe("Maximum stable artifact bytes to read (default 64 MiB)"),
			max_needed: parameterBudgetSchema(ELF_DEPENDENCY_BUDGETS.max_needed).describe("Maximum DT_NEEDED entries to examine; exceeding the budget fails without partial success"),
			max_versions: parameterBudgetSchema(ELF_DEPENDENCY_BUDGETS.max_versions).describe("Maximum GNU version requirement and definition records to examine; exceeding the budget fails without partial success"),
			max_imports: parameterBudgetSchema(ELF_DEPENDENCY_BUDGETS.max_imports).describe("Maximum undefined dynamic symbols to examine as imports; exceeding the budget fails without partial success")
		});
		flagWord = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
		flagsSchema = z.strictObject({
			raw: flagWord,
			names: z.array(z.string().min(1)),
			unrecognized: flagWord
		});
		searchPathSchema = z.strictObject({
			raw: z.string(),
			entries: z.array(z.string()),
			tokens: z.array(searchTokenSchema)
		});
		stringOffset = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
		neededEntrySchema = z.strictObject({
			index: uint$1,
			name: z.string().min(1).nullable(),
			name_offset: stringOffset
		});
		versionNeedSchema = z.strictObject({
			name: z.string().min(1).nullable(),
			hash: uint$1,
			flags: z.strictObject({ weak: z.boolean() }),
			index: z.number().int().min(0).max(32767)
		});
		versionNeedFileSchema = z.strictObject({
			file: z.string().min(1).nullable(),
			versions: z.array(versionNeedSchema)
		});
		versionDefinitionSchema = z.strictObject({
			name: z.string().min(1).nullable(),
			index: z.number().int().min(0).max(32767),
			base: z.boolean()
		});
		derivedMaximumSchema = z.strictObject({
			namespace: z.string().min(1),
			maximum: z.string().min(1),
			evidence_kind: z.literal("derived")
		});
		importVersionSchema = z.strictObject({
			index: z.number().int().min(0).max(32767),
			hidden: z.boolean(),
			name: z.string().min(1).nullable(),
			file: z.string().min(1).nullable(),
			status: z.enum([
				"unversioned",
				"resolved",
				"unknown"
			])
		});
		importSchema = z.strictObject({
			index: uint$1,
			name: z.string().min(1).nullable(),
			binding: z.enum([
				"local",
				"global",
				"weak",
				"unique",
				"other"
			]),
			type: z.enum([
				"function",
				"object",
				"ifunc",
				"tls",
				"other"
			]),
			version: importVersionSchema.nullable()
		});
		issueSchema = z.strictObject({
			code: z.enum(ELF_DEPENDENCY_ISSUE_CODES),
			location: z.string().min(1).nullable(),
			message: z.string().min(1)
		});
		coverageSchema$1 = z.strictObject({
			status: coverageStatusSchema,
			reason: z.string().min(1).nullable(),
			examined_needed: uint$1,
			examined_versions: uint$1,
			examined_imports: uint$1
		});
		elfDependenciesReportSchema = z.strictObject({
			artifact: artifactReportSourceSchema(uint$1),
			format: z.enum(["elf32", "elf64"]),
			byte_order: z.enum(["little", "big"]),
			machine: uint$1,
			architecture: z.string().min(1),
			type: uint$1,
			type_name: z.enum(ELF_OBJECT_TYPE_NAMES),
			interpreter: z.strictObject({
				status: z.enum([
					"present",
					"absent",
					"unreadable"
				]),
				path: z.string().min(1).nullable(),
				location: range$1.nullable()
			}),
			dynamic: z.strictObject({
				status: z.enum(["present", "absent"]),
				location: range$1.nullable(),
				soname: z.strictObject({
					name: z.string().min(1).nullable(),
					name_offset: stringOffset
				}).nullable(),
				rpath: searchPathSchema.nullable(),
				runpath: searchPathSchema.nullable(),
				flags: flagsSchema.nullable(),
				flags_1: flagsSchema.nullable()
			}),
			needed: z.array(neededEntrySchema),
			version_requirements: z.strictObject({
				status: z.enum([
					"present",
					"absent",
					"unreadable"
				]),
				location: range$1.nullable(),
				files: z.array(versionNeedFileSchema)
			}),
			version_definitions: z.strictObject({
				status: z.enum([
					"present",
					"absent",
					"unreadable"
				]),
				location: range$1.nullable(),
				names: z.array(versionDefinitionSchema)
			}),
			derived_version_maxima: z.array(derivedMaximumSchema),
			imports: z.array(importSchema),
			coverage: coverageSchema$1,
			issues: z.array(issueSchema),
			limitations: z.array(z.string().min(1))
		});
		elfDependenciesSchema = elfDependenciesReportSchema.superRefine((value, context) => {
			if (value.coverage.examined_needed !== value.needed.length) context.addIssue({
				code: "custom",
				path: ["coverage", "examined_needed"],
				message: "Needed coverage count must equal the retained DT_NEEDED rows."
			});
			if (value.coverage.examined_imports !== value.imports.length) context.addIssue({
				code: "custom",
				path: ["coverage", "examined_imports"],
				message: "Import coverage count must equal the retained undefined-symbol rows."
			});
			if (value.coverage.status === "complete" && value.issues.length > 0) context.addIssue({
				code: "custom",
				path: ["coverage", "status"],
				message: "Complete coverage cannot retain table issues."
			});
			if (value.coverage.status === "partial" && value.issues.length === 0) context.addIssue({
				code: "custom",
				path: ["coverage", "status"],
				message: "Partial coverage requires at least one table issue."
			});
			if (value.dynamic.status === "absent") {
				if (value.dynamic.location !== null || value.dynamic.soname !== null || value.dynamic.rpath !== null || value.dynamic.runpath !== null || value.dynamic.flags !== null || value.dynamic.flags_1 !== null || value.needed.length !== 0) context.addIssue({
					code: "custom",
					path: ["dynamic"],
					message: "An absent PT_DYNAMIC inventory cannot retain dynamic entries."
				});
			} else if (value.dynamic.location === null) context.addIssue({
				code: "custom",
				path: ["dynamic", "location"],
				message: "A present dynamic segment must retain its file range."
			});
		});
	})))();
}

// dist/domain/analysisView/elfDependenciesView.js
var neededRow, importRow, issueRow, definitionTable, definitionRow, maximumRow, sourceIndex$1, page$1, versionRowSchema, fieldsByCollection, namedCollection, elfDependenciesViewRequestSchema, elfDependenciesViewItemsSchema, counts$1, elfDependenciesSummarySchema, projectElfDependenciesView;
function init_elfDependenciesView() {
	return (init_elfDependenciesView = __esmMin((() => {
		init_result();
		init_analysisViewBase();
		init_analysisViewPageFields();
		init_elfDependencies();
		init_analysisViewErrors();
		init_namePrefixFilter();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_selectViewRows();
		init_byteBoundedViewRows();
		neededRow = elfDependenciesReportSchema.shape.needed.element;
		importRow = elfDependenciesReportSchema.shape.imports.element;
		issueRow = elfDependenciesReportSchema.shape.issues.element;
		definitionTable = elfDependenciesReportSchema.shape.version_definitions;
		definitionRow = definitionTable.shape.names.element;
		maximumRow = elfDependenciesReportSchema.shape.derived_version_maxima.element;
		sourceIndex$1 = { source_index: z.int().nonnegative() };
		page$1 = analysisViewPageFields("elf-dependencies");
		versionRowSchema = z.strictObject({
			file: z.string().min(1).nullable(),
			name: z.string().min(1).nullable(),
			hash: z.number().int().min(0).max(0xffffffff),
			flags: z.strictObject({ weak: z.boolean() }),
			index: z.number().int().min(0).max(32767)
		});
		fieldsByCollection = {
			needed: neededRow.keyof(),
			versions: versionRowSchema.keyof(),
			definitions: definitionRow.keyof(),
			maxima: maximumRow.keyof(),
			imports: importRow.keyof()
		};
		namedCollection = (collection, prefixLabel, namesDescription = `Exact ${prefixLabel}. Omitted includes all names; [] matches none.`) => z.strictObject({
			...page$1,
			collection: z.literal(collection),
			names: z.array(z.string()).optional().describe(namesDescription),
			name_prefixes: namePrefixesSchema(prefixLabel),
			indices: z.array(z.int().nonnegative()).optional(),
			fields: z.array(fieldsByCollection[collection]).optional()
		});
		elfDependenciesViewRequestSchema = z.discriminatedUnion("collection", [
			namedCollection("needed", "DT_NEEDED names"),
			namedCollection("versions", "version names"),
			namedCollection("definitions", "GNU version-definition names"),
			namedCollection("maxima", "version namespaces", "Exact version namespaces, such as GLIBC. Omitted includes all namespaces; [] matches none."),
			namedCollection("imports", "undefined-symbol names"),
			z.strictObject({
				...page$1,
				collection: z.literal("issues"),
				indices: z.array(z.int().nonnegative()).optional()
			})
		]);
		elfDependenciesViewItemsSchema = z.union([
			z.array(neededRow.partial().extend(sourceIndex$1)),
			z.array(versionRowSchema.partial().extend(sourceIndex$1)),
			z.array(definitionRow.partial().extend(sourceIndex$1)),
			z.array(maximumRow.partial().extend(sourceIndex$1)),
			z.array(importRow.partial().extend(sourceIndex$1)),
			z.array(issueRow.extend(sourceIndex$1))
		]);
		counts$1 = {
			needed_count: z.int().nonnegative(),
			version_count: z.int().nonnegative(),
			definition_count: z.int().nonnegative(),
			derived_maximum_count: z.int().nonnegative(),
			import_count: z.int().nonnegative(),
			issue_count: z.int().nonnegative(),
			limitation_count: z.int().nonnegative()
		};
		elfDependenciesSummarySchema = elfDependenciesReportSchema.omit({
			needed: true,
			imports: true,
			issues: true,
			limitations: true,
			version_requirements: true,
			version_definitions: true,
			derived_version_maxima: true
		}).extend({
			...counts$1,
			version_definitions: definitionTable.omit({ names: true })
		});
		projectElfDependenciesView = createReportProjector(elfDependenciesSchema, ["summary", "elf-dependencies"], "ELF dependency Evidence supports summary and elf-dependencies views.", (parent, view, report) => {
			const summary = {
				artifact: report.artifact,
				format: report.format,
				byte_order: report.byte_order,
				machine: report.machine,
				architecture: report.architecture,
				type: report.type,
				type_name: report.type_name,
				interpreter: report.interpreter,
				dynamic: report.dynamic,
				version_definitions: {
					status: report.version_definitions.status,
					location: report.version_definitions.location
				},
				coverage: report.coverage,
				needed_count: report.needed.length,
				version_count: report.version_requirements.files.reduce((count, file) => count + file.versions.length, 0),
				definition_count: report.version_definitions.names.length,
				derived_maximum_count: report.derived_version_maxima.length,
				import_count: report.imports.length,
				issue_count: report.issues.length,
				limitation_count: report.limitations.length
			};
			const shared = {
				...artifactReportContext(parent, "inspect_elf_dependencies", report),
				unknowns: report.coverage.status === "complete" ? [] : [report.coverage.reason ?? "Dynamic-dependency coverage is incomplete; no-match pages do not prove absence."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, summary, report.needed.length);
			const indices = filterSet(view.indices);
			const context = {
				...shared,
				kind: "elf-dependencies",
				view,
				dependencies: summary
			};
			const boundedPage = (rows, project, matches) => ok({
				...context,
				...selectViewPageWithSingleRowFallback(rows, view, {
					matches,
					project,
					candidateIndices: indices
				}, context, "ELF dependency " + view.collection)
			});
			if (view.collection === "issues") return boundedPage(report.issues, indexedRow);
			const fieldsOf = view.fields;
			const allowed = fieldsByCollection[view.collection].options;
			const name = nameFilter(view.names, view.name_prefixes);
			const pageRows = (rows, label, nameOf) => {
				if (fieldsOf?.some((field) => !allowed.includes(field))) return invalidAnalysisView(`Selected ${label} fields do not belong to those rows; available fields: ${allowed.join(", ")}.`);
				const columns = new Set(fieldsOf ?? allowed);
				const projectRow = (row, sourceIndex) => indexedRow(pickFields(row, columns), sourceIndex);
				const matchesName = name === undefined ? undefined : (row) => name(nameOf(row));
				return boundedPage(rows, projectRow, matchesName);
			};
			switch (view.collection) {
				case "needed": return pageRows(report.needed, "needed", (row) => row.name);
				case "versions": return pageRows(report.version_requirements.files.flatMap(({ file, versions }) => versions.map((version) => ({
					file,
					...version
				}))), "version", (row) => row.name);
				case "definitions": return pageRows(report.version_definitions.names, "version-definition", (row) => row.name);
				case "maxima": return pageRows(report.derived_version_maxima, "derived-maximum", (row) => row.namespace);
				case "imports": return pageRows(report.imports, "import", (row) => row.name);
			}
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/elfDependenciesSummarySchema.js
var elfDependenciesSummaryViewResultSchema;
function init_elfDependenciesSummarySchema() {
	return (init_elfDependenciesSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_elfDependenciesView();
		elfDependenciesSummaryViewResultSchema = producerSummarySchema("inspect_elf_dependencies", elfDependenciesSummarySchema);
	})))();
}

// dist/domain/analysisView/nativeExportsView.js
var peRow, elfRow, issue, fieldsByFormat, sourceIndex, page, nativeExportsViewRequestSchema, nativeExportsViewItemsSchema, counts, nativeExportsSummarySchema, exportNameMatcher, projectNativeExportsView;
function init_nativeExportsView() {
	return (init_nativeExportsView = __esmMin((() => {
		init_byteBoundedViewRows();
		init_analysisViewBase();
		init_analysisViewPageFields();
		init_hasUnpairedSurrogate();
		init_nativeExports();
		init_analysisViewErrors();
		init_namePrefixFilter();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_selectViewRows();
		peRow = peNativeExportsSchema.shape.exports.element;
		elfRow = elfNativeExportsSchema.shape.exports.element;
		issue = peNativeExportsSchema.shape.issues.element;
		fieldsByFormat = {
			pe: peRow.keyof(),
			elf: elfRow.keyof()
		};
		sourceIndex = { source_index: z.int().nonnegative() };
		page = analysisViewPageFields("native-exports");
		nativeExportsViewRequestSchema = z.discriminatedUnion("collection", [z.strictObject({
			...page,
			collection: z.literal("exports"),
			names: z.array(z.string()).optional().describe("Exact PE names, or UTF-8 ELF source names. ELF display fallbacks and names with unknown encoding are not identities; use indices for those rows. Omitted includes all names; [] matches none."),
			name_prefixes: namePrefixesSchema("PE names or UTF-8 ELF source names; ELF names that are not valid UTF-8 never match"),
			indices: z.array(z.int().nonnegative()).optional(),
			fields: z.array(z.union([fieldsByFormat.pe, fieldsByFormat.elf])).optional()
		}), z.strictObject({
			...page,
			collection: z.literal("issues"),
			indices: z.array(z.int().nonnegative()).optional()
		})]);
		nativeExportsViewItemsSchema = z.union([
			z.array(peRow.partial().extend(sourceIndex)),
			z.array(elfRow.partial().extend(sourceIndex)),
			z.array(issue.extend(sourceIndex))
		]);
		counts = {
			export_count: z.int().nonnegative(),
			issue_count: z.int().nonnegative(),
			limitation_count: z.int().nonnegative()
		};
		nativeExportsSummarySchema = z.discriminatedUnion("format", [peNativeExportsSchema.omit({
			exports: true,
			issues: true,
			limitations: true
		}).extend(counts), elfNativeExportsSchema.omit({
			exports: true,
			issues: true,
			limitations: true
		}).extend(counts)]);
		exportNameMatcher = (selectedNames, prefixes) => {
			const names = filterSet(selectedNames);
			const matchesTextName = nameFilter(names, prefixes);
			if (matchesTextName === undefined) return undefined;
			const encodedNames = names === undefined ? undefined : new Set([...names].flatMap((name) => hasUnpairedSurrogate(name) ? [] : [Buffer.from(name, "utf8").toString("base64")]));
			const prefixBytes = prefixes?.flatMap((prefix) => hasUnpairedSurrogate(prefix) ? [] : [Buffer.from(prefix, "utf8")]);
			return (row) => {
				if (!("name_utf8_decodable" in row)) return matchesTextName(row.name);
				if (!row.name_utf8_decodable) return false;
				const encoded = row.name_bytes_base64;
				if (encoded === null) return matchesTextName(row.name);
				if (encodedNames?.has(encoded) === false) return false;
				if (prefixBytes === undefined) return true;
				const bytes = Buffer.from(encoded, "base64");
				return prefixBytes.some((prefix) => bytes.length >= prefix.length && bytes.subarray(0, prefix.length).equals(prefix));
			};
		};
		projectNativeExportsView = createReportProjector(nativeExportsSchema, ["summary", "native-exports"], "Native export Evidence supports summary and native-exports views.", (parent, view, report) => {
			const { exports, issues, limitations, ...identity } = report;
			const summary = {
				...identity,
				export_count: exports.length,
				issue_count: issues.length,
				limitation_count: limitations.length
			};
			const shared = {
				...artifactReportContext(parent, "inspect_native_exports", report),
				unknowns: report.coverage.status === "complete" ? [] : [report.coverage.reason ?? "Export-table coverage is incomplete; no-match pages do not prove absence."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, summary, exports.length);
			const details = { exports: summary };
			const candidateIndices = filterSet(view.indices);
			const owner = itemsPageOwner(parent.evidenceId, `native export ${view.collection}`, {
				...shared,
				kind: view.kind,
				view,
				...details
			});
			const deliverPage = (rows, project, matches) => selectedReportView(shared, view, details, selectByteBoundedViewRowsWithSingleRowFallback(rows, view, {
				matches,
				project,
				candidateIndices
			}, owner));
			if (view.collection === "issues") return deliverPage(issues, indexedRow);
			const allowed = fieldsByFormat[report.format].options;
			if (view.fields?.some((field) => !allowed.includes(field))) return invalidAnalysisView(`Selected export fields do not belong to ${report.format}; available fields: ${allowed.join(", ")}.`);
			const columns = new Set(view.fields ?? allowed);
			if (report.format === "elf" && columns.has("name")) {
				columns.add("name_bytes_base64");
				columns.add("name_utf8_decodable");
			}
			const projectRow = (row, sourceIndex) => indexedRow(pickFields(row, columns), sourceIndex);
			const matchesName = exportNameMatcher(view.names, view.name_prefixes);
			return deliverPage(exports, projectRow, matchesName);
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/nativeExportsSummarySchema.js
var nativeExportsSummaryViewResultSchema;
function init_nativeExportsSummarySchema() {
	return (init_nativeExportsSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_nativeExportsView();
		nativeExportsSummaryViewResultSchema = producerSummarySchema("inspect_native_exports", nativeExportsSummarySchema);
	})))();
}

// dist/domain/native/peImports.js
var uint, range, md5Schema, MAX_INSPECT_PE_IMPORT_FILE_BYTES, MAX_INSPECT_PE_IMPORT_DLLS, MAX_INSPECT_PE_IMPORT_FUNCTIONS, PE_IMPORT_BUDGETS, peImportBudgetLimit, inspectPeImportsInputSchema, peImportFunctionSchema, peImportDllSchema, peDelayImportDllSchema, directorySchema, peImportIssueSchema, coverageSchema, imphashSchema, peImportsSchema;
function init_peImports() {
	return (init_peImports = __esmMin((() => {
		init_peHeaderAnomalies();
		init_peAddressSpace();
		init_coverage();
		init_artifactReportSource();
		init_localPath();
		init_parameterBudget();
		uint = z.number().int().min(0).max(0xffffffff);
		range = z.strictObject({
			offset: uint,
			bytes: uint
		});
		md5Schema = z.string().regex(/^[a-f0-9]{32}$/u);
		MAX_INSPECT_PE_IMPORT_FILE_BYTES = 536870912;
		MAX_INSPECT_PE_IMPORT_DLLS = 4096;
		MAX_INSPECT_PE_IMPORT_FUNCTIONS = 262144;
		PE_IMPORT_BUDGETS = {
			max_dlls: {
				minimum: 1,
				maximum: MAX_INSPECT_PE_IMPORT_DLLS,
				default_value: 256,
				unit: "count"
			},
			max_functions: {
				minimum: 1,
				maximum: MAX_INSPECT_PE_IMPORT_FUNCTIONS,
				default_value: 8192,
				unit: "count"
			},
			/** Decoded DLL and function name text retained in one report. */
			max_text_bytes: {
				minimum: 1,
				maximum: 256 * 1024 * 1024,
				default_value: 16 * 1024 * 1024,
				unit: "bytes"
			}
		};
		peImportBudgetLimit = parameterBudgetLimitFor(PE_IMPORT_BUDGETS);
		inspectPeImportsInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a PE image"),
			max_file_bytes: z.number().int().min(64).max(MAX_INSPECT_PE_IMPORT_FILE_BYTES).default(67108864).describe("Maximum bytes this reader reads from the artifact: headers, directories and the ranges they reference (default 64 MiB). The file may be larger; its one hashing pass is not counted"),
			max_dlls: parameterBudgetSchema(PE_IMPORT_BUDGETS.max_dlls).describe("Maximum import and delay-load descriptors to examine; exceeding the budget fails without partial success"),
			max_functions: parameterBudgetSchema(PE_IMPORT_BUDGETS.max_functions).describe("Maximum imported functions to examine across every table; exceeding the budget fails without partial success"),
			max_text_bytes: parameterBudgetSchema(PE_IMPORT_BUDGETS.max_text_bytes).describe("Maximum decoded DLL and function name text retained in one report (default 16 MiB)")
		});
		peImportFunctionSchema = z.strictObject({
			hint: uint.nullable(),
			name: z.string().min(1).nullable(),
			ordinal: z.number().int().min(0).max(65535).nullable(),
			ilt_rva: uint.nullable(),
			iat_rva: uint,
			/**
			* Import address table slot VA (`image_base` plus `iat_rva`), the address
			* `xrefs` and other provider tools accept. Evidence saved before this field
			* existed omits it.
			*/
			iat_va: peVaSchema.optional(),
			thunk_hex: z.string().regex(/^[0-9a-f]+$/u)
		});
		peImportDllSchema = z.strictObject({
			index: uint,
			name: z.string().min(1).nullable(),
			name_rva: uint,
			original_first_thunk_rva: uint,
			first_thunk_rva: uint,
			time_date_stamp: uint,
			forwarder_chain: uint,
			location: range,
			functions: z.array(peImportFunctionSchema)
		});
		peDelayImportDllSchema = z.strictObject({
			index: uint,
			name: z.string().min(1).nullable(),
			name_rva: uint,
			attributes: uint,
			import_address_table_rva: uint,
			import_name_table_rva: uint,
			bound_import_rva: uint,
			unload_information_table_rva: uint,
			module_handle_rva: uint,
			time_date_stamp: uint,
			location: range,
			functions: z.array(peImportFunctionSchema)
		});
		directorySchema = z.strictObject({
			rva: uint,
			size: uint,
			locations: z.array(range)
		}).nullable();
		peImportIssueSchema = z.strictObject({
			code: z.enum([
				"malformed_entry",
				"descriptor_unreadable",
				"name_unreadable",
				"thunk_unreadable",
				"unsupported_form"
			]),
			location: z.string().min(1).nullable(),
			message: z.string().min(1)
		});
		coverageSchema = z.strictObject({
			status: knownCoverageStatusSchema,
			reason: z.string().min(1).nullable(),
			examined_dlls: uint,
			imports: uint,
			delay_imports: uint
		});
		imphashSchema = z.strictObject({
			algorithm: z.literal("pefile"),
			md5: md5Schema.nullable(),
			reason: z.string().min(1).nullable()
		});
		peImportsSchema = z.strictObject({
			artifact: artifactReportSourceSchema(uint),
			format: z.enum(["pe32", "pe32-plus"]),
			machine: uint,
			bits: z.union([z.literal(32), z.literal(64)]),
			architecture: z.string().min(1),
			image_base: peImageBaseSchema,
			import_directory: directorySchema,
			delay_import_directory: directorySchema,
			imports: z.array(peImportDllSchema),
			delay_imports: z.array(peDelayImportDllSchema),
			imphash: imphashSchema,
			coverage: coverageSchema,
			issues: z.array(peImportIssueSchema),
			/** Evidence saved before this field existed omits it. */
			header_anomalies: peHeaderAnomaliesSchema.optional(),
			limitations: z.array(z.string().min(1))
		});
	})))();
}

// dist/domain/analysisView/peImportsView.js
var DLL_LIST_BYTES, count$1, dllRowSchema, peImportsSummarySchema, projectPeImportsView;
function init_peImportsView() {
	return (init_peImportsView = __esmMin((() => {
		init_boundedList();
		init_peImports();
		init_result();
		init_analysisViewBase();
		init_analysisViewCoverage();
		init_analysisViewParent();
		init_viewParentIdentity();
		DLL_LIST_BYTES = 16 * 1024;
		count$1 = z.int().nonnegative();
		dllRowSchema = z.strictObject({
			name: peImportsSchema.shape.imports.element.shape.name,
			delay_load: z.boolean(),
			function_count: count$1
		});
		peImportsSummarySchema = peImportsSchema.pick({
			artifact: true,
			format: true,
			machine: true,
			bits: true,
			architecture: true,
			imphash: true,
			coverage: true
		}).extend({
			dlls: z.strictObject({
				items: z.array(dllRowSchema),
				omitted: count$1
			}).describe(`Standard then delay-load DLLs in table order, within ${String(DLL_LIST_BYTES)} serialized bytes; omitted counts the rest, which inspect_analysis_view evidence-json pages with the complete Evidence`),
			issue_count: count$1,
			limitation_count: count$1
		});
		projectPeImportsView = createSummaryReportProjector(peImportsSchema, "PE import Evidence supports the summary view.", (parent, view, report) => {
			const rows = ["imports", "delay_imports"].flatMap((table) => report[table].map(({ name, functions }) => ({
				name,
				delay_load: table === "delay_imports",
				function_count: functions.length
			})));
			const summary = {
				artifact: report.artifact,
				format: report.format,
				machine: report.machine,
				bits: report.bits,
				architecture: report.architecture,
				imphash: report.imphash,
				coverage: report.coverage,
				dlls: byteBoundedList(rows, DLL_LIST_BYTES),
				issue_count: report.issues.length,
				limitation_count: report.limitations.length
			};
			return ok({
				...viewParentIdentity(parent, "inspect_pe_imports"),
				limitations: boundedViewLimitations(parent, report.limitations),
				unknowns: report.coverage.reason === null ? [] : [`${report.coverage.reason}; a DLL or function missing from these rows is not proof the image does not import it.`],
				...artifactSummaryViewFields(view, summary, rows.length)
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/peImportsSummarySchema.js
var peImportsSummaryViewResultSchema;
function init_peImportsSummarySchema() {
	return (init_peImportsSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_peImportsView();
		peImportsSummaryViewResultSchema = producerSummarySchema("inspect_pe_imports", peImportsSummarySchema);
	})))();
}

// dist/domain/analysisView/peResourcesView.js
var COUNT_LIST_BYTES, count, identitySchema, countList, peResourcesSummarySchema, summaryIdentity, countBy, projectPeResourcesView;
function init_peResourcesView() {
	return (init_peResourcesView = __esmMin((() => {
		init_boundedList();
		init_peResources();
		init_analysisViewBase();
		init_analysisViewParent();
		COUNT_LIST_BYTES = 8 * 1024;
		count = z.int().nonnegative();
		identitySchema = z.discriminatedUnion("kind", [z.strictObject({
			kind: z.literal("id"),
			id: count
		}), z.strictObject({
			kind: z.literal("name"),
			name: z.string(),
			utf16le_hex: z.string()
		})]);
		countList = (row, description) => z.strictObject({
			items: z.array(row),
			omitted: count
		}).describe(`${description} in first-seen resource order, within ${String(COUNT_LIST_BYTES)} serialized bytes; omitted counts the rest, which inspect_analysis_view evidence-json pages with the complete Evidence`);
		peResourcesSummarySchema = peResourcesSchema.pick({
			artifact: true,
			format: true,
			machine: true,
			directory: true,
			coverage: true
		}).extend({
			directory_count: count,
			resource_count: count,
			icon_group_count: count,
			types: countList(z.strictObject({
				type: identitySchema,
				resource_count: count
			}), "Resource counts by type"),
			languages: countList(z.strictObject({
				language: identitySchema,
				resource_count: count
			}), "Resource counts by language"),
			limitation_count: count
		});
		summaryIdentity = (identity) => identity.kind === "id" ? identity : {
			kind: "name",
			name: identity.name,
			utf16le_hex: identity.utf16le_hex
		};
		countBy = (resources, key) => {
			const counts = new Map();
			for (const resource of resources) {
				const identity = resource[key];
				const id = identity.kind === "id" ? identity.id : identity.utf16le_hex;
				const entry = counts.get(id);
				if (entry === undefined) counts.set(id, {
					[key]: summaryIdentity(identity),
					resource_count: 1
				});
				else entry.resource_count += 1;
			}
			return byteBoundedList([...counts.values()], COUNT_LIST_BYTES);
		};
		projectPeResourcesView = createSummaryReportProjector(peResourcesSchema, "PE resource Evidence supports the summary view.", (parent, view, report) => {
			const summary = {
				artifact: report.artifact,
				format: report.format,
				machine: report.machine,
				directory: report.directory,
				coverage: report.coverage,
				directory_count: report.directories.length,
				resource_count: report.resources.length,
				icon_group_count: report.icon_groups.length,
				types: countBy(report.resources, "type"),
				languages: countBy(report.resources, "language"),
				limitation_count: report.limitations.length
			};
			return artifactSummaryView(parent, view, {
				operation: "inspect_pe_resources",
				summary,
				examined: report.resources.length,
				reportLimitations: report.limitations
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/peResourcesSummarySchema.js
var peResourcesSummaryViewResultSchema;
function init_peResourcesSummarySchema() {
	return (init_peResourcesSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_peResourcesView();
		peResourcesSummaryViewResultSchema = producerSummarySchema("inspect_pe_resources", peResourcesSummarySchema);
	})))();
}

export { DF_1_FLAG_BITS, DF_FLAG_BITS, MAX_INSPECT_ELF_DEPENDENCY_IMPORTS, MAX_INSPECT_ELF_DEPENDENCY_NEEDED, MAX_INSPECT_ELF_DEPENDENCY_VERSIONS, MAX_INSPECT_PE_IMPORT_FILE_BYTES, UNIFFI_LIBRARY_FORMAT, binaryLayoutPayloadSchema, binaryLayoutSchema, binaryLayoutSummaryViewResultSchema, decodeElfDynamicFlags, derivedElfVersionMaxima, devicetreePageContextSchema, devicetreeSummaryViewResultSchema, devicetreeViewItemsSchema, devicetreeViewRequestSchema, elfDependenciesSchema, elfDependenciesSummarySchema, elfDependenciesSummaryViewResultSchema, elfDependenciesViewItemsSchema, elfDependenciesViewRequestSchema, elfDependencyBudgetLimit, elfSearchPathTokens, espNvsPageContextSchema, espNvsSummaryViewResultSchema, espNvsViewItemsSchema, espNvsViewRequestSchema, firmwareMmioPageViewResultSchema, firmwareMmioSummaryViewResultSchema, firmwareMmioViewRequestSchema, firmwareVectorBudgetLimit, firmwareVectorTableSchema, firmwareVectorTableSummarySchema, firmwareVectorTableSummaryViewResultSchema, firmwareVectorTableViewItemsSchema, firmwareVectorTableViewRequestSchema, hex32, init_binaryLayout, init_binaryLayoutSummarySchema, init_devicetreeSummarySchema, init_devicetreeView, init_elfDependencies, init_elfDependenciesSummarySchema, init_elfDependenciesView, init_espNvsSummarySchema, init_espNvsView, init_firmwareMmioSummarySchema, init_firmwareMmioView, init_firmwareVectorTable, init_firmwareVectorTableSummarySchema, init_firmwareVectorTableView, init_nativeExportsSummarySchema, init_nativeExportsView, init_peImports, init_peImportsSummarySchema, init_peImportsView, init_peResourcesSummarySchema, init_peResourcesView, init_uniffiLibrary, init_uniffiLibrarySummarySchema, init_uniffiLibraryView, inspectBinaryLayoutInputSchema, inspectElfDependenciesInputSchema, inspectFirmwareVectorTableInputSchema, inspectPeImportsInputSchema, inspectUniffiLibraryInputSchema, nativeExportsSummarySchema, nativeExportsSummaryViewResultSchema, nativeExportsViewItemsSchema, nativeExportsViewRequestSchema, peImportBudgetLimit, peImportsSchema, peImportsSummaryViewResultSchema, peResourcesSummaryViewResultSchema, projectDevicetreeView, projectElfDependenciesView, projectEspNvsView, projectFirmwareMmioView, projectFirmwareVectorTableView, projectNativeExportsView, projectPeImportsView, projectPeResourcesView, projectUniffiLibraryView, safeParseOwnedBinaryLayout, safeParseProjectedBinaryLayout, splitElfSearchPath, svdInterruptNameFacts, uniffiLibraryBudgetLimit, uniffiLibrarySchema, uniffiLibrarySummaryViewResultSchema, vectorTableCountsMatch };