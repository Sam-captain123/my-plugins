import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { Budget, DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS, MAX_KUBERNETES_AUDIT_LINE_BYTES, artifactCrc32PairSchema, artifactDfuCrc32PairSchema, artifactIntegrityClaimSchema, artifactMd5PairSchema, artifactReaderLimitsSchema, artifactSha256PairSchema, compareUnicodeCodePoints, completeOrUnknownCoverageSchema, decodeUtf8PreservingBomOrNull, init_artifactIntegrity, init_artifactReaderLimits, init_budget, init_coverage, init_digests, init_isRecord, init_jsonValue, init_strictUtf8, init_unicodeCodePointOrder, isRecord, jsonValueSchema, prefixedDigestSchema, signedAfterPackingExplanationSchema } from "./cliOutput-BEhRRYpR.js";
import { z } from "zod";
import { ellipsisExcerpt, init_excerpt } from "./peSectionHeader-DEa34S86.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { directoryRootDigestSchema, init_directoryTreeDigest } from "./targetIdentity-c6pV2Yxi.js";
import { ZIP_APPLICATION_PACKAGE_FORMATS, init_zipPackageFormat } from "./zipPackageFormat-Cm6wJOeF.js";
import { init_jsonRecord, jsonRecordSchema } from "./jsonRecord-4CToUmNb.js";
import { arEntryMetadataSchema, arMetadataSchema, init_arFormat } from "./arFormat-CDl0z1vO.js";
import { DOTNET_DATE_TIME_KINDS, DOTNET_RESOURCE_TYPE_CODE_NAMES, DOTNET_RESOURCE_VALUE_KINDS, init_dotnetResources } from "./dotnetResources-DsARovk2.js";
import { AuditLogLines, IMAGE4_COMPRESSIONS, IMAGE4_MAX_ELEMENTS, IMAGE4_MAX_STRING_BYTES, IMAGE4_PAYLOAD_MAGICS, KUBERNETES_AUDIT_STAGES, MCUBOOT_FLAG_NAMES, MCUBOOT_MAGIC, auditLogFileSizeLimit, byteRange, inesInventorySchema, init_auditLogLines, init_auditdLog, init_image4, init_inesContainer, init_kubernetesAuditEventProbe, init_luaBytecode, init_mcuboot, init_ndsRom, init_ntfsMft, init_ntfsMftAttributes, init_primitives, init_qualcommMbnImage, init_systemdJournal, kubernetesAuditStageOf, luaBytecodeEntryMetadataSchema, luaBytecodeMetadataSchema, malformedAuditLog, ndsEntryMetadataSchema, ndsMetadataSchema, ntfsAttributeIssueSchema, ntfsAttributeListResolutionSchema, ntfsAttributeSchema, ntfsFileNameSchema, ntfsFileReferenceSchema, offset, sha256Hex, uint16, uint32, uint8 } from "./inesContainer-CkTm6uul.js";
import { detachText, init_detachText } from "./detachText-ogNUXPxC.js";
import { init_kubernetesAuditRecord, parseKubernetesAuditLine } from "./kubernetesAuditRecord-BaKhLsbh.js";
import { init_stringOrNull, stringOrNull } from "./stringOrNull-BrHS9iWf.js";

// dist/domain/formatMetadata/dotnetAssemblyMetadata.js
var manifestResourceVisibility, dotnetAssemblyMetadataSchema, dotnetAssemblyResourceMetadataSchema;
function init_dotnetAssemblyMetadata() {
	return (init_dotnetAssemblyMetadata = __esmMin((() => {
		manifestResourceVisibility = z.enum([
			"public",
			"private",
			"unknown"
		]);
		dotnetAssemblyMetadataSchema = z.strictObject({
			kind: z.literal("dotnet-assembly"),
			/** ManifestResource rows in the metadata. */
			resource_count: z.int().nonnegative(),
			/** Rows whose data is embedded in this module's Resources directory. */
			embedded_count: z.int().nonnegative(),
			/** Rows that name another file or assembly; their bytes are not here. */
			linked_resources: z.array(z.strictObject({
				resource_name: z.string(),
				token: z.string(),
				implementation_token: z.string().nullable()
			})),
			/** File offset and size of the CLI Resources directory, when present. */
			resources_directory: z.strictObject({
				offset: z.int().nonnegative(),
				size: z.int().nonnegative()
			}).nullable()
		});
		dotnetAssemblyResourceMetadataSchema = z.strictObject({
			kind: z.literal("dotnet-assembly-resource"),
			resource_name: z.string(),
			/** ManifestResource metadata token. */
			token: z.string(),
			flags: z.int().nonnegative(),
			visibility: manifestResourceVisibility,
			/** Offset of the resource's length prefix within the Resources directory. */
			declared_offset: z.int().nonnegative()
		});
	})))();
}

// dist/domain/formatMetadata/dotnetResourcesMetadata.js
var dotnetResourcesMetadataSchema, dotnetResourcesEntryMetadataSchema;
function init_dotnetResourcesMetadata() {
	return (init_dotnetResourcesMetadata = __esmMin((() => {
		init_dotnetResources();
		dotnetResourcesMetadataSchema = z.strictObject({
			kind: z.literal("dotnet-resources"),
			manager_header_version: z.int().min(1),
			reader_type: z.string().nullable(),
			resource_set_type: z.string().nullable(),
			set_version: z.int().min(1).max(2),
			resource_count: z.int().nonnegative(),
			type_names: z.array(z.string()),
			/** Names whose stored hash differs from ResourceReader's hash of the name. */
			name_hash_mismatches: z.int().nonnegative(),
			/** ResourceReader binary-searches the hash table; unsorted tables miss lookups. */
			name_hashes_sorted: z.boolean()
		});
		dotnetResourcesEntryMetadataSchema = z.strictObject({
			kind: z.literal("dotnet-resources-entry"),
			resource_name: z.string(),
			/** Absolute offset of the entry's data. */
			data_offset: z.int().nonnegative(),
			value_kind: z.enum(DOTNET_RESOURCE_VALUE_KINDS),
			type_code: z.int().nonnegative().nullable(),
			type_code_name: z.enum(DOTNET_RESOURCE_TYPE_CODE_NAMES).nullable(),
			user_type_name: z.string().nullable(),
			value: z.union([
				z.string(),
				z.number(),
				z.boolean()
			]).nullable(),
			date_time_kind: z.enum(DOTNET_DATE_TIME_KINDS).exactOptional(),
			name_hash_matches: z.boolean()
		});
	})))();
}

// dist/domain/formatMetadata/androidSuperImageMetadata.js
var byteCount, nameBytesHex, extentFields, extentSchema, androidSuperPartitionMetadataSchema, failureFacts, copyFailureSchema, androidSuperImageMetadataSchema;
function init_androidSuperImageMetadata() {
	return (init_androidSuperImageMetadata = __esmMin((() => {
		init_primitives();
		byteCount = z.string().regex(/^(?:0|[1-9][0-9]*)$/u);
		nameBytesHex = z.string().regex(/^(?:[0-9a-f]{2})+$/u).nullable();
		extentFields = {
			index: offset,
			record_offset: offset,
			logical_offset: byteCount,
			length_bytes: byteCount
		};
		extentSchema = z.discriminatedUnion("kind", [z.strictObject({
			...extentFields,
			kind: z.literal("linear"),
			device_index: offset,
			device_name: z.string().nullable(),
			device_name_bytes_hex: nameBytesHex,
			device_flags: uint32.exactOptional(),
			physical_offset: byteCount,
			image_offset: offset.nullable(),
			image_range_status: z.enum([
				"present",
				"truncated",
				"not-in-image"
			]).exactOptional()
		}), z.strictObject({
			...extentFields,
			kind: z.literal("zero")
		})]);
		androidSuperPartitionMetadataSchema = z.strictObject({
			kind: z.literal("android-super-partition"),
			slot: offset.nullable(),
			index: offset,
			name: z.string(),
			attributes: uint32,
			group_index: offset,
			group_name: z.string().nullable(),
			group_name_bytes_hex: nameBytesHex,
			group_flags: uint32.exactOptional(),
			logical_bytes: byteCount,
			extents: z.array(extentSchema)
		});
		failureFacts = {
			format: z.string(),
			detail: z.string(),
			offset: offset.exactOptional(),
			field: z.string().exactOptional()
		};
		copyFailureSchema = z.strictObject({
			slot: offset,
			copy: z.enum(["primary", "backup"]),
			metadata_offset: offset,
			failure: z.discriminatedUnion("kind", [
				z.strictObject({
					...failureFacts,
					kind: z.literal("malformed")
				}),
				z.strictObject({
					...failureFacts,
					kind: z.literal("truncated"),
					extent: z.strictObject({
						availableBytes: offset,
						requiredBytes: offset
					}).exactOptional()
				}),
				z.strictObject({
					...failureFacts,
					kind: z.literal("unsupported"),
					undecodedContent: z.boolean()
				})
			])
		});
		androidSuperImageMetadataSchema = z.strictObject({
			kind: z.literal("android-super-image"),
			layout: z.enum(["raw", "metadata-only"]),
			geometry_offset: offset,
			geometry_sha256: sha256Hex,
			metadata_max_size: offset,
			metadata_slot_count: offset,
			logical_block_size: offset,
			failed_copies: z.array(copyFailureSchema).exactOptional(),
			copies: z.array(z.strictObject({
				slot: offset.nullable(),
				copy: z.enum([
					"primary",
					"backup",
					"template"
				]),
				metadata_offset: offset,
				major_version: offset,
				minor_version: offset,
				header_size: offset,
				header_sha256: sha256Hex,
				tables_size: offset,
				tables_sha256: sha256Hex,
				flags: uint32.nullable(),
				partition_count: offset,
				extent_count: offset,
				group_count: offset,
				block_device_count: offset
			}))
		});
	})))();
}

// dist/domain/formatMetadata/handheldRomMetadata.js
var HANDHELD_LOGO_STATUSES, checksumSchema, GAME_BOY_MAPPERS, GAME_BOY_CARTRIDGE_FEATURES, gameBoyRomMetadataSchema, gameBoyRomEntryMetadataSchema, armBranchSchema, gbaMultibootSchema, gbaRomMetadataSchema, gbaRomEntryMetadataSchema;
function init_handheldRomMetadata() {
	return (init_handheldRomMetadata = __esmMin((() => {
		init_primitives();
		HANDHELD_LOGO_STATUSES = [
			"match",
			"top-half",
			"mismatch"
		];
		checksumSchema = (value) => z.strictObject({
			status: z.enum(["match", "mismatch"]),
			declared: value,
			computed: value
		});
		GAME_BOY_MAPPERS = [
			"none",
			"mbc1",
			"mbc2",
			"mmm01",
			"mbc3",
			"mbc4",
			"mbc5",
			"mbc6",
			"mbc7",
			"pocket-camera",
			"tama5",
			"huc3",
			"huc1"
		];
		GAME_BOY_CARTRIDGE_FEATURES = [
			"ram",
			"battery",
			"timer",
			"rumble",
			"sensor"
		];
		gameBoyRomMetadataSchema = z.strictObject({
			kind: z.literal("game-boy-rom"),
			rom_bytes: offset,
			/** The four bytes at 0x100, where the boot ROM hands over. */
			entry_hex: z.string().regex(/^[0-9a-f]{8}$/u),
			/** Target of a `JP a16` at 0x100 or 0x101 (after a `NOP`); null otherwise. */
			entry_jump_target: uint16.nullable(),
			nintendo_logo: z.enum(HANDHELD_LOGO_STATUSES),
			/** The 16 bytes at 0x134..0x144, including the CGB flag byte. */
			title_raw_hex: z.string().regex(/^[0-9a-f]{32}$/u),
			title: z.string().max(16),
			/**
			* Four uppercase letters or digits at 0x13F when the CGB flag is set; null
			* when those bytes are part of an older title.
			*/
			manufacturer_code: z.string().length(4).nullable(),
			cgb_flag: uint8,
			/** `compatible` is 0x80, `required` is 0xC0, `none` has bit 7 clear. */
			cgb: z.enum([
				"none",
				"compatible",
				"required",
				"other"
			]),
			sgb_flag: uint8,
			/** SGB functions need flag 0x03 and old licensee code 0x33. */
			sgb_supported: z.boolean(),
			cartridge_type: uint8,
			/** Null when the type byte is outside the documented table. */
			mapper: z.enum(GAME_BOY_MAPPERS).nullable(),
			features: z.array(z.enum(GAME_BOY_CARTRIDGE_FEATURES)),
			rom_size_code: uint8,
			/** 32 KiB shifted by the size code (0x00..0x08); null otherwise. */
			declared_rom_bytes: offset.nullable(),
			ram_size_code: uint8,
			/** Null for code 0x01 and codes outside the documented table. */
			declared_ram_bytes: offset.nullable(),
			destination_code: uint8,
			destination: z.enum(["japan", "overseas"]).nullable(),
			old_licensee_code: uint8,
			/** Two characters at 0x144; meaningful when the old code is 0x33. */
			new_licensee_code: z.string().length(2),
			version: uint8,
			header_checksum: checksumSchema(uint8),
			global_checksum: checksumSchema(uint16)
		});
		gameBoyRomEntryMetadataSchema = z.strictObject({
			kind: z.literal("game-boy-rom-entry"),
			role: z.enum(["header", "program"])
		});
		armBranchSchema = z.strictObject({
			/** The little-endian word as stored. */
			instruction: uint32,
			/** File offset the ARM `B` reaches; null when the word is not `B` (always). */
			target_offset: offset.nullable()
		});
		gbaMultibootSchema = z.strictObject({
			ram_entry: armBranchSchema,
			/** Null when the file ends before the field. */
			boot_mode: uint8.nullable(),
			slave_id: uint8.nullable(),
			joybus_entry: armBranchSchema.nullable()
		});
		gbaRomMetadataSchema = z.strictObject({
			kind: z.literal("gba-rom"),
			rom_bytes: offset,
			entry: armBranchSchema,
			nintendo_logo: z.enum(["match", "mismatch"]),
			title_raw_hex: z.string().regex(/^[0-9a-f]{24}$/u),
			title: z.string().max(12),
			game_code: z.string().length(4),
			maker_code: z.string().length(2),
			/** Must be 0x96. */
			fixed_value: uint8,
			unit_code: uint8,
			device_type: uint8,
			software_version: uint8,
			complement_check: checksumSchema(uint8),
			/**
			* `possible` when the file fits the 256 KiB of work RAM a multiboot image
			* loads into and the word at 0xC0 is an ARM `B`. Nothing in the header
			* states which way the image is booted.
			*/
			multiboot_layout: z.enum(["possible", "not-applicable"]),
			multiboot: gbaMultibootSchema.nullable()
		});
		gbaRomEntryMetadataSchema = z.strictObject({
			kind: z.literal("gba-rom-entry"),
			role: z.enum(["header", "program"])
		});
	})))();
}

// dist/domain/formatMetadata/psxExeMetadata.js
var addressRangeSchema, psxExeMetadataSchema, psxExeEntryMetadataSchema;
function init_psxExeMetadata() {
	return (init_psxExeMetadata = __esmMin((() => {
		init_primitives();
		addressRangeSchema = z.strictObject({
			address: uint32,
			size: uint32
		});
		psxExeMetadataSchema = z.strictObject({
			kind: z.literal("psx-exe"),
			file_bytes: offset,
			/** Initial program counter at 0x10. */
			initial_pc: uint32,
			/** Initial global pointer (r28) at 0x14. Zero commonly means unset. */
			initial_gp: uint32,
			/** Where the loader copies the text from file offset 0x800. */
			text: addressRangeSchema,
			/** Data range at 0x20; usually zero because data ships inside the text. */
			data: addressRangeSchema,
			/** Range the loader clears at 0x28. */
			bss: addressRangeSchema,
			/** Stack base at 0x30 and offset at 0x34. */
			stack: z.strictObject({
				base: uint32,
				offset: uint32
			}),
			/** `base + offset` when the base is non-zero; null when the loader keeps its own stack. */
			initial_sp: uint32.nullable(),
			/** Printable ASCII of the marker at 0x4C, up to the first NUL. */
			region_marker: z.string().max(1972),
			/** Named only when the marker is one of the three licensed region strings. */
			region: z.enum([
				"north-america",
				"japan",
				"europe"
			]).nullable(),
			/** `0x800 + text.size`, the length the header declares. */
			declared_file_bytes: offset,
			/** Whether the file length equals {@link declared_file_bytes}. */
			size_agrees: z.boolean()
		});
		psxExeEntryMetadataSchema = z.strictObject({
			kind: z.literal("psx-exe-entry"),
			role: z.enum(["header", "text"]),
			/** RAM address of the member's first byte; null for the header. */
			load_address: uint32.nullable()
		});
	})))();
}

// dist/domain/formatMetadata/macosPkgMetadata.js
var macosPkgChecksumSchema, macosPkgRefusalSchema, macosPkgCpioMemberSchema, CPIO_COMPRESSIONS, reportedCpioCompressions, macosPkgMetadataSchema, macosPkgEntryMetadataSchema;
function init_macosPkgMetadata() {
	return (init_macosPkgMetadata = __esmMin((() => {
		init_primitives();
		macosPkgChecksumSchema = z.strictObject({
			algorithm: z.string(),
			value: z.string()
		});
		macosPkgRefusalSchema = z.strictObject({
			code: z.enum([
				"truncated-header",
				"header-version",
				"toc-past-eof",
				"toc-inflate",
				"toc-xml",
				"heap-out-of-bounds",
				"unsupported-encoding",
				"unsupported-compression",
				"gzip-inflate",
				"cpio-malformed",
				"oversize",
				"extracted-size-mismatch"
			]),
			message: z.string(),
			path: z.string().nullable()
		});
		macosPkgCpioMemberSchema = z.strictObject({
			name: z.string(),
			kind: z.enum([
				"file",
				"directory",
				"symlink",
				"other"
			]),
			mode: uint32,
			uid: uint32,
			gid: uint32,
			size: offset,
			symlink_target: z.string().nullable()
		});
		CPIO_COMPRESSIONS = [
			"gzip-cpio-odc",
			"cpio-odc",
			"pbzx",
			"unsupported"
		];
		reportedCpioCompressions = [
			...CPIO_COMPRESSIONS,
			"unread",
			"absent"
		];
		macosPkgMetadataSchema = z.strictObject({
			kind: z.literal("macos-pkg"),
			xar: z.strictObject({
				magic: z.string(),
				header_size: uint32.nullable(),
				version: uint32.nullable(),
				toc_compressed_length: offset.nullable(),
				toc_uncompressed_length: offset.nullable(),
				checksum_algorithm: z.string().nullable(),
				checksum_algorithm_id: uint32.nullable(),
				heap_offset: offset.nullable(),
				heap_length: offset.nullable()
			}),
			signature: z.strictObject({
				present: z.boolean(),
				toc_signature: z.boolean(),
				toc_x_signature: z.boolean(),
				algorithm: z.string().nullable(),
				certificate_count: uint32,
				certificates: z.array(z.strictObject({
					subject_cn: z.string().nullable(),
					issuer_cn: z.string().nullable()
				})),
				verification: z.literal("not_verified")
			}),
			/**
			* A notarization ticket stapled after the XAR heap; not verified. Evidence
			* written before tickets were recognized omits the field.
			*/
			stapled_ticket: z.strictObject({
				offset,
				length: uint32
			}).nullable().exactOptional(),
			archive_kind: z.enum([
				"product",
				"component",
				"unknown"
			]),
			distribution: z.strictObject({
				title: z.string().nullable(),
				pkg_refs: z.array(z.strictObject({
					id: z.string().nullable(),
					version: z.string().nullable(),
					install_kbytes: uint32.nullable()
				})),
				choices: z.array(z.string()),
				allowed_os_versions: z.array(z.strictObject({
					min: z.string().nullable(),
					max: z.string().nullable()
				})),
				installation_check_script_bytes: uint32.nullable(),
				volume_check_script_bytes: uint32.nullable()
			}).nullable(),
			packages: z.array(z.strictObject({
				path: z.string(),
				identifier: z.string().nullable(),
				version: z.string().nullable(),
				install_location: z.string().nullable(),
				auth: z.string().nullable(),
				postinstall_action: z.string().nullable(),
				bundles: z.array(z.strictObject({
					id: z.string().nullable(),
					path: z.string().nullable(),
					cf_bundle_identifier: z.string().nullable(),
					cf_bundle_version: z.string().nullable(),
					cf_bundle_short_version: z.string().exactOptional()
				})),
				preinstall: z.string().nullable(),
				postinstall: z.string().nullable()
			})),
			scripts: z.strictObject({
				present: z.boolean(),
				compression: z.enum(reportedCpioCompressions),
				preinstall: z.boolean(),
				postinstall: z.boolean(),
				members: z.array(macosPkgCpioMemberSchema)
			}),
			payload: z.strictObject({
				present: z.boolean(),
				compression: z.enum(reportedCpioCompressions),
				members: z.array(macosPkgCpioMemberSchema)
			}),
			bom: z.strictObject({
				present: z.boolean(),
				path: z.string().nullable(),
				size: offset.nullable()
			}),
			refusals: z.array(macosPkgRefusalSchema)
		});
		macosPkgEntryMetadataSchema = z.strictObject({
			kind: z.literal("macos-pkg-entry"),
			role: z.enum([
				"xar-file",
				"scripts-member",
				"payload-member"
			]),
			encoding: z.string().nullable(),
			data_offset: offset.nullable(),
			archived_length: offset.nullable(),
			extracted_size: offset.nullable(),
			archived_checksum: macosPkgChecksumSchema.nullable(),
			extracted_checksum: macosPkgChecksumSchema.nullable(),
			mode: uint32.nullable(),
			uid: uint32.nullable(),
			gid: uint32.nullable(),
			symlink_target: z.string().nullable()
		});
	})))();
}

