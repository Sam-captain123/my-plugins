import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { fromBinary, toBinary } from "@bufbuild/protobuf";
import { BinaryReader, WireType } from "@bufbuild/protobuf/wire";
import * as wellKnown from "@bufbuild/protobuf/wkt";
import { FileDescriptorProtoSchema } from "@bufbuild/protobuf/wkt";
import { ParseFailureError, decodeLimit, init_parseFailure, init_sha256Hex, sha256Hex, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, closeArtifactScope, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources } from "./resources-CK9M-Lve.js";
import { contractNamed, evidencePath, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { CoverageAccumulator, init_coverageAccumulator } from "./coverageAccumulator-DgxE2Gj-.js";
import { artifactFileSizeConstraintFor, init_classifyProviderFailure, init_offlineArtifactFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { ManagedReaderFailure, init_managedReaderFailure } from "./managedUnresolvedDefinitions-CjviHthf.js";
import { deliverWithService, init_contractCommandRunners } from "./contractCommandRunners-BDMjRzE2.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { ManagedRepresentationFailure, init_managedDecodeBudget, init_managedMemberOwnership, init_managedMemberReferenceRows, init_managedMetadataHeaps, init_managedMetadataLayout, managedDecodeBudget, memberDeclaringTypeRowLookup, metadataRowCursor, readManagedCliMetadataLayout, readMemberReferenceRowFacts, readMetadataString, readMetadataUserString, throwManagedReaderParseFailure } from "./managedMemberOwnership-DwM1isfi.js";
import { DEFAULT_MANAGED_REPRESENTATION_BYTES, DEFAULT_MANAGED_SNAPSHOT_BYTES, init_managedInspectionLimits, managedRepresentationLimit, managedSnapshotLimit } from "./managedInspectionLimits-0ySRCwv_.js";
import { init_observedFileEvidence, observedFileEvidenceFor } from "./observedFileEvidence-BEFRzJs_.js";
import { init_inspectBufferedArtifact, inspectBufferedArtifact } from "./inspectBufferedArtifact-D7FYung_.js";
import { PROTOBUF_DESCRIPTORS_FORMAT, init_protobufDescriptors as init_protobufDescriptors$1, protobufDescriptorBudgetLimit, protobufDescriptorDepthLimit, protobufDescriptorsSchema, recoverProtobufDescriptorsInputSchema } from "./protobufDescriptorsSummarySchema-DI58BC-f.js";
import { init_ManagedMethodBodyReader, init_ManagedMethodDefinitionRows, init_managedPeReader, init_managedTypeMemberLists, methodBody, readManagedPeLayout, readMethodDefinitionName, readMethodDefinitionRow, readTypeMemberListFacts } from "./ManagedMethodDefinitionRows-DF2VUVJw.js";
import { PROTOBUF_DESCRIPTOR_TOOL_CONTRACTS, init_protobufDescriptorToolContracts } from "./protobufDescriptorToolContracts-D5ev2SAF.js";

// dist/application/managed/ProtobufDescriptorsService.js
var OPERATION$1, ProtobufDescriptorsService;
function init_ProtobufDescriptorsService() {
	return (init_ProtobufDescriptorsService = __esmMin((() => {
		init_ArtifactProviderService();
		init_protobufDescriptors$1();
		init_observedFileEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "recover_protobuf_descriptors";
		ProtobufDescriptorsService = class extends ArtifactProviderService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: recoverProtobufDescriptorsInputSchema,
					outputSchema: protobufDescriptorsSchema,
					provider: this.provider,
					invalidOutputMessage: "Protobuf descriptor provider returned malformed output or changed artifact identity.",
					validateReport: (report, parameters) => report.artifact.path === parameters.path && report.descriptors.filter(({ source }) => source === "assembly").reduce((total, { bytes }) => total + bytes, 0) <= parameters.max_descriptor_bytes,
					buildEvidence: observedFileEvidenceFor(OPERATION$1)
				}, rawInput, options);
			}
		};
	})))();
}

