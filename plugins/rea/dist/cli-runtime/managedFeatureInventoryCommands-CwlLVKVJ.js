import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { ParseFailureError, decodeLimit, init_jsonStringByteLength, init_parseFailure, jsonStringByteLength, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { BinaryReader, appendToMapList, init_appendToMapList, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, closeArtifactScope, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources } from "./resources-CK9M-Lve.js";
import { contractNamed, evidencePath, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { CoverageAccumulator, init_coverageAccumulator } from "./coverageAccumulator-DgxE2Gj-.js";
import { artifactFileSizeConstraintFor, init_classifyProviderFailure, init_offlineArtifactFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { ManagedReaderFailure, appendManagedParseIssues, init_managedReaderFailure } from "./managedUnresolvedDefinitions-CjviHthf.js";
import { deliverWithService, init_contractCommandRunners } from "./contractCommandRunners-BDMjRzE2.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { MANAGED_CODED_INDEXES, ManagedRepresentationFailure, decodeMetadataCodedIndex, init_managedDecodeBudget, init_managedMemberInspectorCore, init_managedMemberOwnership, init_managedMemberReferenceRows, init_managedMetadataHeaps, init_managedMetadataLayout, managedDecodeBudget, memberDeclaringTypeRowLookup, metadataRowCursor, metadataToken, methodValueTypeParameters, parseTypes, readManagedCliMetadataLayout, readMemberReferenceRowFacts, readMetadataBlob, readMetadataString, readMetadataUserString, readTypeDefinitions, throwManagedReaderParseFailure } from "./managedMemberOwnership-DwM1isfi.js";
import { DEFAULT_MANAGED_REPRESENTATION_BYTES, DEFAULT_MANAGED_SNAPSHOT_BYTES, init_managedInspectionLimits, managedRepresentationLimit, managedSnapshotLimit } from "./managedInspectionLimits-0ySRCwv_.js";
import { init_managedSignatureTypeNames, init_managedTypeReferences, managedSignatureTypeNames, managedTypeReferences } from "./managedSignatureTypeNames-BA5W2F-m.js";
import { init_observedFileEvidence, observedFileEvidenceFor } from "./observedFileEvidence-BEFRzJs_.js";
import { init_inspectBufferedArtifact, inspectBufferedArtifact } from "./inspectBufferedArtifact-D7FYung_.js";
import { init_ManagedMethodBodyReader, init_ManagedMethodDefinitionRows, init_managedPeReader, init_managedTypeMemberLists, methodInstructions, readManagedPeLayout, readMethodDefinitionName, readMethodDefinitionRow, readTypeMemberListFacts } from "./ManagedMethodDefinitionRows-DF2VUVJw.js";
import { MANAGED_FEATURE_INVENTORY_FORMAT, init_managedFeatureInventory as init_managedFeatureInventory$1, inventoryManagedFeaturesInputSchema, managedFeatureInventoryBudgetLimit, managedFeatureInventorySchema } from "./managedFeatureInventorySummarySchema-NY8mKZfX.js";
import { init_ManagedMemberRows, init_ManagedTypeNames, parseFields, typeNameLookup } from "./ManagedTypeNames-CEYR9igJ.js";
import { MANAGED_FEATURE_INVENTORY_TOOL_CONTRACTS, init_managedFeatureInventoryToolContracts } from "./managedFeatureInventoryToolContracts-B2PqzF9b.js";

// dist/application/managed/ManagedFeatureInventoryService.js
var OPERATION$1, ManagedFeatureInventoryService;
function init_ManagedFeatureInventoryService() {
	return (init_ManagedFeatureInventoryService = __esmMin((() => {
		init_ArtifactProviderService();
		init_managedFeatureInventory$1();
		init_observedFileEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inventory_managed_features";
		ManagedFeatureInventoryService = class extends ArtifactProviderService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inventoryManagedFeaturesInputSchema,
					outputSchema: managedFeatureInventorySchema,
					provider: this.provider,
					invalidOutputMessage: "Managed feature inventory provider returned malformed output or changed artifact identity.",
					validateReport: (report, parameters) => report.artifact.path === parameters.path && report.enums.reduce((total, { members }) => total + members.length, 0) + report.enum_arguments.length + report.guid_literals.length <= parameters.max_entries,
					buildEvidence: observedFileEvidenceFor(OPERATION$1)
				}, rawInput, options);
			}
		};
	})))();
}