// dist/domain/formatMetadata/packageAndGameMetadata.js
var godotPckMetadataSchema, godotPckEntryMetadataSchema, unityFsMetadataSchema, unityFsEntryMetadataSchema, wxapkgMetadataSchema, wxapkgEntryMetadataSchema, pyInstallerMetadataSchema, pyInstallerEntryMetadataSchema, dotnetBundleEntryMetadataSchema, nodeSeaMetadataSchema, nodeSeaEntryMetadataSchema, bunHex, bunStandaloneMetadataSchema, bunStandaloneEntryMetadataSchema, denoListingSchema, denoEnvVarSchema, denoStandaloneMetadataSchema, denoStandaloneEntryMetadataSchema, tarMetadataSchema, tarEntryMetadataSchema, switchExtentSchema, switchExecutableMetadataSchema, switchExecutableEntryMetadataSchema, amigaHunkMemorySchema, amigaHunkLimitationSchema, amigaHunkRecordSchema, amigaHunkMetadataSchema, amigaHunkEntryMetadataSchema, megaDriveRawHex, megaDriveTextSchema, megaDriveVectorSchema, megaDriveChecksumSchema, megaDriveAddressRangeSchema, megaDriveExternalRamSchema, megaDriveRomMetadataSchema, megaDriveRomEntryMetadataSchema, N64_BYTE_ORDERS, N64_CIC_IDS, N64_MEDIA_NAMES, N64_DESTINATION_NAMES, n64CrcSchema, n64RomMetadataSchema, n64RomEntryMetadataSchema;
function init_packageAndGameMetadata() {
	return (init_packageAndGameMetadata = __esmMin((() => {
		init_jsonRecord();
		init_jsonValue();
		init_primitives();
		godotPckMetadataSchema = z.strictObject({
			kind: z.literal("godot-pck"),
			format_version: uint32,
			engine_major: uint32,
			engine_minor: uint32,
			engine_patch: uint32,
			pack_start: offset,
			pack_end: offset,
			embedded: z.boolean(),
			pack_flags: uint32,
			file_base: offset,
			directory_start: offset,
			declared_file_count: uint32,
			directory_status: z.enum([
				"available",
				"encrypted",
				"sparse-bundle"
			])
		});
		godotPckEntryMetadataSchema = z.strictObject({
			kind: z.literal("godot-pck-entry"),
			index: uint32,
			source_path: z.string(),
			declared_offset: offset,
			flags: uint32,
			md5_status: z.enum(["declared", "all-zero"])
		});
		unityFsMetadataSchema = z.strictObject({
			kind: z.literal("unityfs"),
			signature: z.string(),
			format_version: uint32,
			player_version: z.string(),
			engine_version: z.string(),
			declared_size: offset,
			flags: uint32,
			blocks_info_compressed_size: uint32,
			blocks_info_uncompressed_size: uint32,
			blocks_info_at_end: z.boolean(),
			data_start: offset.nullable(),
			block_count: uint32.nullable(),
			/** The 16-byte producer hash of the uncompressed block stream, as declared. */
			data_hash: z.string().nullable(),
			directory_status: z.enum([
				"available",
				"encrypted",
				"unsupported-compression",
				"unsupported-layout"
			])
		});
		unityFsEntryMetadataSchema = z.strictObject({
			kind: z.literal("unityfs-entry"),
			index: uint32,
			source_path: z.string(),
			declared_offset: offset,
			flags: uint32
		});
		wxapkgMetadataSchema = z.strictObject({
			kind: z.literal("wxapkg"),
			info: uint32.nullable(),
			index_length: uint32.nullable(),
			data_length: uint32.nullable(),
			file_count: uint32.nullable(),
			directory_status: z.enum(["available", "encrypted"])
		});
		wxapkgEntryMetadataSchema = z.strictObject({
			kind: z.literal("wxapkg-entry"),
			index: uint32,
			source_path: z.string(),
			declared_offset: offset
		});
		pyInstallerMetadataSchema = z.strictObject({
			kind: z.literal("pyinstaller"),
			layout_version: z.enum(["2.0", "2.1"]),
			archive_start: offset,
			archive_size: offset,
			cookie_offset: offset,
			toc_offset: offset,
			toc_size: offset,
			entry_count: offset,
			runtime_option_count: offset,
			external_dependency_count: offset,
			python_version_raw: uint32,
			python_major: uint32.nullable(),
			python_minor: uint32.nullable(),
			python_library: z.string().nullable(),
			encryption_marker_present: z.boolean()
		});
		pyInstallerEntryMetadataSchema = z.strictObject({
			kind: z.literal("pyinstaller-entry"),
			container: z.enum(["carchive", "pyz"]),
			container_name: z.string().nullable(),
			index: offset,
			source_name: z.string(),
			type_code: z.union([z.string().length(1), uint32]),
			relative_offset: offset,
			directory_record_offset: offset.nullable(),
			directory_record_size: offset.nullable(),
			compression_flag: z.union([z.literal(0), z.literal(1)]),
			bytecode_header: z.enum([
				"not-bytecode",
				"unknown",
				"derived"
			]),
			bytecode_magic: z.string().regex(/^[0-9a-f]{8}$/u).nullable(),
			pyz_status: z.enum([
				"not-pyz",
				"decoded",
				"opaque"
			]),
			pyz_sha256: z.string().regex(/^[0-9a-f]{64}$/u).nullable(),
			pyz_python_magic: z.string().regex(/^[0-9a-f]{8}$/u).nullable(),
			pyz_python_version: z.string().nullable(),
			pyz_entry_count: offset.nullable(),
			encryption_source: z.literal("carchive-marker").nullable(),
			dependency_status: z.enum(["unresolved", "invalid-reference"]).exactOptional(),
			dependency_archive: z.string().nullable().exactOptional(),
			dependency_member: z.string().nullable().exactOptional()
		});
		dotnetBundleEntryMetadataSchema = z.strictObject({
			kind: z.literal("dotnet-bundle-entry"),
			major_version: uint32,
			minor_version: uint32,
			file_type: z.number().int().min(0).max(255)
		});
		nodeSeaMetadataSchema = z.strictObject({
			kind: z.literal("node-sea"),
			magic: z.literal(21223968),
			flags: uint32,
			disable_experimental_sea_warning: z.boolean(),
			use_snapshot: z.boolean(),
			use_code_cache: z.boolean(),
			include_assets: z.boolean(),
			include_exec_argv: z.boolean(),
			exec_argv_extension: z.enum([
				"none",
				"env",
				"cli"
			]),
			exec_argv: z.array(z.string()),
			main_code_format: z.enum(["commonjs", "module"]).exactOptional(),
			code_path: z.string(),
			carrier: z.enum([
				"mach-o",
				"elf",
				"pe"
			]),
			blob_offset: offset,
			blob_length: offset,
			fuse_state: z.enum([
				"set",
				"unset",
				"absent",
				"conflicting"
			]),
			fuse_sentinel: z.string().nullable(),
			fuse_contradiction: z.string().nullable()
		});
		nodeSeaEntryMetadataSchema = z.strictObject({
			kind: z.literal("node-sea-entry"),
			role: z.enum([
				"main-script",
				"snapshot",
				"code-cache",
				"asset"
			]),
			source_path: z.string(),
			index: uint32
		});
		bunHex = z.string().regex(/^[0-9a-f]+$/u).nullable();
		bunStandaloneMetadataSchema = z.strictObject({
			kind: z.literal("bun-standalone"),
			layout_revision: z.enum(["bun-1.3.3", "bun-1.3.9"]),
			carrier: z.enum([
				"mach-o-section",
				"pe-section",
				"elf-section",
				"appended-trailer"
			]),
			payload_offset: offset,
			payload_length: offset,
			module_count: uint32,
			entry_point_id: uint32,
			entry_point_source_name: z.string().nullable(),
			entry_point_logical_path: z.string().nullable(),
			compile_exec_argv: z.string().nullable(),
			compile_exec_argv_hex: bunHex,
			flags: uint32
		});
		bunStandaloneEntryMetadataSchema = z.strictObject({
			kind: z.literal("bun-standalone-entry"),
			index: uint32,
			region: z.enum([
				"contents",
				"sourcemap",
				"bytecode",
				"module-info"
			]),
			source_name: z.string().nullable(),
			source_name_hex: bunHex,
			encoding: uint32,
			encoding_name: z.enum([
				"binary",
				"latin1",
				"utf8",
				"utf16"
			]).nullable(),
			loader: uint32,
			loader_name: z.string().nullable(),
			module_format: uint32,
			module_format_name: z.enum([
				"none",
				"esm",
				"cjs"
			]).nullable(),
			side: uint32,
			side_name: z.enum(["server", "client"]).nullable(),
			entry_point: z.boolean(),
			sourcemap_bytes: offset,
			bytecode_bytes: offset,
			module_info_bytes: offset,
			bytecode_origin: z.string().nullable(),
			bytecode_origin_hex: bunHex
		});
		denoListingSchema = z.enum(["listed", "unsupported"]);
		denoEnvVarSchema = z.strictObject({
			name: z.string(),
			value: z.string(),
			value_byte_length: offset
		});
		denoStandaloneMetadataSchema = z.strictObject({
			kind: z.literal("deno-standalone"),
			carrier: z.enum([
				"mach-o",
				"elf",
				"pe"
			]),
			embedding: z.enum([
				"mach-o-section",
				"mach-o-intel-trailer",
				"elf-note",
				"pe-resource"
			]),
			section_offset: offset,
			section_length: offset,
			entrypoint_key: z.string(),
			argv: z.array(z.string()).nullable(),
			v8_flags: z.array(z.string()).nullable(),
			permissions: jsonRecordSchema(jsonValueSchema).nullable(),
			unstable_config: jsonRecordSchema(jsonValueSchema).nullable(),
			app_name: z.string().nullable(),
			self_extracting: z.string().nullable(),
			npm_snapshot_byte_length: offset,
			env_var_count: uint32.nullable(),
			env_vars: z.array(denoEnvVarSchema).nullable(),
			ca_data: z.array(z.number().int().min(0).max(255)).nullable(),
			ca_data_byte_length: offset.nullable(),
			specifier_count: uint32,
			specifier_byte_length: offset,
			specifier_listing: denoListingSchema,
			redirect_count: uint32,
			redirect_byte_length: offset,
			redirect_listing: denoListingSchema,
			remote_module_count: uint32,
			remote_module_byte_length: offset,
			remote_module_listing: denoListingSchema,
			vfs_header_byte_length: offset,
			vfs_file_data_byte_length: offset,
			vfs_listing: denoListingSchema,
			vfs_case_sensitivity: z.enum(["sensitive", "insensitive"]).nullable()
		});
		denoStandaloneEntryMetadataSchema = z.strictObject({
			kind: z.literal("deno-standalone-entry"),
			role: z.enum([
				"vfs-file",
				"vfs-transpiled",
				"vfs-cjs-export-analysis",
				"vfs-source-map",
				"vfs-symlink",
				"remote-module",
				"remote-transpiled",
				"remote-source-map",
				"remote-cjs-export-analysis"
			]),
			index: uint32,
			source_path: z.string().nullable(),
			entry_point: z.boolean(),
			executable: z.boolean(),
			is_valid_utf8: z.boolean().nullable(),
			symlink_dest_parts: z.array(z.string()).nullable(),
			media_type: z.number().int().min(0).max(255).nullable(),
			media_type_name: z.string().nullable()
		});
		tarMetadataSchema = z.strictObject({
			kind: z.literal("tar"),
			/** `gzip` when the tar stream is the RFC 1952 decompression of the file. */
			compression: z.enum(["none", "gzip"]),
			/** Header dialects seen, from each header's magic: POSIX ustar or GNU. */
			dialects: z.array(z.enum(["gnu", "ustar"])),
			pax_headers: offset,
			member_count: offset,
			/** Bytes of the tar stream examined; for gzip, the decompressed bytes. */
			tar_stream_bytes: offset,
			/**
			* `end-marker`: a zero block ended the archive. `eof`: the stream ended at a
			* header boundary without one. `malformed` and `truncated` stopped the walk.
			*/
			end_state: z.enum([
				"end-marker",
				"eof",
				"malformed",
				"truncated"
			]),
			/** Tar-stream offset of the end marker or of the failure. */
			end_offset: offset,
			trailing_nonzero_bytes: offset
		});
		tarEntryMetadataSchema = z.strictObject({
			kind: z.literal("tar-entry"),
			/** Tar-stream offsets; for gzip, offsets in the decompressed stream. */
			header_offset: offset,
			data_offset: offset,
			typeflag: z.string().length(1),
			/** Permission bits, including set-ID and sticky bits. */
			mode: z.int().min(0).max(4095),
			uid: offset.nullable(),
			gid: offset.nullable(),
			/** Seconds since the epoch, negative before 1970; null past a safe integer. */
			mtime: z.int().nullable(),
			uname: z.string().nullable(),
			gname: z.string().nullable(),
			link_name: z.string().nullable()
		});
		switchExtentSchema = z.strictObject({
			offset: uint32,
			size: uint32
		});
		switchExecutableMetadataSchema = z.strictObject({
			kind: z.literal("switch-executable"),
			format: z.enum(["nso", "nro"]),
			version: uint32,
			flags: uint32,
			/** NSO flag bits outside compression and hash checks; 0 for NRO. */
			unknown_flags: uint32,
			/** Build id that pairs the module with crash logs and patches. */
			module_id: z.string().regex(/^[0-9a-f]{64}$/u),
			bss_size: uint32,
			/**
			* MOD0 header offset, when it could be read: for NSO relative to the start
			* of text (read at text+4); for NRO the header's file-relative field at 0x4.
			*/
			mod0_offset: uint32.nullable(),
			/** NRO: whether `MOD0` is at that file offset; null for NSO or when unread. */
			mod0_present: z.boolean().nullable(),
			embedded: switchExtentSchema,
			dynstr: switchExtentSchema,
			dynsym: switchExtentSchema,
			/** NRO declared image size; null for NSO. */
			image_size: uint32.nullable(),
			asset_section: z.strictObject({
				offset,
				version: uint32
			}).nullable()
		});
		switchExecutableEntryMetadataSchema = z.strictObject({
			kind: z.literal("switch-executable-entry"),
			role: z.enum([
				"text",
				"rodata",
				"data",
				"icon",
				"nacp",
				"romfs"
			]),
			file_offset: offset,
			/** Load offset of a segment; null for assets. */
			memory_offset: offset.nullable(),
			/** Bytes stored in the file; differs from the entry size when compressed. */
			file_size: offset,
			compressed: z.boolean(),
			/** Declared SHA-256 of the loaded segment (NSO only). */
			declared_sha256: sha256Hex.nullable(),
			/** SHA-256 REA computed over the loaded segment, when it was read. */
			observed_sha256: sha256Hex.nullable(),
			/**
			* `match`/`mismatch`: the header asked for a hash check and REA compared.
			* `not-checked`: the header does not request a check. `unavailable`: the
			* segment could not be read or decompressed within budget.
			*/
			hash_status: z.enum([
				"match",
				"mismatch",
				"not-checked",
				"unavailable"
			])
		});
		amigaHunkMemorySchema = z.enum([
			"any",
			"chip",
			"fast",
			"extended"
		]);
		amigaHunkLimitationSchema = z.strictObject({
			kind: z.enum([
				"unknown-block",
				"truncated",
				"missing-end",
				"size-mismatch",
				"relocation-target",
				"relocation-offset",
				"trailing-bytes",
				"header",
				"missing-body"
			]),
			offset,
			detail: z.string()
		});
		amigaHunkRecordSchema = z.strictObject({
			index: uint32,
			/** Object-file unit index; hunk numbers restart in each unit. Null in a load file. */
			unit: uint32.nullable(),
			type: z.enum([
				"code",
				"data",
				"bss"
			]).nullable(),
			memory: amigaHunkMemorySchema,
			/**
			* Raw memory-flags longword when `memory` is `extended`; otherwise null.
			* Also null when an `extended` row's flags longword is truncated.
			*/
			extended_flags: uint32.nullable(),
			/**
			* Allocation in longwords. Null when an object-file hunk's size word was
			* not read; zero only for a hunk read as empty.
			*/
			declared_longwords: uint32.nullable(),
			stored_longwords: uint32.nullable(),
			stored_bytes: offset.nullable(),
			file_offset: offset.nullable(),
			name: z.string().nullable(),
			relocations: z.array(z.strictObject({
				kind: z.enum([
					"reloc32",
					"reloc32short",
					"drel32"
				]),
				target_hunk: uint32,
				count: uint32
			})),
			symbols: z.array(z.strictObject({
				name: z.string(),
				offset: uint32
			})),
			debug: z.boolean(),
			debug_longwords: uint32
		});
		amigaHunkMetadataSchema = z.strictObject({
			kind: z.literal("amiga-hunk"),
			file_kind: z.enum(["load", "object"]),
			resident_libraries: z.array(z.string()),
			table_size: uint32.nullable(),
			first_hunk: uint32.nullable(),
			last_hunk: uint32.nullable(),
			hunks: z.array(amigaHunkRecordSchema),
			units: z.array(z.strictObject({
				index: uint32,
				name: z.string(),
				offset
			})),
			limitations: z.array(amigaHunkLimitationSchema)
		});
		amigaHunkEntryMetadataSchema = z.strictObject({
			kind: z.literal("amiga-hunk-entry"),
			hunk: uint32,
			role: z.enum(["code", "data"]),
			memory: amigaHunkMemorySchema,
			/** Raw flags longword when memory is extended; otherwise null. */
			extended_flags: uint32.nullable(),
			declared_bytes: offset,
			stored_bytes: offset
		});
		megaDriveRawHex = z.string().regex(/^(?:[0-9a-f]{2})+$/u);
		megaDriveTextSchema = z.strictObject({
			text: z.string(),
			raw_hex: megaDriveRawHex
		});
		megaDriveVectorSchema = z.strictObject({
			index: uint8,
			/** 68000 exception name. Unassigned slots are `reserved`. */
			name: z.string(),
			value: uint32
		});
		megaDriveChecksumSchema = z.strictObject({
			/** Big-endian word at header offset 0x18E. */
			declared: uint16,
			/** Word sum from image offset 0x200 through the declared ROM end. */
			computed: uint16,
			matches: z.boolean(),
			/** Bytes that were both inside the declared window and inside the image. */
			summed_bytes: offset
		});
		megaDriveAddressRangeSchema = z.strictObject({
			start: uint32,
			end: uint32,
			bus_start: uint32,
			bus_end: uint32
		});
		megaDriveExternalRamSchema = z.strictObject({
			present: z.boolean(),
			raw_hex: megaDriveRawHex,
			/** Type byte at 0x1B2 when the marker is present. */
			type: uint8.nullable(),
			battery_backed: z.boolean().nullable(),
			access: z.enum([
				"word",
				"byte-even",
				"byte-odd"
			]).nullable(),
			start: uint32.nullable(),
			end: uint32.nullable()
		});
		megaDriveRomMetadataSchema = z.strictObject({
			kind: z.literal("mega-drive-rom"),
			/** `plain` is a linear image. `smd` is a de-interleaved copier dump. */
			layout: z.enum(["plain", "smd"]),
			/**
			* `32x` and `sega-cd` name the system string only. Their extra structures
			* are not decoded.
			*/
			system_kind: z.enum([
				"mega-drive",
				"genesis",
				"32x",
				"sega-cd",
				"other"
			]),
			system: megaDriveTextSchema,
			copyright: megaDriveTextSchema,
			domestic_title: megaDriveTextSchema,
			overseas_title: megaDriveTextSchema,
			/** Twelve bytes at 0x180. */
			serial: megaDriveTextSchema,
			/** Two bytes at 0x18C. */
			revision: megaDriveTextSchema,
			device_support: megaDriveTextSchema,
			/** Known device letters, in header order, with spaces skipped. */
			devices: z.array(z.string().regex(/^[046BCFJKLMPRSTV]$/u)),
			/** Non-space characters outside the known device set. */
			unknown_device_characters: z.string(),
			region: megaDriveTextSchema,
			region_characters: z.array(z.string().length(1)).max(16),
			/**
			* `letters` is the classic J/U/E/A/B set. `hex` is one hex digit and sets
			* `region_mask`. `ambiguous` is a single `A`, `B` or `E`, which is both a
			* letter and a hex digit: `region_characters` and `region_mask` hold both
			* readings. `empty` is only padding. Anything else is `other`.
			*/
			region_style: z.enum([
				"letters",
				"hex",
				"ambiguous",
				"empty",
				"other"
			]),
			region_mask: uint8.nullable(),
			modem: megaDriveTextSchema,
			memo: megaDriveTextSchema,
			/** Vector 0, initial supervisor stack pointer. */
			initial_ssp: uint32,
			/** Vector 1, reset program counter, as stored. */
			reset_pc: uint32,
			/** The 24-bit address the 68000 fetches the first instruction from. */
			reset_pc_bus: uint32,
			vectors: z.array(megaDriveVectorSchema).length(64),
			checksum: megaDriveChecksumSchema,
			rom: megaDriveAddressRangeSchema,
			ram: megaDriveAddressRangeSchema,
			external_ram: megaDriveExternalRamSchema,
			/** Byte length of the linear image, after SMD de-interleave. */
			image_bytes: offset,
			/** SMD block count; null for a plain image. */
			smd_blocks: uint16.nullable()
		});
		megaDriveRomEntryMetadataSchema = z.strictObject({
			kind: z.literal("mega-drive-rom-entry"),
			role: z.enum([
				"vectors",
				"header",
				"program"
			]),
			/** Offset in the linear image. For SMD this is not a file offset. */
			image_offset: offset
		});
		N64_BYTE_ORDERS = [
			"z64",
			"v64",
			"n64"
		];
		N64_CIC_IDS = [
			"6101",
			"6102/7101",
			"6103/7103",
			"6105/7105",
			"6106/7106",
			"unknown"
		];
		N64_MEDIA_NAMES = [
			"cartridge",
			"64dd",
			"expandable-cartridge",
			"expandable-64dd",
			"aleck64"
		];
		N64_DESTINATION_NAMES = [
			"Asia",
			"Brazil",
			"China",
			"Germany",
			"North America",
			"France",
			"Gateway 64 NTSC",
			"Netherlands",
			"Italy",
			"Japan",
			"Korea",
			"Gateway 64 PAL",
			"Canada",
			"Europe",
			"Spain",
			"Australia",
			"Scandinavia",
			"Beta"
		];
		n64CrcSchema = z.strictObject({
			status: z.enum([
				"match",
				"mismatch",
				"not-checked"
			]),
			declared_crc1: uint32,
			declared_crc2: uint32,
			computed_crc1: uint32.nullable(),
			computed_crc2: uint32.nullable()
		});
		n64RomMetadataSchema = z.strictObject({
			kind: z.literal("n64-rom"),
			source_order: z.enum(N64_BYTE_ORDERS),
			rom_bytes: offset,
			/** First header word. A normalized image carries 0x80371240. */
			pi_dom1_config: uint32,
			clock_rate: uint32,
			boot_address: uint32,
			/** Raw word at 0x0C. REA does not map it to a libultra version name. */
			libultra_release: uint32,
			crc: n64CrcSchema,
			/** IEEE CRC32 of IPL3 (0x40..0x1000); null when those bytes are absent. */
			ipl3_crc32: uint32.nullable(),
			cic: z.enum(N64_CIC_IDS),
			title_raw_hex: z.string().regex(/^[0-9a-f]{40}$/u),
			title_ascii: z.string().length(20),
			media_byte: uint8,
			media_name: z.enum(N64_MEDIA_NAMES).nullable(),
			cartridge_id: z.string().length(2),
			cartridge_id_hex: z.string().regex(/^[0-9a-f]{4}$/u),
			destination_byte: uint8,
			destination_code: z.string().length(1),
			destination_name: z.enum(N64_DESTINATION_NAMES).nullable(),
			version: uint8
		});
		n64RomEntryMetadataSchema = z.strictObject({
			kind: z.literal("n64-rom-entry"),
			role: z.enum([
				"header",
				"ipl3",
				"program"
			]),
			source_order: z.enum(N64_BYTE_ORDERS),
			/** True when the served bytes were swapped out of v64 or n64 order. */
			decoded: z.boolean()
		});
	})))();
}

