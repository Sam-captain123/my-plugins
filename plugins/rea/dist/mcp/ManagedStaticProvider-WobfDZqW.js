import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { Ai as analysisErrorWithCleanupDependencies, En as init_binaryTargetFilesystemFailure, Gr as init_ArtifactReader, Pi as init_analysisErrorCleanup, ar as ArtifactResourceScope, di as regularFileCancellation, gi as RegularFileChangedError, li as RegularFileCleanupFailure, or as init_ArtifactResourceScope, t as init_resources, ui as init_OwnedRegularFile, wn as classifyBinaryTargetFilesystemFailure, xi as init_RegularFile, zr as ArtifactReaderFailure } from "./resources-DRqLRL6Q.js";
import { D as unsupportedTarget, F as AnalysisError, _ as init_analysisErrorCore, a as AnalysisCapabilityUnavailableError, h as carriedReason, l as AnalysisResourceConstraintError, m as cancelledBy, r as AnalysisArtifactChangedError, z as init_analysisErrorBase } from "./analysisErrorCore-b9O9_YS5.js";
import { c as err, l as init_result, n as init_errorMessage, o as init_internalInvariant, s as invariantViolation, t as errorMessage, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { createHash } from "node:crypto";
import { U as init_sha256Hex, W as sha256Hex } from "./jsonSerialization-6957i1gK.js";
import { Gt as managedArtifactInspectionSchema, Hl as flagNames, Ht as managedModuleRow, Jt as managedMemberInspectionSchema, Ul as init_flagNames, Vt as init_managedModuleIdentity, Wt as init_managedArtifact, Zt as managedNativeBoundaryInspectionSchema, an as init_managedReaderFailure, cn as managedInspectionTargetFailure, dn as readManagedValue, fn as uniqueManagedParseIssues, in as appendManagedParseIssues, on as isManagedCoverageGap, rn as ManagedReaderFailure, sn as managedFailure, un as managedMetadataFailureStatus } from "./procedurePseudocodeSummarySchema-DrYs_WVW.js";
import { a as init_providerAdapterError, n as init_providerCleanupError, r as ProviderAdapterError, t as ProviderCleanupError } from "./providerCleanupError-CcWvFE4s.js";
import { P as BinaryReader, Z as init_binaryContainer } from "./hexLiteral-DPXOXoqi.js";
import { r as init_inputIssueProjection, t as analysisInputErrorFromIssues } from "./inputIssueProjection-BHgDQgxf.js";
import { n as readBoundedFileBytes, t as init_BoundedFileBytes } from "./BoundedFileBytes-CWSTNPmV.js";
import { a as init_RegularFileRead, i as bindRegularFileCleanup, p as withRegularFileCompletion } from "./RegularFileRead-BcmAQOrL.js";
import { k as MANAGED_STATIC_PROVIDER, q as init_investigationProviders } from "./investigationProviders-3e_nA6GX.js";
import { n as DEFAULT_MANAGED_SNAPSHOT_BYTES, o as managedSnapshotLimit, r as init_managedInspectionLimits } from "./managedInspectionLimits-CmuQ3DaX.js";
import { A as parseMethods, Ao as init_managedTypeReferences, Ap as init_AnalysisProvider, B as init_managedTypeMemberLists, Bo as MANAGED_CODED_INDEXES, Co as init_managedSignatureTypeNames, D as parseExportedTypes, Do as parseTypes, E as init_ManagedMemberRows, Eo as methodGenericArity, F as init_ManagedTypeNames, Fo as init_managedMetadataHeaps, G as readManagedPeLayout, Go as init_managedDecodeBudget, H as init_managedPeReader, Ho as readManagedCliMetadataLayout, I as typeNameLookup, Io as metadataRowCursor, Ko as managedDecodeBudget, L as init_ManagedMethodDefinitionRows, Lo as metadataToken, M as init_ManagedFieldDefinitionRows, Mo as init_managedMemberReferenceRows, N as readFieldDefinitionName, No as readMemberReferenceRowFacts, O as parseFields, Oo as readTypeDefinitions, P as readFieldDefinitionRow, Po as decodeMetadataCodedIndex, R as readMethodDefinitionName, Ro as readMetadataBlob, So as readResource, T as edges, To as init_managedMemberInspectorCore, U as managedCli32BitRequirement, Uo as ManagedRepresentationFailure, V as readTypeMemberListFacts, Vo as init_managedMetadataLayout, W as managedCliIsMixedClrNative, Wo as admitManagedProjection, _o as managedMetadataTypeNames, au as init_managedToolContracts, bo as readCustomAttribute, bu as isManagedUserStringLoad, cu as managedTargetInputSchema, go as init_managedMetadataInventoryRows, iu as MANAGED_TOOL_CONTRACTS, j as readReferencedMemberCores, jo as managedTypeReferences, k as parseMemberRefs, ko as specSignatureFacts, kp as createAnalysisExecution, su as managedMembersInputSchema, vo as readAssembly, wo as managedSignatureTypeNames, xo as readModule, yo as readAssemblyReference, yu as init_managedMemberInstructionFacts, z as readMethodDefinitionRow, zo as readMetadataUserString } from "./createServer-CEVdzjRf.js";
import { c as init_ManagedStaticProviderMetadata, l as managedStaticCapabilities } from "./binary-D2XAoCBr.js";

// dist/domain/managed/managedMetadataInventory.js
var readManagedResourceDirectory, readRows, validateIdentityTableCounts, readManagedModuleIdentity, readReferences, readResources, readAttributes, readManagedMetadataInventory, unresolvedModuleMetadata, managedTableRowCounts;
function init_managedMetadataInventory() {
	return (init_managedMetadataInventory = __esmMin((() => {
		init_managedMetadataInventoryRows();
		init_managedMetadataHeaps();
		init_managedReaderFailure();
		readManagedResourceDirectory = (pe, issues) => {
			const resources = pe.cli?.resources;
			if (resources === undefined || resources.rva === 0 && resources.size === 0) return null;
			return readManagedValue(() => ({
				offset: pe.rvaToOffset(resources.rva, resources.size, "cli.resources"),
				size: resources.size
			}), issues) ?? null;
		};
		readRows = (descriptor, read) => {
			const total = descriptor?.rowCount ?? 0;
			const items = [];
			for (let index = 0; index < total; index += 1) {
				const item = read(index + 1);
				if (item !== undefined) items.push(item);
			}
			return items;
		};
		validateIdentityTableCounts = (layout, issues) => {
			const moduleRows = layout.table(0)?.rowCount ?? 0;
			if (moduleRows !== 1) issues.push({
				code: "invalid-row",
				scope: "metadata.Module",
				offset: layout.table(0)?.offset ?? null,
				detail: `Module table must contain exactly one row; found ${String(moduleRows)}`
			});
			const assemblyRows = layout.table(32)?.rowCount ?? 0;
			if (assemblyRows > 1) issues.push({
				code: "invalid-row",
				scope: "metadata.Assembly",
				offset: layout.table(32)?.offset ?? null,
				detail: `Assembly table can contain at most one row; found ${String(assemblyRows)}`
			});
		};
		readManagedModuleIdentity = (bytes, layout) => {
			const issues = layout.guid.issue === null ? [] : [layout.guid.issue];
			if (layout.blob?.issue) issues.push(layout.blob.issue);
			if (layout.strings.issue !== null) issues.push(layout.strings.issue);
			validateIdentityTableCounts(layout, issues);
			const row = readManagedValue(() => readModule(bytes, layout, issues), issues);
			return {
				module: row?.name === null ? null : row ?? null,
				unresolvedModuleName: row?.name === null ? row : null,
				issues
			};
		};
		readReferences = (bytes, layout, issues) => {
			const referenceNames = new Set();
			const references = readRows(layout.table(35), (row) => {
				const observed = readManagedValue(() => readAssemblyReference(bytes, layout, row), issues);
				if (observed === undefined) return undefined;
				referenceNames.add(observed.name);
				return observed.reference ?? undefined;
			});
			return {
				references,
				referenceNames: [...referenceNames].sort()
			};
		};
		readResources = ({ bytes, layout, resourceDirectory, issues }) => readRows(layout.table(40), (row) => readManagedValue(() => readResource({
			bytes,
			layout,
			row,
			directory: resourceDirectory,
			issues
		}), issues));
		readAttributes = (bytes, layout, issues, memberLists, typeNames) => {
			const attributes = readRows(layout.table(12), (row) => readManagedValue(() => readCustomAttribute(bytes, layout, row, issues, memberLists, typeNames), issues));
			const targetFrameworks = new Set();
			for (const attribute of attributes) {
				if (attribute.parent_token === metadataToken(32, 1) && attribute.type_name === "System.Runtime.Versioning.TargetFrameworkAttribute" && attribute.decoded_fixed_string !== null) targetFrameworks.add(attribute.decoded_fixed_string);
			}
			return {
				attributes,
				targetFrameworks: [...targetFrameworks].sort()
			};
		};
		readManagedMetadataInventory = (bytes, layout, resourceDirectory, memberLists, identity = readManagedModuleIdentity(bytes, layout), typeNames) => {
			const issues = [...memberLists.issues];
			appendManagedParseIssues(issues, identity.issues);
			const { module, unresolvedModuleName } = identity;
			const assembly = readManagedValue(() => readAssembly(bytes, layout), issues) ?? null;
			const { references, referenceNames } = readReferences(bytes, layout, issues);
			const resources = readResources({
				bytes,
				layout,
				resourceDirectory,
				issues
			});
			const { attributes, targetFrameworks } = readAttributes(bytes, layout, issues, memberLists, typeNames ?? managedMetadataTypeNames(bytes, layout, issues));
			return {
				module,
				unresolvedModuleName,
				assembly,
				targetFrameworks,
				referenceNames,
				references,
				resources,
				attributes,
				issues: uniqueManagedParseIssues(issues)
			};
		};
		unresolvedModuleMetadata = (identity) => identity.unresolvedModuleName === null ? {} : { unresolved_module_name: identity.unresolvedModuleName };
		managedTableRowCounts = (layout) => Object.fromEntries(Array.from(layout.tables.values(), ({ name, rowCount }) => [name, rowCount]));
	})))();
}

// dist/dotnet/ManagedArtifactInspector.js
var CLI_FLAG_BITS, cliProjection, peProjection, base, unreadInventory, unavailableResult, runtimeFamilyFromCliHeader, runtimeFamilyFor, implementationFor, managedArchitectureFor, runtimeClassification, partialMetadataResult, inspectManagedArtifactBytes;
function init_ManagedArtifactInspector() {
	return (init_ManagedArtifactInspector = __esmMin((() => {
		init_flagNames();
		init_managedDecodeBudget();
		init_managedArtifact();
		init_managedPeReader();
		init_managedMetadataInventory();
		init_managedMetadataLayout();
		init_managedTypeMemberLists();
		init_managedReaderFailure();
		CLI_FLAG_BITS = [
			[1, "il-only"],
			[2, "32-bit-required"],
			[4, "il-library"],
			[8, "strong-name-signed"],
			[16, "native-entry-point"],
			[65536, "track-debug-data"],
			[131072, "32-bit-preferred"]
		];
		cliProjection = (cli) => ({
			header_offset: cli.headerOffset,
			header_size: cli.headerSize,
			runtime_version: `${String(cli.runtimeMajor)}.${String(cli.runtimeMinor)}`,
			flags: cli.flags,
			flag_names: flagNames(cli.flags, CLI_FLAG_BITS),
			entry_point: cli.entryPoint === 0 ? {
				kind: "none",
				value: null
			} : (cli.flags & 16) !== 0 ? {
				kind: "native-rva",
				value: `0x${cli.entryPoint.toString(16)}`
			} : {
				kind: "metadata-token",
				value: `0x${cli.entryPoint.toString(16).padStart(8, "0")}`
			},
			metadata_rva: cli.metadata.rva,
			metadata_size: cli.metadata.size,
			resources_rva: cli.resources.rva,
			resources_size: cli.resources.size,
			strong_name_rva: cli.strongName.rva,
			strong_name_size: cli.strongName.size,
			managed_native_header_rva: cli.managedNativeHeader.rva,
			managed_native_header_size: cli.managedNativeHeader.size,
			ready_to_run_signature: cli.readyToRunSignature
		});
		peProjection = (layout) => ({
			machine: layout.machine,
			machine_hex: `0x${layout.machine.toString(16).padStart(4, "0")}`,
			architecture: layout.architecture,
			optional_header: layout.optionalHeader,
			section_count: layout.sectionCount,
			characteristics: layout.characteristics,
			cli: layout.cli === null ? null : cliProjection(layout.cli)
		});
		base = (target, bytes, layout) => ({
			artifact: {
				path: target.path,
				sha256: target.sha256,
				byte_length: bytes.length,
				format: "pe"
			},
			pe: peProjection(layout)
		});
		unreadInventory = (status, header = null) => ({
			metadata: {
				status,
				version: header?.version ?? null,
				stream_names: header === null ? [] : [...header.streamNames],
				table_row_counts: {}
			},
			module: null,
			assembly: null,
			target_frameworks: [],
			references: [],
			resources: [],
			attributes: []
		});
		unavailableResult = (target, bytes, layout) => {
			const malformed = layout.cliDirectoryState !== "absent";
			const issues = layout.cliIssue === null ? [] : [layout.cliIssue];
			const limitation = layout.cliDirectoryState === "unreadable" ? layout.cliIssue?.detail ?? "The PE CLI directory could not be read." : malformed ? "The PE declares a CLI directory, but its CLI header could not be admitted." : "The PE has no CLI data directory; managed metadata and CIL are unavailable.";
			return managedArtifactInspectionSchema.parse(admitManagedProjection({
				...base(target, bytes, layout),
				classification: {
					status: malformed ? "malformed" : "not-managed",
					container: "pe",
					runtime_family: "unknown",
					implementation: malformed ? "unknown" : "not-managed",
					managed_architecture: "unknown",
					evidence: [{
						code: malformed ? "cli-directory-malformed" : "cli-directory-absent",
						detail: limitation,
						file_offset: layout.cliIssue?.offset ?? null
					}]
				},
				...unreadInventory(malformed ? "malformed" : "absent"),
				coverage: {
					state: malformed ? "partial" : "unavailable",
					issues
				},
				limitations: [limitation]
			}));
		};
		runtimeFamilyFromCliHeader = (cli) => cli?.readyToRunSignature === true ? "modern-dotnet" : cli !== null && managedCliIsMixedClrNative(cli) ? "mixed-clr-native" : "unknown";
		runtimeFamilyFor = (cli, inventory, metadata, layout) => {
			const evidence = [{
				code: "cli-header-observed",
				detail: "A file-backed PE CLI header and metadata root were admitted.",
				file_offset: cli.headerOffset
			}];
			const frameworks = inventory.targetFrameworks;
			const hasUnity = inventory.referenceNames.some((name) => name === "UnityEngine" || name.startsWith("UnityEngine."));
			const hasFrameworkTarget = frameworks.some((value) => value.startsWith(".NETFramework,"));
			const hasModernTarget = frameworks.some((value) => value.startsWith(".NETCoreApp,"));
			const hasStandardTarget = frameworks.some((value) => value.startsWith(".NETStandard,"));
			if (cli.readyToRunSignature) evidence.push({
				code: "ready-to-run-signature-observed",
				detail: "The managed native header has the ReadyToRun signature.",
				file_offset: layout.rvaToOffset(cli.managedNativeHeader.rva, 4, "cli.managed-native-header")
			});
			if (hasUnity) evidence.push({
				code: "unity-reference-observed",
				detail: "The admitted AssemblyRef table contains a UnityEngine reference.",
				file_offset: metadata.table(35)?.offset ?? null
			});
			if (hasFrameworkTarget) evidence.push({
				code: "target-framework-observed",
				detail: "An assembly-level TargetFrameworkAttribute names .NET Framework.",
				file_offset: metadata.table(12)?.offset ?? null
			});
			if (hasModernTarget) evidence.push({
				code: "target-framework-observed",
				detail: "An assembly-level TargetFrameworkAttribute names modern .NET.",
				file_offset: metadata.table(12)?.offset ?? null
			});
			if (hasStandardTarget) evidence.push({
				code: "target-framework-observed",
				detail: "An assembly-level TargetFrameworkAttribute names .NET Standard, an API specification that does not identify a runtime family.",
				file_offset: metadata.table(12)?.offset ?? null
			});
			let runtimeFamily = "unknown";
			if (cli.readyToRunSignature) {
				runtimeFamily = "modern-dotnet";
			} else if (runtimeFamilyFromCliHeader(cli) === "mixed-clr-native") {
				runtimeFamily = "mixed-clr-native";
				evidence.push({
					code: "cli-il-only-clear",
					detail: "COMIMAGE_FLAGS_ILONLY is clear, so managed and native analysis must remain composed.",
					file_offset: cli.headerOffset + 16
				});
			} else if (hasUnity) {
				runtimeFamily = "unity-mono";
			} else if (hasFrameworkTarget) {
				runtimeFamily = "dotnet-framework";
			} else if (hasModernTarget) {
				runtimeFamily = "modern-dotnet";
			}
			return {
				runtime_family: runtimeFamily,
				evidence
			};
		};
		implementationFor = (cli, metadata) => {
			if (cli.readyToRunSignature) return "cil-and-ready-to-run";
			if ((cli.flags & 1) === 0) return "cpp-cli-mixed";
			return (metadata.rowCounts[6] ?? 0) === 0 ? "metadata-only" : "cil";
		};
		managedArchitectureFor = (layout, cli) => {
			if (layout.architecture !== "x86" || (cli.flags & 1) === 0) return layout.architecture;
			const requirement = managedCli32BitRequirement(cli.flags);
			if (requirement === "required") return "x86";
			return requirement === "preferred" ? "anycpu-prefer-32" : "anycpu";
		};
		runtimeClassification = ({ layout, cli, metadata, inventory }) => {
			const { runtime_family: runtimeFamily, evidence } = runtimeFamilyFor(cli, inventory, metadata, layout);
			const implementation = implementationFor(cli, metadata);
			const managedArchitecture = managedArchitectureFor(layout, cli);
			evidence.push({
				code: "managed-architecture-derived",
				detail: `Managed architecture ${managedArchitecture} is derived from PE machine and CLI flags.`,
				file_offset: cli.headerOffset + 16
			});
			return {
				runtime_family: runtimeFamily,
				implementation,
				managed_architecture: managedArchitecture,
				evidence
			};
		};
		partialMetadataResult = (cause, target, bytes, layout) => {
			if (!(cause instanceof ManagedReaderFailure)) throw cause;
			const { issue, metadataHeader } = cause;
			const status = managedMetadataFailureStatus(issue);
			const result = {
				...base(target, bytes, layout),
				classification: {
					status: status === "partial" ? "managed" : "malformed",
					container: "pe",
					runtime_family: runtimeFamilyFromCliHeader(layout.cli),
					implementation: "unknown",
					managed_architecture: "unknown",
					evidence: [{
						code: "metadata-not-admitted",
						detail: issue.detail,
						file_offset: issue.offset
					}]
				},
				...unreadInventory(status, metadataHeader),
				coverage: {
					state: "partial",
					issues: [issue]
				},
				limitations: [isManagedCoverageGap(issue.code) ? issue.detail : issue.code === "resource-limit" ? "CLI metadata inspection stopped at its representation budget; omitted facts are unknown." : "CLI metadata could not be read because the PE/CLI structure is malformed."]
			};
			return managedArtifactInspectionSchema.parse(admitManagedProjection(result));
		};
		inspectManagedArtifactBytes = (bytes, target, maxRepresentationBytes) => {
			const layout = readManagedPeLayout(bytes);
			if (layout.cli === null) return unavailableResult(target, bytes, layout);
			const cli = layout.cli;
			let metadata;
			try {
				metadata = readManagedCliMetadataLayout(bytes, layout, cli.metadata, maxRepresentationBytes);
			} catch (cause) {
				return partialMetadataResult(cause, target, bytes, layout);
			}
			const resourceIssues = [];
			const resourceDirectory = readManagedResourceDirectory(layout, resourceIssues);
			try {
				const memberLists = readTypeMemberListFacts(bytes, metadata);
				const inventory = readManagedMetadataInventory(bytes, metadata, resourceDirectory, memberLists);
				const issues = [...resourceIssues, ...inventory.issues];
				const limitations = [...issues.length === 0 ? [] : ["At least one metadata or resource item could not be read; coverage is partial."], "Static inspection did not load the assembly, resolve dependencies through a CLR, decompile C#, or execute target code."];
				return managedArtifactInspectionSchema.parse(admitManagedProjection({
					...base(target, bytes, layout),
					classification: {
						status: "managed",
						container: "pe",
						...runtimeClassification({
							layout,
							cli,
							metadata,
							inventory
						})
					},
					metadata: {
						status: issues.length === 0 ? "complete" : "partial",
						version: metadata.version,
						stream_names: metadata.streamNames,
						table_row_counts: managedTableRowCounts(metadata),
						...unresolvedModuleMetadata(inventory)
					},
					module: inventory.module,
					assembly: inventory.assembly,
					target_frameworks: inventory.targetFrameworks,
					references: inventory.references,
					resources: inventory.resources,
					attributes: inventory.attributes,
					coverage: {
						state: issues.length === 0 ? "complete" : "partial",
						issues
					},
					limitations
				}, managedDecodeBudget(metadata)));
			} catch (cause) {
				return partialMetadataResult(cause, target, bytes, layout);
			}
		};
	})))();
}

// dist/dotnet/ManagedPeInspectionEnvelope.js
var managedPeInspectionEnvelope;
function init_ManagedPeInspectionEnvelope() {
	return (init_ManagedPeInspectionEnvelope = __esmMin((() => {
		init_managedMetadataInventory();
		init_managedModuleIdentity();
		managedPeInspectionEnvelope = (target, byteLength, layout, identity, issues) => {
			const { module } = identity;
			const metadata = {
				status: issues.length === 0 ? "complete" : "partial",
				version: layout.version,
				table_row_counts: managedTableRowCounts(layout),
				...unresolvedModuleMetadata(identity)
			};
			return {
				artifact: {
					path: target.path,
					sha256: target.sha256,
					byte_length: byteLength,
					format: "pe"
				},
				module,
				metadata,
				identity_scope: {
					token_identity: "build-local",
					requires_artifact_sha256: target.sha256,
					requires_mvid: managedModuleRow({
						module,
						metadata
					})?.mvid ?? null
				}
			};
		};
	})))();
}

// dist/dotnet/ManagedMethodSpecs.js
var methodSpecMethod, edgeTargets, readMethodSpec, methodSignatureBlob;
function init_ManagedMethodSpecs() {
	return (init_ManagedMethodSpecs = __esmMin((() => {
		init_managedMemberInstructionFacts();
		init_managedMemberReferenceRows();
		init_ManagedMethodDefinitionRows();
		init_managedMemberInspectorCore();
		init_managedMetadataLayout();
		init_managedMetadataHeaps();
		init_managedReaderFailure();
		methodSpecMethod = (bytes, layout, row) => {
			const cursor = metadataRowCursor(bytes, layout, 43, row);
			const methodRaw = cursor.readIndex(layout.codedIndexSize("MethodDefOrRef"));
			const instantiation = cursor.readIndex(layout.blobIndexSize);
			return {
				method: decodeMetadataCodedIndex(methodRaw, MANAGED_CODED_INDEXES.MethodDefOrRef.bits, MANAGED_CODED_INDEXES.MethodDefOrRef.tables, layout.rowCounts),
				methodRaw,
				instantiation,
				offset: cursor.start
			};
		};
		edgeTargets = (bytes, layout, methods, cores, signatureTypeName) => {
			const members = new Map(cores.flatMap((core) => [...core]));
			const issues = [];
			const seen = new Set();
			const arities = new Map();
			for (const { tokenInstructions } of methods) for (const { opcode, reference } of tokenInstructions) {
				if (reference.table !== 43 || isManagedUserStringLoad(opcode) || seen.has(reference.token)) continue;
				seen.add(reference.token);
				readManagedValue(() => readMethodSpec({
					bytes,
					layout,
					members,
					issues,
					arities,
					signatureTypeName
				}, reference), issues);
			}
			return {
				members,
				issues
			};
		};
		readMethodSpec = ({ bytes, layout, members, issues, arities, signatureTypeName }, reference) => {
			const { token, row } = reference;
			const scope = `metadata.MethodSpec:${token}`;
			const { method, methodRaw, instantiation, offset } = methodSpecMethod(bytes, layout, row);
			if (method.kind !== "valid") issues.push({
				code: "invalid-row",
				scope,
				offset,
				detail: method.kind === "null" ? "MethodSpec method coded index 0x0 is null, but the Method column must reference a row" : `MethodSpec method coded index 0x${methodRaw.toString(16)} is invalid: ${method.reason}`
			});
			const methodReference = method.kind === "valid" ? method : null;
			const target = methodReference === null ? undefined : members.get(methodReference.token);
			if (target !== undefined && target.kind !== "field") members.set(token, {
				...target,
				token,
				rowResolved: false,
				identitySha256: null
			});
			const instantiationFacts = specSignatureFacts(layout, readMetadataBlob(bytes, layout, instantiation), {
				form: "instantiation",
				scope,
				offset
			}, signatureTypeName);
			const { types } = instantiationFacts;
			if (methodReference === null) return;
			const generic = methodReference.token;
			if (target?.genericArity === undefined && !arities.has(generic)) arities.set(generic, methodGenericArity(layout, methodSignatureBlob(bytes, layout, methodReference)));
			const arity = target?.genericArity === undefined ? arities.get(generic) ?? null : target.genericArity;
			if (arity !== types.length) throw managedFailure("invalid-row", scope, arity === null ? "MethodSpec method does not have a decodable method signature" : `MethodSpec supplies ${String(types.length)} type argument(s), but its method declares ${String(arity)} generic parameter(s)`, offset);
			if (target !== undefined && target.kind === "method" && (target.identitySha256 != null || target.rowResolved === true) && instantiationFacts.resolvedSha256 !== null) members.set(token, {
				...target,
				token,
				rowResolved: true,
				identitySha256: target.identitySha256 == null ? null : createHash("sha256").update("managed-method-instantiation-v1\0").update(Buffer.from(target.identitySha256, "hex")).update(Buffer.from(instantiationFacts.resolvedSha256, "hex")).digest("hex")
			});
		};
		methodSignatureBlob = (bytes, layout, { table, row }) => {
			let signatureIndex;
			if (table === 6) {
				signatureIndex = readMethodDefinitionRow(bytes, layout, row).signatureIndex;
			} else {
				signatureIndex = readMemberReferenceRowFacts(bytes, layout, row).signatureIndex;
			}
			return readMetadataBlob(bytes, layout, signatureIndex);
		};
	})))();
}

// dist/dotnet/ManagedUserStrings.js
var inventory, USER_STRING_TOKEN_BYTES, parseUserStrings;
function init_ManagedUserStrings() {
	return (init_ManagedUserStrings = __esmMin((() => {
		init_managedMemberInstructionFacts();
		init_managedDecodeBudget();
		init_managedMetadataHeaps();
		init_managedReaderFailure();
		inventory = (literals, issues, scanned) => ({
			state: issues.length === 0 && scanned ? "complete" : "partial",
			literals,
			issues
		});
		USER_STRING_TOKEN_BYTES = 128;
		parseUserStrings = (bytes, layout, parsed) => {
			const { methods } = parsed;
			const budget = managedDecodeBudget(layout);
			const scanned = parsed.unscannedMethods === 0 && (parsed.unreadableSelectedTypes ?? 0) === 0;
			const userStrings = [];
			const issues = [];
			const declaration = layout.userStrings;
			if (declaration?.issue) issues.push(admitManagedProjection(declaration.issue, budget));
			const tokens = new Map();
			try {
				for (const { tokenInstructions } of methods) for (const { opcode, reference } of tokenInstructions) if (isManagedUserStringLoad(opcode) && !tokens.has(reference.raw)) {
					budget.admitTransient(USER_STRING_TOKEN_BYTES, null);
					tokens.set(reference.raw, reference);
				}
				const references = [];
				for (const reference of [...tokens.values()].sort((left, right) => left.raw - right.raw)) {
					if (reference.table === 112) references.push(reference);
					else issues.push(admitManagedProjection({
						code: "invalid-heap-index",
						scope: `metadata.#US:${reference.token}`,
						offset: null,
						detail: "ldstr operand does not name an item inside #US"
					}, budget));
				}
				if (references.length > 0 && declaration === null) {
					issues.push(admitManagedProjection({
						code: "missing-stream",
						scope: "metadata.#US",
						offset: null,
						detail: `${String(references.length)} distinct ldstr operand(s) reference #US, but the metadata has no #US stream`
					}, budget));
					return inventory(userStrings, issues, scanned);
				}
				if (declaration?.kind === "ambiguous") return inventory(userStrings, issues, scanned);
				for (const reference of references) {
					const failures = [];
					readManagedValue(() => {
						const { offset, value, issues: observed } = readMetadataUserString(bytes, layout, reference);
						for (const issue of observed) failures.push(issue);
						userStrings.push(admitManagedProjection({
							token: reference.token,
							offset,
							value
						}, budget));
					}, failures);
					for (const failure of failures) issues.push(admitManagedProjection(failure, budget));
				}
				return inventory(userStrings, issues, scanned);
			} finally {
				budget.releaseTransient();
			}
		};
	})))();
}

// dist/dotnet/ManagedMemberRecovery.js
var prepareManagedMemberRecovery;
function init_ManagedMemberRecovery() {
	return (init_ManagedMemberRecovery = __esmMin((() => {
		init_managedDecodeBudget();
		init_managedArtifact();
		prepareManagedMemberRecovery = (inventory, issues, budget) => {
			const { unresolved_definitions, ...retained } = inventory;
			const capacityIssue = new ManagedRepresentationFailure(Number.MAX_SAFE_INTEGER, budget.maximumBytes).issue;
			const report = {
				...retained,
				...unresolved_definitions === undefined ? {} : { unresolved_definitions: {
					rows: unresolved_definitions.rows.filter(({ kind }) => kind === "TypeDef"),
					method_names_examined: false
				} },
				metadata: {
					...inventory.metadata,
					status: "partial"
				},
				signature_resolution: null,
				assembly: null,
				exported_types: null,
				fields: [],
				methods: [],
				member_refs: [],
				call_edges: [],
				field_accesses: [],
				user_strings: null,
				coverage: {
					state: "partial",
					issues: [...issues, capacityIssue]
				},
				limitations: [
					...inventory.limitations,
					"Member decoding exceeded capacity after the type inventory was admitted; fields, methods, member references, call edges, field accesses, exported types and user strings are not examined to completion. Empty member collections do not establish absence.",
					inventory.selection !== null && inventory.types.length === 1 ? "This single-type selection already reached the member-decoding capacity. Member references and exported types are assembly-wide and still count toward the shared budget." : "Use the returned TypeDef full_name values with type_names to inspect a smaller selection; a single selected type can still exceed capacity.",
					"Metadata tokens are build-local coordinates and require the reported artifact SHA-256 and MVID. Type names and list ranges retain their original metadata and nesting uncertainty."
				]
			};
			admitManagedProjection(report, budget);
			for (const value of Object.values(retained)) {
				if (value !== null && typeof value === "object") budget.prepay(value);
			}
			for (const row of report.unresolved_definitions?.rows ?? []) budget.prepay(row);
			return (offset) => managedMemberInspectionSchema.parse({
				...report,
				coverage: {
					state: "partial",
					issues: [...issues, {
						...capacityIssue,
						offset
					}]
				}
			});
		};
	})))();
}

// dist/dotnet/ManagedMemberInspector.js
var unavailable, readMemberLayout, MEMBER_REF_TABLE, exportedTypeName, selectTypes, inspectManagedMembersBytes;
function init_ManagedMemberInspector() {
	return (init_ManagedMemberInspector = __esmMin((() => {
		init_managedMemberInstructionFacts();
		init_managedDecodeBudget();
		init_managedArtifact();
		init_managedPeReader();
		init_internalInvariant();
		init_managedMetadataInventory();
		init_managedMetadataInventoryRows();
		init_ManagedPeInspectionEnvelope();
		init_managedMetadataLayout();
		init_managedReaderFailure();
		init_managedMemberInspectorCore();
		init_ManagedMethodSpecs();
		init_managedSignatureTypeNames();
		init_ManagedTypeNames();
		init_managedTypeReferences();
		init_ManagedUserStrings();
		init_managedTypeMemberLists();
		init_ManagedMemberRecovery();
		init_ManagedMemberRows();
		unavailable = (target, bytes, typeNames, { issue, metadataHeader }) => managedMemberInspectionSchema.parse(admitManagedProjection({
			artifact: {
				path: target.path,
				sha256: target.sha256,
				byte_length: bytes.length,
				format: "pe"
			},
			module: null,
			metadata: {
				status: issue === null ? "absent" : managedMetadataFailureStatus(issue),
				version: metadataHeader?.version ?? null,
				table_row_counts: {}
			},
			identity_scope: {
				token_identity: "build-local",
				requires_artifact_sha256: target.sha256,
				requires_mvid: null
			},
			types: [],
			signature_resolution: "type-names-v2",
			assembly: null,
			nesting_read: false,
			exported_types: null,
			user_strings: null,
			fields: [],
			methods: [],
			member_refs: [],
			call_edges: [],
			field_accesses: [],
			selection: typeNames === undefined ? null : {
				type_names: [...typeNames],
				unmatched_type_names: []
			},
			method_rows: null,
			coverage: {
				state: "unavailable",
				issues: issue === null ? [] : [issue]
			},
			limitations: [issue === null ? "The PE has no admitted CLI metadata; managed member inspection is unavailable." : "The CLI metadata could not be admitted; managed member inspection is unavailable."]
		}));
		readMemberLayout = (bytes, pe, cli, maxRepresentationBytes) => {
			const layout = readManagedCliMetadataLayout(bytes, pe, cli.metadata, maxRepresentationBytes);
			const memberLists = readTypeMemberListFacts(bytes, layout);
			return {
				layout,
				memberLists
			};
		};
		MEMBER_REF_TABLE = 10;
		exportedTypeName = (type) => type.namespace.length === 0 ? type.name : `${type.namespace}.${type.name}`;
		selectTypes = (types, typeNames) => {
			if (typeNames === undefined) return {
				tokens: null,
				selection: null
			};
			const requested = new Set(typeNames);
			const tokens = new Set();
			const matched = new Set();
			for (const { type } of types) {
				const nested = (type.flags & 7) >= 2;
				const spellings = nested ? [type.full_name, type.name] : [type.full_name];
				for (const name of spellings) {
					if (!requested.has(name)) continue;
					tokens.add(type.token);
					matched.add(name);
				}
			}
			return {
				tokens,
				selection: {
					type_names: [...typeNames],
					unmatched_type_names: typeNames.filter((name) => !matched.has(name))
				}
			};
		};
		inspectManagedMembersBytes = (bytes, target, { typeNames, methodOffset = 0, methodLimit = Number.MAX_SAFE_INTEGER, userStrings: readUserStrings = true, maxRepresentationBytes } = {}) => {
			if (!Number.isSafeInteger(methodOffset) || methodOffset < 0 || !Number.isSafeInteger(methodLimit) || methodLimit < 0) throw invariantViolation("methodOffset and methodLimit must be non-negative safe integers");
			const pe = readManagedPeLayout(bytes);
			if (pe.cli === null) return unavailable(target, bytes, typeNames, { issue: pe.cliIssue });
			const issues = [];
			let recover;
			try {
				const { layout, memberLists } = readMemberLayout(bytes, pe, pe.cli, maxRepresentationBytes);
				const methodTotal = layout.table(6)?.rowCount ?? 0;
				const methodRows = {
					offset: Math.min(methodOffset, methodTotal),
					count: Math.min(methodLimit, Math.max(0, methodTotal - methodOffset)),
					total: methodTotal
				};
				const identity = readManagedModuleIdentity(bytes, layout);
				appendManagedParseIssues(issues, identity.issues);
				const ranges = readTypeDefinitions(bytes, layout, issues, memberLists);
				const parsedTypes = parseTypes(bytes, layout, ranges);
				const { tokens: selected, selection } = selectTypes(parsedTypes.types, typeNames);
				const unreadableNames = typeNames === undefined ? 0 : ranges.length - parsedTypes.types.length;
				appendManagedParseIssues(issues, parsedTypes.issues);
				const typeReferences = managedTypeReferences(bytes, layout, issues);
				const { operand: signatureTypeName, declaration: declarationTypeName, displayName: displayTypeName } = managedSignatureTypeNames(layout, issues, parsedTypes, typeReferences);
				const types = parsedTypes.types.filter(({ type }) => selected === null || selected.has(type.token)).map(({ row, type }) => {
					managedDecodeBudget(layout).reserve(512, type.row_offset);
					return {
						...type,
						name_sha256: declarationTypeName(2, row)?.toString("hex") ?? null
					};
				});
				const envelope = managedPeInspectionEnvelope(target, bytes.length, layout, identity, issues);
				const unnamedTypes = types.reduce((count, type) => count + Number(type.name_sha256 === null), 0);
				const typeIdentityLimitations = unnamedTypes === 0 ? [] : [`${String(unnamedTypes)} returned TypeDef name identity(s) remain unresolved; incomplete, missing, contradictory, cyclic or over-deep enclosing facts cannot be repaired by bare display names.`];
				const selectionLimitations = [...selection === null ? [] : ["Types, fields, methods, member references, call edges, field accesses, and user strings cover only the selected declaring types; coverage describes that selection. Member references are the MemberRef rows the selected method bodies use, and exported types are the ExportedType rows whose full name was selected. Edge targets outside the selection keep their names but are not described."], ...unreadableNames === 0 ? [] : [`${String(unreadableNames)} TypeDef name(s) could not be read; a name in selection.unmatched_type_names may belong to one of them, so its absence is not observed.`]];
				recover = prepareManagedMemberRecovery({
					...envelope,
					types,
					nesting_read: parsedTypes.nesting.complete,
					selection,
					method_rows: methodRows,
					unresolved_definitions: {
						rows: parsedTypes.unresolvedDefinitions,
						method_names_examined: false
					},
					limitations: [...typeIdentityLimitations, ...selectionLimitations]
				}, uniqueManagedParseIssues(issues), managedDecodeBudget(layout));
				const inventory = readManagedMetadataInventory(bytes, layout, readManagedResourceDirectory(pe, issues), memberLists, identity, managedMetadataTypeNames(bytes, layout, issues, parsedTypes, typeReferences));
				appendManagedParseIssues(issues, inventory.issues);
				const exportedTypes = parseExportedTypes(bytes, layout);
				appendManagedParseIssues(issues, exportedTypes.issues);
				const fields = parseFields(bytes, layout, ranges, memberLists, {
					signatureTypeName,
					displayTypeName,
					declarationTypeName,
					selected
				});
				const { name: resolveTypeName, isResolvedTypeSpec } = typeNameLookup(bytes, layout, ranges, issues, typeReferences, signatureTypeName);
				const memberRefs = parseMemberRefs(bytes, layout, {
					typeName: resolveTypeName,
					isResolvedTypeSpec,
					signatureTypeName,
					displayTypeName,
					declarationTypeName
				});
				appendManagedParseIssues(issues, memberRefs.issues);
				const memberRefKinds = new Map();
				for (let index = 0; index < memberRefs.refs.length; index += 1) {
					const memberRef = memberRefs.refs[index];
					if (memberRef.signature.kind === "field" || memberRef.signature.kind === "method") memberRefKinds.set(memberRef.token, memberRef.signature.kind);
				}
				const methods = parseMethods({
					bytes,
					layout,
					pe,
					ranges,
					signatureTypeName,
					displayTypeName,
					declarationTypeName,
					memberRefKinds,
					memberLists,
					selected,
					methodOffset,
					methodLimit
				});
				appendManagedParseIssues(issues, fields.issues, methods.issues);
				const referenced = new Map();
				const needsCore = (reference) => reference.table === 4 ? !fields.core.has(reference.token) : reference.table === 6 && !methods.core.has(reference.token);
				const usedMemberRefs = selected === null ? null : new Set();
				if (selected !== null) for (const { tokenInstructions } of methods.methods) for (const { opcode, reference } of tokenInstructions) {
					if (isManagedUserStringLoad(opcode)) continue;
					if (reference.table === MEMBER_REF_TABLE) usedMemberRefs?.add(reference.token);
					if (needsCore(reference)) referenced.set(reference.token, reference);
					else if (reference.table === 43 && reference.row >= 1 && reference.row <= (layout.table(43)?.rowCount ?? 0)) {
						const spec = readManagedValue(() => methodSpecMethod(bytes, layout, reference.row), issues);
						const generic = spec?.method;
						if (generic !== undefined && generic.kind === "valid" && generic.table === MEMBER_REF_TABLE) usedMemberRefs?.add(generic.token);
						if (generic !== undefined && generic.kind === "valid" && needsCore(generic)) referenced.set(generic.token, generic);
					}
				}
				const selectedMemberRefs = usedMemberRefs === null ? memberRefs.refs : memberRefs.refs.filter((ref) => usedMemberRefs.has(ref.token));
				const selectedExportedTypes = selection === null || exportedTypes.exportedTypes === null ? exportedTypes.exportedTypes : exportedTypes.exportedTypes.filter((type) => selection.type_names.includes(exportedTypeName(type)));
				const referencedCores = readReferencedMemberCores(bytes, layout, ranges, memberLists, referenced.values());
				appendManagedParseIssues(issues, referencedCores.issues);
				const resolvedMethods = methods.methods.map(({ method, catchTokens }) => ({
					...method,
					body: {
						...method.body,
						exception_regions: method.body.exception_regions.map((region, ordinal) => {
							const reference = catchTokens.get(ordinal) ?? null;
							const classType = resolveTypeName(reference);
							const identityResolved = reference === null ? null : classType !== null && reference.table === 2 ? declarationTypeName(2, reference.row) !== null : false;
							return {
								...region,
								class_type: classType,
								class_type_name_sha256: reference !== null && (reference.table === 1 || reference.table === 2) ? declarationTypeName(reference.table, reference.row)?.toString("hex") ?? null : null,
								class_type_identity_resolved: identityResolved
							};
						})
					}
				}));
				const targets = edgeTargets(bytes, layout, methods.methods, [
					referencedCores.core,
					fields.core,
					memberRefs.core,
					methods.core
				], signatureTypeName);
				appendManagedParseIssues(issues, targets.issues);
				const incompleteMembers = fields.fields.some((member) => member.signature.parse_status !== "decoded") || selectedMemberRefs.some((member) => member.signature.parse_status !== "decoded") || resolvedMethods.some((method) => method.signature.parse_status !== "decoded" || method.body.status === "partial" || method.body.status === "malformed");
				const budget = managedDecodeBudget(layout);
				const related = edges(methods.methods, targets.members, budget);
				const coverageIssues = uniqueManagedParseIssues(issues);
				const baseInspection = admitManagedProjection({
					...envelope,
					metadata: {
						...envelope.metadata,
						status: issues.length === 0 ? "complete" : "partial"
					},
					assembly: inventory.assembly,
					types,
					signature_resolution: "type-names-v2",
					nesting_read: parsedTypes.nesting.complete,
					exported_types: selectedExportedTypes,
					fields: fields.fields,
					methods: resolvedMethods,
					member_refs: selectedMemberRefs,
					call_edges: related.callEdges,
					field_accesses: related.fieldAccesses,
					user_strings: null,
					selection,
					method_rows: methodRows,
					unresolved_definitions: {
						rows: parsedTypes.unresolvedDefinitions.concat(methods.unresolvedDefinitions),
						method_names_examined: true
					},
					coverage: {
						state: issues.length === 0 && !incompleteMembers ? "complete" : "partial",
						issues: coverageIssues
					},
					limitations: [
						...typeIdentityLimitations,
						"Metadata tokens are build-local coordinates and are only meaningful with the reported artifact SHA-256 and MVID.",
						"CIL instruction anchors are decoded from file-backed method bodies only; no target assembly is loaded or executed.",
						"Field constants are file-backed Constant-table declarations, not runtime field values. Parameter and property defaults and enum-name mappings are not decoded.",
						"Exported types are reported from ExportedType rows as declared; forwarded types are not resolved in their implementing assemblies.",
						"User strings are the #US literals loaded by ldstr in the inspected method bodies, with their own coverage; instruction anchors and normalized CIL digests keep their build-local tokens.",
						"Member signatures decode ECMA-335 primitive, class, valuetype, generic instantiation, generic variable, pointer, byref, single-dimension and general array, function pointer including VARARG sentinels, custom modifier, and typed reference forms; type operands keep their encoded TypeDefOrRefOrSpec values and append readable TypeDef/TypeRef names when resolved.",
						...selectionLimitations
					]
				}, budget);
				if (!readUserStrings) return managedMemberInspectionSchema.parse(baseInspection);
				let userStrings;
				try {
					userStrings = admitManagedProjection(parseUserStrings(bytes, layout, {
						...methods,
						unreadableSelectedTypes: unreadableNames
					}), budget);
				} catch (cause) {
					if (!(cause instanceof ManagedRepresentationFailure)) throw cause;
					if (coverageIssues.some(({ code, scope }) => code === cause.issue.code && scope === cause.issue.scope)) return managedMemberInspectionSchema.parse(baseInspection);
					return managedMemberInspectionSchema.parse({
						...baseInspection,
						user_strings: {
							state: "partial",
							literals: [],
							issues: [{
								...cause.issue,
								scope: "metadata.#US"
							}]
						},
						limitations: [...baseInspection.limitations, "User string decoding exceeded max_metadata_representation_bytes after the member facts were decoded; the members are kept and the #US literals are not examined. Select fewer type_names or raise max_metadata_representation_bytes to read them."]
					});
				}
				return managedMemberInspectionSchema.parse({
					...baseInspection,
					user_strings: userStrings
				});
			} catch (cause) {
				if (cause instanceof ManagedReaderFailure) {
					if (recover !== undefined && cause instanceof ManagedRepresentationFailure) return recover(cause.issue.offset);
					return unavailable(target, bytes, typeNames, cause);
				}
				throw cause;
			}
		};
	})))();
}

// dist/dotnet/ManagedNativeBoundaryHelpers.js
var NATIVE_METHOD_FLAGS_MASK, flagsHex, parseModuleRefs, readReferencedFieldNames, scanNativeMethods, scanImplMaps, resolveImplMapMemberNames, charSet, callConvention, bestFit, throwOnUnmappable, nativeImplementations, boundaryKind, cliNative, nativeBoundarySummary, buildNativeBoundaryInspection;
function init_ManagedNativeBoundaryHelpers() {
	return (init_ManagedNativeBoundaryHelpers = __esmMin((() => {
		init_binaryContainer();
		init_ManagedFieldDefinitionRows();
		init_ManagedMethodDefinitionRows();
		init_managedDecodeBudget();
		init_managedArtifact();
		init_managedMetadataLayout();
		init_managedMetadataHeaps();
		init_ManagedPeInspectionEnvelope();
		init_managedPeReader();
		init_managedReaderFailure();
		NATIVE_METHOD_FLAGS_MASK = 536875015;
		flagsHex = (value) => `0x${value.toString(16).padStart(4, "0")}`;
		parseModuleRefs = (bytes, layout, issues) => {
			const refs = [];
			const table = layout.table(26);
			for (let row = 1; row <= (table?.rowCount ?? 0); row += 1) {
				readManagedValue(() => {
					const cursor = metadataRowCursor(bytes, layout, 26, row);
					refs.push({
						token: metadataToken(26, row),
						row_offset: cursor.start,
						name: cursor.readString(layout)
					});
				}, issues);
			}
			return refs;
		};
		readReferencedFieldNames = (bytes, layout, rows, issues) => {
			const names = new Map();
			if (rows.size === 0) return names;
			for (const row of [...rows].sort((left, right) => left - right)) {
				readManagedValue(() => {
					const definition = readFieldDefinitionRow(bytes, layout, row);
					names.set(definition.token, readFieldDefinitionName(bytes, layout, definition));
				}, issues);
			}
			return names;
		};
		scanNativeMethods = (bytes, layout, referencedMethodRows, issues) => {
			const methodNames = new Map();
			const methods = [];
			const table = layout.table(6);
			if (table === undefined || table.rowCount === 0) return {
				methodNames,
				methods
			};
			const reader = new BinaryReader(bytes, true, "managed-metadata-methods");
			for (let row = 1; row <= table.rowCount; row += 1) {
				const rowOffset = table.offset + (row - 1) * table.rowSize;
				const flagsWord = reader.u32(rowOffset + 4);
				if ((flagsWord & NATIVE_METHOD_FLAGS_MASK) === 0 && !referencedMethodRows.has(row)) continue;
				readManagedValue(() => {
					const definition = readMethodDefinitionRow(bytes, layout, row);
					const { token, rva, implFlags, flags, implementation } = definition;
					const name = readMethodDefinitionName(bytes, layout, definition);
					methodNames.set(token, name);
					methods.push({
						token,
						rowOffset: definition.rowOffset,
						name,
						flags,
						implFlags,
						rva,
						implementation
					});
				}, issues);
			}
			return {
				methodNames,
				methods
			};
		};
		scanImplMaps = (bytes, layout, modules) => {
			const moduleNames = new Map(modules.map((module) => [module.token, module]));
			const imports = [];
			const referencedFieldRows = new Set();
			const referencedMethodRows = new Set();
			const issues = [];
			const table = layout.table(28);
			for (let row = 1; row <= (table?.rowCount ?? 0); row += 1) {
				readManagedValue(() => {
					const cursor = metadataRowCursor(bytes, layout, 28, row);
					const mappingFlags = cursor.u16();
					const memberForwardedOffset = cursor.offset;
					const memberForwardedRaw = cursor.readIndex(layout.codedIndexSize("MemberForwarded"));
					const memberForwarded = decodeMetadataCodedIndex(memberForwardedRaw, MANAGED_CODED_INDEXES.MemberForwarded.bits, MANAGED_CODED_INDEXES.MemberForwarded.tables, layout.rowCounts);
					if (memberForwarded.kind !== "valid") issues.push({
						code: "invalid-row",
						scope: `metadata.ImplMap:${metadataToken(28, row)}`,
						offset: memberForwardedOffset,
						detail: memberForwarded.kind === "null" ? "ImplMap MemberForwarded coded index 0x0 is null, but the column must reference a Field or MethodDef row" : `ImplMap MemberForwarded coded index 0x${memberForwardedRaw.toString(16)} is invalid: ${memberForwarded.reason}`
					});
					else if (memberForwarded.table === 4) referencedFieldRows.add(memberForwarded.row);
					else if (memberForwarded.table === 6) referencedMethodRows.add(memberForwarded.row);
					const memberToken = memberForwarded.kind === "valid" ? memberForwarded.token : null;
					const importName = cursor.readString(layout);
					const importScopeOffset = cursor.offset;
					const importScopeRow = cursor.readIndex(layout.tableIndexSize(26));
					const moduleCount = layout.table(26)?.rowCount ?? 0;
					const validImportScope = importScopeRow > 0 && importScopeRow <= moduleCount;
					if (!validImportScope) issues.push({
						code: "invalid-row",
						scope: `metadata.ImplMap:${metadataToken(28, row)}`,
						offset: importScopeOffset,
						detail: `ImplMap ImportScope row ${String(importScopeRow)} must reference a ModuleRef row between 1 and ${String(moduleCount)}`
					});
					const importScopeToken = validImportScope ? metadataToken(26, importScopeRow) : null;
					imports.push({
						token: metadataToken(28, row),
						row_offset: cursor.start,
						mapping_flags: mappingFlags,
						mapping_flags_hex: flagsHex(mappingFlags),
						member_token: memberToken,
						member_kind: memberForwarded.kind !== "valid" ? "unknown" : memberForwarded.table === 4 ? "field" : "method",
						member_name: null,
						import_name: importName,
						import_scope_token: importScopeToken,
						import_scope_name: importScopeToken === null ? null : moduleNames.get(importScopeToken)?.name ?? null,
						no_mangle: (mappingFlags & 1) !== 0,
						char_set: charSet(mappingFlags),
						call_convention: callConvention(mappingFlags),
						supports_last_error: (mappingFlags & 64) !== 0,
						best_fit: bestFit(mappingFlags),
						throw_on_unmappable_char: throwOnUnmappable(mappingFlags),
						verification: "managed-declaration-only"
					});
				}, issues);
			}
			return {
				imports,
				referencedFieldRows,
				referencedMethodRows,
				issues
			};
		};
		resolveImplMapMemberNames = (imports, fieldNames, methodNames) => imports.map((entry) => {
			if (entry.member_token === null) return entry;
			const resolved = entry.member_kind === "field" ? fieldNames.get(entry.member_token) : entry.member_kind === "method" ? methodNames.get(entry.member_token) : undefined;
			return resolved === undefined ? entry : {
				...entry,
				member_name: resolved
			};
		});
		charSet = (flags) => {
			switch (flags & 6) {
				case 0: return "not-specified";
				case 2: return "ansi";
				case 4: return "unicode";
				case 6: return "auto";
				default: return "unknown";
			}
		};
		callConvention = (flags) => {
			switch (flags & 1792) {
				case 0: return "not-specified";
				case 256: return "winapi";
				case 512: return "cdecl";
				case 768: return "stdcall";
				case 1024: return "thiscall";
				case 1280: return "fastcall";
				default: return "unknown";
			}
		};
		bestFit = (flags) => {
			switch (flags & 48) {
				case 0: return "assembly-default";
				case 16: return "enabled";
				case 32: return "disabled";
				default: return "unknown";
			}
		};
		throwOnUnmappable = (flags) => {
			switch (flags & 12288) {
				case 0: return "assembly-default";
				case 4096: return "enabled";
				case 8192: return "disabled";
				default: return "unknown";
			}
		};
		nativeImplementations = (methods, pinvokeTokens) => {
			const implementations = [];
			for (const method of methods) {
				const { codeType, managedKind, pinvokeFlag, internalCall } = method.implementation;
				const pinvokeDeclared = pinvokeTokens.has(method.token) || pinvokeFlag;
				if (!pinvokeDeclared && !internalCall && codeType === "il" && managedKind === "managed") continue;
				implementations.push({
					token: method.token,
					row_offset: method.rowOffset,
					name: method.name,
					rva: method.rva,
					flags: method.flags,
					impl_flags: method.implFlags,
					code_type: codeType,
					managed_kind: managedKind,
					pinvoke_declared: pinvokeDeclared,
					boundary_kind: boundaryKind(pinvokeDeclared, codeType, managedKind, internalCall),
					body_interpretation: method.rva === 0 ? "not-file-backed" : "native-or-runtime"
				});
			}
			return implementations;
		};
		boundaryKind = (pinvokeDeclared, codeType, managedKind, internalCall) => {
			if (pinvokeDeclared) return "pinvoke";
			if (codeType === "native") return "native-body";
			if (codeType === "runtime" || internalCall) return "runtime-provided";
			if (managedKind === "unmanaged") return "unmanaged-method";
			return "mixed-or-unknown";
		};
		cliNative = (cli) => {
			if (cli === null) return null;
			return {
				il_only: (cli.flags & 1) !== 0,
				requires_32bit: managedCli32BitRequirement(cli.flags) === "required",
				strong_name_signed: (cli.flags & 8) !== 0,
				native_entry_point: (cli.flags & 16) !== 0,
				ready_to_run_signature: cli.readyToRunSignature,
				managed_native_header_rva: cli.managedNativeHeader.rva,
				managed_native_header_size: cli.managedNativeHeader.size
			};
		};
		nativeBoundarySummary = (cli, counts) => ({
			...counts,
			ready_to_run: cli?.readyToRunSignature ?? null,
			mixed_mode_or_native_header: cli === null ? null : managedCliIsMixedClrNative(cli) || cli.managedNativeHeader.rva !== 0 || cli.managedNativeHeader.size !== 0 || (cli.flags & 16) !== 0
		});
		buildNativeBoundaryInspection = ({ target, bytes, pe, layout, inventory, moduleRefs, imports, implementations, issues }) => managedNativeBoundaryInspectionSchema.parse(admitManagedProjection({
			...managedPeInspectionEnvelope(target, bytes.length, layout, inventory, issues),
			cli_native: cliNative(pe.cli),
			module_refs: moduleRefs,
			pinvoke_imports: imports,
			native_implementations: implementations,
			summary: nativeBoundarySummary(pe.cli, {
				module_ref_count: moduleRefs.length,
				pinvoke_import_count: imports.length,
				native_implementation_count: implementations.length
			}),
			coverage: {
				state: issues.length === 0 ? "complete" : "partial",
				issues
			},
			limitations: [
				"P/Invoke rows prove managed import declarations only; this inspection does not verify that a native library, export, thunk, or provider-qualified function exists.",
				"Managed metadata tokens are build-local coordinates and are only meaningful with the reported artifact SHA-256 and MVID.",
				"ReadyToRun, NativeAOT, C++/CLI, and IL2CPP native semantics require separately selected native-provider evidence; this tool does not translate managed tokens into native addresses."
			]
		}, managedDecodeBudget(layout)));
	})))();
}

// dist/dotnet/ManagedNativeBoundaryInspector.js
var emptyInspection, readBoundaryInventory, inspectManagedNativeBoundariesBytes;
function init_ManagedNativeBoundaryInspector() {
	return (init_ManagedNativeBoundaryInspector = __esmMin((() => {
		init_managedDecodeBudget();
		init_managedArtifact();
		init_managedMetadataInventory();
		init_managedMetadataLayout();
		init_managedTypeMemberLists();
		init_managedPeReader();
		init_managedReaderFailure();
		init_ManagedNativeBoundaryHelpers();
		emptyInspection = (target, bytes, classification, { cli = null, issues = [], metadataHeader = null } = {}) => {
			return managedNativeBoundaryInspectionSchema.parse(admitManagedProjection({
				artifact: {
					path: target.path,
					sha256: target.sha256,
					byte_length: bytes.length,
					format: "pe"
				},
				module: null,
				metadata: {
					status: issues.some((issue) => managedMetadataFailureStatus(issue) === "partial") ? "partial" : classification === "malformed" ? "malformed" : "absent",
					version: metadataHeader?.version ?? null,
					table_row_counts: {}
				},
				identity_scope: {
					token_identity: "build-local",
					requires_artifact_sha256: target.sha256,
					requires_mvid: null
				},
				cli_native: cliNative(cli),
				module_refs: [],
				pinvoke_imports: [],
				native_implementations: [],
				summary: nativeBoundarySummary(cli, {
					module_ref_count: 0,
					pinvoke_import_count: 0,
					native_implementation_count: 0
				}),
				coverage: {
					state: "unavailable",
					issues
				},
				limitations: ["No CLI metadata was admitted; native boundary declarations are unavailable.", "Static inspection does not load or execute target code, so native export resolution is not performed."]
			}));
		};
		readBoundaryInventory = (bytes, pe, cli, issues, maxRepresentationBytes) => {
			const layout = readManagedCliMetadataLayout(bytes, pe, cli.metadata, maxRepresentationBytes);
			const memberLists = readTypeMemberListFacts(bytes, layout);
			const inventory = readManagedMetadataInventory(bytes, layout, readManagedResourceDirectory(pe, issues), memberLists);
			return {
				layout,
				inventory
			};
		};
		inspectManagedNativeBoundariesBytes = (bytes, target, maxRepresentationBytes) => {
			const pe = readManagedPeLayout(bytes);
			if (pe.cli === null) return emptyInspection(target, bytes, pe.cliDirectoryState !== "absent" ? "malformed" : "not-managed", { issues: pe.cliIssue === null ? [] : [pe.cliIssue] });
			const issues = [];
			let layout;
			let inventory;
			try {
				({layout, inventory} = readBoundaryInventory(bytes, pe, pe.cli, issues, maxRepresentationBytes));
			} catch (cause) {
				if (!(cause instanceof ManagedReaderFailure)) throw cause;
				return emptyInspection(target, bytes, "malformed", {
					cli: pe.cli,
					issues: [cause.issue],
					metadataHeader: cause.metadataHeader
				});
			}
			try {
				appendManagedParseIssues(issues, inventory.issues);
				const moduleRefs = parseModuleRefs(bytes, layout, issues);
				const implMaps = scanImplMaps(bytes, layout, moduleRefs);
				const fieldNames = readReferencedFieldNames(bytes, layout, implMaps.referencedFieldRows, issues);
				const { methodNames, methods } = scanNativeMethods(bytes, layout, implMaps.referencedMethodRows, issues);
				appendManagedParseIssues(issues, implMaps.issues);
				const imports = resolveImplMapMemberNames(implMaps.imports, fieldNames, methodNames);
				const pinvokeTokens = new Set(imports.map(({ member_token }) => member_token).filter((token) => token !== null));
				const implementations = nativeImplementations(methods, pinvokeTokens);
				return buildNativeBoundaryInspection({
					target,
					bytes,
					pe,
					layout,
					inventory,
					moduleRefs,
					imports,
					implementations,
					issues
				});
			} catch (cause) {
				if (!(cause instanceof ManagedReaderFailure)) throw cause;
				return emptyInspection(target, bytes, "malformed", {
					cli: pe.cli,
					issues: [...issues, cause.issue],
					metadataHeader: cause.metadataHeader
				});
			}
		};
	})))();
}

// dist/dotnet/ManagedSnapshot.js
var verifyManagedSourceIdentity, managedSnapshotCapacityError, readManagedSnapshot, hashManagedSource, snapshotBudget, readManagedFile, normalizeManagedReadFailure, managedCleanupError, normalizeReadFailure;
function init_ManagedSnapshot() {
	return (init_ManagedSnapshot = __esmMin((() => {
		init_internalInvariant();
		init_investigationProviders();
		init_OwnedRegularFile();
		init_RegularFileRead();
		init_resources();
		init_analysisErrorCleanup();
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_result();
		init_managedInspectionLimits();
		init_providerCleanupError();
		init_RegularFile();
		init_BoundedFileBytes();
		init_binaryTargetFilesystemFailure();
		init_sha256Hex();
		verifyManagedSourceIdentity = (target, observed, operation) => observed.sha256 === target.sha256 ? ok(null) : err(new AnalysisArtifactChangedError(operation, target.path, `Managed artifact digest changed after open: expected ${target.sha256}, observed ${observed.sha256} at ${target.path}`, { diagnostics: {
			expected_sha256: target.sha256,
			observed_sha256: observed.sha256,
			observed_bytes: observed.byteLength
		} }));
		managedSnapshotCapacityError = (operation, maxBytes) => new AnalysisResourceConstraintError(operation, "memory", "Managed static inspection requires an eagerly retained PE snapshot within its input byte budget.", { max_snapshot_bytes: maxBytes }, {
			retryable: false,
			limit: managedSnapshotLimit(maxBytes)
		});
		readManagedSnapshot = async (path, operation, options = {}) => {
			const maxBytes = snapshotBudget(options);
			return readManagedFile(path, operation, async (handle, metadata) => {
				const signal = options.signal;
				if (metadata.size > maxBytes) throw managedSnapshotCapacityError(operation, maxBytes);
				const bytes = await readBoundedFileBytes(handle, maxBytes, {
					signal,
					expectedSize: metadata.size
				});
				if (bytes === undefined) throw managedSnapshotCapacityError(operation, maxBytes);
				signal?.throwIfAborted();
				return {
					byteLength: bytes.length,
					sha256: sha256Hex(bytes),
					bytes
				};
			}, options);
		};
		hashManagedSource = async (path, operation, options = {}) => {
			const maxBytes = snapshotBudget(options);
			return readManagedFile(path, operation, async (handle, metadata) => {
				const signal = options.signal;
				if (metadata.size > maxBytes) throw managedSnapshotCapacityError(operation, maxBytes);
				const digest = createHash("sha256");
				let byteLength = 0;
				const chunk = Buffer.allocUnsafe(256 * 1024);
				for (;;) {
					signal?.throwIfAborted();
					const { bytesRead } = await handle.read(chunk, 0, Math.min(chunk.length, maxBytes - byteLength + 1), null);
					signal?.throwIfAborted();
					if (bytesRead === 0) break;
					if (bytesRead > maxBytes - byteLength) throw managedSnapshotCapacityError(operation, maxBytes);
					byteLength += bytesRead;
					digest.update(chunk.subarray(0, bytesRead));
				}
				return {
					byteLength,
					sha256: digest.digest("hex")
				};
			}, options);
		};
		snapshotBudget = (options) => {
			const maxBytes = options.maxBytes ?? 0x8000000;
			if (!Number.isSafeInteger(maxBytes) || maxBytes < 1) throw invariantViolation("max_snapshot_bytes must be a positive safe integer");
			return maxBytes;
		};
		readManagedFile = (path, operation, read, options) => withRegularFileCompletion(path, read, options).then(({ value, cancellation }) => {
			if (cancellation !== undefined) {
				const identity = options.expectedSha256 === undefined ? undefined : verifyManagedSourceIdentity({
					path,
					sha256: options.expectedSha256
				}, value, operation);
				const failure = identity !== undefined && !identity.ok ? identity.error : cancelledBy(operation, carriedReason(cancellation.reason));
				throw failure.retainPartialObservation({
					kind: "file-snapshot-hash",
					path,
					bytes: value.byteLength,
					sha256: value.sha256
				});
			}
			return value;
		}).catch((cause) => {
			throw normalizeManagedReadFailure(cause, path, operation, options.signal, options.expectedSha256);
		});
		normalizeManagedReadFailure = (cause, fallbackPath, operation, signal, expectedSha256) => {
			if (signal?.aborted === true && cause === signal.reason) return normalizeReadFailure(cause, fallbackPath, operation, signal);
			const cleanupError = managedCleanupError(cause, fallbackPath, operation, signal, expectedSha256);
			if (cleanupError !== undefined) return cleanupError;
			return normalizeReadFailure(cause, fallbackPath, operation, signal);
		};
		managedCleanupError = (cause, fallbackPath, operation, signal, expectedSha256) => {
			if (cause instanceof RegularFileCleanupFailure) {
				const cancellation = regularFileCancellation(cause);
				const cleanup = new ProviderCleanupError(MANAGED_STATIC_PROVIDER.id, [cause.path], { reason: "A managed input file handle could not be closed" }, {
					cause,
					operation
				});
				bindRegularFileCleanup(cause, cleanup);
				const identity = cause.outcome.kind === "completed" && expectedSha256 !== undefined ? verifyManagedSourceIdentity({
					path: cause.path,
					sha256: expectedSha256
				}, cause.outcome.value, operation) : undefined;
				const failure = cause.outcome.kind === "failed" ? normalizeReadFailure(cause.outcome.cause, cause.path, operation, signal) : identity !== undefined && !identity.ok ? identity.error : cancellation === undefined ? undefined : cancelledBy(operation, carriedReason(cancellation.reason));
				if (cause.outcome.kind === "completed") {
					const observed = cause.outcome.value;
					const observation = {
						kind: "file-snapshot-hash",
						path: cause.path,
						bytes: observed.byteLength,
						sha256: observed.sha256
					};
					cleanup.retainPartialObservation(observation);
					if (failure instanceof AnalysisError) failure.retainPartialObservation(observation);
				}
				return failure instanceof AnalysisError ? analysisErrorWithCleanupDependencies(failure, cleanup, operation) : cleanup;
			}
			if (cause instanceof ArtifactReaderFailure && cause.cleanup !== undefined) {
				const error = new ProviderCleanupError(MANAGED_STATIC_PROVIDER.id, cause.cleanup.resources.length > 0 ? cause.cleanup.resources : [fallbackPath], { reason: cause.cleanup.reason }, {
					cause,
					operation,
					partialObservation: cause.partialObservation
				});
				bindRegularFileCleanup(cause, error);
				if (cause.reason === "cancelled") {
					const cancelled = cancelledBy(operation, carriedReason(cause.cancellation === undefined ? cause.cause : cause.cancellation.reason), { partialObservation: cause.partialObservation });
					return analysisErrorWithCleanupDependencies(cancelled, error, operation);
				}
				return error;
			}
			return undefined;
		};
		normalizeReadFailure = (cause, path, operation, signal) => {
			if (signal?.aborted === true && cause === signal.reason) return cancelledBy(operation, carriedReason(cause));
			if (cause instanceof RegularFileChangedError) return new AnalysisArtifactChangedError(operation, path, cause.message, { cause });
			if (cause instanceof AnalysisError) return cause;
			return classifyBinaryTargetFilesystemFailure(path, cause) ?? (signal?.aborted === true ? cancelledBy(operation, carriedReason(cause)) : cause);
		};
	})))();
}

// dist/dotnet/ManagedStaticProvider.js
var ManagedStaticProvider, ManagedStaticClient, isCleanupFailure, isManagedOperation, inspectManagedOperation, managedLocations;
function init_ManagedStaticProvider() {
	return (init_ManagedStaticProvider = __esmMin((() => {
		init_AnalysisProvider();
		init_internalInvariant();
		init_resources();
		init_ManagedStaticProviderMetadata();
		init_investigationProviders();
		init_managedToolContracts();
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_providerAdapterError();
		init_providerCleanupError();
		init_result();
		init_ManagedArtifactInspector();
		init_ManagedMemberInspector();
		init_ManagedNativeBoundaryInspector();
		init_OwnedRegularFile();
		init_managedReaderFailure();
		init_inputIssueProjection();
		init_ManagedSnapshot();
		init_errorMessage();
		ManagedStaticProvider = class {
			#capabilities = managedStaticCapabilities();
			identity() {
				return MANAGED_STATIC_PROVIDER;
			}
			capabilities() {
				return this.#capabilities;
			}
			createClient(target) {
				return new ManagedStaticClient(target);
			}
		};
		ManagedStaticClient = class {
			target;
			#snapshotBytes;
			#resources = new ArtifactResourceScope();
			constructor(target) {
				this.target = target;
			}
			async execute(operation, parameters, options) {
				if (operation === "health") return ok(createAnalysisExecution(null, MANAGED_STATIC_PROVIDER));
				if (!isManagedOperation(operation)) return err(new AnalysisCapabilityUnavailableError(MANAGED_STATIC_PROVIDER.id, operation, "Operation is not implemented by the managed static provider."));
				if (this.target.format !== "pe") return err(unsupportedTarget(operation, this.target.path, this.target.format, `Managed static triage requires a PE target; observed ${this.target.format}.`));
				try {
					const input = operation === "inspect_managed_members" ? managedMembersInputSchema.safeParse(parameters) : managedTargetInputSchema.safeParse(parameters);
					if (!input.success) return err(analysisInputErrorFromIssues(operation, input.error.issues, parameters));
					const snapshotOptions = {
						expectedSha256: this.target.sha256,
						signal: options?.signal,
						resources: this.#resources,
						...input.data.max_snapshot_bytes === undefined ? {} : { maxBytes: input.data.max_snapshot_bytes }
					};
					if (options?.signal?.aborted === true) return err(cancelledBy(operation, options.signal));
					const snapshot = this.#snapshotBytes;
					const observed = snapshot === undefined ? await readManagedSnapshot(this.target.path, operation, snapshotOptions) : await hashManagedSource(this.target.path, operation, snapshotOptions);
					const admitted = verifyManagedSourceIdentity(this.target, observed, operation);
					if (!admitted.ok) return admitted;
					const bytes = snapshot ?? observed.bytes;
					if (bytes === undefined) throw invariantViolation("Managed snapshot bytes are unavailable");
					this.#snapshotBytes = bytes;
					const result = inspectManagedOperation(operation, input.data, bytes, this.target);
					return ok(createAnalysisExecution(result, MANAGED_STATIC_PROVIDER, {
						rawResult: null,
						limitations: result.limitations,
						subject: this.target,
						locations: managedLocations(result)
					}));
				} catch (cause) {
					if (isCleanupFailure(cause)) return err(this.#cleanupError(operation, cause));
					if (cause instanceof AnalysisError) return err(cause);
					if (options?.signal?.aborted === true) return err(cancelledBy(operation, options.signal));
					const targetFailure = managedInspectionTargetFailure(operation, this.target.path, cause);
					if (targetFailure !== undefined) return err(targetFailure);
					return err(new ProviderAdapterError(MANAGED_STATIC_PROVIDER.id, operation, { cause }));
				}
			}
			async close() {
				this.#snapshotBytes = undefined;
				try {
					await this.#resources.close();
					return ok(null);
				} catch (cause) {
					return err(this.#cleanupError("close", cause));
				}
			}
			#cleanupError(operation, cause) {
				const failure = managedCleanupError(cause, this.target.path, operation);
				if (failure instanceof ProviderCleanupError) return failure;
				const cleanup = cause instanceof ArtifactReaderFailure ? cause.cleanup : undefined;
				return new ProviderCleanupError(MANAGED_STATIC_PROVIDER.id, cleanup?.resources ?? [this.target.path], { reason: cleanup?.reason ?? errorMessage(cause) }, {
					cause,
					operation
				});
			}
		};
		isCleanupFailure = (cause) => cause instanceof RegularFileCleanupFailure || cause instanceof ArtifactReaderFailure && cause.cleanup !== undefined;
		isManagedOperation = (operation) => MANAGED_TOOL_CONTRACTS.some(({ name }) => name === operation);
		inspectManagedOperation = (operation, parameters, bytes, target) => {
			if (operation === "inspect_managed_members") {
				const { type_names: typeNames } = parameters;
				return inspectManagedMembersBytes(bytes, target, {
					...typeNames === undefined ? {} : { typeNames },
					...parameters.max_metadata_representation_bytes === undefined ? {} : { maxRepresentationBytes: parameters.max_metadata_representation_bytes }
				});
			}
			if (operation === "inspect_managed_artifact") {
				return inspectManagedArtifactBytes(bytes, target, parameters.max_metadata_representation_bytes);
			}
			return inspectManagedNativeBoundariesBytes(bytes, target, parameters.max_metadata_representation_bytes);
		};
		managedLocations = (result) => {
			if ("pe" in result) {
				if (result.pe.cli === null) return [{
					kind: "file-offset",
					offset: 0
				}];
				return [{
					kind: "file-offset-range",
					start: result.pe.cli.header_offset,
					end: result.pe.cli.header_offset + result.pe.cli.header_size
				}, ...[result.module, result.assembly].filter((value) => value !== null).map((value) => ({
					kind: "file-offset",
					offset: value.row_offset
				}))];
			}
			if ("methods" in result) return [...result.module === null ? [{
				kind: "file-offset",
				offset: 0
			}] : [{
				kind: "file-offset",
				offset: result.module.row_offset
			}], ...result.methods.filter((method) => method.body.file_offset !== null).map((method) => ({
				kind: "file-offset",
				offset: method.body.file_offset ?? 0
			}))];
			return [...result.module === null ? [{
				kind: "file-offset",
				offset: 0
			}] : [{
				kind: "file-offset",
				offset: result.module.row_offset
			}], ...result.pinvoke_imports.map((mapping) => ({
				kind: "file-offset",
				offset: mapping.row_offset
			}))];
		};
	})))();
}

init_ManagedStaticProvider();
export { ManagedStaticProvider };