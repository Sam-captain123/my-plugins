import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, digestSchema, init_artifactReportSource, init_coverage, init_digests, init_jsonValue, init_localPath, init_parameterBudget, jsonObjectSchema, knownCoverageStatusSchema, parameterBudgetLimit, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { init_peHeaderAnomalies, peHeaderAnomaliesSchema } from "./peHeaderAnomalies-B7YGkUjz.js";
import { init_peAddressSpace, peImageBaseSchema } from "./peAddressSpace-CjACc1O0.js";
import { z } from "zod";

// dist/domain/firmware/devicetree.js
var uint$2, MAX_DEVICETREE_FILE_BYTES, DEVICETREE_PROPERTY_PREVIEW_BYTES, DEVICETREE_READ_BUDGETS, inspectDevicetreeInputSchema, devicetreeReadBudgetLimit, devicetreePropertySchema, devicetreeNodeSchema, devicetreeSchema;
function init_devicetree() {
	return (init_devicetree = __esmMin((() => {
		init_parameterBudget();
		init_digests();
		init_coverage();
		init_localPath();
		uint$2 = z.number().int().min(0).max(0xffffffff);
		MAX_DEVICETREE_FILE_BYTES = 16777216;
		DEVICETREE_PROPERTY_PREVIEW_BYTES = 256;
		DEVICETREE_READ_BUDGETS = {
			max_file_bytes: {
				minimum: 40,
				maximum: MAX_DEVICETREE_FILE_BYTES,
				default_value: 4194304,
				unit: "bytes"
			},
			max_nodes: {
				minimum: 1,
				maximum: 65536,
				default_value: 8192,
				unit: "count"
			},
			max_properties: {
				minimum: 1,
				maximum: 262144,
				default_value: 32768,
				unit: "count"
			},
			max_depth: {
				minimum: 1,
				maximum: 256,
				default_value: 64,
				unit: "count"
			},
			/** Estimated bytes of the decoded report, accounted before each allocation. */
			max_decoded_bytes: {
				minimum: 1024,
				maximum: 256 * 1024 * 1024,
				default_value: 32 * 1024 * 1024,
				unit: "bytes"
			}
		};
		inspectDevicetreeInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema,
			max_file_bytes: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_file_bytes),
			max_nodes: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_nodes),
			max_properties: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_properties),
			max_depth: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_depth),
			max_decoded_bytes: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_decoded_bytes)
		});
		devicetreeReadBudgetLimit = (parameter, effectiveValue) => parameterBudgetLimit(parameter, DEVICETREE_READ_BUDGETS[parameter], effectiveValue);
		devicetreePropertySchema = z.strictObject({
			name: z.string(),
			offset: uint$2,
			bytes: uint$2,
			hex: z.string().regex(/^[0-9a-f]*$/).max(256 * 2),
			truncated: z.boolean(),
			derived: z.strictObject({
				confidence: z.literal("derived"),
				strings: z.array(z.string()).nullable(),
				cells: z.array(uint$2).nullable(),
				reg: z.array(z.strictObject({
					address: z.string().nullable(),
					size: z.string().nullable()
				})).nullable()
			})
		});
		devicetreeNodeSchema = z.strictObject({
			path: z.string(),
			parent: z.string().nullable(),
			offset: uint$2,
			properties: z.array(devicetreePropertySchema)
		});
		devicetreeSchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string(),
				sha256: digestSchema,
				bytes: uint$2
			}),
			header: z.strictObject({
				magic: uint$2,
				totalsize: uint$2,
				off_dt_struct: uint$2,
				off_dt_strings: uint$2,
				off_mem_rsvmap: uint$2,
				version: uint$2,
				last_comp_version: uint$2,
				boot_cpuid_phys: uint$2,
				size_dt_strings: uint$2,
				size_dt_struct: uint$2.nullable()
			}),
			reservations: z.array(z.strictObject({
				offset: uint$2,
				address: z.string(),
				size: z.string()
			})),
			nodes: z.array(devicetreeNodeSchema),
			references: z.array(z.strictObject({
				source: z.string(),
				property: z.string(),
				phandle: uint$2,
				target: z.string().nullable(),
				confidence: z.literal("derived")
			})),
			summary: z.strictObject({
				confidence: z.literal("derived"),
				compatible: z.array(z.string()).nullable(),
				model: z.string().nullable(),
				bootargs: z.string().nullable(),
				stdout_path: z.string().nullable(),
				aliases: z.array(z.strictObject({
					name: z.string(),
					path: z.string().nullable()
				}))
			}),
			coverage: z.strictObject({
				status: knownCoverageStatusSchema,
				examined_nodes: uint$2,
				examined_properties: uint$2,
				trailing_bytes: uint$2.optional()
			}),
			limitations: z.array(z.string())
		}).superRefine((report, context) => {
			const invalid = (path, message) => context.addIssue({
				code: "custom",
				path,
				message
			});
			const { totalsize } = report.header;
			if (totalsize > report.artifact.bytes) return invalid(["header", "totalsize"], "The Devicetree extent exceeds the selected artifact.");
			const declaredTrailing = report.coverage.trailing_bytes;
			if (declaredTrailing !== undefined) {
				if (report.coverage.status !== "partial") return invalid(["coverage", "status"], "Trailing bytes require partial coverage.");
				if (declaredTrailing !== report.artifact.bytes - totalsize) return invalid(["coverage", "trailing_bytes"], "The trailing byte count disagrees with the artifact extent.");
			}
			if (report.coverage.examined_nodes !== report.nodes.length) return invalid(["coverage", "examined_nodes"], "Examined node count disagrees with the listed nodes.");
			const paths = new Set();
			let properties = 0;
			for (const [index, node] of report.nodes.entries()) {
				if (paths.has(node.path)) return invalid([
					"nodes",
					index,
					"path"
				], "Duplicate Devicetree node path.");
				if (node.parent !== null && !paths.has(node.parent)) return invalid([
					"nodes",
					index,
					"parent"
				], "The parent must precede its child in the recorded walk.");
				if (node.offset >= totalsize) return invalid([
					"nodes",
					index,
					"offset"
				], "The node starts outside the declared Devicetree extent.");
				paths.add(node.path);
				properties += node.properties.length;
				for (const [propertyIndex, property] of node.properties.entries()) {
					if (property.offset > totalsize - property.bytes) return invalid([
						"nodes",
						index,
						"properties",
						propertyIndex,
						"offset"
					], "The property range exceeds the declared Devicetree extent.");
					const previewBytes = Math.min(property.bytes, 256);
					if (property.hex.length !== previewBytes * 2) return invalid([
						"nodes",
						index,
						"properties",
						propertyIndex,
						"hex"
					], "The property preview does not match its admitted byte count.");
					if (property.truncated !== property.bytes > previewBytes) return invalid([
						"nodes",
						index,
						"properties",
						propertyIndex,
						"truncated"
					], "The truncation flag disagrees with the property preview extent.");
				}
			}
			if (report.coverage.examined_properties !== properties) return invalid(["coverage", "examined_properties"], "Examined property count disagrees with the listed properties.");
			const outside = report.reservations.findIndex(({ offset }) => offset > totalsize - 16);
			if (outside !== -1) invalid([
				"reservations",
				outside,
				"offset"
			], "The reservation record exceeds the declared Devicetree extent.");
		});
	})))();
}

