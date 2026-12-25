import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { AnalysisInputError, analysisInputErrorFromIssues, digestSchema, init_analysisErrorCore, init_coverage, init_digests, init_inputIssueProjection, joinCoverageStatus, prefixedDigestSchema } from "./cliOutput-BEhRRYpR.js";
import { digestCanonicalValue, init_canonicalDigest } from "./peSectionHeader-DEa34S86.js";
import { basename } from "node:path";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { incrementCount, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";
import { getEvidenceInputContract, init_evidenceInputContract } from "./evidenceInputContract-Bx9no1H1.js";
import { evidenceInputSchema, init_evidenceReference } from "./evidenceReference-BbGmuxi6.js";
import { createJavaScriptApplicationEdge, createJavaScriptApplicationGraph, createJavaScriptApplicationNode, init_javascriptApplicationGraph, javascriptApplicationGraphSchema } from "./javascriptApplicationGraph-BcYIO4Um.js";
import { init_textSchemas, nonEmptyTextSchema } from "./textSchemas-Dyu_qHer.js";
import { init_managedArtifact, init_managedInspectionEvidence, init_managedModuleIdentity, managedArtifactInspectionSchema, managedInspectionCoverage, managedMemberInspectionSchema, managedModuleRow, managedNativeBoundaryInspectionSchema, managedTokenScopesMatch, readManagedInspectionEvidence } from "./managedInspectionEvidence-BGtTr6Tg.js";

// dist/domain/managed/managedApplicationGraphCoverage.js
var omittedRelationSites, graphCoverage, managedSourceCoverage, assessManagedGraphOmissions, managedGraphEvidenceCoverage;
function init_managedApplicationGraphCoverage() {
	return (init_managedApplicationGraphCoverage = __esmMin((() => {
		init_coverage();
		init_managedArtifact();
		init_managedInspectionEvidence();
		omittedRelationSites = (omissions) => omissions === null ? 0 : [...Object.values(omissions.callSites), ...Object.values(omissions.fieldAccessSites)].reduce((total, count) => total + count, 0);
		graphCoverage = (status, omittedCount) => ({
			status,
			truncated: false,
			omitted_count: omittedCount,
			limits: []
		});
		managedSourceCoverage = (state) => state === "complete" ? graphCoverage(state, 0) : graphCoverage(state, null);
		assessManagedGraphOmissions = (sources, relations) => ({
			relations,
			unscopedTokenRelationships: sources.members !== null && sources.boundaries !== null && (sources.boundaries.pinvoke_imports.some(({ member_token }) => member_token !== null) || sources.boundaries.native_implementations.length > 0) && !managedTokenScopesMatch(sources.members.identity_scope.requires_mvid, sources.boundaries.identity_scope.requires_mvid),
			inputStates: [
				sources.members,
				sources.boundaries,
				sources.artifact
			].flatMap((source) => source === null ? [] : [source.coverage.state]),
			selectedTypes: sources.members?.selection?.type_names ?? null,
			methodRows: sources.members === null || sources.members.method_rows !== null && sources.members.method_rows.offset === 0 && sources.members.method_rows.count === sources.members.method_rows.total ? undefined : sources.members.method_rows
		});
		managedGraphEvidenceCoverage = (omissions) => {
			const input = joinCoverageStatus(["complete", ...omissions.inputStates.map(managedInspectionCoverage)]);
			if (input === "unknown") return graphCoverage(input, null);
			if (input === "partial" || omissions.unscopedTokenRelationships || omissions.selectedTypes !== null || omissions.methodRows !== undefined) return graphCoverage("partial", null);
			const counted = omittedRelationSites(omissions.relations);
			return counted > 0 ? graphCoverage("partial", counted) : graphCoverage("complete", 0);
		};
	})))();
}

// dist/domain/managed/managedApplicationGraphNodes.js
var metadataLabel, addArtifactNode, addArtifactIdentityNodes, selectModuleSource, addMemberNodes, addTypeNode, addBoundaryNodes, addPinvokeNode, addNativeImplementationNode, addContainsEdge, addManagedLocalNode, sourceManagedEvidence, projectedManagedEvidence, pinvokeAssociationEvidence, createManagedEvidence, graphArtifactPath;
function init_managedApplicationGraphNodes() {
	return (init_managedApplicationGraphNodes = __esmMin((() => {
		init_javascriptApplicationGraph();
		init_managedApplicationGraphCoverage();
		init_managedInspectionEvidence();
		init_managedModuleIdentity();
		metadataLabel = (name) => name === "" ? null : name;
		addArtifactNode = (state) => {
			const node = createJavaScriptApplicationNode({
				kind: "artifact",
				identity: {
					strategy: "content-digest",
					stability: "global-exact",
					sha256: state.artifactSha256
				},
				observations: [{
					label: basename(state.artifactPath),
					properties: {
						format: "pe",
						source: "managed-application-graph"
					},
					evidence: projectedManagedEvidence(state, "project-managed-artifact")
				}]
			});
			state.nodes.push(node);
			return node;
		};
		addArtifactIdentityNodes = (state, artifactNode, parsed) => {
			const artifactInput = parsed.artifact;
			if (artifactInput !== null && artifactInput.result.assembly !== null) {
				const assemblyFacts = artifactInput.result.assembly;
				const artifactEvidence = sourceManagedEvidence(state, artifactInput.evidence, artifactInput.result.coverage.state);
				const assembly = addManagedLocalNode(state, {
					kind: "managed-assembly",
					namespace: "managed-assembly",
					key: assemblyFacts.token,
					label: assemblyFacts.name,
					properties: {
						name: assemblyFacts.name,
						version: assemblyFacts.version,
						culture: assemblyFacts.culture,
						public_key_kind: assemblyFacts.public_key.kind
					},
					evidence: artifactEvidence
				});
				addContainsEdge(state, artifactNode, assembly, {
					kind: "declares-managed-assembly",
					coverage: artifactEvidence.coverage
				});
			}
			const moduleSource = selectModuleSource(parsed);
			if (moduleSource !== null) {
				const { module } = moduleSource;
				const moduleEvidence = sourceManagedEvidence(state, moduleSource.evidence, moduleSource.coverageState);
				const moduleNode = addManagedLocalNode(state, {
					kind: "managed-module",
					namespace: "managed-module",
					key: module.mvid?.toLowerCase() ?? module.token,
					label: module.name,
					properties: {
						name: module.name,
						mvid: module.mvid,
						generation: module.generation,
						token: module.token
					},
					evidence: moduleEvidence
				});
				addContainsEdge(state, artifactNode, moduleNode, {
					kind: "declares-managed-module",
					coverage: moduleEvidence.coverage
				});
			}
		};
		selectModuleSource = (parsed) => {
			const sources = [];
			for (const source of [
				parsed.artifact,
				parsed.members,
				parsed.boundaries
			]) {
				if (source === null) continue;
				const module = managedModuleRow(source.result);
				if (module !== null) sources.push({
					module,
					evidence: source.evidence,
					coverageState: source.result.coverage.state
				});
			}
			return sources.find(({ module }) => module.mvid !== null && module.name !== null) ?? sources.find(({ module }) => module.mvid !== null) ?? sources.find(({ module }) => module.name !== null) ?? sources[0] ?? null;
		};
		addMemberNodes = (state, artifactNode, parsed) => {
			const memberInput = parsed.members;
			if (memberInput === null) return;
			const members = memberInput.result;
			const { types, methods, fields } = members;
			const sourceEvidence = sourceManagedEvidence(state, memberInput.evidence, members.coverage.state);
			for (const type of types) {
				const node = addTypeNode(state, type, sourceEvidence);
				state.typeNodes.set(type.token, node);
				addContainsEdge(state, artifactNode, node, {
					kind: "declares-managed-type",
					coverage: sourceEvidence.coverage
				});
			}
			const addMember = (kind, member, details) => {
				const node = addManagedLocalNode(state, {
					kind,
					namespace: `${kind}-token`,
					key: member.token,
					label: member.declaring_type === null ? member.name : `${member.declaring_type}.${member.name}`,
					properties: {
						token: member.token,
						declaring_type_token: member.declaring_type_token,
						declaring_type: member.declaring_type,
						name: member.name,
						...details
					},
					evidence: sourceEvidence
				});
				const nodes = kind === "managed-method" ? state.methodNodes : state.fieldNodes;
				nodes.set(member.token, node);
				const owner = member.declaring_type_token === null ? artifactNode : state.typeNodes.get(member.declaring_type_token) ?? artifactNode;
				addContainsEdge(state, owner, node, {
					kind: `declares-${kind}`,
					coverage: sourceEvidence.coverage
				});
			};
			for (const method of methods) {
				addMember("managed-method", method, {
					rva: method.rva,
					signature_sha256: method.signature.raw_sha256,
					signature_status: method.signature.parse_status,
					body_status: method.body.status,
					normalized_il_sha256: method.body.normalized_il_sha256,
					il_size: method.body.il_size
				});
			}
			for (const field of fields) {
				addMember("managed-field", field, {
					flags: field.flags,
					signature_sha256: field.signature.raw_sha256,
					signature_status: field.signature.parse_status
				});
			}
		};
		addTypeNode = (state, type, evidence) => addManagedLocalNode(state, {
			kind: "managed-type",
			namespace: "managed-type-token",
			key: type.token,
			label: type.full_name,
			properties: {
				token: type.token,
				namespace: type.namespace,
				name: type.name,
				full_name: type.full_name,
				flags: type.flags,
				extends_token: type.extends_token
			},
			evidence
		});
		addBoundaryNodes = (state, artifactNode, parsed) => {
			const boundaryInput = parsed.boundaries;
			if (boundaryInput === null) return;
			const boundaries = boundaryInput.result;
			const { pinvoke_imports: pinvokes, native_implementations: implementations } = boundaries;
			const pinvokeCoverage = managedSourceCoverage(boundaries.coverage.state);
			const implementationCoverage = managedSourceCoverage(boundaries.coverage.state);
			const sourceEvidence = sourceManagedEvidence(state, boundaryInput.evidence, boundaries.coverage.state);
			const canJoinMemberTokens = parsed.members !== null && managedTokenScopesMatch(parsed.members.result.identity_scope.requires_mvid, boundaries.identity_scope.requires_mvid);
			for (const pinvoke of pinvokes) {
				const node = addPinvokeNode(state, pinvoke, sourceEvidence);
				const method = pinvoke.member_token === null || !canJoinMemberTokens ? undefined : state.methodNodes.get(pinvoke.member_token);
				const memberEvidence = method === undefined || parsed.members === null ? undefined : parsed.members.evidence;
				const owner = method ?? artifactNode;
				state.edges.push(createJavaScriptApplicationEdge({
					source_node_id: owner.node_id,
					target_node_id: node.node_id,
					relation: "imports",
					properties: {
						kind: "managed-pinvoke",
						import_name: pinvoke.import_name,
						import_scope_name: pinvoke.import_scope_name
					},
					evidence: pinvokeAssociationEvidence(state, boundaryInput.evidence, pinvokeCoverage, memberEvidence)
				}));
			}
			for (const implementation of implementations) {
				const node = addNativeImplementationNode(state, implementation, sourceEvidence);
				const owner = (canJoinMemberTokens ? state.methodNodes.get(implementation.token) : undefined) ?? artifactNode;
				addContainsEdge(state, owner, node, {
					kind: "declares-managed-native-implementation",
					coverage: implementationCoverage
				});
			}
		};
		addPinvokeNode = (state, pinvoke, evidence) => addManagedLocalNode(state, {
			kind: "managed-pinvoke-import",
			namespace: "managed-pinvoke-token",
			key: pinvoke.token,
			label: pinvoke.import_name,
			properties: {
				token: pinvoke.token,
				member_token: pinvoke.member_token,
				member_name: pinvoke.member_name,
				import_name: pinvoke.import_name,
				import_scope_name: pinvoke.import_scope_name,
				char_set: pinvoke.char_set,
				call_convention: pinvoke.call_convention,
				verification: pinvoke.verification
			},
			evidence
		});
		addNativeImplementationNode = (state, implementation, evidence) => addManagedLocalNode(state, {
			kind: "managed-native-implementation",
			namespace: "managed-native-implementation-token",
			key: implementation.token,
			label: implementation.name,
			properties: {
				token: implementation.token,
				name: implementation.name,
				rva: implementation.rva,
				code_type: implementation.code_type,
				managed_kind: implementation.managed_kind,
				pinvoke_declared: implementation.pinvoke_declared,
				boundary_kind: implementation.boundary_kind,
				body_interpretation: implementation.body_interpretation
			},
			evidence
		});
		addContainsEdge = (state, source, target, options) => {
			state.edges.push(createJavaScriptApplicationEdge({
				source_node_id: source.node_id,
				target_node_id: target.node_id,
				relation: "contains",
				properties: { kind: options.kind },
				evidence: projectedManagedEvidence(state, "project-managed-contains", options.coverage)
			}));
		};
		addManagedLocalNode = (state, { kind, namespace, key, label, properties, evidence }) => {
			const node = createJavaScriptApplicationNode({
				kind,
				identity: {
					strategy: "artifact-local-key",
					stability: "artifact-version",
					artifact_sha256: state.artifactSha256,
					namespace,
					key
				},
				observations: [{
					label: metadataLabel(label),
					properties,
					evidence
				}]
			});
			state.nodes.push(node);
			return node;
		};
		sourceManagedEvidence = (state, source, coverageState) => createManagedEvidence(state, source.operation, managedSourceCoverage(coverageState), [source.evidence_id]);
		projectedManagedEvidence = (state, operation, coverage = managedSourceCoverage("complete")) => createManagedEvidence(state, operation, coverage, state.evidenceLinks);
		pinvokeAssociationEvidence = (state, boundaryEvidence, coverage, memberEvidence) => createManagedEvidence(state, boundaryEvidence.operation, coverage, [boundaryEvidence.evidence_id, ...memberEvidence === undefined ? [] : [memberEvidence.evidence_id]]);
		createManagedEvidence = (state, operation, coverage, evidenceIds) => ({
			authority: "managed-static-analysis",
			state: "observed",
			confidence: "exact",
			artifact: {
				available: true,
				artifact_id: `art_${state.artifactSha256}`,
				sha256: state.artifactSha256
			},
			location: {
				available: true,
				value: {
					kind: "artifact-path",
					path: graphArtifactPath(state.artifactPath)
				}
			},
			extractor: {
				name: "rea-dotnet-static",
				version: "1",
				operation,
				executable_sha256: null
			},
			coverage,
			limitations: coverage.status === "complete" ? [] : ["The source managed Evidence slice is incomplete; unreturned or unavailable items remain unobserved."],
			evidence_ids: [...evidenceIds]
		});
		graphArtifactPath = (path) => {
			const name = basename(path).replaceAll(/[^A-Za-z0-9._-]/gu, "_");
			return `managed/${name.length === 0 ? "artifact.pe" : name}`;
		};
	})))();
}

// dist/domain/managed/managedApplicationGraphRelations.js
var CALL_OPCODES, FIELD_ACCESS_KINDS, isMemberReference, aggregate, siteProperties, addMemberRelations, REASON_LABELS, describeOmissions, relationOmissionLimitations;
function init_managedApplicationGraphRelations() {
	return (init_managedApplicationGraphRelations = __esmMin((() => {
		init_javascriptApplicationGraph();
		init_managedApplicationGraphNodes();
		CALL_OPCODES = new Set([
			"call",
			"callvirt",
			"newobj",
			"jmp"
		]);
		FIELD_ACCESS_KINDS = new Map([
			["ldfld", "read"],
			["ldsfld", "read"],
			["stfld", "write"],
			["stsfld", "write"],
			["ldflda", "address"],
			["ldsflda", "address"]
		]);
		isMemberReference = (token) => token.toLowerCase().startsWith("0x0a");
		aggregate = (relations, source, target, opcode) => {
			const key = `${source.node_id}\u0000${target.node_id}`;
			let relation = relations.get(key);
			if (relation === undefined) {
				relation = {
					source,
					target,
					opcodes: new Map()
				};
				relations.set(key, relation);
			}
			relation.opcodes.set(opcode, (relation.opcodes.get(opcode) ?? 0) + 1);
		};
		siteProperties = (opcodes) => {
			const sorted = [...opcodes].sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0);
			return {
				site_count: sorted.reduce((total, [, count]) => total + count, 0),
				opcodes: Object.fromEntries(sorted)
			};
		};
		addMemberRelations = (state, parsed) => {
			const memberInput = parsed.members;
			if (memberInput === null) return null;
			const members = memberInput.result;
			const callSites = {
				"member-ref": 0,
				"method-spec": 0,
				"unknown-target": 0,
				"method-reference": 0,
				"absent-node": 0,
				"self-call": 0
			};
			const fieldAccessSites = {
				"member-ref": 0,
				"absent-node": 0
			};
			const calls = new Map();
			for (const edge of members.call_edges) {
				if (edge.target_kind !== "method-def") {
					callSites[edge.target_kind === "unknown" ? "unknown-target" : edge.target_kind]++;
					continue;
				}
				if (!CALL_OPCODES.has(edge.opcode)) {
					callSites["method-reference"]++;
					continue;
				}
				const caller = state.methodNodes.get(edge.caller_token);
				const target = state.methodNodes.get(edge.target_token);
				if (caller === undefined || target === undefined) {
					callSites["absent-node"]++;
					continue;
				}
				if (caller === target) {
					callSites["self-call"]++;
					continue;
				}
				aggregate(calls, caller, target, edge.opcode);
			}
			const accesses = new Map();
			for (const access of members.field_accesses) {
				const method = state.methodNodes.get(access.method_token);
				const field = state.fieldNodes.get(access.field_token);
				if (method === undefined || field === undefined) {
					fieldAccessSites[isMemberReference(access.field_token) ? "member-ref" : "absent-node"]++;
					continue;
				}
				aggregate(accesses, method, field, access.opcode);
			}
			const evidence = sourceManagedEvidence(state, memberInput.evidence, members.coverage.state);
			for (const { source, target, opcodes } of calls.values()) state.edges.push(createJavaScriptApplicationEdge({
				source_node_id: source.node_id,
				target_node_id: target.node_id,
				relation: "calls",
				properties: {
					kind: "managed-call",
					...siteProperties(opcodes)
				},
				evidence
			}));
			for (const { source, target, opcodes } of accesses.values()) state.edges.push(createJavaScriptApplicationEdge({
				source_node_id: source.node_id,
				target_node_id: target.node_id,
				relation: "accesses",
				properties: {
					kind: "managed-field-access",
					access: [...new Set([...opcodes.keys()].map((opcode) => FIELD_ACCESS_KINDS.get(opcode) ?? "unknown"))].sort(),
					...siteProperties(opcodes)
				},
				evidence
			}));
			return {
				callSites,
				fieldAccessSites
			};
		};
		REASON_LABELS = {
			"member-ref": "member-reference",
			"method-spec": "generic method-instantiation",
			"unknown-target": "unknown-target",
			"method-reference": "function-pointer (ldftn/ldvirtftn)",
			"absent-node": "missing-node",
			"self-call": "recursive self-call"
		};
		describeOmissions = (counts) => Object.entries(counts).filter(([, count]) => count > 0).map(([reason, count]) => `${String(count)} ${REASON_LABELS[reason]}`).join(", ");
		relationOmissionLimitations = (omissions) => {
			if (omissions === null) return [];
			const calls = describeOmissions(omissions.callSites);
			const fields = describeOmissions(omissions.fieldAccessSites);
			return [...calls === "" ? [] : [`Calls edges link only method nodes in the inspected module; these call sites are omitted: ${calls}.`], ...fields === "" ? [] : [`Accesses edges link only method and field nodes in the inspected module; these field-access sites are omitted: ${fields}.`]];
		};
	})))();
}