// dist/dotnet/protobuf/ProtobufDescriptorsProviderIdentity.js
var PROTOBUF_DESCRIPTORS_PROVIDER_IDENTITY;
function init_ProtobufDescriptorsProviderIdentity() {
	return (init_ProtobufDescriptorsProviderIdentity = __esmMin((() => {
		PROTOBUF_DESCRIPTORS_PROVIDER_IDENTITY = {
			id: "rea-protobuf-descriptors",
			name: "REA managed protobuf descriptor recovery",
			version: "1"
		};
	})))();
}

// dist/dotnet/protobuf/ManagedProtobufDescriptors.js
var TYPE_REF_TABLE, MEMBER_REF_TABLE, USER_STRING_TABLE, BASE64_EXPANSION, BASE64, WELL_KNOWN_FILES, sha256, DESCRIPTOR_OBJECT_BYTES, nestedSchemas, nestedSchemaOf, descriptorShape, setEntry, summarize, recover, recoverProtobufDescriptors;
function init_ManagedProtobufDescriptors() {
	return (init_ManagedProtobufDescriptors = __esmMin((() => {
		init_result();
		init_coverageAccumulator();
		init_sha256Hex();
		init_managedDecodeBudget();
		init_managedMetadataHeaps();
		init_managedMetadataLayout();
		init_managedMemberReferenceRows();
		init_managedPeReader();
		init_managedReaderFailure();
		init_managedTypeMemberLists();
		init_managedMemberOwnership();
		init_protobufDescriptors$1();
		init_parseFailure();
		init_ManagedMethodBodyReader();
		init_ManagedMethodDefinitionRows();
		TYPE_REF_TABLE = 1;
		MEMBER_REF_TABLE = 10;
		USER_STRING_TABLE = 112;
		BASE64_EXPANSION = 4 / 3;
		BASE64 = /^[A-Za-z0-9+/]*={0,2}$/u;
		WELL_KNOWN_FILES = new Map(Object.values(wellKnown).filter((value) => typeof value === "object" && value !== null && "kind" in value && value.kind === "file").map(({ proto }) => [proto.name, proto]));
		sha256 = (bytes) => sha256Hex(bytes);
		DESCRIPTOR_OBJECT_BYTES = 256;
		nestedSchemas = new WeakMap();
		nestedSchemaOf = (schema) => {
			let fields = nestedSchemas.get(schema);
			if (fields === undefined) {
				fields = new Map(schema.fields.flatMap((field) => field.fieldKind === "message" ? [[field.number, field.message]] : field.fieldKind === "list" && field.listKind === "message" ? [[field.number, field.message]] : []));
				nestedSchemas.set(schema, fields);
			}
			return fields;
		};
		descriptorShape = (bytes, charge, maxDepth) => {
			const walk = (schema, span, depth) => {
				if (depth > maxDepth) throw decodeLimit(PROTOBUF_DESCRIPTORS_FORMAT, `A descriptor nests messages deeper than max_descriptor_depth=${String(maxDepth)}`, {
					name: "max_descriptor_depth",
					maximum: maxDepth
				});
				const reader = new BinaryReader(span);
				const nested = nestedSchemaOf(schema);
				while (reader.pos < reader.len) {
					const [number, wireType] = reader.tag();
					const child = nested.get(number);
					if (child !== undefined && wireType === WireType.LengthDelimited) {
						charge(1);
						walk(child, reader.bytes(), depth + 1);
					} else reader.skip(wireType, number);
				}
			};
			try {
				charge(1);
				walk(FileDescriptorProtoSchema, bytes, 0);
				return ok(null);
			} catch (cause) {
				if (cause instanceof ManagedRepresentationFailure || cause instanceof ParseFailureError && cause.failure.kind === "limit") throw cause;
				return err("the decoded bytes are not a FileDescriptorProto");
			}
		};
		setEntry = (file) => {
			const length = [];
			let left = file.length;
			while (left >= 128) {
				length.push(left & 127 | 128);
				left >>>= 7;
			}
			length.push(left);
			return Buffer.concat([Buffer.of(10, ...length), file]);
		};
		summarize = (proto, bytes, type, methodToken, source) => ({
			type,
			method_token: methodToken,
			source,
			file: proto.name,
			package: proto.package,
			syntax: proto.syntax === "" ? "proto2" : proto.syntax,
			dependencies: [...proto.dependency],
			message_types: proto.messageType.map(({ name }) => name),
			enum_types: proto.enumType.map(({ name }) => name),
			services: proto.service.map((service) => ({
				name: service.name,
				methods: service.method.map((method) => ({
					name: method.name,
					input_type: method.inputType,
					output_type: method.outputType,
					client_streaming: method.clientStreaming,
					server_streaming: method.serverStreaming
				}))
			})),
			bytes: bytes.length,
			sha256: sha256(bytes)
		});
		recover = (bytes, artifact, input) => {
			const pe = readManagedPeLayout(bytes);
			if (pe.cli === null) throw unsupportedInput(PROTOBUF_DESCRIPTORS_FORMAT, "The file is not a managed assembly with a CLI header", { field: "cli-header" });
			const layout = readManagedCliMetadataLayout(bytes, pe, pe.cli.metadata, input.max_metadata_representation_bytes);
			const memberLists = readTypeMemberListFacts(bytes, layout);
			const budget = managedDecodeBudget(layout);
			const maxBase64 = Math.ceil(input.max_descriptor_bytes * BASE64_EXPANSION) + 4;
			const fromBase64 = new Map();
			const isFromBase64 = (table, row) => {
				if (table !== MEMBER_REF_TABLE) return false;
				const known = fromBase64.get(row);
				if (known !== undefined) return known;
				const member = readMemberReferenceRowFacts(bytes, layout, row);
				let matches = false;
				if (readMetadataString(bytes, layout, member.nameIndex) === "FromBase64String" && member.parent.kind === "valid" && member.parent.table === TYPE_REF_TABLE) {
					const cursor = metadataRowCursor(bytes, layout, TYPE_REF_TABLE, member.parent.row);
					cursor.readIndex(layout.codedIndexSize("ResolutionScope"));
					const name = readMetadataString(bytes, layout, cursor.readIndex(layout.stringIndexSize));
					const namespace = readMetadataString(bytes, layout, cursor.readIndex(layout.stringIndexSize));
					matches = name === "Convert" && namespace === "System";
				}
				fromBase64.set(row, matches);
				return matches;
			};
			const recovered = new Map();
			const rejected = [];
			let staticConstructors = 0;
			let decodeSites = 0;
			let unreadable = 0;
			let duplicates = 0;
			let descriptorBytes = 0;
			const admit = (text, type, methodToken) => {
				decodeSites += 1;
				const reject = (reason) => {
					rejected.push({
						type,
						method_token: methodToken,
						reason
					});
				};
				if (text.length % 4 !== 0 || !BASE64.test(text)) return reject("the concatenated literals are not base64");
				const decoded = Buffer.from(text, "base64");
				descriptorBytes += decoded.length;
				if (descriptorBytes > input.max_descriptor_bytes) throw decodeLimit(PROTOBUF_DESCRIPTORS_FORMAT, `Recovered descriptors exceed max_descriptor_bytes=${String(input.max_descriptor_bytes)}`, {
					name: "max_descriptor_bytes",
					maximum: input.max_descriptor_bytes
				});
				const shape = descriptorShape(decoded, (objects) => budget.reserve(objects * DESCRIPTOR_OBJECT_BYTES, null), input.max_descriptor_depth);
				if (!shape.ok) return reject(shape.error);
				let proto;
				try {
					proto = fromBinary(FileDescriptorProtoSchema, decoded, { recursionLimit: input.max_descriptor_depth + 1 });
				} catch {
					return reject("the decoded bytes are not a FileDescriptorProto");
				}
				if (proto.name === "") return reject("the FileDescriptorProto names no file");
				if (recovered.has(proto.name)) {
					duplicates += 1;
					return;
				}
				recovered.set(proto.name, {
					summary: summarize(proto, decoded, type, methodToken, "assembly"),
					bytes: decoded
				});
			};
			const ownerOf = memberDeclaringTypeRowLookup(bytes, layout, 6, memberLists);
			const methodRows = layout.table(6)?.rowCount ?? 0;
			for (let row = 1; row <= methodRows; row += 1) {
				{
					const definition = readMethodDefinitionRow(bytes, layout, row);
					if (readMethodDefinitionName(bytes, layout, definition) !== ".cctor") continue;
					staticConstructors += 1;
					if (definition.rva === 0) continue;
					const owner = memberLists.entries[ownerOf(row) - 1]?.source;
					const type = owner === undefined ? "(no declaring type)" : [readMetadataString(bytes, layout, owner.namespaceIndex), readMetadataString(bytes, layout, owner.nameIndex)].filter((part) => part !== "").join(".");
					try {
						const { tokenInstructions, scanned } = methodBody(bytes, pe, definition.rva, {
							implementation: definition.implementation,
							budget,
							metadataLayout: layout,
							methodToken: definition.token,
							memberRefKinds: new Map()
						});
						let literals = [];
						let literalChars = 0;
						for (const instruction of tokenInstructions) {
							const { reference } = instruction;
							if (instruction.opcode === "ldstr" && reference.table === USER_STRING_TABLE) {
								const value = readMetadataUserString(bytes, layout, reference).value;
								literalChars += value.length;
								if (literalChars > maxBase64) throw decodeLimit(PROTOBUF_DESCRIPTORS_FORMAT, `A static constructor's literals exceed what max_descriptor_bytes=${String(input.max_descriptor_bytes)} can decode`, {
									name: "max_descriptor_bytes",
									maximum: input.max_descriptor_bytes
								});
								literals.push(value);
							} else if ((instruction.opcode === "call" || instruction.opcode === "callvirt") && isFromBase64(reference.table, reference.row)) {
								admit(literals.join(""), type, definition.token);
								literals = [];
								literalChars = 0;
							}
						}
						if (!scanned) unreadable += 1;
					} catch (cause) {
						if (!(cause instanceof ManagedReaderFailure) || cause instanceof ManagedRepresentationFailure) throw cause;
						unreadable += 1;
					}
				}
			}
			const ordered = [];
			const visited = new Set();
			const missing = new Set();
			const visit = (file) => {
				if (visited.has(file)) return;
				visited.add(file);
				const own = recovered.get(file);
				const bundled = own === undefined ? WELL_KNOWN_FILES.get(file) : undefined;
				if (own === undefined && bundled === undefined) {
					missing.add(file);
					return;
				}
				const dependencies = own?.summary.dependencies ?? bundled?.dependency ?? [];
				for (const dependency of dependencies) visit(dependency);
				if (own !== undefined) ordered.push(own);
				else if (bundled !== undefined) {
					const encoded = toBinary(FileDescriptorProtoSchema, bundled);
					ordered.push({
						summary: summarize(bundled, encoded, "", "", "well-known"),
						bytes: encoded
					});
				}
			};
			for (const file of recovered.keys()) visit(file);
			const set = ordered.length === 0 ? null : Buffer.concat(ordered.map(({ bytes: file }) => setEntry(file)));
			const limitations = [];
			const coverage = new CoverageAccumulator().recordComplete();
			if (recovered.size === 0) limitations.push("No static constructor passes literal strings to System.Convert.FromBase64String as a FileDescriptorProto; descriptors may be absent, obfuscated or built at run time.");
			if (rejected.length > 0) limitations.push(`${String(rejected.length)} FromBase64String site(s) do not decode to a FileDescriptorProto and are listed as rejected.`);
			if (memberLists.issues.length > 0) {
				limitations.push(`${String(memberLists.issues.length)} TypeDef member list(s) are malformed; static constructors they cover may be attributed to no type.`);
				coverage.recordOmission("malformed member lists");
			}
			if (unreadable > 0) {
				limitations.push(`${String(unreadable)} static constructor(s) could not be decoded and were not searched.`);
				coverage.recordOmission("unreadable static constructors");
			}
			if (duplicates > 0) limitations.push(`${String(duplicates)} descriptor(s) repeat an earlier file name; only the first is listed.`);
			if (missing.size > 0) {
				limitations.push(`${String(missing.size)} imported file(s) were neither recovered nor bundled; a registry built from the set lacks them.`);
				coverage.recordOmission("missing dependencies");
			}
			return {
				artifact,
				descriptors: ordered.map(({ summary }) => summary),
				descriptor_set: set === null ? null : {
					bytes: set.length,
					sha256: sha256(set),
					base64: set.toString("base64")
				},
				missing_dependencies: [...missing].sort(),
				rejected,
				coverage: {
					status: coverage.finalizeKnown(),
					static_constructors: staticConstructors,
					decode_sites: decodeSites
				},
				limitations
			};
		};
		recoverProtobufDescriptors = (...args) => {
			try {
				return recover(...args);
			} catch (cause) {
				return throwManagedReaderParseFailure(PROTOBUF_DESCRIPTORS_FORMAT, cause, args[2]);
			}
		};
	})))();
}