// dist/dotnet/features/ManagedFeatureInventoryProviderIdentity.js
var MANAGED_FEATURE_INVENTORY_PROVIDER_IDENTITY;
function init_ManagedFeatureInventoryProviderIdentity() {
	return (init_ManagedFeatureInventoryProviderIdentity = __esmMin((() => {
		MANAGED_FEATURE_INVENTORY_PROVIDER_IDENTITY = {
			id: "rea-managed-feature-inventory",
			name: "REA managed feature inventory",
			version: "1"
		};
	})))();
}

// dist/dotnet/features/ManagedFeatureInventory.js
var TYPE_REF_TABLE, TYPE_DEF_TABLE, METHOD_DEF_TABLE, MEMBER_REF_TABLE, METHOD_SPEC_TABLE, USER_STRING_TABLE, STATIC_FIELD, KIND_NAME, GUID_TEXT, GUID, UNSIGNED_BITS, ROW_BYTES, PARAMETER_SLOT_BYTES, PARAMETER_OBJECT_BYTES, CALLS, SINGLE_PUSH, constantOf, branchTargets, pushedConstants, recover, inventoryManagedFeatures;
function init_ManagedFeatureInventory() {
	return (init_ManagedFeatureInventory = __esmMin((() => {
		init_appendToMapList();
		init_binaryContainer();
		init_coverageAccumulator();
		init_jsonStringByteLength();
		init_managedDecodeBudget();
		init_managedFeatureInventory$1();
		init_managedMemberInspectorCore();
		init_managedMemberOwnership();
		init_managedMemberReferenceRows();
		init_managedMetadataHeaps();
		init_managedMetadataLayout();
		init_managedPeReader();
		init_managedReaderFailure();
		init_managedSignatureTypeNames();
		init_managedTypeReferences();
		init_managedTypeMemberLists();
		init_parseFailure();
		init_ManagedMethodBodyReader();
		init_ManagedMethodDefinitionRows();
		init_ManagedMemberRows();
		init_ManagedTypeNames();
		TYPE_REF_TABLE = 1;
		TYPE_DEF_TABLE = 2;
		METHOD_DEF_TABLE = 6;
		MEMBER_REF_TABLE = 10;
		METHOD_SPEC_TABLE = 43;
		USER_STRING_TABLE = 112;
		STATIC_FIELD = 16;
		KIND_NAME = /(?:Type|Kind|Mode|Category)$/u;
		GUID_TEXT = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
		GUID = new RegExp(`^(?:\\{(${GUID_TEXT})\\}|(${GUID_TEXT}))$`, "iu");
		UNSIGNED_BITS = new Map([
			["u1", 8],
			["u2", 16],
			["u4", 32],
			["u8", 64]
		]);
		ROW_BYTES = 128;
		PARAMETER_SLOT_BYTES = 16;
		PARAMETER_OBJECT_BYTES = 64;
		CALLS = new Set([
			"call",
			"callvirt",
			"newobj"
		]);
		SINGLE_PUSH = /^(?:ld(?:arg|arga|loc|loca)(?:\.[0-3s])?|ldnull|ldstr|ldsfld|ldsflda|ldtoken|ldftn|ldc\..+)$/u;
		constantOf = ({ opcode, operand }) => {
			const implicit = /^ldc\.i4\.(m1|[0-8])$/u.exec(opcode);
			if (implicit !== null) return implicit[1] === "m1" ? "-1" : implicit[1];
			if ((opcode === "ldc.i4.s" || opcode === "ldc.i4" || opcode === "ldc.i8") && operand !== null) return operand;
			return null;
		};
		branchTargets = (instructions, il) => {
			const targets = new Set();
			const reader = new BinaryReader(il, true, "cil");
			for (const instruction of instructions) {
				if (instruction.operandKind === "branch" && instruction.operand !== null) targets.add(Number(instruction.operand));
				else if (instruction.operandKind === "switch") {
					const count = reader.u32(instruction.offset + 1);
					const next = instruction.offset + 5 + count * 4;
					for (let index = 0; index < count; index += 1) targets.add(next + reader.i32(instruction.offset + 5 + index * 4));
				}
			}
			return targets;
		};
		pushedConstants = (instructions, call, targets, parameterCount) => {
			const pushed = [];
			let previous = call - 1;
			for (let parameter = parameterCount - 1; parameter >= 0 && previous >= 0; parameter -= 1, previous -= 1) {
				if (targets.has(instructions[previous + 1].offset)) break;
				const pusher = instructions[previous];
				if (!SINGLE_PUSH.test(pusher.opcode)) break;
				const value = constantOf(pusher);
				if (value !== null) pushed.push({
					parameter,
					value,
					offset: pusher.offset
				});
			}
			return pushed.reverse();
		};
		recover = (bytes, artifact, input) => {
			const pe = readManagedPeLayout(bytes);
			if (pe.cli === null) throw unsupportedInput(MANAGED_FEATURE_INVENTORY_FORMAT, "The file is not a managed assembly with a CLI header", { field: "cli-header" });
			const layout = readManagedCliMetadataLayout(bytes, pe, pe.cli.metadata, input.max_metadata_representation_bytes);
			const budget = managedDecodeBudget(layout);
			const issues = [];
			const memberLists = readTypeMemberListFacts(bytes, layout);
			const ranges = readTypeDefinitions(bytes, layout, issues, memberLists);
			const parsedTypes = parseTypes(bytes, layout, ranges);
			const references = managedTypeReferences(bytes, layout, issues);
			appendManagedParseIssues(issues, parsedTypes.issues);
			const { operand: signatureTypeName, displayName: displayTypeName } = managedSignatureTypeNames(layout, issues, parsedTypes, references);
			/** One spelling, nesting included, for definitions and signature operands. */
			const nameOf = (table, row) => table === TYPE_DEF_TABLE || table === TYPE_REF_TABLE ? displayTypeName({
				value: row << 2 | (table === TYPE_REF_TABLE ? 1 : 0),
				coordinate: {
					table,
					row
				}
			}) : typeName({
				table,
				row,
				token: metadataToken(table, row)
			});
			const { name: typeName } = typeNameLookup(bytes, layout, ranges, issues, references, signatureTypeName);
			let entries = 0;
			let textBytes = 0;
			/** Charge one retained row, or a type's header when `rows` is 0, before it is kept. */
			const report = (rows, ...texts) => {
				entries += rows;
				if (entries > input.max_entries) throw decodeLimit(MANAGED_FEATURE_INVENTORY_FORMAT, `The inventory has more than max_entries=${String(input.max_entries)} rows`, {
					name: "max_entries",
					maximum: input.max_entries
				});
				let rowText = 0;
				for (const text of texts) rowText += jsonStringByteLength(text);
				textBytes += rowText;
				if (textBytes > input.max_text_bytes) throw decodeLimit(MANAGED_FEATURE_INVENTORY_FORMAT, `The inventory's names and literals exceed max_text_bytes=${String(input.max_text_bytes)}`, {
					name: "max_text_bytes",
					maximum: input.max_text_bytes
				});
				budget.reserve(ROW_BYTES + rowText, null);
			};
			const typeNames = new Map();
			const enumRows = new Map();
			const enumTokens = new Set();
			for (const { row, type } of parsedTypes.types) {
				typeNames.set(row, nameOf(TYPE_DEF_TABLE, row) ?? type.full_name);
				const base = type.extends_token;
				if (base === null) continue;
				const baseTable = Number.parseInt(base.slice(2, 4), 16);
				const baseRow = Number.parseInt(base.slice(4), 16);
				const named = baseTable === TYPE_REF_TABLE ? references(baseRow) : baseTable === TYPE_DEF_TABLE ? ranges[baseRow - 1] : undefined;
				if (named?.namespace !== "System" || named.name !== "Enum") continue;
				enumTokens.add(type.token);
			}
			const fields = parseFields(bytes, layout, ranges, memberLists, {
				signatureTypeName,
				displayTypeName,
				declarationTypeName: () => null,
				selected: enumTokens
			});
			appendManagedParseIssues(issues, fields.issues);
			const membersByType = new Map();
			const underlying = new Map();
			for (const field of fields.fields) {
				const owner = field.declaring_type_token;
				if (owner === null) continue;
				if ((field.flags & STATIC_FIELD) === 0) {
					underlying.set(owner, field.signature.field_type);
					continue;
				}
				if (field.constant?.state !== "decoded") continue;
				const { value } = field.constant;
				if (typeof value !== "number" && typeof value !== "string") continue;
				appendToMapList(membersByType, owner, {
					name: field.name,
					value: String(value)
				});
			}
			const memberNames = new Map();
			for (const { row, type } of parsedTypes.types) {
				if (!enumTokens.has(type.token)) continue;
				const members = membersByType.get(type.token) ?? [];
				const name = typeNames.get(row) ?? type.full_name;
				report(0, name);
				const byValue = new Map();
				for (const member of members) {
					report(1, member.name, member.value);
					if (!byValue.has(member.value)) byValue.set(member.value, member.name);
				}
				memberNames.set(row, byValue);
				enumRows.set(row, {
					type: name,
					token: type.token,
					underlying_type: underlying.get(type.token) ?? null,
					kind_name: KIND_NAME.test(type.name),
					members,
					argument_sites: 0
				});
			}
			const callees = new Map();
			const methodName = (row, definition) => `${typeNames.get(methodOwner(row)) ?? "(no declaring type)"}.${readMethodDefinitionName(bytes, layout, definition)}`;
			const methodOwner = memberDeclaringTypeRowLookup(bytes, layout, 6, memberLists);
			const parametersOf = (blob, scope) => budget.withTransientScope(() => {
				budget.admitTransient(blob.length * 256, null);
				const parsed = methodValueTypeParameters(blob, layout);
				if (!parsed.ok) {
					budget.reserve(ROW_BYTES, parsed.error.offset);
					issues.push({
						...parsed.error,
						scope
					});
					return [];
				}
				const parameters = [];
				for (const parameter of parsed.value) {
					const table = parameter?.coordinate.table;
					if (parameter === null || table === undefined) {
						budget.reserve(PARAMETER_SLOT_BYTES, null);
						parameters.push(null);
						continue;
					}
					const { row } = parameter.coordinate;
					const name = nameOf(table, row) ?? `valuetype:${String(parameter.value)}`;
					budget.reserve(PARAMETER_OBJECT_BYTES + jsonStringByteLength(name), null);
					parameters.push({
						name,
						definition: table === TYPE_DEF_TABLE ? row : null
					});
				}
				return parameters;
			});
			const calleeOf = (table, row) => {
				const token = metadataToken(table, row);
				const cached = callees.get(token);
				if (cached !== undefined) return cached;
				let callee = null;
				if (table === METHOD_DEF_TABLE) {
					const definition = readMethodDefinitionRow(bytes, layout, row);
					const signature = readMetadataBlob(bytes, layout, definition.signatureIndex);
					const name = methodName(row, definition);
					const parameters = parametersOf(signature, `metadata.MethodDef:${token}.Signature`);
					budget.reserve(ROW_BYTES + jsonStringByteLength(name), null);
					callee = {
						name,
						parameters
					};
				} else if (table === MEMBER_REF_TABLE) {
					const member = readMemberReferenceRowFacts(bytes, layout, row);
					const memberName = readMetadataString(bytes, layout, member.nameIndex);
					const signature = readMetadataBlob(bytes, layout, member.signatureIndex);
					const parent = member.parent.kind === "valid" ? nameOf(member.parent.table, member.parent.row) : null;
					if (member.parent.kind !== "valid") {
						budget.reserve(ROW_BYTES, member.rowOffset);
						issues.push({
							code: "invalid-row",
							scope: `metadata.MemberRef:${token}.Class`,
							detail: `MemberRef ${token} has an invalid parent reference`,
							offset: member.rowOffset
						});
					}
					const name = `${parent ?? "(unresolved type)"}.${memberName}`;
					const parameters = parametersOf(signature, `metadata.MemberRef:${token}.Signature`);
					budget.reserve(ROW_BYTES + jsonStringByteLength(name), null);
					callee = {
						name,
						parameters
					};
				} else if (table === METHOD_SPEC_TABLE) {
					const cursor = metadataRowCursor(bytes, layout, METHOD_SPEC_TABLE, row);
					const method = decodeMetadataCodedIndex(cursor.readIndex(layout.codedIndexSize("MethodDefOrRef")), MANAGED_CODED_INDEXES.MethodDefOrRef.bits, MANAGED_CODED_INDEXES.MethodDefOrRef.tables, layout.rowCounts);
					if (method.kind === "valid" && method.table !== METHOD_SPEC_TABLE) callee = calleeOf(method.table, method.row);
					else {
						budget.reserve(ROW_BYTES, cursor.start);
						issues.push({
							code: "invalid-row",
							scope: `metadata.MethodSpec:${token}.Method`,
							detail: `MethodSpec ${token} references an invalid MethodDefOrRef target`,
							offset: cursor.start
						});
					}
					budget.reserve(ROW_BYTES, null);
				} else {
					budget.reserve(ROW_BYTES, null);
				}
				callees.set(token, callee);
				return callee;
			};
			const enumArguments = [];
			/** Each #US literal's GUID form, or null, decided once. */
			const guids = new Map();
			const guidLiterals = [];
			const guidOf = (reference) => {
				const known = guids.get(reference.row);
				if (known !== undefined) return known;
				const literal = readMetadataUserString(bytes, layout, reference);
				appendManagedParseIssues(issues, literal.issues);
				const guid = GUID.exec(literal.value);
				const value = guid === null ? null : (guid[1] ?? guid[2]).toLowerCase();
				budget.reserve(64 + (value === null ? 0 : jsonStringByteLength(value)), null);
				guids.set(reference.row, value);
				return value;
			};
			/** Record each constant a call passes for an enum parameter, in IL order. */
			const recordArguments = (callee, pushed, site) => {
				for (const { parameter, value: raw, offset } of pushed) {
					const type = callee.parameters[parameter];
					if (type === null || type === undefined) continue;
					const local = type.definition === null ? undefined : enumRows.get(type.definition);
					const bits = UNSIGNED_BITS.get(local?.underlying_type ?? "");
					const value = bits === undefined ? raw : BigInt.asUintN(bits, BigInt(raw)).toString();
					const member = type.definition === null ? null : memberNames.get(type.definition)?.get(value) ?? null;
					report(1, type.name, value, site.method, callee.name, ...member === null ? [] : [member]);
					if (local !== undefined) enumRows.set(type.definition, {
						...local,
						argument_sites: local.argument_sites + 1
					});
					enumArguments.push({
						enum: type.name,
						defined_here: local !== undefined,
						value,
						member,
						callee: callee.name,
						parameter,
						...site,
						il_offset: offset
					});
				}
			};
			const scanMethod = (definition, method) => {
				const { instructions, il, scanned } = methodInstructions(bytes, pe, definition.rva, definition.implementation, budget);
				const targets = branchTargets(instructions, il);
				const site = {
					method,
					method_token: definition.token
				};
				for (const [index, { opcode, reference, offset }] of instructions.entries()) {
					if (reference === null) continue;
					if (opcode === "ldstr" && reference.table === USER_STRING_TABLE) {
						const value = guidOf(reference);
						if (value === null) continue;
						report(1, value, method);
						guidLiterals.push({
							value,
							...site,
							il_offset: offset
						});
					} else if (CALLS.has(opcode)) {
						const callee = calleeOf(reference.table, reference.row);
						if (callee?.parameters.some((type) => type !== null) === true) recordArguments(callee, pushedConstants(instructions, index, targets, callee.parameters.length), site);
					}
				}
				return scanned;
			};
			const methodRows = layout.table(METHOD_DEF_TABLE)?.rowCount ?? 0;
			let undecoded = 0;
			for (let row = 1; row <= methodRows; row += 1) {
				const definition = readMethodDefinitionRow(bytes, layout, row);
				budget.withTransientScope(() => {
					try {
						if (!scanMethod(definition, methodName(row, definition))) undecoded += 1;
					} catch (cause) {
						const malformed = cause instanceof ManagedReaderFailure && !(cause instanceof ManagedRepresentationFailure) || cause instanceof ParseFailureError && cause.failure.kind !== "limit";
						if (!malformed) throw cause;
						undecoded += 1;
					}
				});
			}
			const coverage = new CoverageAccumulator().recordComplete();
			const limitations = [
				"Enum arguments are constants pushed directly before a call for a value-type parameter; values computed, loaded from fields or locals, or merged across branches are not attributed.",
				"Enums referenced from other assemblies keep their names but not their member names; inventory the defining assembly to resolve them.",
				"GUID literals are ldstr strings in GUID form; GUIDs built from integers or byte arrays are not reported."
			];
			if (undecoded > 0) {
				limitations.push(`${String(undecoded)} method(s) could not be decoded completely and were not searched in full.`);
				coverage.recordOmission("undecoded methods");
			}
			if (issues.length > 0) {
				limitations.push(`${String(issues.length)} metadata issue(s) leave some names, signatures, members or literals uncertain.`);
				coverage.recordOmission("metadata issues");
			}
			return {
				artifact,
				enums: [...enumRows.values()],
				enum_arguments: enumArguments,
				guid_literals: guidLiterals,
				coverage: {
					status: coverage.finalizeKnown(),
					methods: methodRows,
					undecoded_methods: undecoded
				},
				limitations
			};
		};
		inventoryManagedFeatures = (...args) => {
			try {
				return recover(...args);
			} catch (cause) {
				return throwManagedReaderParseFailure(MANAGED_FEATURE_INVENTORY_FORMAT, cause, args[2]);
			}
		};
	})))();
}