// dist/domain/managed/managedApplicationGraph.js
var evidenceIdSchema, managedApplicationGraphReferenceShape, managedApplicationGraphReferenceInputSchema, managedGraphRequestSchema, managedApplicationGraphResultSchema, projectManagedGraph, summarizeManagedGraph, readManagedGraphProjection, OPERATION, chooseArtifact, artifactMismatch, moduleIdentityMismatch, projectionLimitations;
function init_managedApplicationGraph() {
	return (init_managedApplicationGraph = __esmMin((() => {
		init_managedModuleIdentity();
		init_evidenceReference();
		init_evidenceInputContract();
		init_javascriptApplicationGraph();
		init_managedArtifact();
		init_canonicalDigest();
		init_valueCounts();
		init_managedApplicationGraphCoverage();
		init_managedApplicationGraphNodes();
		init_managedApplicationGraphRelations();
		init_digests();
		init_managedInspectionEvidence();
		init_analysisErrorCore();
		init_inputIssueProjection();
		init_result();
		init_textSchemas();
		evidenceIdSchema = prefixedDigestSchema("ev");
		managedApplicationGraphReferenceShape = z.strictObject({
			managed_artifact: evidenceInputSchema.optional(),
			managed_members: evidenceInputSchema.optional(),
			managed_native_boundaries: evidenceInputSchema.optional()
		});
		managedApplicationGraphReferenceInputSchema = z.union([
			managedApplicationGraphReferenceShape.extend({ managed_artifact: evidenceInputSchema }),
			managedApplicationGraphReferenceShape.extend({ managed_members: evidenceInputSchema }),
			managedApplicationGraphReferenceShape.extend({ managed_native_boundaries: evidenceInputSchema })
		]).superRefine((input, context) => {
			const sources = [
				input.managed_artifact,
				input.managed_members,
				input.managed_native_boundaries
			].filter((source) => source !== undefined);
			if (sources.length === 0) context.addIssue({
				code: "custom",
				message: "Provide at least one managed Evidence source"
			});
			if (sources.some((source) => typeof source?.evidence_id !== "string")) return;
			const ids = sources.map((source) => source.evidence_id);
			if (new Set(ids).size !== ids.length) context.addIssue({
				code: "custom",
				message: "Managed application graph Evidence IDs must be unique"
			});
		});
		managedGraphRequestSchema = getEvidenceInputContract(managedApplicationGraphReferenceInputSchema).frameSchema;
		managedApplicationGraphResultSchema = z.strictObject({
			projection_id: prefixedDigestSchema("magp"),
			root_artifact_sha256: digestSchema,
			source_evidence: z.strictObject({
				managed_artifact_evidence_id: evidenceIdSchema.nullable(),
				managed_members_evidence_id: evidenceIdSchema.nullable(),
				managed_native_boundaries_evidence_id: evidenceIdSchema.nullable()
			}),
			summary: z.strictObject({
				graph_nodes: z.int().min(0),
				graph_edges: z.int().min(0),
				assemblies: z.int().min(0),
				modules: z.int().min(0),
				types: z.int().min(0),
				methods: z.int().min(0),
				fields: z.int().min(0),
				pinvoke_imports: z.int().min(0),
				native_implementations: z.int().min(0),
				calls: z.int().min(0).describe("calls edges"),
				field_accesses: z.int().min(0).describe("accesses edges")
			}),
			graph: javascriptApplicationGraphSchema,
			coverage: z.strictObject({ status: z.enum([
				"complete-within-inputs",
				"partial",
				"unknown"
			]).describe("complete-within-inputs when every supplied managed Evidence record is complete and nothing was omitted; unknown when a supplied record is unavailable.") }),
			evidence_links: z.array(evidenceIdSchema).min(1).max(3),
			limitations: z.array(nonEmptyTextSchema)
		}).superRefine((result, context) => {
			const [rootId] = result.graph.root_node_ids;
			const root = result.graph.nodes.find(({ node_id }) => node_id === rootId);
			if (result.graph.root_node_ids.length !== 1 || root?.kind !== "artifact" || root.identity.strategy !== "content-digest" || root.identity.sha256 !== result.root_artifact_sha256) context.addIssue({
				code: "custom",
				path: ["root_artifact_sha256"],
				message: "Managed graph root must identify the declared root artifact SHA-256."
			});
		});
		projectManagedGraph = (request) => {
			const { sources: parsed, artifact: artifactIdentity } = request;
			const sourceEvidence = {
				managed_artifact_evidence_id: parsed.artifact?.evidence.evidence_id ?? null,
				managed_members_evidence_id: parsed.members?.evidence.evidence_id ?? null,
				managed_native_boundaries_evidence_id: parsed.boundaries?.evidence.evidence_id ?? null
			};
			const evidenceLinks = Object.values(sourceEvidence).filter((id) => id !== null);
			const state = {
				nodes: [],
				edges: [],
				artifactSha256: artifactIdentity.sha256,
				artifactPath: artifactIdentity.path,
				evidenceLinks,
				typeNodes: new Map(),
				methodNodes: new Map(),
				fieldNodes: new Map()
			};
			const artifactNode = addArtifactNode(state);
			addArtifactIdentityNodes(state, artifactNode, parsed);
			addMemberNodes(state, artifactNode, parsed);
			addBoundaryNodes(state, artifactNode, parsed);
			const relations = addMemberRelations(state, parsed);
			const omissions = assessManagedGraphOmissions({
				artifact: parsed.artifact?.result ?? null,
				members: parsed.members?.result ?? null,
				boundaries: parsed.boundaries?.result ?? null
			}, relations);
			const limitations = projectionLimitations(parsed, omissions);
			const graph = createJavaScriptApplicationGraph({
				schema: "JavaScriptApplicationGraph",
				root_node_ids: [artifactNode.node_id],
				nodes: state.nodes,
				edges: state.edges,
				coverage: managedGraphEvidenceCoverage(omissions),
				limitations
			});
			const withoutId = {
				root_artifact_sha256: state.artifactSha256,
				source_evidence: sourceEvidence,
				summary: summarizeManagedGraph(graph),
				graph,
				coverage: { status: graph.coverage.status === "complete" ? "complete-within-inputs" : graph.coverage.status },
				evidence_links: evidenceLinks,
				limitations
			};
			return managedApplicationGraphResultSchema.parse({
				...withoutId,
				projection_id: `magp_${digestCanonicalValue(withoutId, "Managed application graph")}`
			});
		};
		summarizeManagedGraph = (graph) => {
			const nodeCounts = new Map();
			for (const { kind } of graph.nodes) incrementCount(nodeCounts, kind);
			let calls = 0;
			let field_accesses = 0;
			for (const edge of graph.edges) {
				if (edge.relation === "calls") calls += 1;
				else if (edge.relation === "accesses") field_accesses += 1;
			}
			return {
				graph_nodes: graph.nodes.length,
				graph_edges: graph.edges.length,
				assemblies: nodeCounts.get("managed-assembly") ?? 0,
				modules: nodeCounts.get("managed-module") ?? 0,
				types: nodeCounts.get("managed-type") ?? 0,
				methods: nodeCounts.get("managed-method") ?? 0,
				fields: nodeCounts.get("managed-field") ?? 0,
				pinvoke_imports: nodeCounts.get("managed-pinvoke-import") ?? 0,
				native_implementations: nodeCounts.get("managed-native-implementation") ?? 0,
				calls,
				field_accesses
			};
		};
		readManagedGraphProjection = (input) => {
			const frame = managedGraphRequestSchema.safeParse(input);
			if (!frame.success) return err(analysisInputErrorFromIssues(OPERATION, frame.error.issues, input, { cause: frame.error }));
			const { managed_artifact, managed_members, managed_native_boundaries } = frame.data;
			const artifact = managed_artifact === undefined ? ok(null) : readManagedInspectionEvidence(managed_artifact, "inspect_managed_artifact", managedArtifactInspectionSchema, {
				operation: OPERATION,
				path: ["managed_artifact"]
			});
			if (!artifact.ok) return artifact;
			const members = managed_members === undefined ? ok(null) : readManagedInspectionEvidence(managed_members, "inspect_managed_members", managedMemberInspectionSchema, {
				operation: OPERATION,
				path: ["managed_members"]
			});
			if (!members.ok) return members;
			const boundaries = managed_native_boundaries === undefined ? ok(null) : readManagedInspectionEvidence(managed_native_boundaries, "inspect_managed_native_boundaries", managedNativeBoundaryInspectionSchema, {
				operation: OPERATION,
				path: ["managed_native_boundaries"]
			});
			if (!boundaries.ok) return boundaries;
			const sources = {
				artifact: artifact.value,
				members: members.value,
				boundaries: boundaries.value
			};
			const identity = chooseArtifact(sources);
			if (identity === undefined) {
				const missing = "Provide at least one managed inspection result.";
				return err(new AnalysisInputError(OPERATION, { userMessage: missing }, [{
					path: [],
					reason: "invalid_value",
					message: missing
				}]));
			}
			const mismatch = artifactMismatch(sources, identity.sha256) ?? moduleIdentityMismatch(sources);
			if (mismatch !== null) return err(new AnalysisInputError(OPERATION, { userMessage: mismatch }, [{
				path: [],
				reason: "invalid_value",
				message: mismatch
			}]));
			return ok({
				sources,
				artifact: identity
			});
		};
		OPERATION = "project_managed_application_graph";
		chooseArtifact = (parsed) => {
			const result = parsed.artifact?.result ?? parsed.members?.result ?? parsed.boundaries?.result;
			return result === undefined ? undefined : {
				sha256: result.artifact.sha256,
				path: result.artifact.path
			};
		};
		artifactMismatch = (parsed, sha256Value) => {
			for (const result of [
				parsed.artifact?.result,
				parsed.members?.result,
				parsed.boundaries?.result
			]) if (result !== undefined && result.artifact.sha256 !== sha256Value) return "Managed graph projection inputs must describe the same artifact SHA-256";
			return null;
		};
		moduleIdentityMismatch = (parsed) => {
			const modules = [
				parsed.artifact,
				parsed.members,
				parsed.boundaries
			].flatMap((source) => {
				const row = source === null ? null : managedModuleRow(source.result);
				return row === null ? [] : [row];
			});
			const mvidClaims = [
				...modules.map(({ mvid }) => mvid),
				parsed.members?.result.identity_scope.requires_mvid,
				parsed.boundaries?.result.identity_scope.requires_mvid
			].filter((mvid) => mvid !== undefined && mvid !== null).map((mvid) => mvid.toLowerCase());
			if (new Set(mvidClaims).size > 1) return "Managed graph inputs report conflicting known module MVIDs or token scopes";
			for (const field of [
				"name",
				"generation",
				"token",
				"row_offset"
			]) {
				const values = new Set(modules.map((module) => module[field]).filter((value) => value !== null));
				if (values.size > 1) return `Managed graph inputs report conflicting module ${field} values`;
			}
			for (const field of ["enc_id", "enc_base_id"]) {
				const values = new Set(modules.map((module) => module[field]?.toLowerCase()).filter((value) => value !== undefined));
				if (values.size > 1) return `Managed graph inputs report conflicting module ${field} values`;
			}
			return null;
		};
		projectionLimitations = (parsed, omissions) => [
			"Managed graph projection preserves static metadata observations only; it does not execute managed code, load assemblies, or map managed tokens to native addresses.",
			...parsed.members === null ? ["Managed member Evidence was not supplied; type, method, and field nodes are absent."] : [],
			...parsed.artifact === null ? ["Managed artifact Evidence was not supplied; assembly identity observations are absent."] : [],
			...parsed.boundaries === null ? ["Managed native-boundary Evidence was not supplied; P/Invoke and native-implementation nodes are absent."] : [],
			...omissions.inputStates.includes("partial") ? ["At least one supplied managed Evidence record has partial coverage."] : [],
			...omissions.inputStates.includes("unavailable") ? ["At least one supplied managed Evidence record is unavailable; what the graph omits is unknown."] : [],
			...omissions.selectedTypes === null ? [] : [`Managed member Evidence selected only these declaring types: ${omissions.selectedTypes.join(", ")}; type, method, and field nodes of other types are omitted, not absent.`],
			...omissions.methodRows === undefined ? [] : omissions.methodRows === null ? ["Managed member Evidence did not record its MethodDef row scope; coverage of methods and their relations outside the supplied observations is unknown."] : [`Managed member Evidence examined MethodDef rows at offset ${omissions.methodRows.offset} with count ${omissions.methodRows.count} of ${omissions.methodRows.total} total rows; methods outside that interval and their relations are omitted, not absent.`],
			...omissions.unscopedTokenRelationships ? ["Managed boundary tokens were not linked to member nodes because matching module MVID scope was not established."] : [],
			...relationOmissionLimitations(omissions.relations)
		];
	})))();
}

export { init_managedApplicationGraph, managedApplicationGraphReferenceInputSchema, managedApplicationGraphResultSchema, projectManagedGraph, readManagedGraphProjection };