// dist/domain/native/elfReadBudgets.js
var MINIMUM_ELF_READ_FILE_BYTES, DEFAULT_ELF_READ_FILE_BYTES, elfReadBudgetLimit;
function init_elfReadBudgets() {
	return (init_elfReadBudgets = __esmMin((() => {
		init_parameterBudget();
		MINIMUM_ELF_READ_FILE_BYTES = 64;
		DEFAULT_ELF_READ_FILE_BYTES = 64 * 1024 * 1024;
		elfReadBudgetLimit = (budgets, parameter, effectiveValue, requiredValue) => parameterBudgetLimit(parameter, budgets[parameter], effectiveValue, requiredValue === undefined ? undefined : Number(requiredValue));
	})))();
}

// dist/domain/native/elfNotes.js
var uint$1, range$1, MAX_INSPECT_ELF_NOTE_FILE_BYTES, MAX_INSPECT_ELF_NOTE_ENTRIES, DEFAULT_INSPECT_ELF_NOTE_ENTRIES, ELF_NOTES_READ_BUDGETS, ELF_NOTE_TYPE_NAMES, ELF_OBJECT_TYPE_NAMES, elfObjectTypeName, GNU_NOTE_TYPES, CORE_NOTE_TYPES, FDO_PACKAGING_METADATA, FDO_DLOPEN_METADATA, elfNoteTypeName, inspectElfNotesInputSchema, gnuAbiTagSchema, coreFileMappingSchema, coreFileSchema, corePrpsinfoSchema, coreSiginfoSchema, coreAuxvEntrySchema, coreNoteSchema, androidIdentSchema, fdoNoteSchema, noteEntrySchema, elfNotesSchema;
function init_elfNotes() {
	return (init_elfNotes = __esmMin((() => {
		init_parameterBudget();
		init_artifactReportSource();
		init_digests();
		init_jsonValue();
		init_localPath();
		init_elfReadBudgets();
		uint$1 = z.number().int().min(0).max(0xffffffff);
		range$1 = z.strictObject({
			offset: uint$1,
			bytes: uint$1
		});
		MAX_INSPECT_ELF_NOTE_FILE_BYTES = 536870912;
		MAX_INSPECT_ELF_NOTE_ENTRIES = 256;
		DEFAULT_INSPECT_ELF_NOTE_ENTRIES = 128;
		ELF_NOTES_READ_BUDGETS = {
			max_file_bytes: {
				unit: "bytes",
				minimum: 64,
				maximum: MAX_INSPECT_ELF_NOTE_FILE_BYTES,
				default_value: DEFAULT_ELF_READ_FILE_BYTES
			},
			max_entries: {
				unit: "count",
				minimum: 1,
				maximum: 256,
				default_value: 128
			}
		};
		ELF_NOTE_TYPE_NAMES = [
			"gnu_abi_tag",
			"gnu_hwcap",
			"gnu_build_id",
			"gnu_gold_version",
			"gnu_property",
			"core_prpsinfo",
			"core_file",
			"core_siginfo",
			"core_auxv",
			"android_ident",
			"fdo_packaging_metadata",
			"fdo_dlopen_metadata",
			"unknown"
		];
		ELF_OBJECT_TYPE_NAMES = [
			"relocatable",
			"executable",
			"shared",
			"core",
			"unknown"
		];
		elfObjectTypeName = (type) => {
			switch (type) {
				case 1: return "relocatable";
				case 2: return "executable";
				case 3: return "shared";
				case 4: return "core";
				default: return "unknown";
			}
		};
		GNU_NOTE_TYPES = new Map([
			[1, "gnu_abi_tag"],
			[2, "gnu_hwcap"],
			[3, "gnu_build_id"],
			[4, "gnu_gold_version"],
			[5, "gnu_property"]
		]);
		CORE_NOTE_TYPES = new Map([
			[3, "core_prpsinfo"],
			[6, "core_auxv"],
			[0x46494c45, "core_file"],
			[0x53494749, "core_siginfo"]
		]);
		FDO_PACKAGING_METADATA = 0xcafe1a7e;
		FDO_DLOPEN_METADATA = 0x407c0c0a;
		elfNoteTypeName = (owner, type, linuxCore) => {
			switch (owner) {
				case "GNU": return GNU_NOTE_TYPES.get(type) ?? "unknown";
				case "CORE": return linuxCore ? CORE_NOTE_TYPES.get(type) ?? "unknown" : "unknown";
				case "Android": return type === 1 ? "android_ident" : "unknown";
				case "FDO":
					if (type === 0xcafe1a7e) return "fdo_packaging_metadata";
					if (type === 0x407c0c0a) return "fdo_dlopen_metadata";
					return "unknown";
				default: return "unknown";
			}
		};
		inspectElfNotesInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to an ELF image"),
			max_file_bytes: parameterBudgetSchema(ELF_NOTES_READ_BUDGETS.max_file_bytes).describe("Maximum stable artifact bytes to read (default 64 MiB)"),
			max_entries: parameterBudgetSchema(ELF_NOTES_READ_BUDGETS.max_entries).describe("Maximum note entries to examine across every table; exceeding the budget fails without partial success")
		});
		gnuAbiTagSchema = z.strictObject({
			os: uint$1,
			os_name: z.string().nullable(),
			major: uint$1,
			minor: uint$1,
			subminor: uint$1
		});
		coreFileMappingSchema = z.strictObject({
			start_address: z.string().regex(/^0x[0-9a-f]+$/),
			end_address: z.string().regex(/^0x[0-9a-f]+$/),
			file_offset_pages: z.string().regex(/^0x[0-9a-f]+$/),
			path: z.string(),
			path_hex: z.string().regex(/^[0-9a-f]*$/)
		});
		coreFileSchema = z.strictObject({
			count: uint$1,
			page_size: uint$1,
			mappings: z.array(coreFileMappingSchema)
		});
		corePrpsinfoSchema = z.strictObject({
			state: uint$1,
			pid: z.number().int(),
			ppid: z.number().int(),
			pgrp: z.number().int(),
			sid: z.number().int(),
			uid: uint$1,
			gid: uint$1,
			filename: z.string(),
			psargs: z.string()
		});
		coreSiginfoSchema = z.strictObject({
			signo: z.number().int(),
			code: z.number().int(),
			errno: z.number().int()
		});
		coreAuxvEntrySchema = z.strictObject({
			type: uint$1,
			type_name: z.string().nullable(),
			value: z.string().regex(/^0x[0-9a-f]+$/)
		});
		coreNoteSchema = z.strictObject({
			prpsinfo: corePrpsinfoSchema.nullable(),
			file: coreFileSchema.nullable(),
			siginfo: coreSiginfoSchema.nullable(),
			auxv: z.array(coreAuxvEntrySchema).nullable()
		});
		androidIdentSchema = z.strictObject({
			android_api: uint$1,
			ndk_version: z.string().nullable(),
			ndk_build_number: z.string().nullable()
		});
		fdoNoteSchema = z.union([z.strictObject({
			metadata: z.union([jsonObjectSchema, z.array(jsonObjectSchema)]),
			issue: z.null()
		}), z.strictObject({
			metadata: z.null(),
			issue: z.string()
		})]);
		noteEntrySchema = z.strictObject({
			index: uint$1,
			table_kind: z.enum(["program", "section"]),
			table_index: uint$1,
			location: range$1,
			namesz: uint$1,
			descsz: uint$1,
			type: uint$1,
			type_name: z.enum(ELF_NOTE_TYPE_NAMES),
			owner: z.string(),
			owner_bytes_hex: z.string().regex(/^[0-9a-f]*$/),
			descriptor: z.strictObject({
				location: range$1,
				bytes: uint$1,
				sha256: digestSchema,
				hex: z.string().regex(/^[0-9a-f]*$/).nullable()
			}),
			gnu: z.strictObject({
				build_id_hex: z.string().regex(/^[0-9a-f]*$/).nullable(),
				abi_tag: gnuAbiTagSchema.nullable(),
				gold_version: z.string().nullable()
			}).nullable(),
			core: coreNoteSchema.nullable(),
			android: androidIdentSchema.nullable(),
			fdo: fdoNoteSchema.nullable()
		});
		elfNotesSchema = z.strictObject({
			artifact: artifactReportSourceSchema(uint$1),
			format: z.enum(["elf32", "elf64"]),
			byte_order: z.enum(["little", "big"]),
			machine: uint$1,
			type: uint$1,
			type_name: z.enum(ELF_OBJECT_TYPE_NAMES),
			tables: z.array(z.strictObject({
				kind: z.enum(["program", "section"]),
				index: uint$1,
				name: z.string().nullable(),
				location: range$1,
				alignment: uint$1
			})),
			entries: z.array(noteEntrySchema),
			coverage: z.strictObject({
				status: z.literal("complete"),
				examined_tables: uint$1,
				examined_entries: uint$1
			}),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/native/peResources.js
var uint, range, identity, MAX_INSPECT_PE_FILE_BYTES, MAX_INSPECT_PE_DIRECTORY_ENTRIES, PE_RESOURCE_ENTRY_BUDGET, PE_RESOURCE_METADATA_BUDGET, peResourceMetadataLimit, peResourceEntryLimit, inspectPeResourcesInputSchema, peResourcesSchema;
function init_peResources() {
	return (init_peResources = __esmMin((() => {
		init_peHeaderAnomalies();
		init_peAddressSpace();
		init_localPath();
		init_parameterBudget();
		uint = z.number().int().min(0).max(0xffffffff);
		range = z.strictObject({
			offset: uint,
			bytes: uint
		});
		identity = z.discriminatedUnion("kind", [z.strictObject({
			kind: z.literal("id"),
			id: uint
		}), z.strictObject({
			kind: z.literal("name"),
			name: z.string(),
			utf16le_hex: z.string().regex(/^(?:[0-9a-f]{4})*$/),
			location: range
		})]);
		MAX_INSPECT_PE_FILE_BYTES = 536870912;
		MAX_INSPECT_PE_DIRECTORY_ENTRIES = 65536;
		PE_RESOURCE_ENTRY_BUDGET = {
			minimum: 1,
			maximum: MAX_INSPECT_PE_DIRECTORY_ENTRIES,
			default_value: 16384,
			unit: "count"
		};
		PE_RESOURCE_METADATA_BUDGET = {
			minimum: 1024,
			maximum: 256 * 1024 * 1024,
			default_value: 8 * 1024 * 1024,
			unit: "bytes"
		};
		peResourceMetadataLimit = (effectiveValue) => parameterBudgetLimit("max_metadata_bytes", PE_RESOURCE_METADATA_BUDGET, effectiveValue);
		peResourceEntryLimit = (effectiveValue) => parameterBudgetLimit("max_entries", PE_RESOURCE_ENTRY_BUDGET, effectiveValue);
		inspectPeResourcesInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a PE image"),
			max_file_bytes: z.number().int().min(64).max(MAX_INSPECT_PE_FILE_BYTES).default(67108864).describe("Maximum bytes this reader reads from the artifact: headers, directories and the ranges they reference (default 64 MiB). The file may be larger; its one hashing pass is not counted"),
			max_metadata_bytes: parameterBudgetSchema(PE_RESOURCE_METADATA_BUDGET).describe("Maximum bytes of the complete resource result retained before refusal (default 8 MiB)"),
			max_entries: parameterBudgetSchema(PE_RESOURCE_ENTRY_BUDGET).describe("Maximum resource directory entries to examine; exceeding the budget fails without partial success")
		});
		peResourcesSchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string().min(1),
				sha256: z.string().regex(/^[a-f0-9]{64}$/),
				bytes: uint
			}),
			format: z.enum(["pe32", "pe32-plus"]),
			machine: uint,
			image_base: peImageBaseSchema,
			directory: z.strictObject({
				rva: uint,
				location: range,
				data_directory_location: range
			}).nullable(),
			directories: z.array(z.strictObject({
				path: z.array(identity).max(2).describe("Type/name identities leading to this directory; [] for the root"),
				entry_locations: z.array(range).max(2).describe("Incoming entry file ranges corresponding to path"),
				location: range,
				characteristics: uint,
				timestamp: uint,
				major_version: uint,
				minor_version: uint,
				named_entries: uint,
				id_entries: uint
			})),
			resources: z.array(z.strictObject({
				index: uint,
				type: identity,
				name: identity,
				language: identity,
				entry_locations: z.array(range).length(3),
				data_entry_location: range,
				code_page: uint,
				reserved: uint,
				payload: z.strictObject({
					rva: uint,
					location: range,
					sha256: z.string().regex(/^[a-f0-9]{64}$/)
				})
			})),
			icon_groups: z.array(z.strictObject({
				resource_index: uint,
				images: z.array(z.strictObject({
					location: range,
					width: uint,
					height: uint,
					color_count: uint,
					reserved: uint,
					planes: uint,
					bit_count: uint,
					declared_bytes: uint,
					resource_id: uint,
					candidate_resource_indices: z.array(uint),
					same_language_resource_index: uint.nullable(),
					size_matches: z.boolean().nullable()
				}))
			})),
			coverage: z.strictObject({
				status: z.literal("complete"),
				examined_entries: uint,
				resources: uint
			}),
			/** Evidence saved before this field existed omits it. */
			header_anomalies: peHeaderAnomaliesSchema.optional(),
			limitations: z.array(z.string())
		});
	})))();
}

export { DEFAULT_ELF_READ_FILE_BYTES, DEVICETREE_READ_BUDGETS, ELF_NOTES_READ_BUDGETS, ELF_OBJECT_TYPE_NAMES, MAX_DEVICETREE_FILE_BYTES, MAX_INSPECT_PE_DIRECTORY_ENTRIES, MAX_INSPECT_PE_FILE_BYTES, PE_RESOURCE_METADATA_BUDGET, devicetreeReadBudgetLimit, devicetreeSchema, elfNoteTypeName, elfNotesSchema, elfObjectTypeName, elfReadBudgetLimit, init_devicetree, init_elfNotes, init_elfReadBudgets, init_peResources, inspectDevicetreeInputSchema, inspectElfNotesInputSchema, inspectPeResourcesInputSchema, peResourceEntryLimit, peResourceMetadataLimit, peResourcesSchema };