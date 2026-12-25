import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, coverageStatusSchema, digestSchema, init_artifactReportSource, init_coverage, init_digests, init_localPath, init_parameterBudget, parameterBudgetLimitFor, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { BinaryReader, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { artifactSummaryView, init_analysisViewBase, producerSummarySchema } from "./analysisViewBase-BjftrRzU.js";
import { createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { createSummaryTextBound, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";

// dist/domain/vsix/vsixPackage.js
var VSIX_PACKAGE_FORMAT, uint, MAX_INSPECT_VSIX_PACKAGE_FILE_BYTES, MAX_INSPECT_VSIX_PACKAGE_ENTRIES, MAX_INSPECT_VSIX_PACKAGE_MANIFEST_BYTES, MAX_INSPECT_VSIX_PACKAGE_MANIFEST_XML_NODES, MAX_INSPECT_VSIX_PACKAGE_MANIFEST_JSON_VALUES, MAX_INSPECT_VSIX_PACKAGE_MEMBER_BYTES, VSIX_COMMANDS_CAP, VSIX_PACKAGE_BUDGETS, vsixPackageBudgetLimit, VSIX_INTERESTING_MEMBER_KINDS, VSIX_MEMBER_KINDS, isVsixInterestingMemberKind, vsixPackageLogicalPath, vsixPackagePathTraverses, fileName, vsixPackagePathKind, vsixMemberMagicKind, vsixActivationIsEager, inspectVsixPackageInputSchema, nullableText, identityFieldSchema, entryPointSchema, activationEventSchema, contributeKeySchema, contributeCommandSchema, declaredIdsSchema, workspaceCapabilitySchema, assetSchema, contentSchema, interestingMemberSchema, memberKindCountsSchema, manifestSourceSchema, vsixPackageSchema;
function init_vsixPackage() {
	return (init_vsixPackage = __esmMin((() => {
		init_parameterBudget();
		init_binaryContainer();
		init_artifactReportSource();
		init_digests();
		init_localPath();
		init_coverage();
		VSIX_PACKAGE_FORMAT = "vsix-package";
		uint = z.number().int().min(0).max(0xffffffff);
		MAX_INSPECT_VSIX_PACKAGE_FILE_BYTES = 536870912;
		MAX_INSPECT_VSIX_PACKAGE_ENTRIES = 65536;
		MAX_INSPECT_VSIX_PACKAGE_MANIFEST_BYTES = 16 * 1024 * 1024;
		MAX_INSPECT_VSIX_PACKAGE_MANIFEST_XML_NODES = 1048576;
		MAX_INSPECT_VSIX_PACKAGE_MANIFEST_JSON_VALUES = 1048576;
		MAX_INSPECT_VSIX_PACKAGE_MEMBER_BYTES = 16 * 1024 * 1024;
		VSIX_COMMANDS_CAP = 32;
		VSIX_PACKAGE_BUDGETS = {
			max_file_bytes: {
				unit: "bytes",
				minimum: 16,
				maximum: MAX_INSPECT_VSIX_PACKAGE_FILE_BYTES,
				default_value: 67108864
			},
			max_entries: {
				unit: "count",
				minimum: 1,
				maximum: MAX_INSPECT_VSIX_PACKAGE_ENTRIES,
				default_value: 4096
			},
			max_manifest_bytes: {
				unit: "bytes",
				minimum: 1,
				maximum: MAX_INSPECT_VSIX_PACKAGE_MANIFEST_BYTES,
				default_value: 1048576
			},
			max_member_bytes: {
				unit: "bytes",
				minimum: 1,
				maximum: MAX_INSPECT_VSIX_PACKAGE_MEMBER_BYTES,
				default_value: 1048576
			}
		};
		vsixPackageBudgetLimit = parameterBudgetLimitFor(VSIX_PACKAGE_BUDGETS);
		VSIX_INTERESTING_MEMBER_KINDS = [
			"native_addon",
			"wasm",
			"executable",
			"shell_script",
			"nested_archive"
		];
		VSIX_MEMBER_KINDS = [
			"vsixmanifest",
			"package_json",
			"content_types",
			"opc",
			"signature",
			"javascript",
			...VSIX_INTERESTING_MEMBER_KINDS,
			"unknown"
		];
		isVsixInterestingMemberKind = (kind) => VSIX_INTERESTING_MEMBER_KINDS.includes(kind);
		vsixPackageLogicalPath = (name) => name.replaceAll("\\", "/").replace(/^(?:\.\/)+/u, "");
		vsixPackagePathTraverses = (name) => {
			const logical = vsixPackageLogicalPath(name);
			if (logical.startsWith("/") || /^[a-zA-Z]:(?:\/|$)/u.test(logical)) return true;
			return logical.split("/").includes("..");
		};
		fileName = (logical) => {
			const slash = logical.lastIndexOf("/");
			return slash === -1 ? logical : logical.slice(slash + 1);
		};
		vsixPackagePathKind = (name) => {
			const logical = vsixPackageLogicalPath(name);
			const lower = logical.toLowerCase();
			if (lower === "[content_types].xml") return "content_types";
			if (lower === "extension.vsixmanifest") return "vsixmanifest";
			if (lower === "extension/package.json") return "package_json";
			if (lower === "extension.signature.p7s" || lower === ".signature.manifest" || lower.endsWith("/extension.signature.p7s") || lower.endsWith("/.signature.manifest")) return "signature";
			if (lower === "_rels/.rels" || lower.startsWith("_rels/") || lower.endsWith(".rels")) return "opc";
			const base = fileName(lower);
			if (base.endsWith(".node")) return "native_addon";
			if (base.endsWith(".wasm")) return "wasm";
			if (base.endsWith(".sh") || base.endsWith(".bash") || base.endsWith(".ps1") || base.endsWith(".cmd") || base.endsWith(".bat")) return "shell_script";
			if (base.endsWith(".exe") || base.endsWith(".com") || base.endsWith(".dll") || base.endsWith(".dylib") || /\.so(?:\.\d+)*$/u.test(base)) return "executable";
			if (base.endsWith(".zip") || base.endsWith(".vsix") || base.endsWith(".nupkg") || base.endsWith(".jar") || base.endsWith(".war") || base.endsWith(".ear") || base.endsWith(".tar") || base.endsWith(".gz") || base.endsWith(".tgz") || base.endsWith(".7z") || base.endsWith(".rar")) return "nested_archive";
			if (base.endsWith(".js") || base.endsWith(".cjs") || base.endsWith(".mjs")) return "javascript";
			return "unknown";
		};
		vsixMemberMagicKind = (bytes) => {
			if (bytes.length >= 2 && bytes[0] === 35 && bytes[1] === 33) return "shell_script";
			if (bytes.length < 4) return undefined;
			const prefix = Buffer.from(bytes.subarray(0, Math.min(bytes.length, 16)));
			const reader = new BinaryReader(prefix, true, "vsix-member");
			const b0 = reader.u8(0);
			const b1 = reader.u8(1);
			const b2 = reader.u8(2);
			const b3 = reader.u8(3);
			if (b0 === 0 && b1 === 97 && b2 === 115 && b3 === 109) return "wasm";
			if (b0 === 127 && b1 === 69 && b2 === 76 && b3 === 70) return "executable";
			if (b0 === 77 && b1 === 90) return "executable";
			const be = (b0 << 24 | b1 << 16 | b2 << 8 | b3) >>> 0;
			if (be === 0xfeedface || be === 0xfeedfacf || be === 0xcefaedfe || be === 0xcffaedfe || be === 0xcafebabe || be === 0xbebafeca) return "executable";
			if (b0 === 80 && b1 === 75 && (b2 === 3 || b2 === 5 || b2 === 7)) return "nested_archive";
			if (b0 === 31 && b1 === 139) return "nested_archive";
			if (b0 === 55 && b1 === 122 && b2 === 188 && b3 === 175) return "nested_archive";
			return undefined;
		};
		vsixActivationIsEager = (event) => event === "*" || event === "onStartupFinished";
		inspectVsixPackageInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a VS Code .vsix package"),
			max_file_bytes: parameterBudgetSchema(VSIX_PACKAGE_BUDGETS.max_file_bytes).describe("Maximum stable artifact bytes to read (default 64 MiB)"),
			max_entries: parameterBudgetSchema(VSIX_PACKAGE_BUDGETS.max_entries).describe("Maximum ZIP entries to inventory; exceeding the budget fails without partial success"),
			max_manifest_bytes: parameterBudgetSchema(VSIX_PACKAGE_BUDGETS.max_manifest_bytes).describe("Maximum expanded bytes to decode for extension.vsixmanifest and extension/package.json; exceeding the budget fails without partial success"),
			max_member_bytes: parameterBudgetSchema(VSIX_PACKAGE_BUDGETS.max_member_bytes).describe("Maximum expanded bytes hashed for one native addon, wasm, executable, shell script, or nested archive; exceeding the budget lists the member without a digest")
		});
		nullableText = z.string().min(1).nullable();
		identityFieldSchema = z.strictObject({
			field: z.string().min(1),
			vsixmanifest: nullableText,
			package_json: nullableText
		});
		entryPointSchema = z.strictObject({
			path: z.string().min(1),
			present: z.boolean()
		});
		activationEventSchema = z.strictObject({
			event: z.string().min(1),
			eager: z.boolean()
		});
		contributeKeySchema = z.strictObject({
			name: z.string().min(1),
			count: uint
		});
		contributeCommandSchema = z.strictObject({
			command: nullableText,
			title: nullableText,
			default_title: z.string().min(1).exactOptional().describe("Default localized title from extension/package.nls.json for a manifest title key.")
		});
		declaredIdsSchema = z.strictObject({
			vsixmanifest: z.array(z.string().min(1)).nullable(),
			package_json: z.array(z.string().min(1)).nullable(),
			disagreement: z.boolean()
		});
		workspaceCapabilitySchema = z.strictObject({
			supported: nullableText,
			description: nullableText
		}).nullable();
		assetSchema = z.strictObject({
			type: nullableText,
			path: nullableText,
			present: z.boolean().nullable()
		});
		contentSchema = z.strictObject({
			name: z.string().min(1),
			path: z.string().min(1),
			uncompressed_size: z.number().int().nonnegative().nullable(),
			compressed_size: z.number().int().nonnegative().nullable(),
			encrypted: z.boolean(),
			kind: z.enum(VSIX_MEMBER_KINDS),
			traverses: z.boolean()
		});
		interestingMemberSchema = z.strictObject({
			path: z.string().min(1),
			kind: z.enum(VSIX_INTERESTING_MEMBER_KINDS),
			bytes: z.number().int().nonnegative().nullable(),
			sha256: digestSchema.nullable(),
			classification: z.enum(["observed", "inferred"])
		});
		memberKindCountsSchema = z.strictObject(Object.fromEntries(VSIX_MEMBER_KINDS.map((kind) => [kind, uint])));
		manifestSourceSchema = () => z.strictObject({
			path: z.string().min(1),
			bytes: uint.nullable()
		}).nullable();
		vsixPackageSchema = z.strictObject({
			artifact: artifactReportSourceSchema(uint),
			vsix_identity: z.strictObject({
				id: nullableText,
				version: nullableText,
				publisher: nullableText,
				target_platform: nullableText,
				display_name: nullableText,
				description: nullableText
			}).nullable(),
			package_identity: z.strictObject({
				name: nullableText,
				publisher: nullableText,
				version: nullableText
			}).nullable(),
			identity_disagreements: z.array(identityFieldSchema),
			engine: z.strictObject({
				vsixmanifest: nullableText,
				package_json: nullableText,
				disagreement: z.boolean()
			}),
			target_platform: nullableText,
			entry_points: z.strictObject({
				main: entryPointSchema.nullable(),
				browser: entryPointSchema.nullable()
			}),
			activation_events: z.array(activationEventSchema),
			contributes: z.strictObject({
				keys: z.array(contributeKeySchema),
				commands: z.array(contributeCommandSchema),
				commands_total: uint,
				commands_omitted: uint
			}),
			extension_dependencies: declaredIdsSchema,
			extension_pack: declaredIdsSchema,
			extension_kind: z.array(z.string().min(1)),
			capabilities: z.strictObject({
				untrusted_workspaces: workspaceCapabilitySchema,
				virtual_workspaces: workspaceCapabilitySchema
			}),
			enabled_api_proposals: z.array(z.string().min(1)),
			assets: z.array(assetSchema),
			signatures: z.strictObject({
				p7s: z.boolean(),
				manifest: z.boolean()
			}),
			contents: z.array(contentSchema),
			member_kind_counts: memberKindCountsSchema,
			interesting_members: z.array(interestingMemberSchema),
			duplicate_paths: z.array(z.string().min(1)),
			vsixmanifest: manifestSourceSchema(),
			package_json: manifestSourceSchema(),
			coverage: z.strictObject({
				status: coverageStatusSchema,
				entries: uint,
				examined_manifest_bytes: uint
			}),
			limitations: z.array(z.string().min(1)).min(1)
		});
	})))();
}

// dist/domain/analysisView/vsixPackageView.js
var SUMMARY_TEXT_UNITS, SUMMARY_DESCRIPTION_UNITS, vsixPackageSummarySchema, projectVsixPackageView;
function init_vsixPackageView() {
	return (init_vsixPackageView = __esmMin((() => {
		init_analysisViewBase();
		init_vsixPackage();
		init_analysisViewText();
		init_analysisViewParent();
		SUMMARY_TEXT_UNITS = 200;
		SUMMARY_DESCRIPTION_UNITS = 400;
		vsixPackageSummarySchema = vsixPackageSchema.pick({
			artifact: true,
			vsix_identity: true,
			package_identity: true,
			identity_disagreements: true,
			engine: true,
			target_platform: true,
			entry_points: true,
			signatures: true,
			vsixmanifest: true,
			package_json: true,
			coverage: true
		}).extend({
			text_truncated: z.boolean(),
			activation_event_count: z.int().nonnegative(),
			eager_activation_event_count: z.int().nonnegative(),
			contribute_key_count: z.int().nonnegative(),
			command_count: z.int().nonnegative(),
			content_count: z.int().nonnegative(),
			interesting_member_count: z.int().nonnegative(),
			limitation_count: z.int().nonnegative()
		});
		projectVsixPackageView = createSummaryReportProjector(vsixPackageSchema, "VS Code extension package Evidence supports the summary view.", (parent, view, report) => {
			const text = createSummaryTextBound(SUMMARY_TEXT_UNITS);
			const { vsix_identity, package_identity } = report;
			const boundEntryPoint = (entry) => entry === null ? null : {
				path: text.clip(entry.path),
				present: entry.present
			};
			let eagerActivationEventCount = 0;
			for (const event of report.activation_events) {
				if (event.eager) eagerActivationEventCount++;
			}
			const summary = {
				artifact: report.artifact,
				vsix_identity: vsix_identity && {
					id: text.clip(vsix_identity.id),
					version: text.clip(vsix_identity.version),
					publisher: text.clip(vsix_identity.publisher),
					target_platform: text.clip(vsix_identity.target_platform),
					display_name: text.clip(vsix_identity.display_name),
					description: text.clip(vsix_identity.description, SUMMARY_DESCRIPTION_UNITS)
				},
				package_identity: package_identity && {
					name: text.clip(package_identity.name),
					publisher: text.clip(package_identity.publisher),
					version: text.clip(package_identity.version)
				},
				identity_disagreements: report.identity_disagreements.map((entry) => ({
					field: text.clip(entry.field),
					vsixmanifest: text.clip(entry.vsixmanifest),
					package_json: text.clip(entry.package_json)
				})),
				engine: {
					vsixmanifest: text.clip(report.engine.vsixmanifest),
					package_json: text.clip(report.engine.package_json),
					disagreement: report.engine.disagreement
				},
				target_platform: text.clip(report.target_platform),
				entry_points: {
					main: boundEntryPoint(report.entry_points.main),
					browser: boundEntryPoint(report.entry_points.browser)
				},
				signatures: report.signatures,
				vsixmanifest: report.vsixmanifest,
				package_json: report.package_json,
				coverage: report.coverage,
				text_truncated: text.truncated,
				activation_event_count: report.activation_events.length,
				eager_activation_event_count: eagerActivationEventCount,
				contribute_key_count: report.contributes.keys.length,
				command_count: report.contributes.commands_total,
				content_count: report.contents.length,
				interesting_member_count: report.interesting_members.length,
				limitation_count: report.limitations.length
			};
			return artifactSummaryView(parent, view, {
				operation: "inspect_vsix_package",
				summary,
				examined: summary.content_count,
				reportLimitations: report.limitations,
				requiredLimitations: summary.text_truncated ? [`One or more summary text fields were truncated to fit the summary view; inspect parent Evidence ${parent.evidenceId} for complete values.`] : []
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/vsixPackageSummarySchema.js
var vsixPackageSummaryViewResultSchema;
function init_vsixPackageSummarySchema() {
	return (init_vsixPackageSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_vsixPackageView();
		vsixPackageSummaryViewResultSchema = producerSummarySchema("inspect_vsix_package", vsixPackageSummarySchema);
	})))();
}

export { MAX_INSPECT_VSIX_PACKAGE_MANIFEST_JSON_VALUES, MAX_INSPECT_VSIX_PACKAGE_MANIFEST_XML_NODES, VSIX_PACKAGE_BUDGETS, VSIX_PACKAGE_FORMAT, init_vsixPackage, init_vsixPackageSummarySchema, init_vsixPackageView, inspectVsixPackageInputSchema, isVsixInterestingMemberKind, projectVsixPackageView, vsixActivationIsEager, vsixMemberMagicKind, vsixPackageBudgetLimit, vsixPackageLogicalPath, vsixPackagePathKind, vsixPackagePathTraverses, vsixPackageSchema, vsixPackageSummaryViewResultSchema };