// dist/dotnet/protobuf/ProtobufDescriptorsProvider.js
var OPERATION, failureFor, ProtobufDescriptorsProvider;
function init_ProtobufDescriptorsProvider() {
	return (init_ProtobufDescriptorsProvider = __esmMin((() => {
		init_inspectBufferedArtifact();
		init_ProtobufDescriptorsProviderIdentity();
		init_resources();
		init_managedInspectionLimits();
		init_protobufDescriptors$1();
		init_parseFailureAnalysisError();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		init_ManagedProtobufDescriptors();
		OPERATION = "recover_protobuf_descriptors";
		failureFor = (cause, input, snapshot) => {
			const snapshotBytes = input.max_snapshot_bytes ?? 0x8000000;
			return projectOfflineArtifactFailure(cause, {
				operation: OPERATION,
				providerId: PROTOBUF_DESCRIPTORS_PROVIDER_IDENTITY.id,
				path: input.path,
				description: "managed assembly",
				recognise: (failure) => {
					if (!isParseLimit(failure, "managed-protobuf-descriptors")) return undefined;
					const { name } = failure.failure.limit;
					const limit = name === "max_descriptor_bytes" ? protobufDescriptorBudgetLimit(input.max_descriptor_bytes) : name === "max_descriptor_depth" ? protobufDescriptorDepthLimit(input.max_descriptor_depth) : name === "max_metadata_representation_bytes" ? managedRepresentationLimit(input.max_metadata_representation_bytes ?? 67108864) : undefined;
					if (limit === undefined) return undefined;
					return parseLimitConstraint(OPERATION, "memory", failure, {
						retryable: false,
						limit
					});
				},
				fileSize: artifactFileSizeConstraintFor(OPERATION, PROTOBUF_DESCRIPTORS_FORMAT, () => managedSnapshotLimit(snapshotBytes))
			}, snapshot);
		};
		ProtobufDescriptorsProvider = class {
			identity = PROTOBUF_DESCRIPTORS_PROVIDER_IDENTITY;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, PROTOBUF_DESCRIPTORS_PROVIDER_IDENTITY, OPERATION);
			}
			inspect(input, options) {
				return inspectBufferedArtifact(this.#resources, input, options, (selected) => selected.max_snapshot_bytes ?? 0x8000000, recoverProtobufDescriptors, failureFor);
			}
		};
	})))();
}