// dist/domain/formatMetadata/firmwareMetadata.js
var uf2MetadataSchema, uf2RegionMetadataSchema, dfuSeMetadataSchema, dfuSeElementMetadataSchema, hexRecordsMetadataSchema, hexRecordRegionMetadataSchema, fitMetadataSchema, fitImageMetadataSchema, espChipFactsSchema, espAppDescriptorSchema, espBootloaderDescriptorSchema, espImageChecksumSchema, espImageMetadataSchema, esp8266ImageMetadataSchema, espImageSegmentMetadataSchema, espImageSignatureBlockMetadataSchema, espFlashPartitionMetadataSchema, espFlashImageFactsSchema, espOtaRecordSchema, espFlashImageMetadataSchema, uImageMetadataSchema, uImageEntryMetadataSchema, ubiVolumeFacts, ubiImageMetadataSchema, ubiVolumeMetadataSchema, bfltMetadataSchema, bfltSegmentMetadataSchema, qualcommMbnRangeSchema, qualcommMbnMetadataSchema, image4Decimal, image4UnsignedDecimal, image4DigestHex, image4PropertySchema, image4ObjectSchema, image4PayloadSchema, image4ManifestSchema, image4RestoreSchema, image4MetadataSchema, image4EntryMetadataSchema, mcubootDigestHex, mcubootMetadataSchema, mcubootEntryMetadataSchema, romfsMetadataSchema, romfsEntryMetadataSchema;
function init_firmwareMetadata() {
	return (init_firmwareMetadata = __esmMin((() => {
		init_image4();
		init_coverage();
		init_mcuboot();
		init_qualcommMbnImage();
		init_primitives();
		uf2MetadataSchema = z.strictObject({
			kind: z.literal("uf2"),
			block_count: offset,
			trailing_bytes: offset,
			invalid_block_count: offset,
			flash_block_count: offset,
			not_main_flash_block_count: offset,
			file_container_block_count: offset,
			md5_block_count: offset,
			extension_tag_block_count: offset,
			family_count: offset,
			/** The registry revision REA's region `family_name` values come from. */
			family_name_registry: z.string(),
			numbering_group_count: offset,
			missing_block_count: offset,
			ambiguous_numbering_group_count: offset,
			repeated_block_count: offset,
			out_of_order_block_count: offset,
			block_number_out_of_range_count: offset,
			region_count: offset,
			data_bytes: offset,
			duplicate_bytes: offset
		});
		uf2RegionMetadataSchema = z.strictObject({
			kind: z.literal("uf2-region"),
			family_id: uint32.nullable(),
			/** REA's label for `family_id`, from `family_name_registry`; not file content. */
			family_name: z.string().nullable(),
			start_address: uint32,
			end_address: uint32,
			length: offset,
			block_count: offset,
			first_file_block: offset,
			last_file_block: offset
		});
		dfuSeMetadataSchema = z.strictObject({
			kind: z.literal("dfuse"),
			image_size: uint32,
			target_count: uint32,
			element_count: offset,
			empty_element_count: offset,
			overlapping_element_count: offset,
			data_bytes: offset,
			device_version: uint32,
			product_id: uint32,
			vendor_id: uint32,
			suffix_crc: uint32,
			computed_crc: uint32
		});
		dfuSeElementMetadataSchema = z.strictObject({
			kind: z.literal("dfuse-element"),
			target_index: uint32,
			alternate_setting: uint32,
			target_name: z.string().nullable(),
			element_index: uint32,
			start_address: uint32,
			end_address: uint32,
			length: offset
		});
		hexRecordsMetadataSchema = z.strictObject({
			kind: z.literal("hex-records"),
			encoding: z.enum(["intel-hex", "srec"]),
			variant: z.enum([
				"I8HEX",
				"I16HEX",
				"I32HEX",
				"S19",
				"S28",
				"S37",
				"mixed"
			]).nullable(),
			line_count: offset,
			record_count: offset,
			data_record_count: offset,
			data_bytes: offset,
			duplicate_bytes: offset,
			region_count: offset,
			lowest_address: uint32.nullable(),
			highest_address: uint32.nullable(),
			termination: z.enum(["present", "absent"]),
			start_address: uint32.nullable(),
			start_address_record: z.enum([
				"05",
				"S7",
				"S8",
				"S9"
			]).nullable(),
			start_segment_cs: uint32.nullable(),
			start_segment_ip: uint32.nullable(),
			header_hex: z.string().regex(/^(?:[0-9a-f]{2}){0,252}$/u).nullable(),
			header_text: z.string().nullable(),
			declared_data_record_count: uint32.nullable()
		});
		hexRecordRegionMetadataSchema = z.strictObject({
			kind: z.literal("hex-record-region"),
			start_address: uint32,
			end_address: uint32,
			length: offset,
			record_count: offset,
			first_line: offset,
			last_line: offset
		});
		fitMetadataSchema = z.strictObject({
			kind: z.literal("fit"),
			fdt_version: uint32,
			fdt_totalsize: offset,
			external_data_base: offset,
			description: z.string().nullable(),
			timestamp: uint32.nullable(),
			address_cells: uint32.nullable(),
			default_configuration: z.string().nullable(),
			configurations: z.array(z.strictObject({
				name: z.string(),
				description: z.string().nullable(),
				kernel: z.array(z.string()),
				firmware: z.array(z.string()),
				fdt: z.array(z.string()),
				ramdisk: z.array(z.string()),
				loadables: z.array(z.string()),
				signature_count: uint32,
				signatures_unreadable: uint32,
				unresolved_reference_count: uint32,
				signature_algorithms: z.array(z.string())
			}))
		});
		fitImageMetadataSchema = z.strictObject({
			kind: z.literal("fit-image"),
			index: uint32,
			name: z.string(),
			description: z.string().nullable(),
			type: z.string().nullable(),
			arch: z.string().nullable(),
			os: z.string().nullable(),
			compression: z.string().nullable(),
			load: z.string().nullable(),
			entry: z.string().nullable(),
			data_source: z.enum([
				"embedded",
				"data-offset",
				"data-position"
			]),
			declared_offset: uint32.nullable(),
			image_data: z.string().nullable(),
			/** Presence is independent of whether the declared algorithm is readable. */
			cipher_present: z.boolean(),
			cipher_algo: z.string().nullable(),
			unreadable_fields: z.array(z.enum([
				"description",
				"type",
				"arch",
				"os",
				"compression",
				"load",
				"entry",
				"cipher_algo"
			])),
			hash_algorithms: z.array(z.string()),
			hashes_verified: uint32,
			hashes_unverified: uint32,
			signature_count: uint32,
			signatures_unreadable: uint32,
			signature_algorithms: z.array(z.string())
		});
		espChipFactsSchema = z.strictObject({
			target: z.string(),
			isa: z.enum(["xtensa", "riscv"]),
			source: z.string()
		});
		espAppDescriptorSchema = z.strictObject({
			kind: z.literal("app"),
			offset,
			/** Descriptor bytes the file holds, at most the 256 of `esp_app_desc_t`. */
			observed_length: z.int().min(4).max(256),
			secure_version: uint32.nullable(),
			version: z.string().nullable(),
			project_name: z.string().nullable(),
			time: z.string().nullable(),
			date: z.string().nullable(),
			idf_ver: z.string().nullable(),
			app_elf_sha256: sha256Hex.nullable(),
			min_efuse_blk_rev_full: uint16.nullable(),
			max_efuse_blk_rev_full: uint16.nullable(),
			/**
			* ESP-IDF's value: the MMU page size as a base-2 logarithm (16 is 64 KiB);
			* 0 in images built before ESP-IDF v5.4.
			*/
			mmu_page_size: uint8.nullable(),
			/**
			* The byte ESP-IDF v6.1 names `spi_flash_mode`, as stored; REA does not
			* interpret it. Releases that reserve this byte leave it zero.
			*/
			spi_flash_mode: uint8.nullable()
		});
		espBootloaderDescriptorSchema = z.strictObject({
			kind: z.literal("bootloader"),
			offset,
			secure_version: uint8,
			version: uint32,
			idf_ver: z.string().nullable(),
			date_time: z.string().nullable()
		});
		espImageChecksumSchema = () => z.strictObject({
			offset: offset.nullable(),
			stored: uint8.nullable(),
			computed: uint8.nullable(),
			status: z.enum([
				"valid",
				"invalid",
				"unavailable"
			])
		});
		espImageMetadataSchema = z.strictObject({
			kind: z.literal("esp-image"),
			/** `esp_image_header_t` fields, as ESP-IDF names them. */
			header: z.strictObject({
				segment_count: uint8,
				spi_mode: uint8,
				spi_speed: uint8,
				spi_size: uint8,
				entry_addr: uint32,
				wp_pin: uint8,
				spi_pin_drv: z.string().regex(/^[0-9a-f]{6}$/u),
				chip_id: uint16,
				min_chip_rev: uint8,
				min_chip_rev_full: uint16,
				max_chip_rev_full: uint16,
				reserved: z.string().regex(/^[0-9a-f]{8}$/u),
				hash_appended: z.boolean()
			}),
			/** Derived from `chip_id` through the cited table; null for unknown IDs. */
			chip: espChipFactsSchema.nullable(),
			checksum: espImageChecksumSchema(),
			/** The SHA-256 the header's `hash_appended` adds after the checksum. */
			appended_sha256: z.strictObject({
				offset: offset.nullable(),
				stored: sha256Hex.nullable(),
				computed: sha256Hex.nullable(),
				status: z.enum([
					"valid",
					"invalid",
					"unavailable",
					"not-appended"
				])
			}),
			/** End of the checksum block and any digest; null when truncated before it. */
			image_end: offset.nullable(),
			signature_sector_offset: offset.nullable(),
			/** Bytes after the image that no padding, signature or erased flash describes. */
			undescribed_trailing: z.array(byteRange),
			/** Its kind classifies the image as an app or a bootloader. */
			descriptor: z.discriminatedUnion("kind", [espAppDescriptorSchema, espBootloaderDescriptorSchema]).nullable(),
			/**
			* Set when the file is a flash dump read from a later flash address: this
			* image is not an app, its chip's ROM loads the bootloader from
			* `flash_offset`, and a partition table sits at `table_file_offset`, where
			* that origin puts the default `0x8000`. Reopen the file as
			* `esp-flash-image` with that `flash_offset`. Null otherwise, and in the
			* nested facts of a flash layout.
			*/
			flash_dump: z.strictObject({
				flash_offset: uint32,
				table_file_offset: offset
			}).nullable()
		});
		esp8266ImageMetadataSchema = z.strictObject({
			kind: z.literal("esp8266-image"),
			/**
			* The common header with `esp_image_header_t` field names. ESP8266 codes
			* `spi_size` differently from ESP32-family chips (esptool `FLASH_SIZES`).
			*/
			header: z.strictObject({
				segment_count: uint8,
				spi_mode: uint8,
				spi_speed: uint8,
				spi_size: uint8,
				entry_addr: uint32
			}),
			checksum: espImageChecksumSchema(),
			/** End of the checksum block; null when truncated before it. */
			image_end: offset.nullable(),
			/** Bytes after the image that no padding or erased flash describes. */
			undescribed_trailing: z.array(byteRange)
		});
		espImageSegmentMetadataSchema = z.strictObject({
			kind: z.literal("esp-image-segment"),
			index: uint8,
			load_addr: uint32,
			data_len: uint32,
			header_offset: offset,
			/**
			* ESP-IDF's cold-boot `should_map` and `should_load`; derived. Always
			* unknown in an ESP8266 image, whose loaders those rules do not describe.
			*/
			classification: z.enum([
				"mapped",
				"loaded",
				"not-loaded",
				"unknown"
			])
		});
		espImageSignatureBlockMetadataSchema = z.strictObject({
			kind: z.literal("esp-image-signature-block"),
			/** Slot in the signature sector, 0 to 2. */
			index: uint8,
			version: uint8,
			scheme: z.enum(["rsa", "ecdsa"]).nullable(),
			/** Third block byte for ECDSA: 0 selects SHA-256, 1 SHA-384. */
			sha_version: uint8.nullable(),
			curve_id: uint8.nullable(),
			digest_algorithm: z.enum(["sha256", "sha384"]).nullable(),
			image_digest: z.string().regex(/^(?:[0-9a-f]{64}|[0-9a-f]{96})$/u).nullable(),
			/** Whether `image_digest` equals the digest of the bytes before the sector. */
			image_digest_matches: z.boolean().nullable(),
			/** SHA-256 of the block's public key, the value eFuse key digests hold. */
			public_key_sha256: sha256Hex.nullable(),
			/** REA checks no key, signature or eFuse. */
			signature_status: z.literal("unverified")
		});
		espFlashPartitionMetadataSchema = z.strictObject({
			kind: z.literal("esp-flash-partition"),
			/** Position among the table's partition entries. */
			index: uint8,
			/** The label up to its first NUL; null when it is not UTF-8. */
			label: z.string().nullable(),
			/** The label's bytes up to its first NUL in hex, when it is not UTF-8. */
			label_hex: z.string().regex(/^(?:[0-9a-f]{2}){1,16}$/u).nullable(),
			type: uint8,
			subtype: uint8,
			/** `gen_esp32part.py` names; null for values it does not name. */
			type_name: z.string().nullable(),
			subtype_name: z.string().nullable(),
			flash_address: uint32,
			size: uint32,
			encrypted: z.boolean(),
			readonly: z.boolean(),
			/** Flag bits other than `encrypted` and `readonly`, which ESP-IDF ignores. */
			unknown_flags: uint32,
			/**
			* Observed in the bytes the dump holds, from the partition's start: the
			* first byte that is not 0xFF and just past the last, null when every byte
			* is erased, and how many bytes are not 0xFF. All null for a partition the
			* dump holds none of.
			*/
			written_offset: uint32.nullable(),
			written_end: uint32.nullable(),
			written_bytes: uint32.nullable()
		});
		espFlashImageFactsSchema = z.strictObject({
			/** An ESP image, erased flash, or bytes that are not one, such as ciphertext. */
			status: z.enum([
				"esp-image",
				"erased",
				"unrecognized"
			]),
			image: espImageMetadataSchema.nullable(),
			segments: z.array(espImageSegmentMetadataSchema),
			signature_blocks: z.array(espImageSignatureBlockMetadataSchema),
			coverage: completeOrUnknownCoverageSchema.nullable(),
			limitations: z.array(z.string())
		});
		espOtaRecordSchema = z.strictObject({
			index: z.union([z.literal(0), z.literal(1)]),
			ota_seq: uint32,
			seq_label: z.string().regex(/^[0-9a-f]{40}$/u),
			ota_state: uint32,
			state_name: z.enum([
				"new",
				"pending-verify",
				"valid",
				"invalid",
				"aborted",
				"undefined"
			]).nullable(),
			crc: uint32,
			/** CRC-32 of `ota_seq` seeded with 0xFFFFFFFF, as the bootloader checks it. */
			crc_matches: z.boolean(),
			/** A set sequence, usable state, and matching CRC. */
			valid: z.boolean()
		});
		espFlashImageMetadataSchema = z.strictObject({
			kind: z.literal("esp-flash-image"),
			/** Flash address of the file's first byte: 0 unless the caller gave one. */
			flash_offset: z.strictObject({
				value: uint32,
				source: z.enum(["default", "caller"])
			}),
			/** From the bootloader's `chip_id`; null without a located bootloader. */
			chip: espChipFactsSchema.nullable(),
			/**
			* The image at its chip's ROM offset, through the partition table; `path`
			* is its entry.
			*/
			bootloader: z.strictObject({
				path: z.string(),
				flash_address: uint32,
				region_size: offset,
				facts: espFlashImageFactsSchema
			}).nullable(),
			partition_table: z.strictObject({
				flash_address: uint32,
				/** 0x8000, the caller's offset, or a scan for a verified MD5 (derived). */
				method: z.enum([
					"default",
					"caller",
					"scan"
				]),
				partition_count: uint8,
				md5: z.strictObject({
					status: z.enum([
						"valid",
						"invalid",
						"absent"
					]),
					stored: z.string().regex(/^[0-9a-f]{32}$/u).nullable(),
					computed: z.string().regex(/^[0-9a-f]{32}$/u).nullable(),
					/**
					* Partition entries after the MD5 record, outside its digest. New
					* inventories emit 0 when the record is absent or every partition
					* entry precedes it. Omission is Evidence saved before this field
					* and leaves the count unknown.
					*/
					entries_after_checksum: uint8.exactOptional()
				})
			}),
			/**
			* Declared partitions that begin before the dump's first byte, which have
			* no entry. A partition past the dump's end is an entry with no bytes.
			*/
			partitions_outside_dump: z.array(espFlashPartitionMetadataSchema),
			/** ESP image facts for each app partition the dump holds, by its entry. */
			apps: z.array(z.strictObject({
				path: z.string(),
				partition_index: uint8,
				facts: espFlashImageFactsSchema
			})),
			/** The otadata partition the bootloader uses: the last one declared. */
			otadata: z.strictObject({
				partition_index: uint8,
				/** The records the dump holds, at most one per sector. */
				records: z.array(espOtaRecordSchema).max(2)
			}).nullable(),
			/**
			* The app the bootloader would select, derived for every table under the
			* stated assumptions. `basis` names the branch: `otadata`,
			* `factory-fallback` and `ota_0-fallback` from the otadata records,
			* `no-otadata` for a table without otadata (the factory index), `none`
			* for the bootloader's INVALID_INDEX, after which it resets, and
			* `unknown` when the dump lacks a record the bootloader reads.
			* `partition_index` is null when the table declares no partition for the
			* selected slot or fallback.
			*/
			boot_selection: z.strictObject({
				basis: z.enum([
					"otadata",
					"factory-fallback",
					"ota_0-fallback",
					"no-otadata",
					"none",
					"unknown"
				]),
				/** The record the bootloader reads as active, with the higher valid sequence. */
				active_record: z.union([z.literal(0), z.literal(1)]).nullable(),
				/** OTA slot computed as (ota_seq - 1) % ota_app_count. */
				slot: uint8.nullable(),
				partition_index: uint8.nullable(),
				/** What the derivation leaves out, empty when nothing is selected. */
				assumptions: z.array(z.string()),
				/** Rollback, anti-rollback and load fallback decide it at boot. */
				running_partition: z.literal("unknown")
			}),
			/**
			* Ranges outside every described region, each from a byte that is not
			* erased flash to the end of its gap.
			*/
			undescribed: z.array(byteRange)
		});
		uImageMetadataSchema = z.strictObject({
			kind: z.literal("uimage"),
			magic: z.literal(654645590),
			timestamp: uint32,
			timestamp_iso: z.string(),
			payload_size: uint32,
			load_address: uint32,
			entry_point: uint32,
			header_crc32: uint32,
			data_crc32: uint32,
			crc_verified: z.boolean(),
			os: z.number().int().min(0).max(255),
			os_name: z.string(),
			arch: z.number().int().min(0).max(255),
			arch_name: z.string(),
			type: z.number().int().min(0).max(255),
			type_name: z.string(),
			compression: z.number().int().min(0).max(255),
			compression_name: z.string(),
			name: z.string().nullable(),
			name_bytes_hex: z.string().regex(/^[0-9a-f]{64}$/u),
			sub_image_count: uint32
		});
		uImageEntryMetadataSchema = z.strictObject({
			kind: z.literal("uimage-entry"),
			role: z.enum(["payload", "sub-image"]),
			index: uint32
		});
		ubiVolumeFacts = {
			id: z.number().int().min(0).max(127),
			name: z.string(),
			/** The stored name bytes when UTF-8 decoding replaced invalid sequences. */
			name_bytes_hex: z.string().regex(/^(?:[0-9a-f]{2}){1,127}$/u).nullable(),
			type: z.enum(["dynamic", "static"]),
			reserved_pebs: uint32,
			alignment: uint32,
			data_pad: uint32,
			update_marker: z.boolean(),
			flags: z.number().int().min(0).max(255),
			autoresize: z.boolean(),
			usable_leb_size: uint32,
			used_ebs: uint32.nullable(),
			mapped_leb_count: uint32,
			stale_leb_copy_count: uint32,
			missing_leb_count: uint32,
			first_missing_leb: uint32.nullable(),
			data_bytes: offset.nullable(),
			extractable: z.boolean()
		};
		ubiImageMetadataSchema = z.strictObject({
			kind: z.literal("ubi-image"),
			magic: z.literal("UBI#"),
			version: z.literal(1),
			peb_size: offset,
			leb_size: offset,
			vid_header_offset: uint32,
			data_offset: uint32,
			image_seq: uint32,
			peb_count: uint32,
			mapped_peb_count: uint32,
			free_peb_count: uint32,
			erased_peb_count: uint32,
			corrupt_peb_count: uint32,
			layout_peb_count: uint32,
			stale_leb_copy_count: uint32,
			ignored_leb_count: uint32,
			min_erase_counter: offset.nullable(),
			max_erase_counter: offset.nullable(),
			volume_table_slots: z.number().int().min(0).max(128),
			volume_table_copies_found: z.number().int().min(0).max(2),
			volume_table_copies_valid: z.number().int().min(0).max(2),
			volume_table_copies_agree: z.boolean().nullable(),
			volume_table_source_leb: z.union([z.literal(0), z.literal(1)]),
			data_crc_verified: z.literal(false),
			volumes: z.array(z.strictObject({
				...ubiVolumeFacts,
				path: z.string()
			}))
		});
		ubiVolumeMetadataSchema = z.strictObject({
			kind: z.literal("ubi-volume"),
			...ubiVolumeFacts,
			/**
			* Where each chosen LEB's data sits in the image, in LEB order, so saved
			* Evidence can cite the PEB bytes behind the volume. Empty when refused.
			*/
			source_ranges: z.array(z.strictObject({
				lnum: uint32,
				peb: uint32,
				offset,
				length: uint32
			}))
		});
		bfltMetadataSchema = z.strictObject({
			kind: z.literal("bflt"),
			revision: uint32,
			entry: uint32,
			data_start: uint32,
			data_end: uint32,
			bss_end: uint32,
			stack_size: uint32,
			reloc_start: uint32,
			reloc_count: uint32,
			flags: uint32,
			flag_names: z.array(z.string()),
			unknown_flags: uint32,
			build_date: uint32.nullable(),
			build_date_iso: z.string().nullable(),
			compression: z.enum([
				"none",
				"gzip",
				"gzdata"
			]),
			text_size: offset.nullable(),
			data_size: offset.nullable(),
			bss_size: offset.nullable(),
			inflated_bytes: offset.nullable(),
			relocations: z.array(uint32),
			relocations_truncated: z.boolean(),
			out_of_range_relocation_count: offset.nullable()
		});
		bfltSegmentMetadataSchema = z.strictObject({
			kind: z.literal("bflt-segment"),
			segment: z.enum([
				"text",
				"data",
				"relocations",
				"compressed-body"
			]),
			image_offset: offset.nullable(),
			length: offset
		});
		qualcommMbnRangeSchema = z.strictObject({
			offset,
			length: offset
		});
		qualcommMbnMetadataSchema = z.strictObject({
			kind: z.literal("qualcomm-mbn"),
			layout: z.enum(["legacy", "elf"]),
			header: z.strictObject({
				version: z.union([
					z.literal(3),
					z.literal(5),
					z.literal(6)
				]),
				header_bytes: z.union([z.literal(40), z.literal(48)]),
				image_id: uint32,
				image_source: uint32.nullable(),
				image_source_name: z.enum([
					"nand",
					"nor",
					"emmc",
					"emmc-user"
				]).nullable(),
				image_destination: uint32.nullable(),
				image_size: uint32,
				code_size: uint32,
				signature_pointer: uint32,
				signature_size: uint32,
				certificate_chain_pointer: uint32,
				certificate_chain_size: uint32,
				metadata0_size: uint32.nullable(),
				qti_signature_size: uint32.nullable(),
				metadata1_size: uint32.nullable(),
				qti_certificate_chain_size: uint32.nullable(),
				ranges: z.strictObject({
					header: qualcommMbnRangeSchema,
					code: qualcommMbnRangeSchema,
					signature: qualcommMbnRangeSchema,
					certificate_chain: qualcommMbnRangeSchema,
					qti_signature: qualcommMbnRangeSchema.nullable(),
					qti_certificate_chain: qualcommMbnRangeSchema.nullable(),
					metadata0: qualcommMbnRangeSchema.nullable(),
					metadata1: qualcommMbnRangeSchema.nullable()
				})
			}).nullable(),
			elf: z.strictObject({
				elf_class: z.union([z.literal(32), z.literal(64)]),
				byte_order: z.enum(["little", "big"]),
				machine: uint16,
				program_header_count: uint16.nullable(),
				hash_segment_program_header: uint16.nullable(),
				hash_segment_offset: offset.nullable(),
				hash_segment_file_size: offset.nullable(),
				hash_size: z.union([
					z.literal(20),
					z.literal(32),
					z.literal(48)
				]).nullable(),
				hash_count: offset.nullable(),
				/** The first rows; the hash table region holds every hash. */
				segment_hashes: z.array(z.strictObject({
					program_header: uint16,
					segment_type: uint8,
					file_offset: offset.nullable(),
					file_size: offset.nullable(),
					hash_offset: offset
				})).max(64),
				omitted_segment_hashes: offset
			}).nullable()
		});
		image4Decimal = z.string().regex(/^-?(?:0|[1-9]\d{0,39})$/u);
		image4UnsignedDecimal = z.string().regex(/^(?:0|[1-9]\d{0,39})$/u);
		image4DigestHex = z.string().regex(/^(?:[0-9a-f]{2}){0,64}$/u);
		image4PropertySchema = z.strictObject({
			name: z.string().min(1).max(IMAGE4_MAX_STRING_BYTES),
			value: z.discriminatedUnion("type", [
				z.strictObject({
					type: z.literal("integer"),
					decimal: image4Decimal
				}),
				z.strictObject({
					type: z.literal("boolean"),
					value: z.boolean()
				}),
				z.strictObject({
					type: z.literal("octet"),
					hex: image4DigestHex
				}),
				z.strictObject({
					type: z.literal("omitted"),
					byte_length: offset
				})
			])
		});
		image4ObjectSchema = z.strictObject({
			name: z.string().min(1).max(IMAGE4_MAX_STRING_BYTES),
			digest_hex: image4DigestHex.nullable(),
			properties: z.array(image4PropertySchema).max(256)
		});
		image4PayloadSchema = z.strictObject({
			type: z.string().min(1).max(IMAGE4_MAX_STRING_BYTES),
			description: z.string().max(IMAGE4_MAX_STRING_BYTES).nullable(),
			offset,
			length: offset,
			compression: z.enum(IMAGE4_COMPRESSIONS),
			uncompressed_size: offset.nullable(),
			payload_magic: z.enum(IMAGE4_PAYLOAD_MAGICS).nullable(),
			encrypted: z.boolean(),
			keybag_count: z.number().int().min(0).max(IMAGE4_MAX_ELEMENTS).nullable(),
			keybag_types: z.array(uint32).max(IMAGE4_MAX_ELEMENTS).nullable()
		});
		image4ManifestSchema = z.strictObject({
			version: image4UnsignedDecimal.nullable(),
			properties: z.array(image4PropertySchema).max(256),
			objects: z.array(image4ObjectSchema).max(IMAGE4_MAX_ELEMENTS),
			signature_size: offset.nullable(),
			certificate_chain_size: offset.nullable()
		});
		image4RestoreSchema = z.strictObject({
			properties_present: z.array(z.string().min(1).max(IMAGE4_MAX_STRING_BYTES)).max(256),
			values: z.literal("redacted")
		});
		image4MetadataSchema = z.strictObject({
			kind: z.literal("apple-img4"),
			magic: z.enum([
				"IMG4",
				"IM4P",
				"IM4M"
			]),
			payload: image4PayloadSchema.nullable(),
			manifest: image4ManifestSchema.nullable(),
			restore_info: image4RestoreSchema.nullable(),
			trailing_bytes: offset.nullable()
		});
		image4EntryMetadataSchema = z.strictObject({
			kind: z.literal("apple-img4-entry"),
			role: z.enum([
				"payload",
				"manifest",
				"restore-info"
			]),
			decoded: z.literal(false),
			encrypted: z.boolean(),
			compression: z.enum(IMAGE4_COMPRESSIONS)
		});
		mcubootDigestHex = z.string().regex(/^(?:[0-9a-f]{64}|[0-9a-f]{96}|[0-9a-f]{128})$/u);
		mcubootMetadataSchema = z.strictObject({
			kind: z.literal("mcuboot"),
			magic: z.literal(MCUBOOT_MAGIC),
			load_address: uint32,
			header_size: uint16,
			protected_tlv_size: uint16,
			image_size: uint32,
			flags: uint32,
			flag_names: z.array(z.enum(MCUBOOT_FLAG_NAMES)),
			unknown_flags: uint32,
			version: z.strictObject({
				major: uint8,
				minor: uint8,
				revision: uint16,
				build_num: uint32,
				text: z.string()
			}),
			pad1: uint32,
			encrypted: z.boolean(),
			compressed: z.boolean(),
			encryption_tlvs: z.array(z.string()),
			security_counter: uint32.nullable(),
			unprotected_tlv_size: uint16.nullable(),
			trailing_bytes: offset,
			trailing_erased_only: z.boolean(),
			digests: z.array(z.strictObject({
				area: z.enum(["protected", "unprotected"]),
				algorithm: z.enum([
					"sha256",
					"sha384",
					"sha512"
				]),
				declared: mcubootDigestHex,
				computed: mcubootDigestHex.nullable(),
				status: z.enum([
					"valid",
					"invalid",
					"encrypted-unverified"
				])
			})),
			signatures: z.array(z.strictObject({
				area: z.enum(["protected", "unprotected"]),
				type: uint16,
				algorithm: z.string(),
				length: uint16,
				keyhash: mcubootDigestHex.nullable(),
				status: z.literal("unverified")
			})),
			dependencies: z.array(z.strictObject({
				image_id: uint8,
				major: uint8,
				minor: uint8,
				revision: uint16,
				build_num: uint32,
				version_text: z.string()
			})),
			tlv_records: z.array(z.strictObject({
				area: z.enum(["protected", "unprotected"]),
				index: uint16,
				type: uint16,
				type_name: z.string().nullable(),
				offset,
				length: uint16
			})).max(128),
			omitted_tlv_records: offset
		});
		mcubootEntryMetadataSchema = z.strictObject({
			kind: z.literal("mcuboot-entry"),
			role: z.enum([
				"payload",
				"protected-tlv",
				"tlv"
			])
		});
		romfsMetadataSchema = z.strictObject({
			kind: z.literal("romfs"),
			/** Volume name up to its first NUL; null when bytes are not valid UTF-8. */
			volume_name: z.string().nullable(),
			/** Raw volume name bytes up to the first NUL in hex when not valid UTF-8. */
			volume_name_hex: z.string().regex(/^(?:[0-9a-f]{2})+$/u).nullable(),
			full_size: uint32,
			file_size: offset,
			trailing_bytes: offset,
			superblock_checksum: z.strictObject({
				declared: uint32,
				computed_sum: uint32.nullable(),
				valid: z.boolean()
			}),
			first_header_offset: offset,
			directory_count: offset,
			file_count: offset,
			symlink_count: offset,
			hardlink_count: offset,
			special_node_count: offset,
			invalid_header_checksum_count: offset
		});
		romfsEntryMetadataSchema = z.strictObject({
			kind: z.literal("romfs-entry"),
			header_offset: offset,
			entry_type: z.enum([
				"directory",
				"file",
				"symlink",
				"hardlink"
			]),
			spec_info: uint32,
			executable: z.boolean(),
			header_checksum_valid: z.boolean(),
			source_name: z.string(),
			/**
			* The stored name bytes in hex, present only when they are not strict UTF-8
			* and source_name shows them as Latin-1.
			*/
			source_name_bytes_hex: z.string().regex(/^(?:[0-9a-f]{2})+$/u).exactOptional(),
			/**
			* Hard links only: logical path of the listed entry whose header the link
			* names, or null when that header is not a listed entry.
			*/
			hardlink_target: z.string().nullable().exactOptional()
		});
	})))();
}