// dist/dotnet/features/ManagedFeatureInventoryProvider.js
var OPERATION, failureFor, ManagedFeatureInventoryProvider;
function init_ManagedFeatureInventoryProvider() {
	return (init_ManagedFeatureInventoryProvider = __esmMin((() => {
		init_inspectBufferedArtifact();
		init_ManagedFeatureInventoryProviderIdentity();
		init_resources();
		init_managedInspectionLimits();
		init_managedFeatureInventory$1();
		init_parseFailureAnalysisError();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		init_ManagedFeatureInventory();
		OPERATION = "inventory_managed_features";
		failureFor = (cause, input, snapshot) => {
			const snapshotBytes = input.max_snapshot_bytes ?? 0x8000000;
			return projectOfflineArtifactFailure(cause, {
				operation: OPERATION,
				providerId: MANAGED_FEATURE_INVENTORY_PROVIDER_IDENTITY.id,
				path: input.path,
				description: "managed assembly",
				recognise: (failure) => {
					if (!isParseLimit(failure, "managed-feature-inventory")) return undefined;
					const { name } = failure.failure.limit;
					const limit = name === "max_entries" || name === "max_text_bytes" ? managedFeatureInventoryBudgetLimit(name, input[name]) : name === "max_metadata_representation_bytes" ? managedRepresentationLimit(input.max_metadata_representation_bytes ?? 67108864) : undefined;
					if (limit === undefined) return undefined;
					return parseLimitConstraint(OPERATION, "memory", failure, {
						retryable: false,
						limit
					});
				},
				fileSize: artifactFileSizeConstraintFor(OPERATION, MANAGED_FEATURE_INVENTORY_FORMAT, () => managedSnapshotLimit(snapshotBytes))
			}, snapshot);
		};
		ManagedFeatureInventoryProvider = class {
			identity = MANAGED_FEATURE_INVENTORY_PROVIDER_IDENTITY;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, MANAGED_FEATURE_INVENTORY_PROVIDER_IDENTITY, OPERATION);
			}
			inspect(input, options) {
				return inspectBufferedArtifact(this.#resources, input, options, (selected) => selected.max_snapshot_bytes ?? 0x8000000, inventoryManagedFeatures, failureFor);
			}
		};
	})))();
}