// dist/composition/protobufDescriptors.js
var createProtobufDescriptorsService;
function init_protobufDescriptors() {
	return (init_protobufDescriptors = __esmMin((() => {
		init_ProtobufDescriptorsService();
		init_ProtobufDescriptorsProvider();
		createProtobufDescriptorsService = () => new ProtobufDescriptorsService(new ProtobufDescriptorsProvider());
	})))();
}

// dist/cli/protobufDescriptorCommands.js
var protobufDescriptorCommands_exports = /* @__PURE__ */ __exportAll({ registerProtobufDescriptorCommands: () => registerProtobufDescriptorCommands });
var registerProtobufDescriptorCommands;
function init_protobufDescriptorCommands() {
	return (init_protobufDescriptorCommands = __esmMin((() => {
		init_protobufDescriptors();
		init_protobufDescriptorToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerProtobufDescriptorCommands = (cli, logger) => {
			registerContractCommand(cli, logger, contractNamed(PROTOBUF_DESCRIPTOR_TOOL_CONTRACTS, "recover_protobuf_descriptors"), evidencePath("Recover protobuf FileDescriptorProtos and a FileDescriptorSet from a managed assembly without loading it", "Local managed PE assembly"), deliverWithService(createProtobufDescriptorsService, "rea-protobuf-descriptors"));
		};
	})))();
}

export { init_protobufDescriptorCommands, protobufDescriptorCommands_exports };