// dist/domain/linux/kubernetesAuditLog.js
var KUBERNETES_AUDIT_LOG_MAX_FILE_BYTES, KUBERNETES_AUDIT_INLINE_EVENT_LIMIT, KUBERNETES_AUDIT_INLINE_DIAGNOSTIC_LIMIT, KUBERNETES_AUDIT_INLINE_VERB_LIMIT, MAX_SAMPLE_KEY_UNITS, MAX_SAMPLE_FIELD_BYTES, KUBERNETES_AUDIT_INLINE_STAGE_LIMIT, AUDIT_VERSIONS, stringArrayOrNull, retainedTextBytes, responseCode, isJsonWhitespace, auditRecordText, DIAGNOSTIC_EXCERPT_UNITS, excerptOf, auditTimestamp, parseTimestamp, isUnsupportedVersion, summarizeEvent, stagesBeforeAppend, KubernetesAuditScanner, createKubernetesAuditLogDecoder;
function init_kubernetesAuditLog() {
	return (init_kubernetesAuditLog = __esmMin((() => {
		init_stringOrNull();
		init_auditLogLines();
		init_result();
		init_budget();
		init_artifactReaderLimits();
		init_unicodeCodePointOrder();
		init_isRecord();
		init_detachText();
		init_excerpt();
		init_strictUtf8();
		init_kubernetesAuditEventProbe();
		init_kubernetesAuditRecord();
		KUBERNETES_AUDIT_LOG_MAX_FILE_BYTES = 1024 * 1024 * 1024 * 4;
		KUBERNETES_AUDIT_INLINE_EVENT_LIMIT = 32;
		KUBERNETES_AUDIT_INLINE_DIAGNOSTIC_LIMIT = 16;
		KUBERNETES_AUDIT_INLINE_VERB_LIMIT = 32;
		MAX_SAMPLE_KEY_UNITS = 128;
		MAX_SAMPLE_FIELD_BYTES = 128 * 1024;
		KUBERNETES_AUDIT_INLINE_STAGE_LIMIT = KUBERNETES_AUDIT_STAGES.length;
		AUDIT_VERSIONS = ["audit.k8s.io/v1", "audit.k8s.io/v1beta1"];
		stringArrayOrNull = (value) => Array.isArray(value) && value.every((entry) => typeof entry === "string") ? value : null;
		retainedTextBytes = (value) => 2 * value.length + 32;
		responseCode = (event) => {
			const status = isRecord(event.responseStatus) ? event.responseStatus.code : null;
			return typeof status === "number" && Number.isSafeInteger(status) ? status : null;
		};
		isJsonWhitespace = (code) => code === 32 || code === 9 || code === 13;
		auditRecordText = (line) => {
			let start = line.charCodeAt(0) === 65279 ? 1 : 0;
			let end = line.length;
			while (start < end && isJsonWhitespace(line.charCodeAt(start))) start += 1;
			while (end > start && isJsonWhitespace(line.charCodeAt(end - 1))) end -= 1;
			if (start === end) return undefined;
			return line.slice(start, end);
		};
		DIAGNOSTIC_EXCERPT_UNITS = 160;
		excerptOf = (line) => ellipsisExcerpt(line, DIAGNOSTIC_EXCERPT_UNITS);
		auditTimestamp = z.iso.datetime({ offset: true });
		parseTimestamp = (value) => {
			const result = auditTimestamp.safeParse(value);
			if (!result.success) return null;
			const parsed = Date.parse(result.data);
			return Number.isFinite(parsed) ? parsed : null;
		};
		isUnsupportedVersion = (value) => value !== undefined && (typeof value !== "string" || !AUDIT_VERSIONS.includes(value));
		summarizeEvent = (event, auditId, stageRecord, unsupported, fieldBudget) => {
			const user = isRecord(event?.user) ? event.user : undefined;
			const object = isRecord(event?.objectRef) ? event.objectRef : undefined;
			let requestFieldsOmitted = false;
			const reserve = (bytes) => {
				if (fieldBudget.tryCharge(bytes)) return true;
				requestFieldsOmitted = true;
				return false;
			};
			const text = (value) => {
				const valid = stringOrNull(value);
				return valid !== null && reserve(retainedTextBytes(valid)) ? valid : null;
			};
			const list = (value) => {
				const valid = stringArrayOrNull(value);
				if (valid === null) return null;
				const bytes = valid.reduce((total, item) => total + retainedTextBytes(item), 0);
				return reserve(bytes) ? valid.slice() : null;
			};
			return {
				audit_id: auditId,
				request_uri: text(event?.requestURI),
				verb: text(event?.verb),
				username: text(user?.username),
				user_groups: list(user?.groups),
				source_ips: list(event?.sourceIPs),
				user_agent: text(event?.userAgent),
				resource: text(object?.resource),
				namespace: text(object?.namespace),
				object_name: text(object?.name),
				response_code: stageRecord.response_code,
				response_code_line: stageRecord.response_code === null ? null : stageRecord.line,
				stages: [stageRecord],
				omitted_stage_lines: 0,
				request_fields_omitted: requestFieldsOmitted,
				depth_limited: false,
				unsupported_version: unsupported
			};
		};
		stagesBeforeAppend = (stages, alreadySeen, fieldBudget) => {
			if (stages.length < KUBERNETES_AUDIT_INLINE_STAGE_LIMIT) return stages;
			if (alreadySeen) return undefined;
			const lastRepeat = stages.findLastIndex((stage, index) => stages.findIndex((earlier) => earlier.stage === stage.stage) < index);
			const displaced = stages[lastRepeat];
			for (const raw of [displaced?.request_received_timestamp_raw, displaced?.stage_timestamp_raw]) {
				if (typeof raw === "string") fieldBudget.refund(retainedTextBytes(raw));
			}
			return stages.filter((_stage, index) => index !== lastRepeat);
		};
		KubernetesAuditScanner = class extends AuditLogLines {
			#recordCount = 0;
			#malformedCount = 0;
			#oversizedLineCount = 0;
			#largestSkippedLineBytes = 0;
			#malformed = [];
			/** Insertion order is the first-seen display order. */
			#sample = new Map();
			#sampleFields = new Budget(MAX_SAMPLE_FIELD_BYTES);
			#unsampledEventLines = 0;
			#unlistedVerbLines = 0;
			#stageCounts = new Map();
			#verbCounts = new Map();
			#sampleDuplicateStageLines = 0;
			#unsupportedVersionLineCount = 0;
			#depthLimitedLines = 0;
			finish() {
				this.finishPendingLine();
				if (this.lineNumber === 0) return malformedAuditLog("file holds no Kubernetes audit records");
				if (this.#recordCount === 0 && this.#oversizedLineCount === 0) return malformedAuditLog(`${String(this.lineNumber)} line(s) were read but none is a Kubernetes audit event`);
				const sampleWithoutTerminalStage = [...this.#sample.values()].filter(({ seenStages }) => !seenStages.has("ResponseComplete") && !seenStages.has("Panic")).length;
				const events = [...this.#sample.values()].map(({ summary }) => summary);
				return ok({
					metadata: {
						kind: "kubernetes-audit-log",
						line_count: this.lineNumber,
						event_count: this.#recordCount,
						oversized_line_count: this.#oversizedLineCount,
						line_bytes_limit: this.maxLineBytes,
						malformed_line_count: this.#malformedCount,
						malformed_lines: this.#malformed,
						omitted_malformed_lines: Math.max(0, this.#malformedCount - this.#malformed.length),
						sample_missing_terminal_stage_count: sampleWithoutTerminalStage,
						sample_duplicate_stage_line_count: this.#sampleDuplicateStageLines,
						stage_counts: [...this.#stageCounts].sort(([left], [right]) => compareUnicodeCodePoints(left, right)).map(([label, count]) => ({
							label,
							count
						})),
						verb_counts: [...this.#verbCounts].sort(([left], [right]) => compareUnicodeCodePoints(left, right)).map(([label, count]) => ({
							label,
							count
						})),
						unlisted_verb_line_count: this.#unlistedVerbLines,
						events,
						unsampled_event_line_count: this.#unsampledEventLines,
						depth_limited_line_count: this.#depthLimitedLines,
						trailing_bytes: this.trailingBytes
					},
					limitations: this.#limitations(events, sampleWithoutTerminalStage)
				});
			}
			#limitations(events, sampleWithoutTerminalStage) {
				const limitations = [];
				if (this.#oversizedLineCount > 0) {
					const required = this.#largestSkippedLineBytes;
					const recovery = required <= 16777216 ? `Set artifact_limits.kubernetes_audit_log.line_bytes to at least ${String(required)} to include those lines, or inspect a capture whose records fit.` : `At least one record exceeds the ${String(MAX_KUBERNETES_AUDIT_LINE_BYTES)}-byte maximum. Inspect a capture whose records fit.`;
					limitations.push(`${String(this.#oversizedLineCount)} line(s) exceeded the ${String(this.maxLineBytes)}-byte line limit and were not parsed or included in event, stage or verb totals. ${recovery}`);
				}
				if (this.#malformedCount > 0) limitations.push(`${String(this.#malformedCount)} line(s) are not JSON objects, not audit events, or name an unknown stage; their text is not represented`);
				if (this.#unsupportedVersionLineCount > 0) limitations.push(`${String(this.#unsupportedVersionLineCount)} line(s) declare an audit API version this reader does not model; their auditID and stage are retained, but their request, user, object and response fields are not interpreted`);
				if (sampleWithoutTerminalStage > 0) limitations.push(`${String(sampleWithoutTerminalStage)} sampled auditID(s) have no recorded ResponseComplete or Panic stage; capture and policy coverage remain unknown`);
				if (this.#sampleDuplicateStageLines > 0) limitations.push(`${String(this.#sampleDuplicateStageLines)} line(s) repeat a stage for a sampled auditID; a bounded stage window retains the first occurrence of each observed stage`);
				if (this.#unsampledEventLines > 0) limitations.push(`events are listed for ${String(events.length)} auditID(s); ${String(this.#unsampledEventLines)} further event line(s) contribute to aggregate counts`);
				if (this.#unlistedVerbLines > 0) limitations.push(`${String(this.#unlistedVerbLines)} line(s) carry verbs outside the bounded verb histogram`);
				if (this.#depthLimitedLines > 0) limitations.push(`${String(this.#depthLimitedLines)} line(s) contain an ignored value nested deeper than the tokenizer scans; fields after that value on the line were not read`);
				if (events.some((event) => event.request_fields_omitted)) limitations.push("some sampled request fields exceed the retained field-text budget and are left unknown; their stage and numeric response facts remain available");
				if (events.some((event) => event.stages.some((stage) => stage.timestamp_text_omitted))) limitations.push("some sampled timestamp strings exceeded the text budget. Use the stage source ranges to read the original lines");
				limitations.push("events are inventoried by the declared request, user, object reference and response code: request and response object bodies, annotations, impersonation metadata and audit policy are not interpreted, and the log is not treated as complete or authentic");
				return limitations;
			}
			skipOversizedLine(length) {
				this.#oversizedLineCount += 1;
				this.#largestSkippedLineBytes = Math.max(this.#largestSkippedLineBytes, length);
			}
			acceptLine(lineBytes, offset) {
				const decoded = decodeUtf8PreservingBomOrNull(lineBytes);
				if (decoded === null) {
					this.#diagnose("line is not valid UTF-8, which JSON-lines requires", lineBytes.subarray(0, 160).toString("utf8"));
					return;
				}
				const line = auditRecordText(decoded);
				if (line === undefined) return;
				const parsed = parseKubernetesAuditLine(line);
				if (parsed.kind === "nesting") {
					this.#depthLimitedLines += 1;
					return;
				}
				if (parsed.kind !== "event") {
					this.#diagnose("line is not JSON", line);
					return;
				}
				if (parsed.depthLimited) this.#depthLimitedLines += 1;
				const { value } = parsed;
				if (typeof value.auditID !== "string") {
					this.#diagnose("JSON value is not a Kubernetes audit event (no auditID)", line);
					return;
				}
				const stage = kubernetesAuditStageOf(value.stage);
				if (stage === null) {
					this.#diagnose("audit event names an unknown stage", line);
					return;
				}
				this.#record(parsed, value.auditID, stage, {
					offset,
					length: lineBytes.length
				});
			}
			#countVerb(verb) {
				const previous = this.#verbCounts.get(verb);
				if (previous !== undefined) {
					this.#verbCounts.set(verb, previous + 1);
					return;
				}
				if (this.#verbCounts.size >= 32 || verb.length > MAX_SAMPLE_KEY_UNITS) {
					this.#unlistedVerbLines += 1;
					return;
				}
				this.#verbCounts.set(verb, 1);
			}
			#record(parsed, auditId, stage, sourceRange) {
				const { value: event, depthLimited, verbOmitted, budgetOmitted } = parsed;
				this.#recordCount += 1;
				const versionUnexamined = depthLimited && !Object.hasOwn(event, "apiVersion");
				const unsupported = isUnsupportedVersion(event.apiVersion);
				const suppressFields = unsupported || versionUnexamined;
				if (unsupported) this.#unsupportedVersionLineCount += 1;
				else if (!suppressFields && verbOmitted) this.#unlistedVerbLines += 1;
				else if (!suppressFields && typeof event.verb === "string") this.#countVerb(event.verb);
				this.#stageCounts.set(stage, (this.#stageCounts.get(stage) ?? 0) + 1);
				const sampled = this.#sample.get(auditId);
				if (sampled === undefined && (this.#sample.size >= 32 || auditId.length > MAX_SAMPLE_KEY_UNITS)) {
					this.#unsampledEventLines += 1;
					return;
				}
				const alreadySeen = sampled?.seenStages.has(stage) ?? false;
				const prefix = stagesBeforeAppend(sampled?.summary.stages ?? [], alreadySeen, this.#sampleFields);
				const keepTimestamps = !suppressFields && prefix !== undefined;
				let timestampOmitted = keepTimestamps && parsed.timestampOmitted;
				const timestampText = (value) => {
					if (!keepTimestamps || typeof value !== "string") return null;
					if (this.#sampleFields.tryCharge(retainedTextBytes(value))) return value;
					timestampOmitted = true;
					return null;
				};
				const requestText = timestampText(event.requestReceivedTimestamp);
				const stageText = timestampText(event.stageTimestamp);
				const stageRecord = {
					stage,
					line: this.lineNumber,
					source_range: sourceRange,
					request_received_timestamp_raw: requestText,
					stage_timestamp_raw: stageText,
					...timestampOmitted ? { timestamp_text_omitted: true } : {},
					request_received_timestamp: suppressFields ? null : parseTimestamp(event.requestReceivedTimestamp),
					response_code: suppressFields ? null : responseCode(event)
				};
				if (sampled === undefined) {
					this.#sample.set(auditId, {
						summary: summarizeEvent(suppressFields ? undefined : event, auditId, stageRecord, unsupported, this.#sampleFields),
						seenStages: new Set([stage]),
						fieldsRecorded: !suppressFields
					});
					const created = this.#sample.get(auditId);
					if (created !== undefined && (depthLimited || budgetOmitted)) created.summary = {
						...created.summary,
						depth_limited: created.summary.depth_limited || depthLimited,
						request_fields_omitted: created.summary.request_fields_omitted || budgetOmitted
					};
					return;
				}
				if (alreadySeen) this.#sampleDuplicateStageLines += 1;
				else sampled.seenStages.add(stage);
				if (!suppressFields && !sampled.fieldsRecorded) {
					const filled = summarizeEvent(suppressFields ? undefined : event, sampled.summary.audit_id, stageRecord, false, this.#sampleFields);
					sampled.fieldsRecorded = true;
					sampled.summary = {
						...sampled.summary,
						request_uri: filled.request_uri,
						verb: filled.verb,
						username: filled.username,
						user_groups: filled.user_groups,
						source_ips: filled.source_ips,
						user_agent: filled.user_agent,
						resource: filled.resource,
						namespace: filled.namespace,
						object_name: filled.object_name,
						request_fields_omitted: filled.request_fields_omitted
					};
				}
				const previous = sampled.summary;
				const stages = prefix === undefined ? previous.stages : [...prefix, stageRecord];
				sampled.summary = {
					...previous,
					response_code: previous.response_code ?? stageRecord.response_code,
					response_code_line: previous.response_code_line ?? (stageRecord.response_code === null ? null : stageRecord.line),
					stages,
					omitted_stage_lines: previous.omitted_stage_lines + previous.stages.length + 1 - stages.length,
					unsupported_version: previous.unsupported_version || unsupported,
					depth_limited: previous.depth_limited || depthLimited,
					request_fields_omitted: previous.request_fields_omitted || budgetOmitted
				};
			}
			#diagnose(reason, text) {
				this.#malformedCount += 1;
				if (this.#malformed.length < 16) this.#malformed.push({
					line: this.lineNumber,
					reason,
					excerpt: detachText(excerptOf(text))
				});
			}
		};
		createKubernetesAuditLogDecoder = (fileBytes, maxLineBytes = DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS.line_bytes) => auditLogFileSizeLimit(fileBytes, 4294967296) ?? ok(new KubernetesAuditScanner(maxLineBytes));
	})))();
}

// dist/domain/formatMetadata/androidAndSystemMetadata.js
var ntfsRecordHeaderSchema, ntfsMftMetadataSchema, androidOtaHash, androidOtaPartitionInfoSchema, androidOtaOperationCountSchema, androidOtaPartitionShape, androidOtaPayloadMetadataSchema, androidOtaPartitionMetadataSchema, androidSparseChunkCountsSchema, androidSparseImageMetadataSchema, androidBootImageMetadataSchema, androidBootImageEntryMetadataSchema, systemdJournalHeaderSchema, systemdJournalObjectHeaderSchema, systemdJournalMetadataSchema, ANDROID_DTBO_COMPRESSION_MODES, androidDtboMetadataSchema, androidDtboEntryMetadataSchema, auditdHex, auditdTypeCount, auditdLogMetadataSchema, kubernetesAuditStageSchema, kubernetesAuditCount, kubernetesAuditStageRecordSchema, kubernetesAuditLogMetadataSchema, vbmetaHex, vbmetaU64Decimal, vbmetaSha256, vbmetaAlgorithmName, vbmetaDescriptorCommon, androidVbmetaPropertyDescriptorSchema, androidVbmetaHashtreeDescriptorSchema, androidVbmetaHashDescriptorSchema, androidVbmetaKernelCmdlineDescriptorSchema, androidVbmetaChainPartitionDescriptorSchema, androidVbmetaUnknownDescriptorSchema, androidVbmetaDescriptorSchema, androidVbmetaMetadataSchema, androidVbmetaEntryMetadataSchema, androidVbmetaDescriptorEntryMetadataSchema, iso9660MetadataSchema, iso9660EntryMetadataSchema;
function init_androidAndSystemMetadata() {
	return (init_androidAndSystemMetadata = __esmMin((() => {
		init_ntfsMftAttributes();
		init_ntfsMft();
		init_systemdJournal();
		init_auditdLog();
		init_kubernetesAuditEventProbe();
		init_kubernetesAuditLog();
		init_primitives();
		ntfsRecordHeaderSchema = z.strictObject({
			index: offset,
			fileOffset: offset,
			sequenceNumber: offset,
			hardLinkCount: offset,
			flags: z.strictObject({
				raw: offset,
				names: z.array(z.string()),
				unknownMask: offset
			}),
			inUse: z.boolean(),
			directory: z.boolean(),
			usedBytes: offset,
			totalBytes: offset,
			extentValid: z.boolean(),
			baseRecordReference: ntfsFileReferenceSchema.nullable(),
			declaredRecordNumber: offset.nullable(),
			recordNumberMatchesSlot: z.boolean().nullable(),
			logFileSequenceNumber: z.string().regex(/^(?:0|[1-9][0-9]*)$/u),
			firstAttributeOffset: offset,
			nextAttributeId: offset,
			fileNames: z.array(ntfsFileNameSchema).exactOptional(),
			attributes: z.array(ntfsAttributeSchema).exactOptional(),
			attributeCoverage: z.enum(["complete", "incomplete"]).exactOptional(),
			attributeIssue: ntfsAttributeIssueSchema.nullable().exactOptional(),
			fileNameCoverage: z.enum(["complete", "incomplete"]).exactOptional(),
			attributeListResolution: ntfsAttributeListResolutionSchema.exactOptional(),
			fixups: z.strictObject({
				sequenceNumber: offset,
				entries: offset,
				verifiedSectors: offset,
				coveredSectors: offset,
				mismatchSector: offset.nullable(),
				malformed: z.boolean()
			})
		});
		ntfsMftMetadataSchema = z.strictObject({
			kind: z.literal("ntfs-mft"),
			record_bytes: offset,
			record_count: offset,
			in_use_record_count: offset,
			directory_record_count: offset,
			extension_record_count: offset,
			fixup_mismatch_count: offset,
			fixup_unverified_record_count: offset,
			truncated_tail_bytes: offset,
			record_headers: z.array(ntfsRecordHeaderSchema).max(32),
			omitted_record_headers: offset,
			record_header_start_index: offset.exactOptional(),
			next_record_header_index: offset.nullable().exactOptional(),
			file_name_count: offset.exactOptional(),
			file_name_incomplete_record_count: offset.exactOptional(),
			attribute_incomplete_record_count: offset.exactOptional()
		});
		androidOtaHash = z.string().regex(/^[0-9a-f]*$/u).nullable();
		androidOtaPartitionInfoSchema = z.strictObject({
			size: offset.nullable(),
			hash_hex: androidOtaHash
		});
		androidOtaOperationCountSchema = z.strictObject({
			type: z.string(),
			type_code: z.number().int().min(0),
			count: uint32
		});
		androidOtaPartitionShape = {
			new_partition_info: androidOtaPartitionInfoSchema,
			old_partition_info: androidOtaPartitionInfoSchema.nullable(),
			version: z.string().nullable(),
			run_postinstall: z.boolean().nullable(),
			postinstall_path: z.string().nullable(),
			filesystem_type: z.string().nullable(),
			operation_counts: z.array(androidOtaOperationCountSchema),
			total_data_length: offset,
			merge_operation_count: uint32,
			estimate_cow_size: offset.nullable()
		};
		androidOtaPayloadMetadataSchema = z.strictObject({
			kind: z.literal("android-ota-payload"),
			magic: z.literal("CrAU"),
			major_version: z.literal(2),
			manifest_size: offset,
			metadata_signature_size: uint32,
			manifest_offset: offset,
			blob_offset: offset,
			block_size: offset,
			minor_version: uint32,
			payload_kind: z.enum(["full", "delta"]),
			max_timestamp: z.number().int().nullable(),
			partial_update: z.boolean().nullable(),
			security_patch_level: z.string().nullable(),
			signatures_offset: offset.nullable(),
			signatures_size: offset.nullable(),
			metadata_signature_blob_size: uint32,
			metadata_signature_count: uint32.nullable(),
			payload_signature_blob_size: offset.nullable(),
			payload_signature_count: uint32.nullable(),
			signatures_verified: z.literal(false),
			snapshot_enabled: z.boolean().nullable(),
			vabc_enabled: z.boolean().nullable(),
			vabc_compression_param: z.string().nullable(),
			blob_truncated: z.boolean(),
			partitions: z.array(z.strictObject({
				index: uint32,
				name: z.string(),
				path: z.string(),
				...androidOtaPartitionShape,
				extractable: z.boolean()
			})),
			dynamic_partition_groups: z.array(z.strictObject({
				name: z.string(),
				size: offset.nullable(),
				partition_names: z.array(z.string())
			})),
			apex_info: z.array(z.strictObject({
				package_name: z.string().nullable(),
				version: z.number().int().nullable(),
				is_compressed: z.boolean().nullable(),
				decompressed_size: z.number().int().nullable()
			}))
		});
		androidOtaPartitionMetadataSchema = z.strictObject({
			kind: z.literal("android-ota-partition"),
			index: uint32,
			name: z.string(),
			extractable: z.boolean(),
			...androidOtaPartitionShape
		});
		androidSparseChunkCountsSchema = z.strictObject({
			raw: uint32,
			fill: uint32,
			dont_care: uint32,
			crc32: uint32
		});
		androidSparseImageMetadataSchema = z.strictObject({
			kind: z.literal("android-sparse-image"),
			magic: z.literal("0xed26ff3a"),
			major_version: z.literal(1),
			minor_version: z.number().int().min(0).max(65535),
			file_header_size: z.number().int().min(28).max(65535),
			chunk_header_size: z.number().int().min(12).max(65535),
			block_size: uint32,
			total_blocks: uint32,
			total_chunks: uint32,
			expanded_size: offset,
			image_checksum: uint32,
			checksums_verified: z.literal(false),
			chunk_counts: androidSparseChunkCountsSchema,
			/** Expanded output bytes each chunk type covers; CRC32 chunks cover none. */
			covered_bytes: z.strictObject({
				raw: offset,
				fill: offset,
				dont_care: offset
			}),
			fill_patterns: z.array(z.string().regex(/^[0-9a-f]{8}$/u)).max(16),
			crc32_chunks: z.array(z.strictObject({
				file_offset: offset,
				value: uint32
			})).max(16),
			undecoded_file_header_bytes: uint32,
			undecoded_file_header_hex: z.string().regex(/^[0-9a-f]*$/u),
			undecoded_chunk_header_bytes: uint32,
			trailing_bytes: offset
		});
		androidBootImageMetadataSchema = z.strictObject({
			kind: z.literal("android-boot-image"),
			image_kind: z.enum(["boot", "vendor-boot"]),
			magic: z.enum(["ANDROID!", "VNDRBOOT"]),
			header_version: z.number().int().min(0).max(4),
			page_size: z.number().int().min(2048).max(65536),
			header_size: offset,
			os_version_raw: uint32.nullable(),
			os_version: z.string().regex(/^\d{1,3}\.\d{1,3}\.\d{1,3}$/u).nullable(),
			security_patch_level: z.string().regex(/^\d{4}-\d{2}$/u).nullable(),
			name: z.string().nullable(),
			name_bytes_hex: z.string().regex(/^[0-9a-f]{32}$/u).nullable(),
			cmdline: z.string().nullable(),
			cmdline_bytes_hex: z.string().regex(/^(?:[0-9a-f]{1024}|[0-9a-f]{3072}|[0-9a-f]{4096})$/u),
			extra_cmdline: z.string().nullable(),
			extra_cmdline_bytes_hex: z.string().regex(/^[0-9a-f]{2048}$/u).nullable(),
			command_line: z.string().nullable(),
			header_digest_hex: z.string().regex(/^[0-9a-f]{64}$/u).nullable(),
			kernel_addr: uint32.nullable(),
			ramdisk_addr: uint32.nullable(),
			second_addr: uint32.nullable(),
			tags_addr: uint32.nullable(),
			dtb_addr: offset.nullable(),
			kernel_size: uint32.nullable(),
			ramdisk_size: uint32.nullable(),
			second_size: uint32.nullable(),
			recovery_dtbo_size: uint32.nullable(),
			recovery_dtbo_offset: offset.nullable(),
			dtb_size: uint32.nullable(),
			signature_size: uint32.nullable(),
			vendor_ramdisk_size: uint32.nullable(),
			vendor_ramdisk_table_entry_count: uint32.nullable(),
			vendor_ramdisk_table_entry_size: uint32.nullable(),
			bootconfig_size: uint32.nullable(),
			avb_footer_present: z.boolean(),
			avb_footer_size: z.literal(64).nullable(),
			avb_version_major: uint32.nullable(),
			avb_version_minor: uint32.nullable(),
			avb_original_image_size: offset.nullable(),
			avb_vbmeta_offset: offset.nullable(),
			avb_vbmeta_size: offset.nullable(),
			component_count: uint32
		});
		androidBootImageEntryMetadataSchema = z.strictObject({
			kind: z.literal("android-boot-image-entry"),
			role: z.enum([
				"kernel",
				"ramdisk",
				"second",
				"recovery-dtbo",
				"dtb",
				"vendor-ramdisk",
				"bootconfig",
				"signature"
			]),
			index: uint32,
			compression: z.enum([
				"gzip",
				"lz4",
				"zstd"
			]).nullable(),
			ramdisk_type: uint32.nullable(),
			ramdisk_type_name: z.string().nullable(),
			load_address: offset.nullable(),
			name_bytes_hex: z.string().regex(/^[0-9a-f]{64}$/u).nullable(),
			board_id_hex: z.string().regex(/^[0-9a-f]{128}$/u).nullable()
		});
		systemdJournalHeaderSchema = z.strictObject({
			compatible_flags: uint32,
			compatible_flag_names: z.array(z.string()),
			incompatible_flags: uint32,
			incompatible_flag_names: z.array(z.string()),
			state: z.string(),
			file_id: z.string(),
			machine_id: z.string(),
			tail_entry_boot_id: z.string().nullable(),
			boot_id: z.string().nullable(),
			seqnum_id: z.string(),
			header_size: offset,
			arena_size: offset,
			data_hash_table_offset: offset,
			data_hash_table_size: offset,
			field_hash_table_offset: offset,
			field_hash_table_size: offset,
			tail_object_offset: offset,
			n_objects: offset,
			n_entries: offset,
			tail_entry_seqnum: offset,
			head_entry_seqnum: offset,
			entry_array_offset: offset,
			head_entry_realtime: offset,
			tail_entry_realtime: offset,
			tail_entry_monotonic: offset,
			n_data: offset.nullable(),
			n_fields: offset.nullable(),
			n_tags: offset.nullable(),
			n_entry_arrays: offset.nullable(),
			data_hash_chain_depth: offset.nullable(),
			field_hash_chain_depth: offset.nullable(),
			tail_entry_array_offset: uint32.nullable(),
			tail_entry_array_n_entries: uint32.nullable(),
			tail_entry_offset: offset.nullable(),
			overflowed_fields: z.array(z.string()),
			unread_fields: z.array(z.string())
		});
		systemdJournalObjectHeaderSchema = z.strictObject({
			offset,
			type: z.string(),
			raw_type: uint32,
			flags: uint32,
			flag_names: z.array(z.string()),
			size: offset,
			size_overflowed: z.boolean(),
			compressed: z.boolean()
		});
		systemdJournalMetadataSchema = z.strictObject({
			kind: z.literal("systemd-journal"),
			header: systemdJournalHeaderSchema,
			object_count: offset,
			valid_object_count: offset,
			truncated_object_count: offset,
			unknown_type_object_count: offset,
			object_type_counts: z.array(z.strictObject({
				type: z.string(),
				count: offset
			})),
			object_headers: z.array(systemdJournalObjectHeaderSchema).max(32),
			omitted_object_headers: offset,
			trailing_bytes: offset
		});
		ANDROID_DTBO_COMPRESSION_MODES = [
			"none",
			"zlib",
			"gzip",
			"unknown"
		];
		androidDtboMetadataSchema = z.strictObject({
			kind: z.literal("android-dtbo"),
			magic: z.number().int().min(0).max(0xffffffff),
			total_size: z.number().int().nonnegative(),
			header_size: z.number().int().nonnegative(),
			dt_entry_size: z.number().int().nonnegative(),
			dt_entry_count: z.number().int().nonnegative(),
			dt_entries_offset: z.number().int().nonnegative(),
			page_size: z.number().int().nonnegative(),
			version: z.number().int().nonnegative(),
			emitted_entry_count: z.number().int().nonnegative()
		});
		androidDtboEntryMetadataSchema = z.strictObject({
			kind: z.literal("android-dtbo-entry"),
			index: z.number().int().nonnegative(),
			dt_size: z.number().int().nonnegative(),
			dt_offset: z.number().int().nonnegative(),
			id: z.number().int().min(0).max(0xffffffff),
			rev: z.number().int().min(0).max(0xffffffff),
			flags: z.number().int().min(0).max(0xffffffff).nullable(),
			compression: z.enum(ANDROID_DTBO_COMPRESSION_MODES).nullable(),
			custom: z.array(z.number().int().min(0).max(0xffffffff)),
			/** Null for a compressed payload, whose inner magic was not examined. */
			fdt_magic_valid: z.boolean().nullable()
		});
		auditdHex = z.string().regex(/^(?:[0-9a-f]{2})+$/u);
		auditdTypeCount = z.strictObject({
			/** UTF-8 label, lossy only when the raw type_hex is present. */
			type: z.string(),
			/** Original label bytes when they are not valid UTF-8. */
			type_hex: auditdHex.exactOptional(),
			count: offset
		});
		auditdLogMetadataSchema = z.strictObject({
			kind: z.literal("auditd-log"),
			line_count: offset,
			record_count: offset,
			event_count: offset,
			/**
			* True when an event past the retained window was counted once per run of
			* its records, so `event_count` may repeat an event. Both bound flags are
			* false when the tail could not hold an identity it met, which leaves the
			* total unbounded in either direction.
			*/
			event_count_upper_bound: z.boolean(),
			/** Always false: a repeated tail run repeats an event, so no lower bound holds. */
			event_count_lower_bound: z.boolean(),
			/** True when a tail identity was dropped, so no bound can be stated. */
			event_count_identity_omitted: z.boolean(),
			event_type_counts: z.array(auditdTypeCount),
			malformed_line_count: offset,
			malformed_lines: z.array(z.strictObject({
				/** 1-based source line, as counted by the reader. */
				line: offset,
				reason: z.string(),
				/** A bounded excerpt of the offending text. */
				excerpt: z.string(),
				/** Raw excerpt bytes when they are not valid UTF-8. */
				excerpt_hex: auditdHex.exactOptional()
			})).max(16),
			omitted_malformed_lines: offset,
			out_of_order_record_count: offset,
			duplicate_record_count: offset,
			interleaved_event_count: offset,
			events: z.array(z.strictObject({
				/** Join identity: node bytes, with percent signs and bytes outside printable ASCII escaped, then seconds, milliseconds and serial. */
				event_id: z.string(),
				/** UTF-8 host or null when unqualified. Lossy only when node_hex is present. */
				node: z.string().nullable(),
				/** Original host bytes when they are not valid UTF-8. */
				node_hex: auditdHex.exactOptional(),
				event_seconds: offset,
				event_millis: offset,
				serial: offset,
				record_count: offset,
				record_types: z.array(auditdTypeCount).max(16),
				/** Distinct labels omitted by retention or display caps. Their records still count in record_count. */
				record_types_omitted: offset,
				/** False when the omitted-label count is a lower bound. */
				record_types_omitted_exact: z.boolean(),
				first_line: offset,
				last_line: offset,
				/** Record types this event repeats with the same item index. */
				duplicate_record_count: offset,
				/** A record for this event appeared after a later event started. */
				interleaved: z.boolean()
			})).max(32),
			/** Events absent from the sample. Count bounds also apply to this difference. */
			omitted_events: offset,
			trailing_bytes: offset
		});
		kubernetesAuditStageSchema = z.enum(KUBERNETES_AUDIT_STAGES);
		kubernetesAuditCount = z.strictObject({
			label: z.string(),
			count: offset
		});
		kubernetesAuditStageRecordSchema = z.strictObject({
			stage: kubernetesAuditStageSchema,
			line: offset,
			source_range: byteRange.exactOptional(),
			request_received_timestamp_raw: z.string().nullable().exactOptional(),
			stage_timestamp_raw: z.string().nullable().exactOptional(),
			timestamp_text_omitted: z.literal(true).exactOptional(),
			request_received_timestamp: z.number().int().nullable(),
			response_code: z.number().int().nullable()
		});
		kubernetesAuditLogMetadataSchema = z.strictObject({
			kind: z.literal("kubernetes-audit-log"),
			line_count: offset,
			event_count: offset,
			oversized_line_count: offset,
			line_bytes_limit: offset,
			malformed_line_count: offset,
			malformed_lines: z.array(z.strictObject({
				line: offset,
				reason: z.string(),
				excerpt: z.string()
			})).max(16),
			omitted_malformed_lines: offset,
			sample_missing_terminal_stage_count: offset,
			sample_duplicate_stage_line_count: offset,
			stage_counts: z.array(kubernetesAuditCount),
			verb_counts: z.array(kubernetesAuditCount).max(32),
			unlisted_verb_line_count: offset,
			events: z.array(z.strictObject({
				audit_id: z.string(),
				request_uri: z.string().nullable(),
				verb: z.string().nullable(),
				username: z.string().nullable(),
				user_groups: z.array(z.string()).nullable(),
				source_ips: z.array(z.string()).nullable(),
				user_agent: z.string().nullable(),
				resource: z.string().nullable(),
				namespace: z.string().nullable(),
				object_name: z.string().nullable(),
				response_code: z.number().int().nullable(),
				response_code_line: offset.nullable(),
				stages: z.array(kubernetesAuditStageRecordSchema).max(KUBERNETES_AUDIT_INLINE_STAGE_LIMIT),
				omitted_stage_lines: offset,
				request_fields_omitted: z.boolean(),
				depth_limited: z.boolean(),
				unsupported_version: z.boolean()
			})).max(32),
			unsampled_event_line_count: offset,
			depth_limited_line_count: offset,
			trailing_bytes: offset
		});
		vbmetaHex = z.string().regex(/^[0-9a-f]*$/u);
		vbmetaU64Decimal = z.string().regex(/^(?:0|[1-9][0-9]*)$/u);
		vbmetaSha256 = z.string().regex(/^[0-9a-f]{64}$/u);
		vbmetaAlgorithmName = z.enum([
			"NONE",
			"SHA256_RSA2048",
			"SHA256_RSA4096",
			"SHA256_RSA8192",
			"SHA512_RSA2048",
			"SHA512_RSA4096",
			"SHA512_RSA8192",
			"UNKNOWN"
		]);
		vbmetaDescriptorCommon = {
			offset,
			num_bytes_following: offset
		};
		androidVbmetaPropertyDescriptorSchema = z.strictObject({
			...vbmetaDescriptorCommon,
			tag: z.literal(0),
			tag_name: z.literal("PROPERTY"),
			key: z.string().nullable(),
			key_bytes_hex: vbmetaHex,
			value: z.string().nullable(),
			value_bytes_hex: vbmetaHex
		});
		androidVbmetaHashtreeDescriptorSchema = z.strictObject({
			...vbmetaDescriptorCommon,
			tag: z.literal(1),
			tag_name: z.literal("HASHTREE"),
			partition_name: z.string().nullable(),
			partition_name_bytes_hex: vbmetaHex,
			dm_verity_version: uint32,
			image_size: vbmetaU64Decimal,
			tree_offset: vbmetaU64Decimal,
			tree_size: vbmetaU64Decimal,
			data_block_size: uint32,
			hash_block_size: uint32,
			fec_num_roots: uint32,
			fec_offset: vbmetaU64Decimal,
			fec_size: vbmetaU64Decimal,
			hash_algorithm: z.string().nullable(),
			hash_algorithm_bytes_hex: z.string().regex(/^[0-9a-f]{64}$/u),
			salt_hex: vbmetaHex,
			root_digest_hex: vbmetaHex,
			flags: uint32,
			flag_names: z.array(z.string())
		});
		androidVbmetaHashDescriptorSchema = z.strictObject({
			...vbmetaDescriptorCommon,
			tag: z.literal(2),
			tag_name: z.literal("HASH"),
			partition_name: z.string().nullable(),
			partition_name_bytes_hex: vbmetaHex,
			image_size: vbmetaU64Decimal,
			hash_algorithm: z.string().nullable(),
			hash_algorithm_bytes_hex: z.string().regex(/^[0-9a-f]{64}$/u),
			salt_hex: vbmetaHex,
			digest_hex: vbmetaHex,
			flags: uint32,
			flag_names: z.array(z.string())
		});
		androidVbmetaKernelCmdlineDescriptorSchema = z.strictObject({
			...vbmetaDescriptorCommon,
			tag: z.literal(3),
			tag_name: z.literal("KERNEL_CMDLINE"),
			flags: uint32,
			flag_names: z.array(z.string()),
			cmdline: z.string().nullable(),
			cmdline_bytes_hex: vbmetaHex
		});
		androidVbmetaChainPartitionDescriptorSchema = z.strictObject({
			...vbmetaDescriptorCommon,
			tag: z.literal(4),
			tag_name: z.literal("CHAIN_PARTITION"),
			rollback_index_location: uint32,
			partition_name: z.string().nullable(),
			partition_name_bytes_hex: vbmetaHex,
			public_key_size: offset,
			public_key_sha256: vbmetaSha256,
			flags: uint32,
			flag_names: z.array(z.string())
		});
		androidVbmetaUnknownDescriptorSchema = z.strictObject({
			...vbmetaDescriptorCommon,
			tag: vbmetaU64Decimal,
			tag_name: z.literal("UNKNOWN")
		});
		androidVbmetaDescriptorSchema = z.discriminatedUnion("tag_name", [
			androidVbmetaPropertyDescriptorSchema,
			androidVbmetaHashtreeDescriptorSchema,
			androidVbmetaHashDescriptorSchema,
			androidVbmetaKernelCmdlineDescriptorSchema,
			androidVbmetaChainPartitionDescriptorSchema,
			androidVbmetaUnknownDescriptorSchema
		]);
		androidVbmetaMetadataSchema = z.strictObject({
			kind: z.literal("android-vbmeta"),
			magic: z.literal("AVB0"),
			required_libavb_version_major: uint32,
			required_libavb_version_minor: uint32,
			algorithm_type: uint32,
			algorithm_name: vbmetaAlgorithmName,
			authentication_data_block_size: offset,
			auxiliary_data_block_size: offset,
			hash_offset: offset,
			hash_size: offset,
			signature_offset: offset,
			signature_size: offset,
			public_key_offset: offset,
			public_key_size: offset,
			public_key_sha256: vbmetaSha256.nullable(),
			public_key_metadata_offset: offset,
			public_key_metadata_size: offset,
			descriptors_offset: offset,
			descriptors_size: offset,
			rollback_index: vbmetaU64Decimal,
			rollback_index_location: uint32,
			flags: uint32,
			flag_names: z.array(z.string()),
			release_string: z.string().nullable(),
			release_string_bytes_hex: z.string().regex(/^[0-9a-f]{96}$/u),
			image_size: offset,
			trailing_bytes: offset,
			signatures_verified: z.literal(false),
			descriptors: z.array(androidVbmetaDescriptorSchema),
			/**
			* Null when every descriptor decoded. Otherwise the malformed descriptor
			* that stopped the walk; `descriptors` holds the decoded prefix.
			*/
			descriptor_failure: z.strictObject({
				kind: z.enum(["malformed", "truncated"]),
				detail: z.string(),
				field: z.string().nullable(),
				offset,
				descriptor_offset: offset,
				unexamined_bytes: offset
			}).nullable()
		});
		androidVbmetaEntryMetadataSchema = z.strictObject({
			kind: z.literal("android-vbmeta-entry"),
			role: z.enum([
				"authentication-block",
				"public-key",
				"public-key-metadata"
			])
		});
		androidVbmetaDescriptorEntryMetadataSchema = z.strictObject({
			kind: z.literal("android-vbmeta-descriptor"),
			index: uint32,
			tag: vbmetaU64Decimal,
			tag_name: z.enum([
				"PROPERTY",
				"HASHTREE",
				"HASH",
				"KERNEL_CMDLINE",
				"CHAIN_PARTITION",
				"UNKNOWN"
			]),
			descriptor_size: offset
		});
		iso9660MetadataSchema = z.strictObject({
			kind: z.literal("iso9660"),
			system_identifier: z.string(),
			volume_identifier: z.string(),
			volume_set_identifier: z.string(),
			publisher_identifier: z.string(),
			data_preparer_identifier: z.string(),
			application_identifier: z.string(),
			volume_space_size: uint32,
			logical_block_size: z.literal(2048),
			volume_set_size: uint32,
			volume_sequence_number: uint32,
			path_table_size: uint32,
			root_directory_extent: uint32,
			creation_date: z.string().nullable(),
			modification_date: z.string().nullable(),
			expiration_date: z.string().nullable(),
			effective_date: z.string().nullable(),
			volume_descriptor_count: uint32,
			el_torito_boot_record: z.boolean(),
			boot_catalog_sector: uint32.nullable(),
			joliet_level: z.union([
				z.literal(1),
				z.literal(2),
				z.literal(3)
			]).nullable(),
			name_source: z.enum(["primary", "joliet"]),
			directory_count: uint32,
			file_count: uint32
		});
		iso9660EntryMetadataSchema = z.strictObject({
			kind: z.literal("iso9660-entry"),
			index: uint32,
			rock_ridge_name: z.string().min(1).exactOptional(),
			identifier: z.string(),
			extent_location: uint32,
			extended_attribute_length: uint32,
			extent_count: uint32,
			extent_layout: z.enum([
				"contiguous",
				"fragmented",
				"interleaved"
			]),
			file_flags: uint32,
			hidden: z.boolean(),
			associated: z.boolean(),
			recording_date: z.string().nullable(),
			file_unit_size: uint32,
			interleave_gap_size: uint32
		});
	})))();
}

// dist/domain/formatMetadata/gpuAssetMetadata.js
var extentCheck$1, ddsMetadataSchema, glbMetadataSchema, ktxMetadataSchema, ktx2Range, ktx2MetadataSchema, gpuAssetRegionMetadataSchema;
function init_gpuAssetMetadata() {
	return (init_gpuAssetMetadata = __esmMin((() => {
		init_primitives();
		extentCheck$1 = z.enum([
			"consistent",
			"truncated",
			"trailing-bytes"
		]);
		ddsMetadataSchema = z.strictObject({
			kind: z.literal("dds"),
			header_flags: uint32,
			height: uint32,
			width: uint32,
			depth: uint32,
			pitch_or_linear_size: uint32,
			mip_map_count: uint32,
			pixel_format_flags: uint32,
			/** Four printable characters, or null when the FOURCC flag is clear. */
			four_cc: z.string().nullable(),
			rgb_bit_count: uint32,
			caps: uint32,
			caps2: uint32,
			dx10: z.strictObject({
				dxgi_format: uint32,
				/** Name from the public DXGI_FORMAT enum, when REA lists it. */
				dxgi_format_name: z.string().nullable(),
				resource_dimension: uint32,
				misc_flag: uint32,
				array_size: uint32,
				misc_flags2: uint32
			}).nullable(),
			payload_offset: offset,
			payload_bytes: offset,
			/** Derived from dimensions, mips, faces and block size; null when the format's size is not derived. */
			expected_payload_bytes: offset.nullable(),
			extent_check: extentCheck$1
		});
		glbMetadataSchema = z.strictObject({
			kind: z.literal("glb"),
			version: uint32,
			declared_length: uint32,
			chunks: z.array(z.strictObject({
				/** `JSON`, `BIN` or the raw type as eight hex digits. */
				type: z.string(),
				offset,
				length: uint32
			})),
			/** `asset.version` and `asset.generator`, as declared. */
			asset_version: z.string().nullable(),
			asset_generator: z.string().nullable(),
			/** Array lengths of the top-level glTF collections that are present. */
			counts: z.record(z.string(), offset),
			extensions_used: z.array(z.string()),
			/** Why the JSON chunk was not read for counts, when it was not. */
			json_status: z.enum([
				"parsed",
				"invalid",
				"limit"
			]),
			/**
			* Images stored outside the GLB: named by a URI, or in a buffer that has a
			* URI. They are not regions of this file.
			*/
			external_images: offset,
			extent_check: extentCheck$1
		});
		ktxMetadataSchema = z.strictObject({
			kind: z.literal("ktx"),
			endianness: z.enum(["little", "big"]),
			gl_type: uint32,
			gl_type_size: uint32,
			gl_format: uint32,
			gl_internal_format: uint32,
			gl_base_internal_format: uint32,
			pixel_width: uint32,
			pixel_height: uint32,
			pixel_depth: uint32,
			array_elements: uint32,
			faces: uint32,
			mip_levels: uint32,
			key_value_bytes: uint32,
			/** Mip levels whose image sizes were read before the file ended. */
			levels_read: uint32,
			extent_check: extentCheck$1
		});
		ktx2Range = z.strictObject({
			offset,
			length: offset
		});
		ktx2MetadataSchema = z.strictObject({
			kind: z.literal("ktx2"),
			vk_format: uint32,
			type_size: uint32,
			pixel_width: uint32,
			pixel_height: uint32,
			pixel_depth: uint32,
			layer_count: uint32,
			face_count: uint32,
			level_count: uint32,
			supercompression_scheme: uint32,
			/** `none`, `BasisLZ`, `Zstandard` or `ZLIB`; null for a scheme REA does not name. */
			supercompression_name: z.string().nullable(),
			dfd: ktx2Range,
			kvd: ktx2Range,
			sgd: ktx2Range,
			levels: z.array(z.strictObject({
				offset,
				length: offset,
				uncompressed_length: offset
			})),
			extent_check: extentCheck$1
		});
		gpuAssetRegionMetadataSchema = z.strictObject({
			kind: z.literal("gpu-asset-region"),
			role: z.enum([
				"payload",
				"json-chunk",
				"bin-chunk",
				"chunk",
				"image",
				"key-value-data",
				"data-format-descriptor",
				"supercompression-global-data",
				"level"
			]),
			index: uint32
		});
	})))();
}

// dist/domain/formatMetadata/mediaAssetMetadata.js
var extentCheck, oggOpusMetadataSchema, riffXma2MetadataSchema, bink2MetadataSchema, vulkanPipelineCacheMetadataSchema, mediaAssetRegionMetadataSchema;
function init_mediaAssetMetadata() {
	return (init_mediaAssetMetadata = __esmMin((() => {
		init_primitives();
		extentCheck = z.enum([
			"consistent",
			"truncated",
			"trailing-bytes"
		]);
		oggOpusMetadataSchema = z.strictObject({
			kind: z.literal("ogg-opus"),
			/** Bitstream serial numbers seen on examined pages, in page order. */
			serials: z.array(uint32),
			/** Page sequence numbers of examined pages, in file order. */
			page_sequences: z.array(uint32),
			channel_count: uint8,
			pre_skip: uint16,
			input_sample_rate: uint32,
			output_gain: z.number().int().min(-32768).max(32767),
			mapping_family: uint8,
			/** Explicit indexed routing for Opus mapping families 1, 2 and 255. */
			channel_mapping_table: z.strictObject({
				stream_count: uint8,
				coupled_stream_count: uint8,
				output_channel_map: z.array(uint8).max(255)
			}).exactOptional(),
			/** OpusTags vendor string, when that page was examined and valid. */
			vendor: z.string().nullable(),
			pages_read: uint32,
			extent_check: extentCheck
		});
		riffXma2MetadataSchema = z.strictObject({
			kind: z.literal("riff-xma2"),
			riff_declared_size: uint32,
			chunks: z.array(z.strictObject({
				/** Four printable characters of the chunk FourCC. */
				id: z.string(),
				offset,
				length: uint32
			})),
			format_tag: uint16,
			channels: uint16,
			samples_per_sec: uint32,
			avg_bytes_per_sec: uint32,
			block_align: uint16,
			bits_per_sample: uint16,
			/**
			* WAVEFORMATEX cbSize; XMA2 declares 34. Null when the fmt chunk is shorter
			* than WAVEFORMATEX and so holds no cbSize.
			*/
			fmt_extra_bytes: uint16.nullable(),
			/** XMA2WAVEFORMATEX fields after WAVEFORMATEX, when the fmt holds them. */
			xma2: z.strictObject({
				num_streams: uint16,
				channel_mask: uint32,
				samples_encoded: uint32,
				bytes_per_block: uint32,
				play_begin: uint32,
				play_length: uint32,
				loop_begin: uint32,
				loop_length: uint32,
				loop_count: uint8,
				encoder_version: uint8,
				block_count: uint16
			}).nullable(),
			extent_check: extentCheck
		});
		bink2MetadataSchema = z.strictObject({
			kind: z.literal("bink2"),
			/** The byte after `KB2`. */
			revision: uint8,
			/** Printable form of the revision byte when it is, otherwise null. */
			revision_char: z.string().nullable(),
			frame_count: uint32,
			largest_frame_size: uint32,
			width: uint32,
			height: uint32,
			fps_numerator: uint32,
			fps_denominator: uint32,
			/** Raw video flags word at offset 36. */
			video_flags: uint32,
			audio_track_count: uint32,
			/**
			* Declared audio tracks in table order; null when the revision is unknown
			* and the tables could not be located.
			*/
			audio_tracks: z.array(z.strictObject({
				max_decoded_size: uint32,
				sample_rate: uint16,
				/** Raw track flags as declared; not decoded. */
				flags: uint16,
				track_id: uint32
			})).nullable(),
			/** Null when the revision is unknown and the table could not be located. */
			frame_offset_table_offset: offset.nullable(),
			frame_offset_table_bytes: offset.nullable(),
			/** File size the header stores at offset 4, as declared. */
			declared_size_field: uint32,
			extent_check: extentCheck
		});
		vulkanPipelineCacheMetadataSchema = z.strictObject({
			kind: z.literal("vulkan-pipeline-cache"),
			header_size: uint32,
			header_version: uint32,
			vendor_id: uint32,
			device_id: uint32,
			/** 16-byte pipelineCacheUUID as 32 lowercase hex digits. */
			pipeline_cache_uuid: z.string().regex(/^[0-9a-f]{32}$/u),
			opaque_offset: offset,
			opaque_bytes: offset,
			extent_check: extentCheck
		});
		mediaAssetRegionMetadataSchema = z.strictObject({
			kind: z.literal("media-asset-region"),
			role: z.enum([
				"ogg-page",
				"riff-chunk",
				"frame-offset-table",
				"frames",
				"header",
				"opaque-body"
			]),
			index: uint32
		});
	})))();
}

// dist/domain/formatMetadata/swfMetadata.js
var swfSignatureSchema, swfMetadataSchema, swfBinaryDataMetadataSchema;
function init_swfMetadata() {
	return (init_swfMetadata = __esmMin((() => {
		swfSignatureSchema = z.enum([
			"FWS",
			"CWS",
			"ZWS"
		]);
		swfMetadataSchema = z.strictObject({
			kind: z.literal("swf"),
			signature: swfSignatureSchema.exclude(["ZWS"]),
			version: z.int().positive().max(255),
			normalized_bytes: z.int().min(8),
			normalized_sha256: z.string().regex(/^[a-f0-9]{64}$/u),
			stage_twips: z.strictObject({
				x_min: z.int(),
				x_max: z.int(),
				y_min: z.int(),
				y_max: z.int()
			}),
			frame_rate_raw: z.int().min(0).max(65535),
			frame_rate: z.number().min(0),
			frame_count: z.int().min(0).max(65535),
			action_script_3: z.boolean().nullable(),
			top_level_tag_counts: z.array(z.strictObject({
				code: z.int().min(0).max(1023),
				count: z.int().positive()
			}))
		});
		swfBinaryDataMetadataSchema = z.strictObject({
			kind: z.literal("swf-binary-data"),
			character_id: z.int().min(1).max(65535),
			symbol_names: z.array(z.string()),
			normalized_tag_offset: z.int().min(8),
			normalized_payload_offset: z.int().min(8),
			nested_swf_signature: swfSignatureSchema.nullable()
		});
	})))();
}

// dist/domain/formatMetadata/mqlProgramMetadata.js
var mqlPropertySlotSchema, mqlUnknownHeaderFieldSchema, mqlProgramMetadataSchema, mqlProgramEntryMetadataSchema;
function init_mqlProgramMetadata() {
	return (init_mqlProgramMetadata = __esmMin((() => {
		init_primitives();
		mqlPropertySlotSchema = z.strictObject({
			offset,
			state: z.enum([
				"declared",
				"empty",
				"malformed"
			]),
			text: z.string().max(128).nullable()
		});
		mqlUnknownHeaderFieldSchema = z.strictObject({
			offset,
			width: z.union([z.literal(2), z.literal(4)]),
			value: uint32
		});
		mqlProgramMetadataSchema = z.strictObject({
			kind: z.literal("mql-program"),
			/** `ex4` (magic `EX-`, MetaTrader 4) or `ex5` (magic `EX5`, MetaTrader 5). */
			container: z.enum(["ex4", "ex5"]),
			/** Byte 3, named only where observed; anything else is `unknown`. */
			program_type: z.enum([
				"script",
				"expert",
				"library",
				"indicator",
				"unknown"
			]),
			program_type_code: uint8,
			/** The u16 at 0x06; for EX5 it matched the MetaTrader 5 terminal build. */
			build: uint16,
			properties: z.strictObject({
				copyright: mqlPropertySlotSchema,
				link: mqlPropertySlotSchema,
				version: mqlPropertySlotSchema
			}),
			/** The opaque span between the header and the resource table or end of file. */
			body: byteRange,
			resource_count: uint32,
			/** The resource table and payloads; null when the program has no resources. */
			resource_section: byteRange.nullable(),
			/** Nonzero header fields of unknown meaning; omitted fields are zero. */
			unknown_header_fields: z.array(mqlUnknownHeaderFieldSchema)
		});
		mqlProgramEntryMetadataSchema = z.strictObject({
			kind: z.literal("mql-program-entry"),
			role: z.enum(["body", "resource"]),
			/** Resource table position; null for the body. */
			table_index: uint32.nullable(),
			/** The resource name as declared, such as `res\\Close.bmp`; null for the body. */
			name: z.string().max(64).nullable(),
			/** Record field 0x0C; 2 for every bitmap observed. Null for the body. */
			resource_kind: uint32.nullable(),
			/** Record field 0x10; its ordering is unknown. Null for the body. */
			record_index: uint32.nullable(),
			/** Declared size before the unknown stored encoding. Null for the body. */
			unpacked_size: uint32.nullable()
		});
	})))();
}

// dist/domain/artifactFormatMetadata.js
var artifactFormatMetadataSchema, declaredFields, declarationsByKind, COMPARED_FORMAT_METADATA_KINDS, declarationOf, formatMetadataDeclaration;
function init_artifactFormatMetadata() {
	return (init_artifactFormatMetadata = __esmMin((() => {
		init_arFormat();
		init_dotnetAssemblyMetadata();
		init_dotnetResourcesMetadata();
		init_androidSuperImageMetadata();
		init_handheldRomMetadata();
		init_psxExeMetadata();
		init_macosPkgMetadata();
		init_packageAndGameMetadata();
		init_firmwareMetadata();
		init_androidAndSystemMetadata();
		init_gpuAssetMetadata();
		init_mediaAssetMetadata();
		init_swfMetadata();
		init_mqlProgramMetadata();
		init_luaBytecode();
		init_ndsRom();
		artifactFormatMetadataSchema = z.discriminatedUnion("kind", [
			godotPckMetadataSchema,
			godotPckEntryMetadataSchema,
			unityFsMetadataSchema,
			unityFsEntryMetadataSchema,
			wxapkgMetadataSchema,
			wxapkgEntryMetadataSchema,
			tarMetadataSchema,
			tarEntryMetadataSchema,
			arMetadataSchema,
			arEntryMetadataSchema,
			dotnetResourcesMetadataSchema,
			dotnetResourcesEntryMetadataSchema,
			dotnetAssemblyMetadataSchema,
			dotnetAssemblyResourceMetadataSchema,
			switchExecutableMetadataSchema,
			switchExecutableEntryMetadataSchema,
			amigaHunkMetadataSchema,
			amigaHunkEntryMetadataSchema,
			pyInstallerMetadataSchema,
			pyInstallerEntryMetadataSchema,
			dotnetBundleEntryMetadataSchema,
			bunStandaloneMetadataSchema,
			bunStandaloneEntryMetadataSchema,
			denoStandaloneMetadataSchema,
			denoStandaloneEntryMetadataSchema,
			nodeSeaMetadataSchema,
			nodeSeaEntryMetadataSchema,
			hexRecordsMetadataSchema,
			hexRecordRegionMetadataSchema,
			uImageMetadataSchema,
			uImageEntryMetadataSchema,
			androidOtaPayloadMetadataSchema,
			androidOtaPartitionMetadataSchema,
			macosPkgMetadataSchema,
			macosPkgEntryMetadataSchema,
			androidSparseImageMetadataSchema,
			androidSuperImageMetadataSchema,
			androidSuperPartitionMetadataSchema,
			ubiImageMetadataSchema,
			ubiVolumeMetadataSchema,
			romfsMetadataSchema,
			romfsEntryMetadataSchema,
			espImageMetadataSchema,
			espImageSegmentMetadataSchema,
			espImageSignatureBlockMetadataSchema,
			uf2MetadataSchema,
			uf2RegionMetadataSchema,
			ntfsMftMetadataSchema,
			systemdJournalMetadataSchema,
			auditdLogMetadataSchema,
			kubernetesAuditLogMetadataSchema,
			dfuSeMetadataSchema,
			dfuSeElementMetadataSchema,
			bfltMetadataSchema,
			bfltSegmentMetadataSchema,
			espFlashImageMetadataSchema,
			espFlashPartitionMetadataSchema,
			fitMetadataSchema,
			fitImageMetadataSchema,
			swfMetadataSchema,
			swfBinaryDataMetadataSchema,
			image4EntryMetadataSchema,
			image4MetadataSchema,
			mqlProgramMetadataSchema,
			mqlProgramEntryMetadataSchema,
			mcubootMetadataSchema,
			mcubootEntryMetadataSchema,
			qualcommMbnMetadataSchema,
			esp8266ImageMetadataSchema,
			androidBootImageMetadataSchema,
			androidBootImageEntryMetadataSchema,
			androidDtboMetadataSchema,
			androidDtboEntryMetadataSchema,
			androidVbmetaMetadataSchema,
			androidVbmetaEntryMetadataSchema,
			androidVbmetaDescriptorEntryMetadataSchema,
			iso9660MetadataSchema,
			iso9660EntryMetadataSchema,
			ddsMetadataSchema,
			glbMetadataSchema,
			ktxMetadataSchema,
			ktx2MetadataSchema,
			gpuAssetRegionMetadataSchema,
			oggOpusMetadataSchema,
			riffXma2MetadataSchema,
			bink2MetadataSchema,
			vulkanPipelineCacheMetadataSchema,
			mediaAssetRegionMetadataSchema,
			ndsMetadataSchema,
			ndsEntryMetadataSchema,
			luaBytecodeMetadataSchema,
			luaBytecodeEntryMetadataSchema,
			megaDriveRomMetadataSchema,
			megaDriveRomEntryMetadataSchema,
			gameBoyRomMetadataSchema,
			gameBoyRomEntryMetadataSchema,
			gbaRomMetadataSchema,
			gbaRomEntryMetadataSchema,
			n64RomMetadataSchema,
			n64RomEntryMetadataSchema,
			psxExeMetadataSchema,
			psxExeEntryMetadataSchema
		]);
		declaredFields = (...keys) => ({ declaration: (metadata) => {
			const facts = {};
			for (const key of keys) facts[key] = metadata[key];
			return facts;
		} });
		declarationsByKind = {
			"godot-pck": "Its fields come from the pack's own bytes, which content comparison covers.",
			"godot-pck-entry": "index and declared_offset are layout; flags and md5_status repeat occurrence facts; source_path spells Godot's lookup path in a version-dependent way. docs/godot-pck.md gives the evidence.",
			unityfs: "Its fields come from the bundle's own bytes, which content comparison covers.",
			/** What the directory declares for a member: its source path and raw node flags. Index and offset are layout. */
			"unityfs-entry": declaredFields("source_path", "flags"),
			wxapkg: "Its fields come from the package's own bytes, which content comparison covers.",
			"wxapkg-entry": "index is layout. source_path keeps the declared name, including a producer root prefix the occurrence path strips.",
			ar: "The archive kind and symbol table count are properties of the carrier bytes.",
			"ar-entry": {
				unreadable: (metadata) => metadata.mode === null ? ["mode"] : [],
				declaration: (metadata) => ({
					mode: metadata.mode,
					external: metadata.external,
					...metadata.external ? {
						source_path: metadata.source_path,
						member_bytes: metadata.member_bytes,
						...metadata.nested_member_offset === undefined ? {} : { nested_member_offset: metadata.nested_member_offset }
					} : {}
				})
			},
			"dotnet-resources": "The headers, type table and hash checks come from the resource set's own bytes, which content comparison covers.",
			/** Value identity that member bytes alone do not carry. */
			"dotnet-resources-entry": declaredFields("value_kind", "type_code", "user_type_name"),
			"dotnet-assembly": "The resource rows and directory come from the assembly's own bytes, which content comparison covers.",
			/** What the manifest declares beyond the bytes: its visibility flags. The offset is layout. */
			"dotnet-assembly-resource": declaredFields("flags"),
			tar: "Its fields come from the archive's own bytes, which content comparison covers.",
			/**
			* What a header declares about a member beyond its bytes: its type, its
			* permission bits and its link target. Offsets are layout; owners and
			* times vary between otherwise equal builds.
			*/
			"tar-entry": declaredFields("typeflag", "mode", "link_name"),
			pyinstaller: "Its fields come from the archive's own bytes, which content comparison covers.",
			/** Declaration identity that is stable across archive layout changes. */
			"pyinstaller-entry": declaredFields("container", "container_name", "source_name", "type_code"),
			"dotnet-bundle-entry": "Its fields come from the host's bundle manifest, whose bytes the host's content comparison covers.",
			"bun-standalone": "Its fields come from the carrier's own bytes, which content comparison covers.",
			"bun-standalone-entry": "Its fields come from the carrier's module graph, whose bytes the carrier's content comparison covers.",
			"deno-standalone": "Its fields come from the carrier's own bytes, which content comparison covers.",
			"deno-standalone-entry": "Its fields come from the carrier's Deno section, whose bytes the carrier's content comparison covers.",
			"node-sea": "Its fields come from the carrier's own bytes, which content comparison covers.",
			/** Runtime member identity, independent of blob layout and directory order. */
			"node-sea-entry": declaredFields("role", "source_path"),
			"hex-records": "Its fields come from the file's own records, which content comparison covers.",
			"hex-record-region": "start_address and end_address restate the region's path, and length follows from them; record and line counts are layout.",
			"switch-executable": "Its header facts come from the executable's own bytes, which content comparison covers.",
			"switch-executable-entry": "role restates the entry's path, offsets and sizes are layout, and declared and observed hashes come from the executable's bytes, which content comparison covers.",
			uimage: "Its header facts come from the image's own bytes, which content comparison covers.",
			"uimage-entry": "role and index restate the entry's path; its stored bytes are compared by content.",
			"android-boot-image": "Its header facts come from the image's own bytes, which content comparison covers.",
			"android-boot-image-entry": "role and index restate the entry's path, compression is observed from its bytes, and load addresses, names and board IDs come from the image header or vendor ramdisk table, which the image's content comparison covers.",
			"android-dtbo": "Its header facts come from the image's own bytes, which content comparison covers.",
			"android-dtbo-entry": "index, offset, size, id, rev, flags, custom words, compression, and FDT magic observation come from the container's table and stored entry bytes, which container and entry content comparison cover.",
			"android-vbmeta": "Its header and descriptor facts come from the image's own bytes, which content comparison covers. Signatures and digests are recorded and not verified.",
			"android-vbmeta-entry": "role restates the entry's path; its stored bytes are compared by content.",
			"android-vbmeta-descriptor": "index and tag name restate the entry's path; its stored descriptor bytes are compared by content.",
			iso9660: "Its fields come from the image's own volume descriptors, which content comparison covers.",
			"iso9660-entry": "index, extent location and extent layout are layout; identifier restates the entry's path with its stored version suffix, and flags and dates come from directory records, which the image's content comparison covers.",
			"android-ota-payload": "Its header and manifest facts come from the payload's own bytes, which content comparison covers. Signatures are counted, not verified.",
			"android-ota-partition": "name and index restate the entry's path; reconstructed partition bytes are compared by content when they are extractable.",
			"macos-pkg": "Its fields come from the package's own bytes, which content comparison covers.",
			"macos-pkg-entry": "role and layout restate the entry; stored bytes are compared by content.",
			"android-sparse-image": "Its header and chunk facts come from the image's own bytes, which content comparison covers. Checksums are recorded, not verified.",
			"android-super-image": "Its geometry and metadata copy facts come from the image's own bytes, which content comparison covers.",
			"android-super-partition": "Partition and extent declarations come from the checksummed metadata. Partition payloads have no independent content comparison.",
			"ubi-image": "Its header layout, eraseblock counts and volume table come from the image's own bytes, which content comparison covers.",
			romfs: "Its superblock facts and walk counts come from the filesystem image's own bytes, which content comparison covers.",
			/**
			* What a romfs entry header declares beyond its bytes: its type, executable
			* bit, and for a hard link the logical path of its target. Header offsets are
			* layout, so a hard link compares by target path, and an unresolved target
			* stays unknown. The stored name compares exactly, since the logical path
			* normalizes it to NFC or replaces an unsafe name. A name stored as
			* non-UTF-8 bytes also compares by those bytes, so its Latin-1 spelling never
			* equals the same characters stored as UTF-8.
			*/
			"romfs-entry": {
				declaration: (metadata) => metadata.entry_type === "hardlink" ? {
					entry_type: metadata.entry_type,
					executable: metadata.executable,
					source_name: metadata.source_name,
					source_name_bytes_hex: metadata.source_name_bytes_hex ?? null,
					hardlink_target: metadata.hardlink_target ?? null
				} : {
					entry_type: metadata.entry_type,
					executable: metadata.executable,
					source_name: metadata.source_name,
					source_name_bytes_hex: metadata.source_name_bytes_hex ?? null
				},
				unreadable: (metadata) => metadata.entry_type === "hardlink" && metadata.hardlink_target == null ? ["hardlink_target"] : []
			},
			/**
			* How the volume table declares a volume, independent of PEB placement.
			* The volume ID is a lookup identity, so renumbering is a change.
			*/
			"ubi-volume": declaredFields("id", "name", "name_bytes_hex", "type", "reserved_pebs", "alignment", "update_marker", "flags"),
			"esp-image": "Its fields come from the image's own bytes, which content comparison covers.",
			"esp8266-image": "Its fields come from the image's own bytes, which content comparison covers.",
			/**
			* What a segment header declares: where its bytes load and how many there
			* are. Header offsets are layout, and the classification is derived.
			*/
			"esp-image-segment": declaredFields("load_addr", "data_len"),
			"esp-image-signature-block": "Its fields come from the block's own bytes, which content comparison covers, and image_digest_matches follows the image's content.",
			uf2: "Its counts come from the file's own blocks, which content comparison covers, and family_name_registry names REA's label registry.",
			"uf2-region": "Its familyID and addresses are in its path, family_name is REA's label for the familyID, and its block counts and positions are layout; content comparison covers its bytes.",
			"ntfs-mft": "Its fields come from the file's own FILE record headers and resident file-name attributes, which content comparison covers.",
			"systemd-journal": "Its fields come from the file's own header and object headers, which content comparison covers.",
			"auditd-log": "Its fields come from the file's own record headers, which content comparison covers.",
			"kubernetes-audit-log": "Its fields come from the file's own audit event lines, which content comparison covers.",
			dfuse: "Its fields come from the file's own prefix, target headers and suffix, which content comparison covers.",
			/** The device memory an element targets, which its path and bytes do not show. */
			"dfuse-element": declaredFields("alternate_setting", "target_name"),
			bflt: "Its fields come from the file's own 64-byte header and relocation table, which content comparison covers.",
			"bflt-segment": "Its segment name is in its path and its offset and length are layout; content comparison covers its bytes.",
			"amiga-hunk": "Its fields come from the file's own hunk header and blocks, which content comparison covers.",
			/**
			* Memory, extended memory flags and the allocated size are header facts. The hunk index and role
			* are the entry path, and content comparison covers the stored bytes.
			*/
			"amiga-hunk-entry": declaredFields("memory", "extended_flags", "declared_bytes"),
			"esp-flash-image": "Its fields come from the dump's bytes and from the caller's flash_offset and partition_table_offset, which are target identity; each partition's range, compared by content, reflects them.",
			/**
			* What a partition entry declares; its index is layout, and the written
			* fields are observed from its bytes, which content comparison covers.
			*/
			"esp-flash-partition": declaredFields("label", "label_hex", "type", "subtype", "flash_address", "size", "encrypted", "readonly", "unknown_flags"),
			dds: "Its header facts come from the texture's own bytes, which content comparison covers.",
			glb: "Its header, chunk and JSON facts come from the model's own bytes, which content comparison covers.",
			ktx: "Its header facts come from the texture's own bytes, which content comparison covers.",
			ktx2: "Its header and index facts come from the texture's own bytes, which content comparison covers.",
			"gpu-asset-region": "role and index restate the region's path; its stored bytes are compared by content.",
			"ogg-opus": "Its header facts come from the stream's own bytes, which content comparison covers.",
			"riff-xma2": "Its chunk and fmt facts come from the WAVE's own bytes, which content comparison covers.",
			bink2: "Its header facts come from the video's own bytes, which content comparison covers.",
			"vulkan-pipeline-cache": "Its header facts come from the cache's own bytes, which content comparison covers.",
			"media-asset-region": "role and index restate the region's path; its stored bytes are compared by content.",
			nds: "Its header and table facts come from the ROM's own bytes, which content comparison covers.",
			"lua-bytecode": "Its header facts come from the chunk's own bytes, which content comparison covers.",
			/** What the prototype declares beyond its instruction bytes. The code range is layout. */
			"lua-bytecode-entry": declaredFields("source", "linedefined", "lastlinedefined", "parameters", "is_vararg", "max_stack", "instructions", "constants", "upvalues", "children", "line_info"),
			"n64-rom": "Its header, CIC and CRC facts come from the ROM's own bytes, which content comparison covers. source_order names the dump, not a change in the served image.",
			"n64-rom-entry": "role repeats the member path. source_order and decoded name the dump order; the served bytes are compared by content.",
			"psx-exe": "Its header facts come from the executable's own bytes, which content comparison covers.",
			"psx-exe-entry": "role repeats the member path and load_address is in the header bytes; content comparison covers its bytes.",
			/**
			* CPU load and entry addresses and overlay RAM and initialization facts.
			* The role restates the path, and the file and overlay IDs describe layout.
			* Ordinary filesystem files (`role: "file"`) declare neither CPU nor overlay
			* facts, so they return no declaration and compare purely by content against
			* extracted directories.
			*/
			"nds-entry": { declaration: ({ role, ram_address, entry_address, overlay }) => role === "file" ? undefined : {
				ram_address,
				entry_address,
				overlay: overlay === null ? null : {
					ram_address: overlay.ram_address,
					ram_size: overlay.ram_size,
					bss_size: overlay.bss_size,
					static_init_start: overlay.static_init_start,
					static_init_end: overlay.static_init_end,
					flags: overlay.flags
				}
			} },
			"game-boy-rom": "Its header and checksum facts come from the ROM's own bytes, which content comparison covers.",
			"game-boy-rom-entry": "Its role is in its path; content comparison covers its bytes.",
			"gba-rom": "Its header and checksum facts come from the ROM's own bytes, which content comparison covers.",
			"gba-rom-entry": "Its role is in its path; content comparison covers its bytes.",
			"mega-drive-rom": "Its header and vector facts come from the ROM's own bytes, which content comparison covers.",
			"mega-drive-rom-entry": "Its role is in its path and its image offset is layout; content comparison covers its bytes.",
			swf: "The carrier and normalized digests identify the stored file and its decoded representation. Content comparison covers stored bytes.",
			"swf-binary-data": declaredFields("symbol_names"),
			fit: "Its fields come from the FIT's own bytes, which content comparison covers.",
			mcuboot: "Its header and TLV facts come from the image's own bytes, which content comparison covers.",
			"mcuboot-entry": "role restates the entry's path; stored bytes are compared by content when unencrypted.",
			"qualcomm-mbn": "Its header and hash-segment facts come from the image's own bytes, which content comparison covers. Signatures are located, not verified.",
			"apple-img4": "Its fields come from the container's own DER, which content comparison covers. Keybag values are not recorded.",
			"mql-program": "Its fields come from the program's own header and resource table, which content comparison covers.",
			/**
			* A resource's record fields live in the resource table, outside the stored
			* payload that content comparison hashes. Role and table index are layout;
			* the body declares nothing. A resource whose name is not well-formed UTF-16LE
			* has no readable name, which is unknown rather than a declared value.
			*/
			"mql-program-entry": {
				unreadable: ({ role, name }) => role === "resource" && name === null ? ["name"] : [],
				declaration: ({ role, name, resource_kind, record_index, unpacked_size }) => role === "body" ? undefined : {
					name,
					resource_kind,
					record_index,
					unpacked_size
				}
			},
			"apple-img4-entry": "Role, encryption and compression restate the entry path and the root facts; decoded is always false.",
			/**
			* Payload interpretation and sharing declarations, independent of FIT
			* placement: the image's name, index and data position are layout.
			*/
			"fit-image": {
				...declaredFields("type", "arch", "os", "compression", "load", "entry", "image_data", "cipher_present", "cipher_algo"),
				unreadable: (metadata) => metadata.unreadable_fields
			}
		};
		COMPARED_FORMAT_METADATA_KINDS = Object.entries(declarationsByKind).flatMap(([kind, entry]) => typeof entry === "string" ? [] : [kind]);
		declarationOf = (kind, metadata) => {
			const entry = declarationsByKind[kind];
			if (typeof entry === "string") return undefined;
			const facts = entry.declaration(metadata);
			return facts === undefined ? undefined : {
				kind,
				facts,
				unreadable: entry.unreadable?.(metadata) ?? []
			};
		};
		formatMetadataDeclaration = (metadata) => metadata === undefined ? undefined : declarationOf(metadata.kind, metadata);
	})))();
}

// dist/domain/artifactGraph.js
var artifactTraversalOmissionKindSchema, sha256Schema, artifactIdSchema, occurrenceIdSchema, edgeIdSchema, manifestIdSchema, extractionIdSchema, contradictionIdSchema, boundedRelativePathSchema, artifactKindSchema, ARTIFACT_FORMAT_IDS, artifactFormatSchema, artifactContentFormatSchema, artifactByteRangeSchema, artifactCommandSchema, artifactNodeSchema, artifactLinkTargetSchema, artifactOccurrenceSchema, integrityContradictionBaseSchema, integrityContradictionSchema, artifactEdgeSchema, artifactGraphManifestSchema, artifactInventoryCoverageSchema, artifactInventoryResultSchema, extractedArtifactSchema, artifactExtractionManifestSchema, artifactExtractionResultSchema, artifactRootOccurrence, artifactOccurrenceRelationshipCoverage;
function init_artifactGraph() {
	return (init_artifactGraph = __esmMin((() => {
		init_coverage();
		init_artifactIntegrity();
		init_artifactFormatMetadata();
		init_artifactReaderLimits();
		init_digests();
		init_inesContainer();
		init_zipPackageFormat();
		init_directoryTreeDigest();
		artifactTraversalOmissionKindSchema = z.enum([
			"fifo",
			"socket",
			"block-device",
			"character-device",
			"unsupported",
			"directory-descendants"
		]);
		sha256Schema = z.string().regex(/^[a-f0-9]{64}$/u);
		artifactIdSchema = prefixedDigestSchema("art");
		occurrenceIdSchema = prefixedDigestSchema("occ");
		edgeIdSchema = prefixedDigestSchema("edge");
		manifestIdSchema = prefixedDigestSchema("agm");
		extractionIdSchema = prefixedDigestSchema("aex");
		contradictionIdSchema = prefixedDigestSchema("ic");
		boundedRelativePathSchema = z.string().min(1).refine((path) => !path.startsWith("/") && path.split("/").every((part) => part !== "" && part !== ".."), "Expected a normalized relative POSIX path without traversal");
		artifactKindSchema = z.enum([
			"container",
			"executable",
			"dynamic-library",
			"framework",
			"native-addon",
			"javascript",
			"source-map",
			"plist",
			"entitlements",
			"resource",
			"universal-slice",
			"package-metadata",
			"unknown"
		]);
		ARTIFACT_FORMAT_IDS = [
			"dotnet-bundle",
			"dotnet-assembly",
			"bun-standalone",
			"deno-standalone",
			"dmg",
			"zip",
			"pkg",
			"asar",
			"ines",
			"game-boy-rom",
			"gba-rom",
			"nds",
			"lua-bytecode",
			"mega-drive-rom",
			"n64-rom",
			"psx-exe",
			"godot-pck",
			"unityfs",
			"wxapkg",
			"tar",
			"ar",
			"dotnet-resources",
			"dds",
			"glb",
			"ktx",
			"ktx2",
			"ogg-opus",
			"riff-xma2",
			"bink2",
			"vulkan-pipeline-cache",
			"uimage",
			"nso",
			"nro",
			"android-boot-image",
			"android-dtbo",
			"android-ota-payload",
			"android-vbmeta",
			"android-sparse-image",
			"android-super-image",
			"ubi-image",
			"romfs",
			"iso9660",
			"uefi",
			"javascript-bundle",
			"source-map",
			"mach-o-universal",
			"mach-o",
			"elf",
			"pe",
			"dos-mz",
			"dos-com",
			"raw-binary",
			"gamecube-dol",
			"hopper",
			"analysis-database",
			...ZIP_APPLICATION_PACKAGE_FORMATS,
			"plist",
			"entitlements",
			"directory",
			"file",
			"pyinstaller",
			"node-sea",
			"intel-hex",
			"srec",
			"esp-image",
			"uf2",
			"dfuse",
			"amiga-hunk",
			"bflt",
			"esp-flash-image",
			"fit",
			"swf",
			"mcuboot",
			"qualcomm-mbn",
			"apple-img4",
			"mql-program",
			"esp8266-image",
			"ntfs-mft",
			"systemd-journal",
			"auditd-log",
			"kubernetes-audit-log",
			"evtx",
			"sqlite",
			"windows-shortcut",
			"python-pyc",
			"baml",
			"devicetree",
			"esp-nvs",
			"deb",
			"labview-rsrc",
			"hermes-bytecode",
			"unknown"
		];
		artifactFormatSchema = z.enum(ARTIFACT_FORMAT_IDS);
		artifactContentFormatSchema = artifactFormatSchema.extract([
			"ines",
			"game-boy-rom",
			"gba-rom",
			"nds",
			"lua-bytecode",
			"mega-drive-rom",
			"n64-rom",
			"psx-exe",
			"zip",
			"godot-pck",
			"unityfs",
			"wxapkg",
			"tar",
			"ar",
			"dotnet-resources",
			"dds",
			"glb",
			"ktx",
			"ktx2",
			"ogg-opus",
			"riff-xma2",
			"bink2",
			"vulkan-pipeline-cache",
			"uimage",
			"nso",
			"nro",
			"android-boot-image",
			"android-dtbo",
			"android-ota-payload",
			"android-vbmeta",
			"android-sparse-image",
			"android-super-image",
			"ubi-image",
			"romfs",
			"iso9660",
			"uefi",
			"intel-hex",
			"srec",
			"esp-image",
			"uf2",
			"dfuse",
			"amiga-hunk",
			"bflt",
			"fit",
			"swf",
			"mcuboot",
			"qualcomm-mbn",
			"apple-img4",
			"mql-program",
			"esp8266-image",
			"ntfs-mft",
			"systemd-journal",
			"auditd-log",
			"kubernetes-audit-log",
			"mach-o-universal",
			"mach-o",
			"elf",
			"pe",
			"dos-mz",
			"plist",
			"evtx",
			"sqlite",
			"windows-shortcut",
			"python-pyc",
			"baml",
			"devicetree",
			"esp-nvs",
			"deb",
			"labview-rsrc",
			"hermes-bytecode",
			"directory",
			"file",
			"unknown"
		]);
		artifactByteRangeSchema = z.object({
			offset: z.int().min(0),
			length: z.int().min(0)
		});
		artifactCommandSchema = z.object({
			tool: z.string().min(1),
			arguments: z.array(z.string()),
			tool_version: z.string().nullable(),
			executable_sha256: sha256Schema.nullable(),
			exit_code: z.int().nullable(),
			effects: z.array(z.enum([
				"read",
				"write",
				"mount"
			]))
		});
		artifactNodeSchema = z.object({
			artifact_id: artifactIdSchema,
			format: artifactContentFormatSchema,
			sha256: sha256Schema,
			size: z.int().min(0).max(Number.MAX_SAFE_INTEGER),
			media_type: z.string().min(1).nullable(),
			architecture: z.string().min(1).nullable(),
			content_state: z.enum([
				"materialized",
				"embedded",
				"virtual"
			]),
			limitations: z.array(z.string())
		});
		artifactLinkTargetSchema = z.strictObject({
			text: z.string().nullable(),
			hex: z.string().regex(/^(?:[a-f0-9]{2})*$/u)
		});
		artifactOccurrenceSchema = z.object({
			occurrence_id: occurrenceIdSchema,
			artifact_id: artifactIdSchema.nullable(),
			parent_occurrence_id: occurrenceIdSchema.nullable(),
			/** Producer coverage of this occurrence's modeled relationships. Historical omission is unknown. */
			relationship_coverage: completeOrUnknownCoverageSchema.exactOptional(),
			logical_path: boundedRelativePathSchema,
			entry_kind: z.enum([
				"file",
				"directory",
				"symlink",
				"slice",
				"metadata"
			]),
			artifact_kind: artifactKindSchema,
			artifact_format: artifactFormatSchema,
			declared_size: z.int().min(0).max(Number.MAX_SAFE_INTEGER).nullable(),
			compressed_size: z.int().min(0).max(Number.MAX_SAFE_INTEGER).nullable(),
			executable: z.boolean().nullable(),
			encrypted: z.boolean(),
			/** Reader-observed ASAR storage; omission leaves historical storage unknown. */
			unpacked: z.boolean().exactOptional(),
			hash_status: z.enum([
				"verified",
				"mismatched",
				"not-hashed",
				"unavailable"
			]),
			source_location: artifactByteRangeSchema.nullable(),
			/** Exact reader-source path or opaque key, including an observed empty key. */
			source_path: z.string().exactOptional(),
			declared_integrity: artifactIntegrityClaimSchema.exactOptional(),
			format_metadata: artifactFormatMetadataSchema.exactOptional(),
			/** A symlink's stored target, when the reader read it; never followed. */
			link_target: artifactLinkTargetSchema.exactOptional(),
			limitations: z.array(z.string())
		});
		integrityContradictionBaseSchema = z.object({
			contradiction_id: contradictionIdSchema,
			occurrence_id: occurrenceIdSchema,
			parent_artifact_id: artifactIdSchema,
			logical_path: boundedRelativePathSchema,
			entry_kind: z.enum(["file", "slice"]),
			unpacked: z.boolean(),
			trust: z.literal("observed-untrusted"),
			provenance: z.literal("container-integrity-metadata-versus-observed-bytes"),
			limitations: z.array(z.string()).min(1)
		});
		integrityContradictionSchema = z.union([
			integrityContradictionBaseSchema.extend({
				...artifactSha256PairSchema.shape,
				/** Present when PE Authenticode stripping restores the declared SHA-256. */
				signing_explanation: signedAfterPackingExplanationSchema.exactOptional()
			}),
			integrityContradictionBaseSchema.extend(artifactMd5PairSchema.shape),
			integrityContradictionBaseSchema.extend(artifactDfuCrc32PairSchema.shape),
			integrityContradictionBaseSchema.extend(artifactCrc32PairSchema.shape)
		]);
		artifactEdgeSchema = z.object({
			edge_id: edgeIdSchema,
			ordinal: z.int().min(0),
			parent_artifact_id: artifactIdSchema,
			relation: z.enum([
				"contains",
				"extracts",
				"slice-of",
				"embeds",
				"loads",
				"maps-source",
				"derived-from"
			]),
			occurrence_id: occurrenceIdSchema,
			producer: artifactCommandSchema.nullable()
		});
		artifactGraphManifestSchema = z.object({
			manifest_id: manifestIdSchema,
			root_artifact_id: artifactIdSchema,
			root_sha256: sha256Schema,
			root_format: artifactFormatSchema,
			graph_sha256: sha256Schema,
			node_count: z.int().min(1),
			occurrence_count: z.int().min(1),
			edge_count: z.int().min(0)
		});
		artifactInventoryCoverageSchema = z.strictObject({
			scope: z.enum(["root", "container-entries"]),
			status: completeOrUnknownCoverageSchema
		});
		artifactInventoryResultSchema = z.strictObject({
			effective_limits: artifactReaderLimitsSchema.exactOptional().describe("Accepted resource policy when selected; each format group applies only if that format is encountered. Not measured process memory or confirmation every reader ran."),
			manifest: artifactGraphManifestSchema,
			root_digest: directoryRootDigestSchema.exactOptional().describe("A directory root's content-addressed tree digest. Complete only when every member was examined; partial names why and has no digest."),
			nodes: z.array(artifactNodeSchema),
			occurrences: z.array(artifactOccurrenceSchema),
			edges: z.array(artifactEdgeSchema),
			provenance: z.array(artifactCommandSchema),
			ines: inesInventorySchema.exactOptional(),
			integrity_contradictions: z.array(integrityContradictionSchema),
			coverage: artifactInventoryCoverageSchema,
			limitations: z.array(z.string())
		});
		extractedArtifactSchema = z.object({
			artifact_id: artifactIdSchema,
			relative_path: boundedRelativePathSchema,
			sha256: sha256Schema,
			bytes_written: z.int().min(0).max(Number.MAX_SAFE_INTEGER),
			created: z.boolean(),
			limitations: z.array(z.string()).min(1).exactOptional().describe("The inventory occurrence's own limitations, such as a case-folding collision or a normalized member name; absent when it has none")
		});
		artifactExtractionManifestSchema = z.object({
			extraction_id: extractionIdSchema,
			source_manifest_id: manifestIdSchema,
			selected_occurrence_ids: z.array(occurrenceIdSchema),
			files_sha256: sha256Schema,
			output_root_alias: z.literal("$OUTPUT_ROOT")
		});
		artifactExtractionResultSchema = z.object({
			effective_limits: artifactReaderLimitsSchema.exactOptional(),
			manifest: artifactGraphManifestSchema,
			extraction_manifest: artifactExtractionManifestSchema,
			output_root: z.string().min(1),
			artifacts: z.array(extractedArtifactSchema),
			containment_verified: z.boolean(),
			cleanup: z.object({
				attempted: z.boolean(),
				verified: z.boolean(),
				residual_paths: z.array(boundedRelativePathSchema)
			}),
			coverage: artifactInventoryCoverageSchema,
			provenance: z.array(artifactCommandSchema),
			integrity_contradictions: z.array(integrityContradictionSchema),
			limitations: z.array(z.string())
		});
		artifactRootOccurrence = (inventory) => inventory.occurrences.find(({ logical_path }) => logical_path === ".");
		artifactOccurrenceRelationshipCoverage = (occurrence) => occurrence.relationship_coverage ?? "unknown";
	})))();
}

export { ARTIFACT_FORMAT_IDS, KUBERNETES_AUDIT_LOG_MAX_FILE_BYTES, androidOtaPayloadMetadataSchema, androidVbmetaMetadataSchema, artifactEdgeSchema, artifactExtractionResultSchema, artifactFormatMetadataSchema, artifactGraphManifestSchema, artifactInventoryCoverageSchema, artifactInventoryResultSchema, artifactNodeSchema, artifactOccurrenceRelationshipCoverage, artifactOccurrenceSchema, artifactRootOccurrence, artifactTraversalOmissionKindSchema, auditdLogMetadataSchema, createKubernetesAuditLogDecoder, espAppDescriptorSchema, espBootloaderDescriptorSchema, espFlashImageFactsSchema, espFlashImageMetadataSchema, espImageMetadataSchema, espImageSegmentMetadataSchema, formatMetadataDeclaration, image4MetadataSchema, init_androidAndSystemMetadata, init_artifactFormatMetadata, init_artifactGraph, init_firmwareMetadata, init_kubernetesAuditLog, integrityContradictionSchema, kubernetesAuditLogMetadataSchema, mcubootMetadataSchema, ntfsMftMetadataSchema, systemdJournalMetadataSchema, systemdJournalObjectHeaderSchema, ubiImageMetadataSchema };