// dist/composition/managedFeatureInventory.js
var createManagedFeatureInventoryService;
function init_managedFeatureInventory() {
	return (init_managedFeatureInventory = __esmMin((() => {
		init_ManagedFeatureInventoryService();
		init_ManagedFeatureInventoryProvider();
		createManagedFeatureInventoryService = () => new ManagedFeatureInventoryService(new ManagedFeatureInventoryProvider());
	})))();
}

// dist/cli/managedFeatureInventoryCommands.js
var managedFeatureInventoryCommands_exports = /* @__PURE__ */ __exportAll({ registerManagedFeatureInventoryCommands: () => registerManagedFeatureInventoryCommands });
var registerManagedFeatureInventoryCommands;
function init_managedFeatureInventoryCommands() {
	return (init_managedFeatureInventoryCommands = __esmMin((() => {
		init_managedFeatureInventory();
		init_managedFeatureInventoryToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerManagedFeatureInventoryCommands = (cli, logger) => {
			registerContractCommand(cli, logger, contractNamed(MANAGED_FEATURE_INVENTORY_TOOL_CONTRACTS, "inventory_managed_features"), evidencePath("List a managed assembly's enums, enum arguments and GUID literals without loading it", "Local managed PE assembly"), deliverWithService(createManagedFeatureInventoryService, "rea-managed-feature-inventory"));
		};
	})))();
}

export { init_managedFeatureInventoryCommands, managedFeatureInventoryCommands_exports };