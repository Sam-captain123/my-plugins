import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { analysisInputErrorFromIssues, cachedImmutableJsonIndex, compareUnicodeCodePoints, compositeKey, init_coverage, init_digests, init_immutableJson, init_inputIssueProjection, init_isRecord, init_unicodeCodePointOrder, isDigest, isRecord, joinCoverageStatus } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, digestCanonicalValue, groupByNonNullKey, init_appendToMapList, init_canonicalDigest } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_canonicalOrdering, sameOrderedStrings, sortByStringKey, uniqueSorted, uniqueSortedBy } from "./canonicalOrdering-CSAABkw8.js";
import { consumeCount, countValues, incrementCount, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";
import { evidenceFileTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { absenceClaimable, canonicalJson, init_comparisonSemantics, sameJsonValue } from "./comparisonSemantics-CMd-kmYw.js";
import { IPC_COVERAGE_LIMITED_PAIRING_BASIS, applicationCoverageKnowledge, createImmutableJavaScriptApplicationGraphSteps, createJavaScriptApplicationEdge, createJavaScriptApplicationGraph, init_javascriptApplicationEvidenceSchemas, init_javascriptApplicationGraph, init_javascriptApplicationGraphSchemas, mergeJavaScriptApplicationNodes } from "./javascriptApplicationGraph-BcYIO4Um.js";
import { init_stringOrNull, stringOrNull } from "./stringOrNull-BrHS9iWf.js";
import { init_javascriptArtifactFiles, javaScriptFileOccurrenceSchema } from "./javascriptArtifactFiles-CC6-Q9wE.js";
import { addToMapSet, init_addToMapSet } from "./addToMapSet-B3J2JbOz.js";
import { init_EvidenceInputResolver, resolveEvidenceRequest } from "./EvidenceInputResolver-C9c3Yt3b.js";
import { SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS, applicationFeatureTraceResultSchema, applicationTraceIdentitiesSchema, featureSeedMatchMode, init_javascriptFeatureTraceSchemas, init_sourceToBundleComparisonSchemas, sourceToBundleComparisonResultSchema } from "./endpointComparisonView-nT8MgMaO.js";
import { compareApplicationVersionsRequestSchema, compareJavaScriptExportShapesRequestSchema, compareSourceToBundleRequestSchema, init_applicationWorkflowInputContracts, init_javascriptExportShapeComparisonSchemas, javaScriptExportShapeComparisonResultSchema, javaScriptExportShapeIdentitiesSchema, projectedExportReturnShapesSchema, traceApplicationFeatureRequestSchema } from "./javascriptRuntimeReconciliationExample-Cu97ntEY.js";
import { init_javascriptModuleUnits, isJavaScriptModuleUnit } from "./javascriptModuleUnits-DUDecMd5.js";
import { applicationVersionIdentitiesSchema, init_javascriptApplicationVersionComparisonSchemas, ownedApplicationVersionComparisonResultSchema } from "./javascriptApplicationVersionComparisonSchemas-CXk72VrY.js";
import { posix } from "node:path";
import { applicationGraphEvidenceInputError, applicationGraphSubjectTarget, applicationGraphSummaryProducers, init_JavaScriptApplicationEvidenceGraph, parseNativeApplicationEvidence, readApplicationGraph } from "./JavaScriptApplicationEvidenceGraph-BopUVQ2u.js";
import { createApplicationFeatureTraceEvidence, createApplicationVersionComparisonEvidence, createJavaScriptExportShapeComparisonEvidence, createSourceToBundleComparisonEvidence, init_JavaScriptApplicationWorkflowEvidence, init_javascriptSemanticCallLiterals, semanticCallLiteralValues } from "./JavaScriptApplicationWorkflowEvidence-D3v7AOON.js";

// dist/domain/javascript/javascriptApplicationChangeGraph.js
var buildJavaScriptApplicationChangeGraph, nodeCandidates, changedFromEdge, comparisonEvidence, changeGraphCoverage, sourceCoverageLimits, combineOmittedCounts, uniqueEdges;
function init_javascriptApplicationChangeGraph() {
	return (init_javascriptApplicationChangeGraph = __esmMin((() => {
		init_javascriptApplicationGraph();
		init_canonicalOrdering();
		init_coverage();
		init_javascriptApplicationEvidenceSchemas();
		init_unicodeCodePointOrder();
		buildJavaScriptApplicationChangeGraph = (input) => {
			const mergedNodes = mergeJavaScriptApplicationNodes(nodeCandidates(input)).sort((left, right) => compareUnicodeCodePoints(left.node_id, right.node_id));
			const retained = new Set(mergedNodes.map(({ node_id }) => node_id));
			const rootNodeIds = uniqueSorted([...input.right.root_node_ids, ...input.left.root_node_ids]).filter((nodeId) => retained.has(nodeId));
			const sourceEdges = uniqueEdges([...input.left.edges, ...input.right.edges]).filter(({ source_node_id: source, target_node_id: target }) => retained.has(source) && retained.has(target));
			const leftById = new Map(input.left.nodes.map((node) => [node.node_id, node]));
			const rightById = new Map(input.right.nodes.map((node) => [node.node_id, node]));
			const comparisonEdges = input.items.flatMap((item) => changedFromEdge(item, input, retained, leftById, rightById));
			const candidateEdges = uniqueEdges([...sourceEdges, ...comparisonEdges]);
			const fallbackRoot = mergedNodes[0]?.node_id;
			const steps = createImmutableJavaScriptApplicationGraphSteps({
				schema: "JavaScriptApplicationGraph",
				root_node_ids: rootNodeIds.length > 0 ? rootNodeIds : fallbackRoot === undefined ? [] : [fallbackRoot],
				nodes: mergedNodes,
				edges: candidateEdges,
				coverage: changeGraphCoverage(input),
				limitations: uniqueSorted([
					...input.left.limitations.map((value) => `Left: ${value}`),
					...input.right.limitations.map((value) => `Right: ${value}`),
					"changed_from edges are cross-version inferences and never promote structural or semantic matches to exact identity.",
					"The change graph contains compared entities and their retained relationships; it is not an executable application."
				])
			});
			let next = steps.next();
			while (!next.done) next = steps.next();
			return { graph: next.value };
		};
		nodeCandidates = (input) => {
			const required = new Set([
				...input.left.root_node_ids,
				...input.right.root_node_ids,
				...input.items.flatMap(({ left_node_id: left, right_node_id: right }) => [...left === null ? [] : [left], ...right === null ? [] : [right]])
			]);
			return [...input.left.nodes, ...input.right.nodes].filter((node) => required.has(node.node_id));
		};
		changedFromEdge = (item, input, retained, leftById, rightById) => {
			const left = item.left_node_id;
			const right = item.right_node_id;
			if (item.match.status !== "matched" || item.status === "unchanged" || item.status === "unknown" && !item.dimensions.some((dimension) => dimension !== "location" && dimension !== "coverage") || left === null || right === null || left === right || !retained.has(left) || !retained.has(right)) return [];
			const evidence = comparisonEvidence(item, input, leftById.get(left), rightById.get(right));
			return [createJavaScriptApplicationEdge({
				source_node_id: right,
				target_node_id: left,
				relation: "changed_from",
				properties: {
					comparison_item_id: item.item_id,
					status: item.status,
					match_basis: item.match.basis,
					match_confidence: item.match.confidence,
					dimensions: item.dimensions
				},
				evidence
			})];
		};
		comparisonEvidence = (item, input, left, right) => {
			const source = right?.observations[0]?.evidence ?? left?.observations[0]?.evidence;
			return {
				authority: "cross-version-comparison",
				state: "inferred",
				confidence: item.match.confidence === "medium" ? "medium" : "high",
				artifact: source?.artifact ?? {
					available: false,
					reason: "unresolved",
					detail: "Compared node has no artifact-backed observation."
				},
				location: source?.location ?? {
					available: false,
					reason: "unresolved",
					detail: "Compared node has no actionable source location."
				},
				extractor: {
					name: "rea-application-version-comparison",
					version: "1",
					operation: "compare_application_versions",
					executable_sha256: null
				},
				coverage: changeGraphCoverage(input),
				limitations: ["Cross-version pairing is inferred from the stated match basis; changed_from does not prove runtime reachability.", ...item.limitations],
				evidence_ids: [input.leftEvidenceId, input.rightEvidenceId]
			};
		};
		changeGraphCoverage = (input) => {
			const joined = joinCoverageStatus([applicationCoverageKnowledge(input.left.coverage.status), applicationCoverageKnowledge(input.right.coverage.status)]);
			if (joined !== "partial") {
				const limits = sourceCoverageLimits(input);
				return joined === "complete" ? {
					status: joined,
					truncated: false,
					omitted_count: 0,
					limits
				} : {
					status: joined,
					truncated: false,
					omitted_count: null,
					limits
				};
			}
			return {
				status: "partial",
				truncated: input.left.coverage.truncated || input.right.coverage.truncated,
				omitted_count: combineOmittedCounts(input.left.coverage.omitted_count, input.right.coverage.omitted_count),
				limits: sourceCoverageLimits(input)
			};
		};
		sourceCoverageLimits = (input) => [...new Map([...input.left.coverage.limits, ...input.right.coverage.limits].map((limit) => [`${limit.name}\0${limit.value}\0${limit.unit}`, limit])).values()].sort((left, right) => compareUnicodeCodePoints(left.name, right.name));
		combineOmittedCounts = (left, right) => left === null || right === null ? null : left + right;
		uniqueEdges = (edges) => uniqueSortedBy(edges, ({ edge_id }) => edge_id);
	})))();
}

// dist/domain/javascript/javascriptApplicationEndpointCorrespondence.js
var applicationEndpointCorrespondence, uniqueIdentity, sourceSiteKey;
function init_javascriptApplicationEndpointCorrespondence() {
	return (init_javascriptApplicationEndpointCorrespondence = __esmMin((() => {
		init_unicodeCodePointOrder();
		init_comparisonSemantics();
		applicationEndpointCorrespondence = (node) => {
			const kinds = new Set();
			const keys = new Set();
			let exact = node.observations.length > 0;
			let keyUnavailable = false;
			let kindUnavailable = node.observations.length === 0;
			for (const { properties, evidence } of node.observations) {
				const kind = properties.endpoint_kind;
				const value = properties.value;
				const interpretation = properties.interpretation === undefined ? "literal" : properties.interpretation;
				const resolution = properties.resolution === undefined ? "complete" : properties.resolution;
				if (typeof kind !== "string" || kind === "") {
					kindUnavailable = true;
					keyUnavailable = true;
					exact = false;
					continue;
				}
				kinds.add(kind);
				if (evidence.state === "unknown" || evidence.state === "unavailable") {
					exact = false;
					keyUnavailable = true;
					continue;
				}
				if (typeof value !== "string" || interpretation !== "literal" && interpretation !== "candidate" || resolution !== "complete" && resolution !== "partial") {
					exact = false;
					keyUnavailable = true;
					continue;
				}
				if (resolution === "complete" && interpretation === "literal") {
					keys.add(compositeKey([
						kind,
						"exact",
						value
					]));
					continue;
				}
				exact = false;
				const sourceSite = sourceSiteKey(evidence.location);
				if (sourceSite === null) {
					keyUnavailable = true;
					continue;
				}
				keys.add(compositeKey([
					kind,
					"source-site",
					interpretation,
					resolution,
					value,
					sourceSite
				]));
			}
			return {
				endpointKind: kindUnavailable ? null : uniqueIdentity(kinds),
				targetResolution: exact && keys.size === 1 ? "exact" : "unresolved",
				semanticKey: keyUnavailable ? null : uniqueIdentity(keys)
			};
		};
		uniqueIdentity = (values) => values.size === 1 ? values.values().next().value ?? null : null;
		sourceSiteKey = (location) => location.available && location.value.kind === "source-range" ? canonicalJson(location.value) : null;
	})))();
}

// dist/domain/javascript/javascriptNativeExportFacts.js
var nativeExportObservationFacts, nativeExportCorrespondenceKey;
function init_javascriptNativeExportFacts() {
	return (init_javascriptNativeExportFacts = __esmMin((() => {
		init_unicodeCodePointOrder();
		nativeExportObservationFacts = (observation) => {
			const requested = observation.properties.requested_members;
			const members = observation.properties.members;
			const strings = (value) => Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
			const requestedPresent = Object.hasOwn(observation.properties, "requested_members");
			const membersPresent = Object.hasOwn(observation.properties, "members");
			const validList = (value) => Array.isArray(value) && value.every((item) => typeof item === "string");
			return {
				requestedPresent,
				membersPresent,
				valid: (!requestedPresent || validList(requested)) && (!membersPresent || validList(members)),
				requested: strings(requested),
				members: strings(members)
			};
		};
		nativeExportCorrespondenceKey = (node) => {
			const keys = node.observations.map((observation) => {
				const facts = nativeExportObservationFacts(observation);
				if (!facts.valid) return null;
				const specifier = observation.properties.specifier;
				if (typeof specifier !== "string" || specifier === "") return null;
				const flag = (name) => {
					const value = observation.properties[name];
					return typeof value === "boolean" ? value : null;
				};
				return compositeKey([
					specifier,
					facts.requestedPresent ? ["requested", [...facts.requested].sort(compareUnicodeCodePoints)] : ["requested-unknown"],
					facts.membersPresent ? ["members", [...facts.members].sort(compareUnicodeCodePoints)] : ["members-unknown"],
					flag("namespace_access"),
					flag("dynamic_member_access")
				]);
			});
			if (keys.some((key) => key === null)) return null;
			const unique = new Set(keys);
			return unique.size === 1 ? keys[0] : null;
		};
	})))();
}

// dist/domain/javascript/javascriptApplicationVersionKeys.js
var matchTiers, matchJavaScriptApplicationVersions, applyTier, recordCandidates, sortedCandidates, nodeIdentityKey, contentDigestKey, moduleSourceDigestKey, sourceMapKey, structuralFingerprintKey, semanticKey, LITERAL_NAME_PROPERTIES, semanticValue, ipcHandlerKey, ipcReceiver, canonicalPath, firstProperties, firstLabel, uniqueStringProperty, joined, nonEmptyString, sortedNodes;
function init_javascriptApplicationVersionKeys() {
	return (init_javascriptApplicationVersionKeys = __esmMin((() => {
		init_stringOrNull();
		init_canonicalOrdering();
		init_appendToMapList();
		init_javascriptNativeExportFacts();
		init_comparisonSemantics();
		init_unicodeCodePointOrder();
		init_isRecord();
		init_javascriptApplicationEndpointCorrespondence();
		matchTiers = () => [
			{
				match: {
					basis: "exact-content-digest",
					confidence: "exact"
				},
				key: contentDigestKey
			},
			{
				match: {
					basis: "exact-module-source-digest",
					confidence: "exact"
				},
				key: moduleSourceDigestKey
			},
			{
				match: {
					basis: "exact-node-identity",
					confidence: "exact"
				},
				key: nodeIdentityKey
			},
			{
				match: {
					basis: "source-map-identity",
					confidence: "high"
				},
				key: sourceMapKey
			},
			{
				match: {
					basis: "structural-fingerprint",
					confidence: "medium"
				},
				key: structuralFingerprintKey
			},
			{
				match: {
					basis: "semantic-key",
					confidence: "medium"
				},
				key: semanticKey
			}
		];
		matchJavaScriptApplicationVersions = (leftNodes, rightNodes) => {
			const left = new Map(leftNodes.map((node) => [node.node_id, node]));
			const right = new Map(rightNodes.map((node) => [node.node_id, node]));
			const pairs = [];
			const ambiguousGroups = [];
			for (const tier of matchTiers()) applyTier({
				left,
				right,
				pairs,
				ambiguousGroups,
				tier
			});
			const remainingLeft = sortedNodes(left.values());
			const remainingRight = sortedNodes(right.values());
			const leftCandidates = new Map();
			const rightCandidates = new Map();
			for (const group of ambiguousGroups) {
				const leftGroup = group.left.filter((node) => left.has(node.node_id));
				if (leftGroup.length === 0) continue;
				const rightGroup = group.right.filter((node) => right.has(node.node_id));
				if (rightGroup.length === 0) continue;
				recordCandidates(leftGroup, rightGroup, leftCandidates, rightCandidates);
			}
			return {
				pairs: pairs.sort((a, b) => compareUnicodeCodePoints(`${a.left.node_id}\0${a.right.node_id}`, `${b.left.node_id}\0${b.right.node_id}`)),
				unmatchedLeft: remainingLeft,
				unmatchedRight: remainingRight,
				candidatesForLeft: sortedCandidates(leftCandidates),
				candidatesForRight: sortedCandidates(rightCandidates)
			};
		};
		applyTier = (context) => {
			const { key: keyFor, match } = context.tier;
			const leftByKey = groupByNonNullKey(context.left.values(), keyFor);
			const rightByKey = groupByNonNullKey(context.right.values(), keyFor);
			for (const key of [...leftByKey.keys()].sort(compareUnicodeCodePoints)) {
				const leftGroup = leftByKey.get(key) ?? [];
				const rightGroup = rightByKey.get(key);
				if (rightGroup === undefined) continue;
				if (leftGroup.length !== 1 || rightGroup.length !== 1) {
					context.ambiguousGroups.push({
						left: leftGroup,
						right: rightGroup
					});
					continue;
				}
				const leftNode = leftGroup[0];
				const rightNode = rightGroup[0];
				if (leftNode === undefined || rightNode === undefined) continue;
				context.pairs.push({
					left: leftNode,
					right: rightNode,
					...match
				});
				context.left.delete(leftNode.node_id);
				context.right.delete(rightNode.node_id);
			}
		};
		recordCandidates = (left, right, leftCandidates, rightCandidates) => {
			for (const leftNode of left) {
				const candidates = leftCandidates.get(leftNode.node_id) ?? new Set();
				for (const rightNode of right) candidates.add(rightNode.node_id);
				leftCandidates.set(leftNode.node_id, candidates);
			}
			for (const rightNode of right) {
				const candidates = rightCandidates.get(rightNode.node_id) ?? new Set();
				for (const leftNode of left) candidates.add(leftNode.node_id);
				rightCandidates.set(rightNode.node_id, candidates);
			}
		};
		sortedCandidates = (candidates) => new Map([...candidates.entries()].map(([nodeId, values]) => [nodeId, [...values].sort(compareUnicodeCodePoints)]));
		nodeIdentityKey = (node) => `node\0${node.kind}\0${node.node_id}`;
		contentDigestKey = (node) => node.identity.strategy === "content-digest" ? `content\0${node.kind}\0${node.identity.sha256}` : null;
		moduleSourceDigestKey = (node) => {
			if (node.kind !== "javascript-module") return null;
			if (node.identity.strategy === "artifact-local-key" && node.identity.namespace === "module-export") {
				const name = uniqueStringProperty(node, "exported_name");
				return name === null ? null : `module-export\0${node.identity.artifact_sha256}\0${name}`;
			}
			const value = uniqueStringProperty(node, "source_sha256");
			return value === null ? null : `module-source\0${node.kind}\0${value}`;
		};
		sourceMapKey = (node) => node.kind === "source-module" && node.identity.strategy === "source-map-original" ? `source-map\0${canonicalJson([node.identity.source_root, node.identity.original_source])}` : null;
		structuralFingerprintKey = (node) => {
			if (node.kind !== "javascript-module") return null;
			const digest = uniqueStringProperty(node, "structural_fingerprint_sha256");
			const algorithm = uniqueStringProperty(node, "structural_fingerprint_algorithm");
			return digest === null || algorithm === null ? null : `structural\0${node.kind}\0${algorithm}\0${digest}`;
		};
		semanticKey = (node) => {
			if ([
				"javascript-module",
				"javascript-chunk",
				"runtime-script-instance",
				"unknown"
			].includes(node.kind)) return null;
			const properties = firstProperties(node);
			const value = semanticValue(node, properties);
			return value === null ? null : `semantic\0${node.kind}\0${value}`;
		};
		LITERAL_NAME_PROPERTIES = {
			"ipc-channel": "channel",
			"url-scheme": "scheme"
		};
		semanticValue = (node, properties) => {
			if (node.kind === "endpoint") return applicationEndpointCorrespondence(node).semanticKey;
			if (node.kind === "storage") return joined(properties.storage_kind, properties.name ?? properties.mechanism);
			const literalKey = LITERAL_NAME_PROPERTIES[node.kind];
			if (literalKey !== undefined) return ["dynamic", "invalid-literal"].includes(String(properties.resolution)) ? null : stringOrNull(properties[literalKey]) ?? firstLabel(node);
			if (node.kind === "ipc-handler") return ipcHandlerKey(node);
			if (node.kind === "context-bridge-api") return firstLabel(node) ?? stringOrNull(properties.api_key) ?? nonEmptyString(properties.api_name);
			if (node.kind === "native-export") return nativeExportCorrespondenceKey(node);
			if ([
				"electron-main",
				"electron-preload",
				"electron-renderer",
				"electron-utility"
			].includes(node.kind)) return joined(properties.declared_path, properties.resolved_path);
			if (node.kind === "package") return nonEmptyString(properties.name);
			return canonicalPath(node) ?? nonEmptyString(properties.path);
		};
		ipcHandlerKey = (node) => {
			const registrations = node.observations.map(({ properties }) => properties).filter((properties) => "channel" in properties);
			const [registration] = registrations;
			if (registration === undefined || registrations.some(({ channel }) => typeof channel !== "string")) return null;
			return compositeKey([
				registration.side,
				registration.operation,
				ipcReceiver(registration)?.kind ?? null,
				registration.channel
			]);
		};
		ipcReceiver = ({ receiver }) => isRecord(receiver) ? receiver : null;
		canonicalPath = (node) => node.identity.strategy === "canonical-path" ? node.identity.path : null;
		firstProperties = (node) => node.observations[0]?.properties ?? {};
		firstLabel = (node) => node.observations.find(({ label }) => label !== null)?.label ?? null;
		uniqueStringProperty = (node, name) => {
			const values = [...new Set(node.observations.map(({ properties }) => properties[name]).filter((value) => typeof value === "string"))];
			return values.length === 1 ? values[0] ?? null : null;
		};
		joined = (...values) => {
			const strings = values.map(nonEmptyString);
			return strings.some((value) => value === null) ? null : compositeKey(strings);
		};
		nonEmptyString = (value) => typeof value === "string" && value !== "" ? value : null;
		sortedNodes = (nodes) => sortByStringKey([...nodes], "node_id");
	})))();
}

// dist/domain/javascript/javascriptApplicationVersionItems.js
var classifyJavaScriptApplicationVersions, matchedItem, unmatchedItem, unmatchedMatch, AMBIGUOUS_MATCH_LIMITATION, INCOMPLETE_GRAPH_LIMITATION, ENDPOINT_TARGET_LIMITATION, ENDPOINT_ABSENCE_LIMITATION, HANDLER_SOURCE_LIMITATION, unresolvedHandlerSource, IPC_RECEIVER_LIMITATION, unresolvedIpcReceiver, unresolvedEndpointTarget, oppositeEndpointUncertain, ownPresenceUncertain, ownComparisonLimitations, changedDimensions, contentIdentity, sameObservationValues, SOURCE_FILE_KINDS, hasUnexaminedSourceFile, UNCERTAIN_SOURCE_OMITTED_KEYS, ipcPropertyValues, comparisonPropertyValues, indexComparisonGraph, compareRelationships, exceedsPossibleCounterparts, unexplainedRelationshipDifference, relationshipFacts, itemEvidenceLinks, nativeLinks, indexNativeEvidence, MATCH_LIMITATION, itemWithId, graphsComplete;
function init_javascriptApplicationVersionItems() {
	return (init_javascriptApplicationVersionItems = __esmMin((() => {
		init_valueCounts();
		init_canonicalOrdering();
		init_appendToMapList();
		init_comparisonSemantics();
		init_canonicalDigest();
		init_unicodeCodePointOrder();
		init_evidence();
		init_javascriptApplicationGraphSchemas();
		init_javascriptArtifactFiles();
		init_javascriptApplicationEndpointCorrespondence();
		init_javascriptApplicationVersionKeys();
		classifyJavaScriptApplicationVersions = (matching, context) => {
			const pairByLeft = new Map();
			const pairByRight = new Map();
			for (const { left, right } of matching.pairs) {
				const pair = `pair:${left.node_id}:${right.node_id}`;
				pairByLeft.set(left.node_id, pair);
				pairByRight.set(right.node_id, pair);
			}
			const fullContext = {
				leftGraph: context.leftGraph,
				rightGraph: context.rightGraph,
				leftEvidenceId: context.leftEvidenceId,
				rightEvidenceId: context.rightEvidenceId,
				leftNativeEvidenceByDigest: indexNativeEvidence(context.leftNativeEvidence),
				rightNativeEvidenceByDigest: indexNativeEvidence(context.rightNativeEvidence),
				pairByLeft,
				pairByRight,
				leftIndex: indexComparisonGraph(context.leftGraph),
				rightIndex: indexComparisonGraph(context.rightGraph)
			};
			const leftItems = matching.unmatchedLeft.map((node) => unmatchedItem("left", node, matching, fullContext));
			const rightItems = matching.unmatchedRight.map((node) => unmatchedItem("right", node, matching, fullContext));
			return [
				...matching.pairs.map((pair) => matchedItem(pair, fullContext)),
				...leftItems,
				...rightItems
			].sort((left, right) => compareUnicodeCodePoints(left.item_id, right.item_id));
		};
		matchedItem = (pair, context) => {
			const { left, right, ...match } = pair;
			const relationships = compareRelationships(pair, context);
			const sourceAnalysisUncertain = hasUnexaminedSourceFile(left) || hasUnexaminedSourceFile(right);
			const dimensions = changedDimensions(pair, relationships, sourceAnalysisUncertain);
			const complete = graphsComplete(context);
			const ownEvidenceUncertain = ownPresenceUncertain(left) || ownPresenceUncertain(right);
			const endpointTargetUncertain = unresolvedEndpointTarget(left) || unresolvedEndpointTarget(right);
			const handlerSourceUncertain = unresolvedHandlerSource(pair);
			const receiverUncertain = unresolvedIpcReceiver(pair);
			const observedChange = !ownEvidenceUncertain && (dimensions.includes("content") || dimensions.includes("properties"));
			const completeChange = !ownEvidenceUncertain && !sourceAnalysisUncertain && complete && dimensions.some((dimension) => dimension !== "location");
			const status = ownEvidenceUncertain ? "unknown" : observedChange || completeChange ? "changed" : complete && !relationships.unresolved && !relationships.coverageLimited && !endpointTargetUncertain && !handlerSourceUncertain && !receiverUncertain && !sourceAnalysisUncertain ? "unchanged" : "unknown";
			const finalDimensions = ownEvidenceUncertain ? [] : status === "unknown" && (!complete || sourceAnalysisUncertain) ? [...dimensions, "coverage"] : dimensions;
			const matchLimitation = MATCH_LIMITATION[match.basis];
			const semantic = {
				status,
				node_kind: left.kind,
				left_node_id: left.node_id,
				right_node_id: right.node_id,
				match: {
					status: "matched",
					...match,
					candidate_left_node_ids: [],
					candidate_right_node_ids: []
				},
				dimensions: finalDimensions,
				evidence_links: itemEvidenceLinks(left, right, context),
				limitations: [...new Set([...ownComparisonLimitations(left), ...ownComparisonLimitations(right)]), ...typeof matchLimitation === "string" ? [matchLimitation] : []]
			};
			if (sourceAnalysisUncertain) semantic.limitations.push("Source file analysis was not complete on both sides; retained file identity does not establish equality of unexamined facts.");
			if (handlerSourceUncertain) semantic.limitations.push(HANDLER_SOURCE_LIMITATION);
			if (receiverUncertain) semantic.limitations.push(IPC_RECEIVER_LIMITATION);
			if (status === "unknown" && !complete) semantic.limitations.push("Incomplete graph coverage prevents a complete node-level conclusion.");
			if (relationships.unresolved) semantic.limitations.push("Relationship target identity remains unresolved; equal node kinds do not establish cross-version alignment.");
			if (relationships.coverageLimited) semantic.limitations.push("Incomplete source coverage leaves some candidate relationships unconfirmed.");
			return itemWithId(semantic);
		};
		unmatchedItem = (side, node, matching, context) => {
			const onLeft = side === "left";
			const left = {
				left_node_id: node.node_id,
				right_node_id: null
			};
			const right = {
				left_node_id: null,
				right_node_id: node.node_id
			};
			const candidatesForNode = onLeft ? matching.candidatesForLeft : matching.candidatesForRight;
			const [first, ...rest] = candidatesForNode.get(node.node_id) ?? [];
			const common = {
				node_kind: node.kind,
				evidence_links: itemEvidenceLinks(onLeft ? node : undefined, onLeft ? undefined : node, context)
			};
			if (first !== undefined) {
				const candidates = [first, ...rest];
				const empty = [];
				const ambiguous = {
					status: "ambiguous",
					basis: "none",
					confidence: "unknown"
				};
				return itemWithId({
					...common,
					status: "unknown",
					...onLeft ? {
						...left,
						match: {
							...ambiguous,
							candidate_left_node_ids: empty,
							candidate_right_node_ids: candidates
						}
					} : {
						...right,
						match: {
							...ambiguous,
							candidate_left_node_ids: candidates,
							candidate_right_node_ids: empty
						}
					},
					dimensions: ["availability"],
					limitations: [...ownComparisonLimitations(node), AMBIGUOUS_MATCH_LIMITATION]
				});
			}
			const dimensions = ["availability"];
			let absenceObserved = false;
			let limitation;
			if (!ownPresenceUncertain(node) && !unresolvedEndpointTarget(node)) {
				const endpointGap = oppositeEndpointUncertain(node, (onLeft ? context.rightIndex : context.leftIndex).unresolvedEndpointKinds);
				if (endpointGap) limitation = ENDPOINT_ABSENCE_LIMITATION;
				else if (absenceClaimable((onLeft ? context.rightGraph : context.leftGraph).coverage)) absenceObserved = true;
				else {
					dimensions.push("coverage");
					limitation = INCOMPLETE_GRAPH_LIMITATION;
				}
			}
			const limitations = ownComparisonLimitations(node);
			if (limitation !== undefined) limitations.push(limitation);
			return itemWithId({
				...common,
				...onLeft ? {
					status: absenceObserved ? "removed" : "unknown",
					...left
				} : {
					status: absenceObserved ? "added" : "unknown",
					...right
				},
				match: unmatchedMatch(),
				dimensions,
				limitations
			});
		};
		unmatchedMatch = () => ({
			status: "unmatched",
			basis: "none",
			confidence: "unknown",
			candidate_left_node_ids: [],
			candidate_right_node_ids: []
		});
		AMBIGUOUS_MATCH_LIMITATION = "Multiple nodes share the same permitted match key; no cross-version pair was selected.";
		INCOMPLETE_GRAPH_LIMITATION = "The opposite graph is incomplete, so an unmatched node cannot be classified as added or removed.";
		ENDPOINT_TARGET_LIMITATION = "Endpoint target identity remains unresolved; any matched source site aligns retained syntax, not an established runtime destination.";
		ENDPOINT_ABSENCE_LIMITATION = "An unresolved endpoint of the same kind on the opposite side prevents proving this endpoint target absent.";
		HANDLER_SOURCE_LIMITATION = "The IPC registration matches, but the handler function's source was not recorded on both sides, so its equality remains unknown.";
		unresolvedHandlerSource = ({ left, right, basis }) => left.kind === "ipc-handler" && basis !== "exact-node-identity" && (contentIdentity(left) === null || contentIdentity(right) === null);
		IPC_RECEIVER_LIMITATION = "The window that owns this IPC registration is identified only by a source position, so whether both versions use the same window remains unknown.";
		unresolvedIpcReceiver = ({ left, right, basis }) => (left.kind === "ipc-handler" || left.kind === "ipc-channel") && basis !== "exact-node-identity" && [left, right].some(({ observations }) => observations.some(({ properties }) => ipcReceiver(properties) !== null));
		unresolvedEndpointTarget = (node) => node.kind === "endpoint" && applicationEndpointCorrespondence(node).targetResolution !== "exact";
		oppositeEndpointUncertain = (node, kinds) => {
			if (node.kind !== "endpoint" || kinds.size === 0) return false;
			const { endpointKind } = applicationEndpointCorrespondence(node);
			return endpointKind === null || kinds.has(null) || kinds.has(endpointKind);
		};
		ownPresenceUncertain = (node) => node.observations.every(({ evidence }) => evidence.state === "unknown" || evidence.state === "unavailable");
		ownComparisonLimitations = (node) => {
			const limitations = new Set();
			const endpointTargetUncertain = unresolvedEndpointTarget(node);
			if (endpointTargetUncertain) limitations.add(ENDPOINT_TARGET_LIMITATION);
			for (const { evidence } of node.observations) if (endpointTargetUncertain || evidence.state === "unknown" || evidence.state === "unavailable") for (const limitation of evidence.limitations) limitations.add(limitation);
			return [...limitations].sort(compareUnicodeCodePoints);
		};
		changedDimensions = (pair, relationships, sourceAnalysisUncertain) => {
			const dimensions = [];
			const leftContent = contentIdentity(pair.left);
			const rightContent = contentIdentity(pair.right);
			if (leftContent !== null && rightContent !== null && leftContent !== rightContent) dimensions.push("content");
			if (!sameObservationValues(pair, ({ evidence: { location } }) => location.available ? location.value : location)) dimensions.push("location");
			if (!sameObservationValues(pair, ({ label, properties, source_map_reference }) => ({
				label,
				properties: pair.left.kind === "ipc-handler" || pair.left.kind === "ipc-channel" ? ipcPropertyValues(properties) : comparisonPropertyValues(properties, sourceAnalysisUncertain),
				source_map_reference
			}))) dimensions.push("properties");
			if (relationships.different) dimensions.push("relationships");
			return dimensions;
		};
		contentIdentity = (node) => {
			if (node.identity.strategy === "content-digest") return `content:${node.identity.sha256}`;
			if (node.kind === "javascript-module") return uniqueStringProperty(node, "source_sha256");
			if (node.kind === "ipc-handler") return uniqueStringProperty(node, "handler_source_sha256");
			if (node.kind === "source-module" && node.identity.strategy === "source-map-original") return node.identity.source_sha256;
			return null;
		};
		sameObservationValues = ({ left, right }, value) => {
			const keys = (node) => node.observations.map((observation) => canonicalJson(value(observation))).sort(compareUnicodeCodePoints);
			return sameOrderedStrings(keys(left), keys(right));
		};
		SOURCE_FILE_KINDS = new Set([
			"javascript",
			"html",
			"json",
			"package-json",
			"source-map"
		]);
		hasUnexaminedSourceFile = (node) => node.observations.some(({ properties: values }) => typeof values.file_kind === "string" && SOURCE_FILE_KINDS.has(values.file_kind) && (values.text_status === "outside-analysis-scope" || values.text_status === "invalid-utf8" || values.file_kind === "json" && "json_parse_status" in values && values.json_parse_status !== "included" || values.file_kind === "package-json" && values.package_parse_status !== "included" || values.file_kind === "javascript" && ("parse_status" in values && values.parse_status === null || values.parse_status === "failed" || values.parse_status === "skipped" || values.parse_status === "partial")));
		UNCERTAIN_SOURCE_OMITTED_KEYS = new Set([
			"text_status",
			"parse_status",
			"analysis_coverage",
			"vendor_markers",
			"json_parse_status",
			"package_parse_status",
			"json_top_level_keys",
			"omitted_json_top_level_keys"
		]);
		ipcPropertyValues = (values) => ({
			...values,
			handler_location: null,
			handler_source_sha256: null,
			invocation_location: null,
			receiver: ipcReceiver(values)?.kind ?? null
		});
		comparisonPropertyValues = (values, sourceAnalysisUncertain) => {
			const comparable = sourceAnalysisUncertain && typeof values.file_kind === "string" && SOURCE_FILE_KINDS.has(values.file_kind) ? Object.fromEntries(Object.entries(values).filter(([key]) => !UNCERTAIN_SOURCE_OMITTED_KEYS.has(key))) : values;
			const occurrence = javaScriptFileOccurrenceSchema.safeParse(comparable.file_occurrence);
			if (!occurrence.success) return comparable;
			return {
				...comparable,
				file_occurrence: {
					path: occurrence.data.path,
					sha256: occurrence.data.sha256
				}
			};
		};
		indexComparisonGraph = (graph) => {
			const nodeById = new Map();
			const unresolvedEndpointKinds = new Set();
			for (const node of graph.nodes) {
				nodeById.set(node.node_id, node);
				if (node.kind !== "endpoint") continue;
				const identity = applicationEndpointCorrespondence(node);
				if (identity.targetResolution !== "exact") unresolvedEndpointKinds.add(identity.endpointKind);
			}
			const adjacency = new Map();
			for (const edge of graph.edges) {
				const coverageLimited = edge.properties.pairing_basis === IPC_COVERAGE_LIMITED_PAIRING_BASIS;
				appendToMapList(adjacency, edge.source_node_id, {
					direction: "out",
					relation: edge.relation,
					neighborId: edge.target_node_id,
					coverageLimited
				});
				if (edge.target_node_id !== edge.source_node_id) appendToMapList(adjacency, edge.target_node_id, {
					direction: "in",
					relation: edge.relation,
					neighborId: edge.source_node_id,
					coverageLimited
				});
			}
			return {
				nodeById,
				adjacency,
				unresolvedEndpointKinds
			};
		};
		compareRelationships = (pair, context) => {
			const left = relationshipFacts(pair.left, "left", context);
			const right = relationshipFacts(pair.right, "right", context);
			return {
				different: unexplainedRelationshipDifference(left.paired, right.paired) || unexplainedRelationshipDifference(left.unpaired, right.unpaired),
				unresolved: left.unresolved || right.unresolved,
				coverageLimited: left.coverageLimited || right.coverageLimited
			};
		};
		exceedsPossibleCounterparts = ({ comparable }, other) => {
			const available = countValues(other.comparable);
			for (const key of other.possible) incrementCount(available, key);
			return comparable.some((key) => !consumeCount(available, key));
		};
		unexplainedRelationshipDifference = (left, right) => exceedsPossibleCounterparts(left, right) || exceedsPossibleCounterparts(right, left);
		relationshipFacts = (node, side, context) => {
			const { nodeById, adjacency } = side === "left" ? context.leftIndex : context.rightIndex;
			const matches = side === "left" ? context.pairByLeft : context.pairByRight;
			const paired = {
				comparable: [],
				possible: []
			};
			const unpaired = {
				comparable: [],
				possible: []
			};
			let coverageLimited = false;
			for (const { direction, relation, neighborId, coverageLimited: candidate } of adjacency.get(node.node_id) ?? []) {
				const mapped = matches.get(neighborId);
				if (candidate) coverageLimited = true;
				const bucket = mapped === undefined ? unpaired : paired;
				const neighbor = mapped === undefined ? nodeById.get(neighborId)?.kind ?? "unknown" : mapped;
				bucket[candidate ? "possible" : "comparable"].push(`${direction}\0${relation}\0${neighbor}`);
			}
			return {
				paired,
				unpaired,
				unresolved: unpaired.comparable.length > 0 || unpaired.possible.length > 0,
				coverageLimited
			};
		};
		itemEvidenceLinks = (left, right, context) => uniqueSorted([
			context.leftEvidenceId,
			context.rightEvidenceId,
			...nativeLinks(left, context.leftNativeEvidenceByDigest),
			...nativeLinks(right, context.rightNativeEvidenceByDigest)
		]);
		nativeLinks = (node, evidenceByDigest) => {
			const identity = node === undefined ? null : contentIdentity(node);
			if (identity === null) return [];
			const digest = identity.replace(/^content:/u, "");
			return evidenceByDigest.get(digest) ?? [];
		};
		indexNativeEvidence = (evidence) => {
			const evidenceByDigest = new Map();
			for (const record of evidence) {
				const id = record.evidence_id;
				const digest = evidenceFileTarget(record)?.sha256;
				if (digest === undefined) continue;
				appendToMapList(evidenceByDigest, digest, id);
			}
			return evidenceByDigest;
		};
		MATCH_LIMITATION = {
			"structural-fingerprint": "Structural fingerprint equality is rename-resistant inference; it is not byte identity or proof of semantic equivalence.",
			"source-map-identity": "Source-map original names identify a candidate source lineage; changed or unavailable source content remains explicit.",
			"semantic-key": "Semantic-key pairing is a deterministic inference and is never promoted to exact identity."
		};
		itemWithId = (semantic) => ({
			...semantic,
			item_id: `javc_item_${digestCanonicalValue(semantic, "Application version item")}`
		});
		graphsComplete = (context) => absenceClaimable(context.leftGraph.coverage) && absenceClaimable(context.rightGraph.coverage);
	})))();
}

// dist/domain/javascript/javascriptApplicationVersionComparison.js
var compareJavaScriptApplicationVersions, MATCH_COUNT_FIELD, comparisonCounts, comparisonCoverage$2, comparisonLimitations$2;
function init_javascriptApplicationVersionComparison() {
	return (init_javascriptApplicationVersionComparison = __esmMin((() => {
		init_canonicalDigest();
		init_canonicalOrdering();
		init_coverage();
		init_javascriptApplicationEvidenceSchemas();
		init_javascriptApplicationChangeGraph();
		init_javascriptApplicationVersionComparisonSchemas();
		init_javascriptApplicationVersionItems();
		init_javascriptApplicationVersionKeys();
		compareJavaScriptApplicationVersions = (input) => {
			const matching = matchJavaScriptApplicationVersions(input.left.graph.nodes, input.right.graph.nodes);
			const items = classifyJavaScriptApplicationVersions(matching, {
				leftGraph: input.left.graph,
				rightGraph: input.right.graph,
				leftEvidenceId: input.left.evidenceId,
				rightEvidenceId: input.right.evidenceId,
				leftNativeEvidence: input.leftNativeEvidence,
				rightNativeEvidence: input.rightNativeEvidence
			});
			const changeGraph = buildJavaScriptApplicationChangeGraph({
				left: input.left.graph,
				right: input.right.graph,
				leftEvidenceId: input.left.evidenceId,
				rightEvidenceId: input.right.evidenceId,
				items
			});
			const evidenceLinks = uniqueSorted(items.flatMap(({ evidence_links: links }) => links));
			const coverage = comparisonCoverage$2(input);
			const semantic = {
				left: {
					evidence_id: input.left.evidenceId,
					graph_id: input.left.graph.graph_id,
					root_artifact_sha256: input.left.rootArtifactSha256
				},
				right: {
					evidence_id: input.right.evidenceId,
					graph_id: input.right.graph.graph_id,
					root_artifact_sha256: input.right.rootArtifactSha256
				},
				...comparisonCounts(items),
				items,
				graph: changeGraph.graph,
				coverage,
				evidence_links: evidenceLinks,
				limitations: comparisonLimitations$2(coverage.status)
			};
			return ownedApplicationVersionComparisonResultSchema.parse({
				...semantic,
				comparison_id: `javc_${digestCanonicalValue(semantic, "Application version comparison")}`
			});
		};
		MATCH_COUNT_FIELD = {
			"exact-node-identity": "exact_node_identity",
			"exact-content-digest": "exact_content_digest",
			"exact-module-source-digest": "exact_module_source_digest",
			"source-map-identity": "source_map_identity",
			"structural-fingerprint": "structural_fingerprint",
			"semantic-key": "semantic_key"
		};
		comparisonCounts = (items) => {
			const summary = {
				unchanged: 0,
				added: 0,
				removed: 0,
				changed: 0,
				unknown: 0
			};
			const matching = {
				exact_node_identity: 0,
				exact_content_digest: 0,
				exact_module_source_digest: 0,
				source_map_identity: 0,
				structural_fingerprint: 0,
				semantic_key: 0,
				ambiguous: 0,
				unmatched: 0
			};
			for (const { status, match } of items) {
				summary[status] += 1;
				const field = match.status === "matched" ? MATCH_COUNT_FIELD[match.basis] : match.status;
				matching[field] += 1;
			}
			return {
				summary,
				matching
			};
		};
		comparisonCoverage$2 = (input) => {
			const left = input.left.graph.coverage;
			const right = input.right.graph.coverage;
			const joined = joinCoverageStatus([applicationCoverageKnowledge(left.status), applicationCoverageKnowledge(right.status)]);
			const sourceGraphsTruncated = left.truncated || right.truncated;
			return {
				left_graph_status: left.status,
				right_graph_status: right.status,
				left_graph_omitted_count: left.omitted_count,
				right_graph_omitted_count: right.omitted_count,
				status: joined === "complete" ? "complete-within-inputs" : joined === "unknown" ? "unknown" : sourceGraphsTruncated ? "truncated" : "partial"
			};
		};
		comparisonLimitations$2 = (status) => uniqueSorted([
			"Application comparison never uses bundler module ordinals as persistent identity and performs no fuzzy pairing.",
			"Exact digest equality proves byte identity only; source-map, structural-fingerprint, and semantic-key matches retain inferred confidence.",
			"Minified names and chunk locations are not assumed stable across versions.",
			"The comparison reads retained graphs and Evidence only; it does not execute either application.",
			"Native Evidence is linked only by exact subject digest; provider snapshot reuse remains target/provider/profile exact.",
			...status === "complete-within-inputs" ? [] : ["At least one source graph is incomplete; unmatched entities on the opposite side remain unknown rather than added or removed."]
		]);
	})))();
}

// dist/domain/javascript/javascriptExportShapeSelection.js
var selectJavaScriptExport, retainJavaScriptExportShapes, selectorBase, unresolvedSelection, exportCandidates, candidateKey, returnShapeFor, unavailableReturnShape;
function init_javascriptExportShapeSelection() {
	return (init_javascriptExportShapeSelection = __esmMin((() => {
		init_javascriptExportShapeComparisonSchemas();
		init_unicodeCodePointOrder();
		selectJavaScriptExport = (side) => {
			const candidates = exportCandidates(side.graph);
			const exact = candidates.filter(({ modulePath, exportName }) => modulePath === side.modulePath && exportName === side.exportName);
			const matchingOneSelector = candidates.filter(({ modulePath, exportName }) => modulePath === side.modulePath || exportName === side.exportName);
			const diagnosticPool = exact.length > 0 ? exact : matchingOneSelector.length > 0 ? matchingOneSelector : candidates;
			const base = selectorBase(side, diagnosticPool);
			if (exact.length === 0) return unresolvedSelection(base, {
				status: "missing",
				selected_node_id: null
			}, [`No exact export binding matched ${side.modulePath}:${side.exportName}.`]);
			if (exact.length > 1) return unresolvedSelection(base, {
				status: "ambiguous",
				selected_node_id: null
			}, [`Multiple exact export bindings matched ${side.modulePath}:${side.exportName}; none was selected.`]);
			const selected = exact[0];
			if (selected === undefined || !selected.trusted) return unresolvedSelection(base, {
				status: "unavailable",
				selected_node_id: selected?.node.node_id ?? null
			}, ["The exact export binding lacks the expected static-analysis authority."]);
			const returnShape = returnShapeFor(selected.node, side);
			if (returnShape.projection === null) return unresolvedSelection(base, {
				status: "unavailable",
				selected_node_id: selected.node.node_id
			}, [returnShape.reason]);
			return {
				selection: {
					...base,
					status: "selected",
					selected_node_id: selected.node.node_id
				},
				projection: returnShape.projection,
				observationComplete: returnShape.observationComplete,
				limitations: []
			};
		};
		retainJavaScriptExportShapes = (selection) => ({
			shapes: selection.projection?.static_return_shapes ?? [],
			omitted: 0
		});
		selectorBase = (side, candidates) => ({
			evidence_id: side.evidenceId,
			graph_id: side.graph.graph_id,
			requested_module_path: side.modulePath,
			requested_export_name: side.exportName,
			candidates: candidates.map((candidate) => ({
				node_id: candidate.node.node_id,
				module_path: candidate.modulePath,
				export_name: candidate.exportName,
				matches_requested_module: candidate.modulePath === side.modulePath,
				matches_requested_export: candidate.exportName === side.exportName
			})),
			omitted_candidates: 0
		});
		unresolvedSelection = (base, resolution, limitations) => ({
			selection: {
				...base,
				...resolution
			},
			projection: null,
			observationComplete: false,
			limitations
		});
		exportCandidates = (graph) => {
			const candidates = new Map();
			for (const node of graph.nodes) {
				for (const observation of node.observations) {
					const properties = observation.properties;
					if (properties.semantic_role !== "export-binding") continue;
					const modulePath = properties.module_path;
					const exportName = properties.exported_name;
					if (typeof modulePath !== "string" || typeof exportName !== "string") continue;
					const key = `${node.node_id}\0${modulePath}\0${exportName}`;
					const trusted = observation.evidence.authority === "ast-static-analysis" && observation.evidence.state === "observed" && observation.evidence.extractor.operation === "recover-module-export";
					const existing = candidates.get(key);
					candidates.set(key, {
						node,
						modulePath,
						exportName,
						trusted: trusted || existing?.trusted === true
					});
				}
			}
			return [...candidates.values()].sort((left, right) => compareUnicodeCodePoints(candidateKey(left), candidateKey(right)));
		};
		candidateKey = (candidate) => `${candidate.modulePath}\0${candidate.exportName}\0${candidate.node.node_id}`;
		returnShapeFor = (node, side) => {
			const roleObservations = node.observations.filter(({ properties }) => properties.semantic_role === "export-return-shapes");
			const parsed = roleObservations.map((observation) => ({
				observation,
				result: projectedExportReturnShapesSchema.safeParse(observation.properties)
			}));
			if (parsed.some(({ result }) => !result.success)) return unavailableReturnShape("The export return-shape observation is malformed.");
			const matching = parsed.filter(({ result }) => result.success && result.data.module_path === side.modulePath && result.data.exported_name === side.exportName);
			if (matching.length !== 1) return unavailableReturnShape(matching.length === 0 ? "No exact static return-shape observation is available for the selected export." : "Multiple static return-shape observations matched the selected export.");
			const selected = matching[0];
			if (selected === undefined || !selected.result.success) return unavailableReturnShape("The selected return-shape observation could not be parsed.");
			const { observation } = selected;
			const trusted = observation.evidence.authority === "static-relationship-inference" && observation.evidence.state === "inferred" && observation.evidence.extractor.operation === "recover-export-return-shapes";
			if (!trusted) return unavailableReturnShape("The return-shape observation lacks the expected static-inference authority.");
			return {
				projection: selected.result.data,
				observationComplete: observation.evidence.coverage.status === "complete" && !observation.evidence.coverage.truncated
			};
		};
		unavailableReturnShape = (reason) => ({
			projection: null,
			observationComplete: false,
			reason
		});
	})))();
}

// dist/domain/javascript/javascriptExportShapeVariants.js
var UNKNOWN_COVERAGE_PRESENCE, pairJavaScriptExportShapeVariants, buildJavaScriptExportShapeChanges, buildJavaScriptExportShapeInventories, inventoryFor, hasPartialJavaScriptExportPropertyCoverage, discriminantOccurrences, reciprocalPairs, indexesNotIn, compareDiscriminants, unknownExportChange, diffPair, fieldAtPath, fieldObservation, fieldChangeStatus, fieldPresence, parentPointer, fieldAvailability, selectionAvailability, emptyShapeAvailability, unpairedChange, changeWithId, capitalize;
function init_javascriptExportShapeVariants() {
	return (init_javascriptExportShapeVariants = __esmMin((() => {
		init_addToMapSet();
		init_appendToMapList();
		init_comparisonSemantics();
		init_canonicalDigest();
		init_canonicalOrdering();
		init_unicodeCodePointOrder();
		UNKNOWN_COVERAGE_PRESENCE = {
			left: "unknown-coverage",
			right: "unknown-coverage"
		};
		pairJavaScriptExportShapeVariants = (left, right) => {
			const leftKeys = discriminantOccurrences(left);
			const rightKeys = discriminantOccurrences(right);
			const edges = new Map();
			const leftTargets = new Map();
			const rightTargets = new Map();
			for (const [key, leftOccurrence] of leftKeys) {
				const rightOccurrence = rightKeys.get(key);
				if (leftOccurrence === null || rightOccurrence == null) continue;
				const leftIndex = leftOccurrence.index;
				const rightIndex = rightOccurrence.index;
				const edgeKey = `${String(leftIndex)}:${String(rightIndex)}`;
				appendToMapList(edges, edgeKey, leftOccurrence.discriminant);
				addToMapSet(leftTargets, leftIndex, rightIndex);
				addToMapSet(rightTargets, rightIndex, leftIndex);
			}
			const pairs = reciprocalPairs(leftTargets, rightTargets, edges);
			const pairedLeft = new Set(pairs.map(({ leftIndex }) => leftIndex));
			const pairedRight = new Set(pairs.map(({ rightIndex }) => rightIndex));
			return {
				pairs,
				unpairedLeft: indexesNotIn(left, pairedLeft),
				unpairedRight: indexesNotIn(right, pairedRight)
			};
		};
		buildJavaScriptExportShapeChanges = (input) => {
			if (input.leftSelection.selection.status !== "selected" || input.rightSelection.selection.status !== "selected") return [unknownExportChange(selectionAvailability(input.leftSelection.selection, "left"), selectionAvailability(input.rightSelection.selection, "right"), input.evidenceLinks, "Both selectors must resolve one exact export with trusted static return shapes before comparison.")];
			if (input.leftShapes.length === 0 && input.rightShapes.length === 0) return [unknownExportChange(emptyShapeAvailability(input.leftShapes, "left"), emptyShapeAvailability(input.rightShapes, "right"), input.evidenceLinks, "At least one selected export has no retained direct return shape.")];
			const paired = input.pairing.pairs.flatMap((pair) => {
				const left = input.leftShapes[pair.leftIndex];
				const right = input.rightShapes[pair.rightIndex];
				return left === undefined || right === undefined ? [] : diffPair(left, right, pair.discriminant, input.evidenceLinks);
			});
			for (const [side, indexes, shapes] of [[
				"left",
				input.pairing.unpairedLeft,
				input.leftShapes
			], [
				"right",
				input.pairing.unpairedRight,
				input.rightShapes
			]]) indexes.forEach((index) => {
				const shape = shapes[index];
				if (shape !== undefined) paired.push(unpairedChange(side, shape, input.evidenceLinks));
			});
			return paired;
		};
		buildJavaScriptExportShapeInventories = (input) => {
			const leftPairs = new Map(input.pairing.pairs.map((pair) => [pair.leftIndex, pair]));
			const rightPairs = new Map(input.pairing.pairs.map((pair) => [pair.rightIndex, pair]));
			return [...input.leftShapes.map((shape, index) => inventoryFor("left", index, shape, leftPairs.get(index))), ...input.rightShapes.map((shape, index) => inventoryFor("right", index, shape, rightPairs.get(index)))];
		};
		inventoryFor = (side, variantIndex, shape, pair) => ({
			side,
			variant_index: variantIndex,
			discriminant: pair?.discriminant ?? null,
			paired: pair !== undefined,
			source_range: shape.source_range,
			properties: uniqueSorted([...shape.fields.filter((field) => field.presence === "present").map(({ path }) => path), ...shape.property_coverage.map(({ path }) => path)]).filter((path) => path !== ""),
			property_coverage: shape.property_coverage.map(({ path, status }) => ({
				path,
				status
			}))
		});
		hasPartialJavaScriptExportPropertyCoverage = (shapes) => shapes.some((shape) => shape.property_coverage.some(({ status }) => status === "partial") || shape.fields.some((field) => field.presence === "unknown-coverage"));
		discriminantOccurrences = (shapes) => {
			const output = new Map();
			shapes.forEach((shape, index) => {
				for (const field of shape.fields) {
					if (field.presence !== "present") continue;
					if (field.state !== "literal") continue;
					const discriminant = {
						path: field.path,
						value: field.value
					};
					const key = canonicalJson(discriminant, "JavaScript export shape comparison");
					output.set(key, output.has(key) ? null : {
						discriminant,
						index
					});
				}
			});
			return output;
		};
		reciprocalPairs = (leftTargets, rightTargets, edges) => {
			const pairs = [];
			for (const [leftIndex, targets] of leftTargets) {
				if (targets.size !== 1) continue;
				const rightIndex = [...targets][0];
				if (rightIndex === undefined || rightTargets.get(rightIndex)?.size !== 1 || !rightTargets.get(rightIndex)?.has(leftIndex)) continue;
				const discriminants = edges.get(`${String(leftIndex)}:${String(rightIndex)}`)?.toSorted(compareDiscriminants);
				const discriminant = discriminants?.[0];
				if (discriminant !== undefined) pairs.push({
					leftIndex,
					rightIndex,
					discriminant
				});
			}
			return pairs.sort((first, second) => compareDiscriminants(first.discriminant, second.discriminant));
		};
		indexesNotIn = (shapes, paired) => shapes.map((_, index) => index).filter((index) => !paired.has(index));
		compareDiscriminants = (left, right) => compareUnicodeCodePoints(canonicalJson(left, "JavaScript export shape comparison"), canonicalJson(right, "JavaScript export shape comparison"));
		unknownExportChange = (left, right, evidenceLinks, limitation, variant) => changeWithId({
			status: "unknown",
			path: "",
			discriminant: null,
			presence: UNKNOWN_COVERAGE_PRESENCE,
			left,
			right,
			left_source_range: variant?.side === "left" ? variant.range : null,
			right_source_range: variant?.side === "right" ? variant.range : null,
			evidence_links: evidenceLinks,
			limitations: [limitation]
		});
		diffPair = (left, right, discriminant, evidenceLinks) => {
			const leftFields = new Map();
			for (const field of left.fields) if (!leftFields.has(field.path)) leftFields.set(field.path, field);
			const rightFields = new Map();
			for (const field of right.fields) if (!rightFields.has(field.path)) rightFields.set(field.path, field);
			const leftCoverage = new Map();
			for (const entry of left.property_coverage) if (!leftCoverage.has(entry.path)) leftCoverage.set(entry.path, entry);
			const rightCoverage = new Map();
			for (const entry of right.property_coverage) if (!rightCoverage.has(entry.path)) rightCoverage.set(entry.path, entry);
			const paths = uniqueSorted([
				...leftFields.keys(),
				...rightFields.keys(),
				...leftCoverage.keys(),
				...rightCoverage.keys()
			]);
			return paths.flatMap((path) => {
				const leftObservation = fieldObservation(leftFields, leftCoverage, path);
				const rightObservation = fieldObservation(rightFields, rightCoverage, path);
				const status = fieldChangeStatus(leftObservation, rightObservation);
				if (status === null) return [];
				return [changeWithId({
					status,
					path,
					discriminant,
					presence: {
						left: leftObservation.presence,
						right: rightObservation.presence
					},
					left: fieldAvailability(leftObservation),
					right: fieldAvailability(rightObservation),
					left_source_range: left.source_range,
					right_source_range: right.source_range,
					evidence_links: evidenceLinks,
					limitations: status === "unknown" ? ["The static value or relevant parent-property coverage is incomplete."] : []
				})];
			});
		};
		fieldAtPath = (fields, coverageByPath, path) => {
			const field = fields.get(path);
			if (field !== undefined) return field;
			if (!coverageByPath.has(path)) return undefined;
			return {
				path,
				presence: "present",
				state: "container"
			};
		};
		fieldObservation = (fields, coverageByPath, path) => {
			const field = fieldAtPath(fields, coverageByPath, path);
			return {
				field,
				presence: fieldPresence(fields, coverageByPath, field, path)
			};
		};
		fieldChangeStatus = ({ presence: leftPresence, field: leftField }, { presence: rightPresence, field: rightField }) => {
			if (leftPresence === "absent" && rightPresence === "absent") return null;
			if (leftPresence === "unknown-coverage" || rightPresence === "unknown-coverage") return "unknown";
			if (leftPresence === "absent") return "added";
			if (rightPresence === "absent") return "removed";
			if (leftField?.state === "unknown" || rightField?.state === "unknown") return "unknown";
			if (leftField !== undefined && rightField !== undefined) {
				if (sameJsonValue(leftField, rightField)) return null;
				return leftField.state === "container" || rightField.state === "container" ? "unknown" : "changed";
			}
			return null;
		};
		fieldPresence = (fields, coverageByPath, field, path) => {
			if (field !== undefined) return field.presence;
			for (let parent = parentPointer(path); parent !== null; parent = parentPointer(parent)) {
				const coverage = coverageByPath.get(parent);
				if (coverage?.status === "complete") return "absent";
				const ancestor = fields.get(parent);
				if (ancestor !== undefined) return ancestor.presence === "absent" ? "absent" : "unknown-coverage";
				if (coverage !== undefined) return "unknown-coverage";
			}
			return "unknown-coverage";
		};
		parentPointer = (path) => {
			if (path === "") return null;
			const separator = path.lastIndexOf("/");
			return separator < 0 ? null : path.slice(0, separator);
		};
		fieldAvailability = ({ field, presence }) => {
			if (field === undefined && presence === "unknown-coverage") return {
				availability: "unknown",
				reason: "Property presence is not established by the retained parent coverage."
			};
			if (field === undefined || field.presence === "absent") return { availability: "absent" };
			if (field.state === "unknown") return {
				availability: "unknown",
				reason: field.reason ?? "Static field value is unknown."
			};
			if (field.state === "container") return {
				availability: "unknown",
				reason: "A static container is retained at this path, but no primitive field value is projected."
			};
			if (field.state === "union") return {
				availability: "union",
				values: field.value
			};
			return {
				availability: "literal",
				value: field.value
			};
		};
		selectionAvailability = (selection, side) => ({
			availability: "unknown",
			reason: selection.status === "selected" ? `${capitalize(side)} export is selected; the counterpart selection is unavailable for comparison.` : `${capitalize(side)} export selection is ${selection.status}.`
		});
		emptyShapeAvailability = (shapes, side) => ({
			availability: "unknown",
			reason: shapes.length === 0 ? `${capitalize(side)} export has no retained direct return shape.` : `${capitalize(side)} export return shape cannot be paired without an opposite variant.`
		});
		unpairedChange = (side, shape, evidenceLinks) => unknownExportChange({
			availability: "unknown",
			reason: side === "left" ? "Left return variant has no unique exact cross-version pairing." : "No left return variant was uniquely paired with this right variant."
		}, {
			availability: "unknown",
			reason: side === "right" ? "Right return variant has no unique exact cross-version pairing." : "No right return variant was uniquely paired with this left variant."
		}, evidenceLinks, "The return variant was not paired because no reciprocal unique literal discriminant exists.", {
			side,
			range: shape.source_range
		});
		changeWithId = (semantic) => ({
			...semantic,
			change_id: `jesc_change_${digestCanonicalValue(semantic, "JavaScript export shape comparison")}`
		});
		capitalize = (value) => `${value.slice(0, 1).toUpperCase()}${value.slice(1)}`;
	})))();
}

// dist/domain/javascript/javascriptExportShapeComparison.js
var compareJavaScriptExportShapes, sortChanges, sourceCoverage, comparisonCoverage$1, comparisonTruncated, sourceProjectionTruncated, comparisonPartial, selectionPartial, unknownSourceLimitations, SOURCE_COVERAGE_LIMITATION, comparisonLimitations$1, summarize, evidencePair;
function init_javascriptExportShapeComparison() {
	return (init_javascriptExportShapeComparison = __esmMin((() => {
		init_canonicalOrdering();
		init_unicodeCodePointOrder();
		init_comparisonSemantics();
		init_canonicalDigest();
		init_coverage();
		init_javascriptApplicationEvidenceSchemas();
		init_javascriptExportShapeComparisonSchemas();
		init_javascriptExportShapeSelection();
		init_javascriptExportShapeVariants();
		compareJavaScriptExportShapes = (input) => {
			const left = selectJavaScriptExport(input.left);
			const right = selectJavaScriptExport(input.right);
			const leftRetained = retainJavaScriptExportShapes(left);
			const rightRetained = retainJavaScriptExportShapes(right);
			const pairing = pairJavaScriptExportShapeVariants(leftRetained.shapes, rightRetained.shapes);
			const evidenceLinks = evidencePair(input.left.evidenceId, input.right.evidenceId);
			const changes = sortChanges(buildJavaScriptExportShapeChanges({
				leftSelection: left,
				rightSelection: right,
				pairing,
				leftShapes: leftRetained.shapes,
				rightShapes: rightRetained.shapes,
				evidenceLinks
			}));
			const summary = summarize(changes);
			const propertyInventories = buildJavaScriptExportShapeInventories({
				pairing,
				leftShapes: leftRetained.shapes,
				rightShapes: rightRetained.shapes
			});
			const coverage = comparisonCoverage$1({
				input,
				left,
				right,
				leftRetained,
				rightRetained,
				pairing,
				summary
			});
			const limitations = comparisonLimitations$1(left, right, coverage.status);
			const semantic = {
				left: left.selection,
				right: right.selection,
				property_inventories: propertyInventories,
				summary,
				changes,
				coverage,
				evidence_links: evidenceLinks,
				limitations
			};
			return javaScriptExportShapeComparisonResultSchema.parse({
				...semantic,
				comparison_id: `jesc_${digestCanonicalValue(semantic, "JavaScript export shape comparison")}`
			});
		};
		sortChanges = (changes) => changes.map((change, index) => ({
			change,
			index,
			sortKey: canonicalJson({
				discriminant: change.discriminant,
				path: change.path,
				status: change.status,
				left_source_range: change.left_source_range,
				right_source_range: change.right_source_range,
				change_id: change.change_id
			}, "JavaScript export shape comparison")
		})).sort((left, right) => compareUnicodeCodePoints(left.sortKey, right.sortKey) || left.index - right.index).map(({ change }) => change);
		sourceCoverage = (selection) => selection.projection?.return_shape_coverage;
		comparisonCoverage$1 = (context) => {
			const leftSource = sourceCoverage(context.left);
			const rightSource = sourceCoverage(context.right);
			const omittedCandidates = context.left.selection.omitted_candidates + context.right.selection.omitted_candidates;
			const truncated = comparisonTruncated(context, omittedCandidates);
			const partial = comparisonPartial(context);
			const graphs = joinCoverageStatus([applicationCoverageKnowledge(context.input.left.graph.coverage.status), applicationCoverageKnowledge(context.input.right.graph.coverage.status)]);
			return {
				status: graphs === "unknown" ? "unknown" : truncated ? "truncated" : partial ? "partial" : "complete-within-inputs",
				left_graph_status: context.input.left.graph.coverage.status,
				right_graph_status: context.input.right.graph.coverage.status,
				paired_variants: context.pairing.pairs.length,
				unpaired_left_variants: context.pairing.unpairedLeft.length,
				unpaired_right_variants: context.pairing.unpairedRight.length,
				omitted_left_variants: context.leftRetained.omitted,
				omitted_right_variants: context.rightRetained.omitted,
				left_source_omitted_variants: leftSource?.omitted_return_sites ?? null,
				right_source_omitted_variants: rightSource?.omitted_return_sites ?? null,
				left_omitted_fields: leftSource?.omitted_fields ?? null,
				right_omitted_fields: rightSource?.omitted_fields ?? null,
				left_omitted_property_coverage: leftSource?.omitted_property_coverage ?? null,
				right_omitted_property_coverage: rightSource?.omitted_property_coverage ?? null,
				omitted_candidates: omittedCandidates,
				omitted_changes: 0
			};
		};
		comparisonTruncated = (context, omittedCandidates) => context.leftRetained.omitted > 0 || context.rightRetained.omitted > 0 || omittedCandidates > 0 || sourceProjectionTruncated(context.left) || sourceProjectionTruncated(context.right);
		sourceProjectionTruncated = (selection) => {
			const coverage = sourceCoverage(selection);
			return coverage !== undefined && (coverage.status === "truncated" || coverage.omitted_fields > 0 || coverage.omitted_property_coverage > 0 || coverage.projection_complete === false);
		};
		comparisonPartial = (context) => selectionPartial(context.left) || selectionPartial(context.right) || context.input.left.graph.coverage.status !== "complete" || context.input.right.graph.coverage.status !== "complete" || hasPartialJavaScriptExportPropertyCoverage(context.leftRetained.shapes) || hasPartialJavaScriptExportPropertyCoverage(context.rightRetained.shapes) || context.pairing.unpairedLeft.length > 0 || context.pairing.unpairedRight.length > 0 || context.summary.unknown > 0;
		selectionPartial = (selection) => {
			const source = sourceCoverage(selection);
			return selection.selection.status !== "selected" || !selection.observationComplete || source === undefined || source.status !== "complete" || !source.projection_complete;
		};
		unknownSourceLimitations = (left, right) => [["left", left], ["right", right]].flatMap(([side, selection]) => sourceCoverage(selection) !== undefined ? [] : [`The ${side} export has no return-shape projection because the export selection is ${selection.selection.status}, so its source omission counts are null (unknown), not zero.`]);
		SOURCE_COVERAGE_LIMITATION = {
			truncated: "Comparison output or source return-shape recovery reached an explicit limit.",
			partial: "At least one selector, graph, return shape, or property boundary is incomplete.",
			unknown: "At least one source graph's coverage is unknown or unavailable, so the comparison's coverage is unknown."
		};
		comparisonLimitations$1 = (left, right, status) => uniqueSorted([
			"Return shapes are inferred from inert syntax and do not prove runtime behavior.",
			"Return variants are paired only by unique exact literal discriminants, never by source order.",
			"Dynamic values, incomplete object coverage, and ambiguous variants remain unknown.",
			"This static comparison cannot establish runtime semantics; run behavioral probes directly against the relevant application versions when that evidence is required.",
			...left.limitations,
			...right.limitations,
			...unknownSourceLimitations(left, right),
			...status === "complete-within-inputs" ? [] : [SOURCE_COVERAGE_LIMITATION[status]]
		]);
		summarize = (changes) => {
			const summary = {
				added: 0,
				removed: 0,
				changed: 0,
				unknown: 0
			};
			for (const { status } of changes) summary[status] += 1;
			return summary;
		};
		evidencePair = (left, right) => [left, right];
	})))();
}

// dist/domain/javascript/javascriptFeatureGraphIndex.js
var getFeatureGraphIndex, buildFeatureGraphIndex, buildFeatureAdjacency;
function init_javascriptFeatureGraphIndex() {
	return (init_javascriptFeatureGraphIndex = __esmMin((() => {
		init_appendToMapList();
		init_immutableJson();
		init_unicodeCodePointOrder();
		getFeatureGraphIndex = cachedImmutableJsonIndex((graph) => buildFeatureGraphIndex(graph));
		buildFeatureGraphIndex = (graph) => {
			const nodesById = new Map();
			const nodesByKind = new Map();
			for (const node of graph.nodes) {
				nodesById.set(node.node_id, node);
				appendToMapList(nodesByKind, node.kind, node);
			}
			const adjacencyCache = {};
			return {
				nodesById,
				nodesByKind,
				adjacency(direction) {
					let cached = adjacencyCache[direction];
					if (cached === undefined) {
						cached = buildFeatureAdjacency(graph.edges, direction);
						adjacencyCache[direction] = cached;
					}
					return cached;
				}
			};
		};
		buildFeatureAdjacency = (edges, direction) => {
			const adjacency = new Map();
			for (const edge of edges) {
				if (direction !== "incoming") appendToMapList(adjacency, edge.source_node_id, {
					edge,
					nextNodeId: edge.target_node_id,
					ascends: false
				});
				if (direction !== "outgoing") appendToMapList(adjacency, edge.target_node_id, {
					edge,
					nextNodeId: edge.source_node_id,
					ascends: direction === "both" && edge.relation === "contains"
				});
			}
			for (const entries of adjacency.values()) if (entries.length > 1) entries.sort((left, right) => compareUnicodeCodePoints(left.edge.edge_id, right.edge.edge_id) || compareUnicodeCodePoints(left.nextNodeId, right.nextNodeId));
			return adjacency;
		};
	})))();
}

// dist/domain/javascript/javascriptFeatureSeed.js
var NODE_ID_MATCH, seedMatch, suffixPatterns, SCALAR_PATTERNS, MEMBER_PATTERNS, keyMatchesAny, findApplicationFeatureSeeds, findApplicationFeatureSeedsInGraph, candidateNodeBuckets, collectSeedMatches, hasMatchingEntryPath, kindMatches, firstMatchingCandidate, firstMatchingRouteField, firstMatchingIdentityField, firstMatchingPropertyField, normalizeFeatureSeedText;
function init_javascriptFeatureSeed() {
	return (init_javascriptFeatureSeed = __esmMin((() => {
		init_javascriptModuleUnits();
		init_unicodeCodePointOrder();
		init_javascriptFeatureGraphIndex();
		init_javascriptFeatureTraceSchemas();
		NODE_ID_MATCH = {
			basis: "node-id",
			field: "node_id"
		};
		seedMatch = ({ node_id, kind }, { basis, field }) => ({
			node_id,
			kind,
			basis,
			field
		});
		suffixPatterns = (names) => names.map((name) => ({
			name,
			dotName: `.${name}`
		}));
		SCALAR_PATTERNS = {
			api: suffixPatterns([
				"label",
				"api_name",
				"api_key",
				"key",
				"methods",
				"members"
			]),
			channel: suffixPatterns([
				"label",
				"channel",
				"key"
			]),
			module: suffixPatterns([
				"label",
				"module_key",
				"path",
				"source",
				"original_source",
				"source_root",
				"exports"
			]),
			"native-export": suffixPatterns([
				"label",
				"key",
				"requested_members",
				"members"
			])
		};
		MEMBER_PATTERNS = {
			api: suffixPatterns(["methods", "members"]),
			channel: [],
			module: suffixPatterns(["exports"]),
			"native-export": suffixPatterns(["requested_members", "members"])
		};
		keyMatchesAny = (key, patterns) => {
			for (const { name, dotName } of patterns) if (key === name || key.endsWith(dotName)) return true;
			return false;
		};
		findApplicationFeatureSeeds = (nodes, seed) => collectSeedMatches([nodes], seed);
		findApplicationFeatureSeedsInGraph = (graph, seed) => {
			const index = getFeatureGraphIndex(graph);
			if (index === undefined) return findApplicationFeatureSeeds(graph.nodes, seed);
			const mode = featureSeedMatchMode(seed);
			if (seed.kind === "node-id" && mode === "exact") {
				const query = normalizeFeatureSeedText(seed.value, seed.case_sensitive);
				const node = index.nodesById.get(query);
				return node === undefined ? [] : [seedMatch(node, NODE_ID_MATCH)];
			}
			return collectSeedMatches(candidateNodeBuckets(graph, index, seed.kind), seed);
		};
		candidateNodeBuckets = (graph, index, kind) => {
			if (kind === "string" || kind === "node-id") return [graph.nodes];
			if (kind === "route") return [index.nodesByKind.get("endpoint") ?? []];
			if (kind === "api") return [index.nodesByKind.get("context-bridge-api") ?? [], index.nodesByKind.get("javascript-expression") ?? []];
			if (kind === "channel") return [index.nodesByKind.get("ipc-channel") ?? []];
			if (kind === "module") return [
				index.nodesByKind.get("javascript-asset") ?? [],
				index.nodesByKind.get("javascript-module") ?? [],
				index.nodesByKind.get("source-module") ?? []
			];
			return [index.nodesByKind.get("native-export") ?? []];
		};
		collectSeedMatches = (buckets, seed) => {
			const mode = featureSeedMatchMode(seed);
			const caseSensitive = seed.case_sensitive;
			const query = normalizeFeatureSeedText(seed.value, caseSensitive);
			const matchesText = (candidate) => {
				const normalized = normalizeFeatureSeedText(candidate, caseSensitive);
				return mode === "exact" ? normalized === query : normalized.includes(query);
			};
			const requestedEntryPath = seed.kind === "api" && "entry_path" in seed ? seed.entry_path : undefined;
			const matches = [];
			for (const nodes of buckets) {
				for (const node of nodes) {
					if (!kindMatches(node, seed.kind)) continue;
					if (seed.kind === "api" && requestedEntryPath !== undefined && !hasMatchingEntryPath(node, requestedEntryPath)) continue;
					const match = firstMatchingCandidate(node, seed.kind, matchesText);
					if (match !== undefined) matches.push(seedMatch(node, match));
				}
			}
			if (matches.length > 1) matches.sort((left, right) => compareUnicodeCodePoints(`${left.node_id}\0${left.basis}\0${left.field}`, `${right.node_id}\0${right.basis}\0${right.field}`));
			return matches;
		};
		hasMatchingEntryPath = (node, requestedEntryPath) => node.observations.some(({ properties }) => {
			const entryPath = properties.entry_path;
			return Array.isArray(entryPath) && entryPath.length === requestedEntryPath.length && entryPath.every((segment, index) => segment === requestedEntryPath[index]);
		});
		kindMatches = (node, kind) => {
			if (kind === "string" || kind === "node-id") return true;
			if (kind === "route") return node.kind === "endpoint" && node.observations.some(({ properties }) => properties.endpoint_kind === "route");
			if (kind === "api") return node.kind === "context-bridge-api" || node.kind === "javascript-expression" && node.observations.some((o) => o.properties.step_kind === "exposure");
			if (kind === "channel") return node.kind === "ipc-channel";
			if (kind === "module") return isJavaScriptModuleUnit(node);
			return node.kind === "native-export";
		};
		firstMatchingCandidate = (node, seedKind, matchesText) => {
			if (seedKind === "node-id") return matchesText(node.node_id) ? NODE_ID_MATCH : undefined;
			if (seedKind === "route") return firstMatchingRouteField(node, matchesText);
			const identityMatch = firstMatchingIdentityField(node, seedKind, matchesText);
			if (identityMatch !== undefined) return identityMatch;
			for (let index = 0; index < node.observations.length; index += 1) {
				const observation = node.observations[index];
				if (observation.label !== null && matchesText(observation.label)) return {
					basis: "label",
					field: `observations[${String(index)}].label`
				};
				if ((seedKind === "string" || seedKind === "module") && observation.source_map_reference !== null && observation.source_map_reference.resolution.kind !== "unresolved" && matchesText(observation.source_map_reference.resolution.path)) return {
					basis: "property",
					field: `observations[${String(index)}].source_map_reference.resolution.path`
				};
				const propertyMatch = firstMatchingPropertyField(observation.properties, `observations[${String(index)}].properties`, seedKind, matchesText);
				if (propertyMatch !== undefined) return {
					basis: "property",
					field: propertyMatch
				};
			}
			return undefined;
		};
		firstMatchingRouteField = (node, matchesText) => {
			for (let index = 0; index < node.observations.length; index += 1) {
				const { properties } = node.observations[index];
				for (const key of ["value", "path"]) {
					const value = properties[key];
					if (typeof value === "string" && matchesText(value)) return {
						basis: "property",
						field: `observations[${String(index)}].properties.${key}`
					};
				}
			}
			return undefined;
		};
		firstMatchingIdentityField = (node, seedKind, matchesText) => {
			const { identity } = node;
			if (identity.strategy === "content-digest") return matchesText(identity.sha256) ? {
				basis: "identity",
				field: "identity"
			} : undefined;
			if (identity.strategy === "source-map-original") {
				if (seedKind !== "string" && seedKind !== "module") return undefined;
				if (matchesText(identity.original_source)) return {
					basis: "identity",
					field: "identity.original_source"
				};
				if (identity.source_root !== null && matchesText(identity.source_root)) return {
					basis: "identity",
					field: "identity.source_root"
				};
				return undefined;
			}
			if (identity.strategy === "canonical-path") return (seedKind === "string" || seedKind === "module") && matchesText(identity.path) ? {
				basis: "identity",
				field: "identity.path"
			} : undefined;
			if (identity.strategy === "artifact-local-key") return seedKind !== "module" && matchesText(identity.key) ? {
				basis: "identity",
				field: "identity.key"
			} : undefined;
			if (identity.strategy === "runtime-instance") return seedKind === "string" && matchesText(identity.runtime_key) ? {
				basis: "identity",
				field: "identity.runtime_key"
			} : undefined;
			return undefined;
		};
		firstMatchingPropertyField = (value, prefix, seedKind, matchesText) => {
			const pending = [{
				current: value,
				path: prefix,
				inMemberArray: false
			}];
			const scalarPatterns = seedKind === "string" ? null : SCALAR_PATTERNS[seedKind];
			const memberPatterns = seedKind === "string" ? null : MEMBER_PATTERNS[seedKind];
			while (pending.length > 0) {
				const next = pending.pop();
				if (next === undefined) continue;
				const { current, path, inMemberArray } = next;
				if (typeof current === "string") {
					if (matchesText(current)) return path;
					continue;
				}
				if (Array.isArray(current)) {
					for (let index = current.length - 1; index >= 0; index -= 1) {
						const item = current[index];
						if (item === null || item === undefined) continue;
						if (typeof item === "string" && (seedKind === "string" || inMemberArray) || typeof item === "object") pending.push({
							current: item,
							path: `${path}[${String(index)}]`,
							inMemberArray
						});
					}
					continue;
				}
				if (current !== null && typeof current === "object") {
					const keys = Object.keys(current);
					if (keys.length > 1) keys.sort(compareUnicodeCodePoints);
					for (let index = keys.length - 1; index >= 0; index -= 1) {
						const key = keys[index];
						const child = current[key];
						if (child === null || child === undefined) continue;
						if (typeof child === "string") {
							if (scalarPatterns === null || keyMatchesAny(key, scalarPatterns)) pending.push({
								current: child,
								path: `${path}.${key}`,
								inMemberArray: false
							});
							continue;
						}
						if (Array.isArray(child)) {
							if (child.length === 0) continue;
							pending.push({
								current: child,
								path: `${path}.${key}`,
								inMemberArray: memberPatterns !== null && keyMatchesAny(key, memberPatterns)
							});
							continue;
						}
						if (typeof child === "object") pending.push({
							current: child,
							path: `${path}.${key}`,
							inMemberArray: false
						});
					}
				}
			}
			return undefined;
		};
		normalizeFeatureSeedText = (value, caseSensitive) => {
			let hasUpper = false;
			for (let index = 0; index < value.length; index += 1) {
				const code = value.charCodeAt(index);
				if (code > 127) {
					const normalizedValue = value.normalize(caseSensitive ? "NFC" : "NFKC");
					return caseSensitive ? normalizedValue : normalizedValue.toLocaleLowerCase("en-US");
				}
				if (code >= 65 && code <= 90) hasUpper = true;
			}
			return caseSensitive || !hasUpper ? value : value.toLowerCase();
		};
	})))();
}

// dist/domain/javascript/javascriptFeatureTraversal.js
var traverseApplicationFeature;
function init_javascriptFeatureTraversal() {
	return (init_javascriptFeatureTraversal = __esmMin((() => {
		init_canonicalOrdering();
		init_javascriptFeatureGraphIndex();
		traverseApplicationFeature = (graph, seedNodeIds, direction) => {
			const index = getFeatureGraphIndex(graph);
			const nodeById = index?.nodesById ?? new Map(graph.nodes.map((node) => [node.node_id, node]));
			const adjacency = index?.adjacency(direction) ?? buildFeatureAdjacency(graph.edges, direction);
			const visited = new Set(seedNodeIds);
			const retainedEdges = new Map();
			const predecessors = new Map();
			const ascendedOnly = new Set();
			const queue = [...seedNodeIds];
			for (let offset = 0; offset < queue.length; offset += 1) {
				const current = queue[offset];
				if (current === undefined) continue;
				const confined = ascendedOnly.has(current);
				for (const entry of adjacency.get(current) ?? []) {
					if (confined && !entry.ascends) continue;
					retainedEdges.set(entry.edge.edge_id, entry.edge);
					const next = entry.nextNodeId;
					if (!nodeById.has(next)) continue;
					const nextConfined = confined || entry.ascends;
					if (visited.has(next) && (nextConfined || !ascendedOnly.has(next))) continue;
					if (!visited.has(next)) {
						visited.add(next);
						predecessors.set(next, {
							previousNodeId: current,
							edgeId: entry.edge.edge_id
						});
					}
					if (nextConfined) ascendedOnly.add(next);
					else ascendedOnly.delete(next);
					queue.push(next);
				}
			}
			const nodes = [];
			for (const nodeId of visited) {
				const node = nodeById.get(nodeId);
				if (node !== undefined) nodes.push(node);
			}
			if (nodes.length > 1) sortByStringKey(nodes, "node_id");
			const edges = [...retainedEdges.values()];
			if (edges.length > 1) sortByStringKey(edges, "edge_id");
			return {
				nodes,
				edges,
				predecessors
			};
		};
	})))();
}

// dist/domain/javascript/javascriptNativeHandoff.js
var buildJavaScriptNativeHandoffs, artifactPath, nativeExportNodes, requestedExports;
function init_javascriptNativeHandoff() {
	return (init_javascriptNativeHandoff = __esmMin((() => {
		init_canonicalOrdering();
		init_unicodeCodePointOrder();
		init_evidence();
		init_javascriptNativeExportFacts();
		buildJavaScriptNativeHandoffs = (graph, selectedNativeNodeIds, nativeEvidence) => {
			let nodeById;
			return graph.nodes.filter(({ kind, node_id }) => kind === "native-addon" && selectedNativeNodeIds.has(node_id)).flatMap((node) => {
				if (node.identity.strategy !== "content-digest") return [];
				const digest = node.identity.sha256;
				const linked = nativeEvidence.filter((evidence) => evidenceFileTarget(evidence)?.sha256 === digest);
				nodeById ??= new Map(graph.nodes.map((candidate) => [candidate.node_id, candidate]));
				const exportNodes = nativeExportNodes(node, graph.edges, nodeById);
				return [{
					native_node_id: node.node_id,
					artifact_sha256: digest,
					artifact_path: artifactPath(node),
					export_node_ids: exportNodes.map(({ node_id: id }) => id),
					requested_exports: requestedExports(exportNodes),
					status: linked.length === 0 ? "requires-provider-analysis" : "evidence-linked",
					providers: uniqueSortedBy(linked.map(({ provider }) => provider), ({ id, name, version }) => `${id}\0${name}\0${version ?? ""}`),
					evidence_ids: linked.map(({ evidence_id: id }) => id).sort(compareUnicodeCodePoints),
					recommended_tools: [
						"open_binary",
						"binary_overview",
						"search_procedures",
						"analyze_function",
						"xrefs"
					]
				}];
			}).sort((left, right) => compareUnicodeCodePoints(left.native_node_id, right.native_node_id));
		};
		artifactPath = (node) => {
			for (const { evidence } of node.observations) if (evidence.location.available && evidence.location.value.kind === "artifact-path") return evidence.location.value.path;
			return null;
		};
		nativeExportNodes = (addon, edges, nodeById) => {
			const ids = edges.flatMap((edge) => {
				if (edge.source_node_id === addon.node_id && ["contains", "exposes"].includes(edge.relation)) return [edge.target_node_id];
				if (edge.target_node_id === addon.node_id && ["imports", "loads"].includes(edge.relation)) return [edge.source_node_id];
				return [];
			});
			return [...new Set(ids)].map((id) => nodeById.get(id)).filter((node) => node?.kind === "native-export").sort((left, right) => compareUnicodeCodePoints(left.node_id, right.node_id));
		};
		requestedExports = (nodes) => {
			const values = nodes.flatMap((node) => node.observations.flatMap((observation) => {
				const facts = nativeExportObservationFacts(observation);
				return [...facts.requested, ...facts.members];
			}));
			return uniqueSorted(values);
		};
	})))();
}

// dist/domain/javascript/javascriptFeatureTrace.js
var traceApplicationFeature, noMatchResult, extractNodeLabelTexts, getSemanticLabelIndex, getSemanticLabelCaseCache, semanticDiscoveryPage, discoverSemanticLabels, nodeMatchesSemanticLabel, traceGraph, traceGraphCoverage, terminalPaths, pathTo, isTerminal, factSummary, traceCoverageStatus, traceLimitations, sourceCoverageLimitations;
function init_javascriptFeatureTrace() {
	return (init_javascriptFeatureTrace = __esmMin((() => {
		init_appendToMapList();
		init_immutableJson();
		init_canonicalDigest();
		init_canonicalOrdering();
		init_unicodeCodePointOrder();
		init_javascriptApplicationGraph();
		init_javascriptFeatureTraceSchemas();
		init_javascriptFeatureSeed();
		init_javascriptSemanticCallLiterals();
		init_javascriptFeatureTraversal();
		init_javascriptNativeHandoff();
		traceApplicationFeature = (input) => {
			const seedMatches = findApplicationFeatureSeedsInGraph(input.graph, input.seed);
			if (seedMatches.length === 0) return noMatchResult(input);
			const traversal = traverseApplicationFeature(input.graph, seedMatches.map(({ node_id: id }) => id), input.direction);
			const graph = traceGraph(input, seedMatches, traversal);
			const paths = terminalPaths(traversal, seedMatches);
			const nativeAddonIds = new Set(traversal.nodes.filter(({ kind }) => kind === "native-addon").map(({ node_id }) => node_id));
			const nativeHandoffs = nativeAddonIds.size === 0 ? [] : buildJavaScriptNativeHandoffs(input.graph, nativeAddonIds, input.nativeEvidence);
			const evidenceLinks = uniqueSorted([input.sourceEvidenceId, ...nativeHandoffs.flatMap(({ evidence_ids: ids }) => ids)]);
			const semantic = {
				source_evidence_id: input.sourceEvidenceId,
				source_graph_id: input.graph.graph_id,
				seed: input.seed,
				direction: input.direction,
				seed_matches: seedMatches,
				graph,
				paths,
				native_handoffs: nativeHandoffs,
				summary: {
					matched_seeds: seedMatches.length,
					traced_nodes: traversal.nodes.length,
					traced_edges: traversal.edges.length,
					terminal_paths: paths.length,
					native_handoffs: nativeHandoffs.length,
					...factSummary(traversal.nodes, traversal.edges)
				},
				coverage: {
					status: traceCoverageStatus(input.graph),
					source_graph_status: input.graph.coverage.status,
					total_seed_matches: seedMatches.length
				},
				evidence_links: evidenceLinks,
				limitations: traceLimitations(input.graph)
			};
			return applicationFeatureTraceResultSchema.parse({
				...semantic,
				trace_id: `jatr_${digestCanonicalValue(semantic, "Feature trace")}`
			});
		};
		noMatchResult = (input) => {
			const discovery = discoverSemanticLabels(input);
			const semantic = {
				source_evidence_id: input.sourceEvidenceId,
				source_graph_id: input.graph.graph_id,
				seed: input.seed,
				direction: input.direction,
				seed_matches: [],
				...discovery === undefined ? {} : { semantic_discovery: discovery },
				graph: null,
				paths: [],
				native_handoffs: [],
				summary: {
					matched_seeds: 0,
					traced_nodes: 0,
					traced_edges: 0,
					terminal_paths: 0,
					native_handoffs: 0,
					...factSummary([], [])
				},
				coverage: {
					status: "no-match",
					source_graph_status: input.graph.coverage.status,
					total_seed_matches: 0
				},
				evidence_links: [input.sourceEvidenceId],
				limitations: uniqueSorted([
					"No application graph entity matched the literal seed; this is not evidence that the feature is absent.",
					...discovery === undefined ? [] : ["Semantic discovery matches retained node labels and direct string call arguments; matches are starting points, not application-graph feature traces. Use trace_javascript_semantics with a returned trace_seed and the same application Evidence."],
					...sourceCoverageLimitations(input.graph)
				])
			};
			return applicationFeatureTraceResultSchema.parse({
				...semantic,
				trace_id: `jatr_${digestCanonicalValue(semantic, "Feature trace")}`
			});
		};
		extractNodeLabelTexts = (node) => {
			const texts = [];
			if (node.label !== null) texts.push(node.label);
			for (const literal of semanticCallLiteralValues(node)) if (typeof literal === "string") texts.push(literal);
			return texts;
		};
		getSemanticLabelIndex = cachedImmutableJsonIndex((graph) => {
			const entries = [];
			for (const node of graph.nodes) {
				const rawTexts = extractNodeLabelTexts(node);
				if (rawTexts.length === 0) continue;
				entries.push({
					match: {
						node_id: node.node_id,
						kind: node.kind,
						trace_seed: {
							kind: "semantic-node",
							node_id: node.node_id
						}
					},
					rawTexts
				});
			}
			return { entries };
		});
		getSemanticLabelCaseCache = (index, caseSensitive) => {
			const slot = caseSensitive ? "sensitive" : "insensitive";
			const existing = index[slot];
			if (existing !== undefined) return existing;
			const normalizedEntries = [];
			const byExact = new Map();
			for (const entry of index.entries) {
				const texts = [];
				const seenTexts = new Set();
				for (const raw of entry.rawTexts) {
					const normalized = normalizeFeatureSeedText(raw, caseSensitive);
					texts.push(normalized);
					if (!seenTexts.has(normalized)) {
						seenTexts.add(normalized);
						appendToMapList(byExact, normalized, entry.match);
					}
				}
				normalizedEntries.push({
					match: entry.match,
					texts
				});
			}
			const built = {
				normalizedEntries,
				byExact
			};
			index[slot] = built;
			return built;
		};
		semanticDiscoveryPage = (graph, offset, limit, total, matches) => ({
			source_graph_id: graph.graph_id,
			source_coverage: graph.coverage.status,
			total,
			offset,
			limit,
			next_offset: offset + matches.length < total ? offset + matches.length : null,
			matches
		});
		discoverSemanticLabels = (input) => {
			const graph = input.semanticGraph;
			const seed = input.seed;
			if (graph === undefined || graph === null || seed.kind !== "string") return undefined;
			const query = normalizeFeatureSeedText(seed.value, seed.case_sensitive);
			const mode = featureSeedMatchMode(seed);
			const { offset, limit } = input.semanticPage ?? {
				offset: 0,
				limit: 64
			};
			const indexed = getSemanticLabelIndex(graph);
			if (indexed !== undefined) {
				const cache = getSemanticLabelCaseCache(indexed, seed.case_sensitive);
				if (mode === "exact") {
					const all = cache.byExact.get(query) ?? [];
					const matches = all.slice(offset, offset + limit);
					return semanticDiscoveryPage(graph, offset, limit, all.length, matches);
				}
				const matches = [];
				let total = 0;
				for (const entry of cache.normalizedEntries) {
					if (!entry.texts.some((value) => value.includes(query))) continue;
					if (total >= offset && matches.length < limit) matches.push(entry.match);
					total += 1;
				}
				return semanticDiscoveryPage(graph, offset, limit, total, matches);
			}
			const matches = [];
			let total = 0;
			for (const node of graph.nodes) {
				if (!nodeMatchesSemanticLabel(node, query, mode, seed.case_sensitive)) continue;
				if (total >= offset && matches.length < limit) matches.push({
					node_id: node.node_id,
					kind: node.kind,
					trace_seed: {
						kind: "semantic-node",
						node_id: node.node_id
					}
				});
				total += 1;
			}
			return semanticDiscoveryPage(graph, offset, limit, total, matches);
		};
		nodeMatchesSemanticLabel = (node, query, mode, caseSensitive) => {
			if (node.label !== null) {
				const normalized = normalizeFeatureSeedText(node.label, caseSensitive);
				if (mode === "exact" ? normalized === query : normalized.includes(query)) return true;
			}
			for (const literal of semanticCallLiteralValues(node)) {
				if (typeof literal !== "string") continue;
				const normalized = normalizeFeatureSeedText(literal, caseSensitive);
				if (mode === "exact" ? normalized === query : normalized.includes(query)) return true;
			}
			return false;
		};
		traceGraph = (input, seedMatches, traversal) => {
			return createJavaScriptApplicationGraph({
				schema: "JavaScriptApplicationGraph",
				root_node_ids: uniqueSorted(seedMatches.map(({ node_id: id }) => id)),
				nodes: traversal.nodes,
				edges: traversal.edges,
				coverage: traceGraphCoverage(input.graph),
				limitations: uniqueSorted([...input.graph.limitations, "Trace edges retain their source authority; graph connectivity does not prove runtime execution or reachability."])
			});
		};
		traceGraphCoverage = (source) => {
			return source.coverage.status === "complete" ? {
				status: "complete",
				truncated: false,
				omitted_count: 0,
				limits: []
			} : source.coverage;
		};
		terminalPaths = (traversal, seeds) => {
			const seedIds = new Set(seeds.map(({ node_id: id }) => id));
			const edgeById = new Map(traversal.edges.map((edge) => [edge.edge_id, edge]));
			return traversal.nodes.filter((node) => isTerminal(node) && (!seedIds.has(node.node_id) || traversal.nodes.length === 1)).map((node) => pathTo(node, traversal.predecessors, edgeById)).filter((path) => path !== null).sort((left, right) => compareUnicodeCodePoints(left.path_id, right.path_id));
		};
		pathTo = (node, predecessors, edgeById) => {
			const nodeIds = [node.node_id];
			const edgeIds = [];
			let current = node.node_id;
			while (predecessors.has(current)) {
				const predecessor = predecessors.get(current);
				if (predecessor === undefined) break;
				nodeIds.push(predecessor.previousNodeId);
				edgeIds.push(predecessor.edgeId);
				current = predecessor.previousNodeId;
			}
			nodeIds.reverse();
			edgeIds.reverse();
			const edges = edgeIds.map((edgeId) => edgeById.get(edgeId)).filter((edge) => edge !== undefined);
			if (edges.length !== edgeIds.length) return null;
			const semantic = {
				start_node_id: nodeIds[0] ?? node.node_id,
				end_node_id: node.node_id,
				end_kind: node.kind,
				node_ids: nodeIds,
				edge_ids: edgeIds,
				authorities: uniqueSorted(edges.map(({ evidence }) => evidence.authority)),
				contains_inference: edges.some(({ evidence }) => evidence.state === "inferred")
			};
			return {
				...semantic,
				path_id: `jatp_${digestCanonicalValue(semantic, "Feature trace")}`
			};
		};
		isTerminal = (node) => [
			"endpoint",
			"storage",
			"url-scheme",
			"native-addon",
			"native-export",
			"unknown"
		].includes(node.kind) || node.kind === "javascript-expression" && node.observations.some((o) => o.properties.step_kind === "terminal");
		factSummary = (nodes, edges) => {
			const summary = {
				observed_facts: 0,
				inferred_facts: 0,
				unknown_facts: 0,
				unavailable_facts: 0
			};
			for (const { observations } of nodes) for (const { evidence } of observations) summary[`${evidence.state}_facts`] += 1;
			for (const { evidence } of edges) summary[`${evidence.state}_facts`] += 1;
			return summary;
		};
		traceCoverageStatus = (graph) => graph.coverage.status === "complete" ? "complete-within-source" : "partial";
		traceLimitations = (graph) => uniqueSorted([
			"A trace reports graph relationships, not proof that code executed or that a feature is reachable in every state.",
			"Static, native, passive-runtime, inferred, and unknown facts retain their original authority in the returned graph.",
			"Native handoffs never open a binary or invoke a provider automatically; snapshot reuse remains provider/profile/target exact.",
			...sourceCoverageLimitations(graph)
		]);
		sourceCoverageLimitations = (graph) => graph.coverage.status === "complete" ? [] : ["The source application graph is incomplete; unmatched seeds and frontiers remain unknown."];
	})))();
}

// dist/domain/javascript/sourceToBundleSignals.js
var RELEVANT_NODE_KINDS, PATH_PROPERTIES, signalWeight, sourceBearingNodes, historicalSourceFiles, buildSourceToBundleCandidateIndex, candidateIdsForSource, candidateHasDigest, scoreSourceToBundleCandidate, fileOccurrenceKey, sourceToBundleCandidateIdentity, projectCurrentOccurrences, projectCurrentNode, candidateSignals, signal, candidateConfidence, matchesPath, addPath, SCHEME_URL, SCHEME_URL_PREFIX, normalizeCurrentPath, uniquePaths, pathSuffixes;
function init_sourceToBundleSignals() {
	return (init_sourceToBundleSignals = __esmMin((() => {
		init_addToMapSet();
		init_canonicalOrdering();
		init_unicodeCodePointOrder();
		init_sourceToBundleComparisonSchemas();
		init_javascriptArtifactFiles();
		init_digests();
		RELEVANT_NODE_KINDS = new Set([
			"artifact",
			"javascript-asset",
			"javascript-module",
			"source-module"
		]);
		PATH_PROPERTIES = [
			"path",
			"source",
			"original_source",
			"module_path",
			"resolved_path",
			"declared_path"
		];
		signalWeight = (kind) => {
			const entry = SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS.find(([signal]) => signal === kind);
			if (entry === undefined) throw new TypeError(`Missing source-to-bundle signal weight: ${kind}`);
			return entry[1];
		};
		sourceBearingNodes = (nodes) => sortByStringKey(nodes.filter(({ kind }) => RELEVANT_NODE_KINDS.has(kind)), "node_id");
		historicalSourceFiles = (graph) => sortByStringKey(graph.entries.filter((entry) => entry.kind === "file" && entry.classifications.includes("source")), "path");
		buildSourceToBundleCandidateIndex = (nodes) => {
			const indexedNodes = projectCurrentOccurrences(nodes);
			const byDigest = new Map();
			const byPathSuffix = new Map();
			const byBasename = new Map();
			for (const [key, projection] of indexedNodes) {
				for (const digest of projection.digests) addToMapSet(byDigest, digest, key);
				for (const path of projection.paths) {
					for (const suffix of path.allowSuffix ? pathSuffixes(path.value) : [path.value]) {
						addToMapSet(byPathSuffix, suffix, key);
						const canonical = suffix.normalize("NFC");
						if (canonical !== suffix) addToMapSet(byPathSuffix, canonical, key);
					}
					addToMapSet(byBasename, posix.basename(path.value), key);
				}
			}
			return {
				nodes: indexedNodes,
				byDigest,
				byPathSuffix,
				byBasename
			};
		};
		candidateIdsForSource = (source, index) => {
			const canonicalPath = source.path.normalize("NFC");
			const groups = [
				source.sha256 === null ? undefined : index.byDigest.get(source.sha256),
				index.byPathSuffix.get(source.path),
				canonicalPath === source.path ? undefined : index.byPathSuffix.get(canonicalPath),
				index.byBasename.get(posix.basename(source.path))
			];
			const seen = new Set();
			const output = [];
			for (const group of groups) {
				if (group === undefined) continue;
				for (const nodeId of [...group].sort(compareUnicodeCodePoints)) {
					if (seen.has(nodeId)) continue;
					seen.add(nodeId);
					output.push(nodeId);
				}
			}
			return output;
		};
		candidateHasDigest = (index, candidate) => (index.nodes.get(sourceToBundleCandidateIdentity(candidate))?.digests.size ?? 0) > 0;
		scoreSourceToBundleCandidate = (source, nodeId, index) => {
			const projection = index.nodes.get(nodeId);
			if (projection === undefined) return null;
			const signals = candidateSignals(source, projection);
			const score = signals.reduce((total, signal) => total + signal.weight, 0);
			if (score < 20) return null;
			return {
				...projection.occurrence === undefined ? {} : {
					current_file_occurrence: projection.occurrence,
					representation_node_ids: [...projection.representations]
				},
				current_node_id: projection.node.node_id,
				current_node_kind: projection.node.kind,
				score,
				confidence: candidateConfidence(signals),
				signals
			};
		};
		fileOccurrenceKey = (occurrence) => compositeKey([
			"file-occurrence",
			occurrence.container_sha256,
			occurrence.path,
			occurrence.sha256
		]);
		sourceToBundleCandidateIdentity = (candidate) => candidate.current_file_occurrence === undefined ? candidate.current_node_id : fileOccurrenceKey(candidate.current_file_occurrence);
		projectCurrentOccurrences = (nodes) => {
			const groups = new Map();
			for (const node of nodes) {
				const occurrences = new Map();
				for (const observation of node.observations) {
					const parsed = javaScriptFileOccurrenceSchema.safeParse(observation.properties.file_occurrence);
					if (!parsed.success) continue;
					const key = fileOccurrenceKey(parsed.data);
					const previous = occurrences.get(key);
					if (previous === undefined) occurrences.set(key, {
						occurrence: parsed.data,
						observations: [observation]
					});
					else previous.observations.push(observation);
				}
				if (occurrences.size === 0) {
					groups.set(node.node_id, projectCurrentNode(node));
					continue;
				}
				for (const [key, group] of occurrences) groups.set(key, projectCurrentNode(node, group, groups.get(key)));
			}
			return groups;
		};
		projectCurrentNode = (node, group, previous) => {
			const digests = new Set();
			if (group !== undefined) digests.add(group.occurrence.sha256);
			const paths = [];
			if (node.identity.strategy === "content-digest") digests.add(node.identity.sha256);
			if (node.identity.strategy === "source-map-original") {
				if (node.identity.source_sha256 !== null) digests.add(node.identity.source_sha256);
			}
			if (node.identity.strategy === "canonical-path") addPath(paths, "canonical-path", node.identity.path, "artifact");
			for (const observation of group?.observations ?? node.observations) {
				if (node.identity.strategy === "source-map-original") {
					const resolution = observation.source_map_reference?.resolution;
					if (resolution !== undefined && resolution.kind !== "unresolved") paths.push({
						kind: "source-map-original",
						value: resolution.path,
						allowSuffix: resolution.kind === "suffix"
					});
				} else {
					const { properties } = observation;
					const sourceDigest = properties.source_sha256;
					if (typeof sourceDigest === "string" && isDigest(sourceDigest)) digests.add(sourceDigest);
					for (const key of PATH_PROPERTIES) {
						if (key === "declared_path" && typeof properties.resolved_path === "string") continue;
						const value = properties[key];
						if (typeof value !== "string") continue;
						const artifactPath = key === "resolved_path" || (key === "path" || key === "module_path") && !SCHEME_URL.test(value);
						addPath(paths, "observation-path", value, artifactPath ? "artifact" : "reference");
					}
				}
			}
			if (previous !== undefined) for (const digest of previous.digests) digests.add(digest);
			return {
				node: previous?.node ?? node,
				representations: previous === undefined ? [node.node_id] : uniqueSorted([...previous.representations, node.node_id]),
				digests,
				paths: uniquePaths(previous === undefined ? paths : [...paths, ...previous.paths]),
				...group === undefined ? {} : { occurrence: group.occurrence }
			};
		};
		candidateSignals = (source, current) => {
			const signals = [];
			const addPathSignal = (kind, sourceValue, matches) => {
				const values = [];
				for (const path of current.paths) if (matches(path)) values.push(path.value);
				if (values.length > 0) signals.push(signal(kind, sourceValue, values));
			};
			if (source.sha256 !== null && current.digests.has(source.sha256)) signals.push(signal("exact-source-digest", source.sha256, [source.sha256]));
			addPathSignal("source-map-original-path", source.path, ({ kind, value, allowSuffix }) => kind === "source-map-original" && matchesPath(value, source.path, allowSuffix));
			const canonicalSource = source.path.normalize("NFC");
			addPathSignal("unicode-equivalent-path", source.path, ({ value, allowSuffix }) => !matchesPath(value, source.path, allowSuffix) && matchesPath(value.normalize("NFC"), canonicalSource, allowSuffix));
			addPathSignal("current-path-exact", source.path, ({ kind, value }) => kind !== "source-map-original" && value === source.path);
			addPathSignal("current-path-suffix", source.path, ({ kind, value, allowSuffix }) => kind !== "source-map-original" && allowSuffix && value !== source.path && value.endsWith(`/${source.path}`));
			const basename = posix.basename(source.path);
			addPathSignal("basename-match", basename, ({ value }) => posix.basename(value) === basename);
			const extension = posix.extname(source.path).toLowerCase();
			if (extension !== "") addPathSignal("language-extension", extension, ({ value }) => posix.extname(value).toLowerCase() === extension);
			return signals;
		};
		signal = (kind, sourceValue, currentValues) => ({
			kind,
			weight: signalWeight(kind),
			source_value: sourceValue,
			current_values: uniqueSorted(currentValues)
		});
		candidateConfidence = (signals) => {
			const kinds = new Set(signals.map(({ kind }) => kind));
			if (kinds.has("exact-source-digest")) return "exact";
			if (kinds.has("source-map-original-path") || kinds.has("current-path-exact")) return "high";
			return kinds.has("current-path-suffix") ? "medium" : "low";
		};
		matchesPath = (value, source, allowSuffix) => value === source || allowSuffix && value.endsWith(`/${source}`);
		addPath = (paths, kind, raw, format) => {
			const value = normalizeCurrentPath(raw, format);
			if (value !== null) paths.push({
				kind,
				value,
				allowSuffix: true
			});
		};
		SCHEME_URL = /^[a-z][a-z0-9+.-]*:\/\//iu;
		SCHEME_URL_PREFIX = /^[a-z][a-z0-9+.-]*:\/\/+/iu;
		normalizeCurrentPath = (raw, format) => {
			const withoutQuery = format === "reference" && SCHEME_URL.test(raw) ? raw.split(/[?#]/u, 1)[0] ?? "" : raw;
			const portable = format === "artifact" ? withoutQuery : withoutQuery.replace(SCHEME_URL_PREFIX, "").replaceAll("\\", "/");
			const parts = [];
			for (const part of portable.split("/")) {
				if (part === "" || part === ".") continue;
				if (part === "..") {
					if (parts.length === 0) return null;
					parts.pop();
				} else parts.push(part);
			}
			if (parts.length === 0) return null;
			return parts.join("/");
		};
		uniquePaths = (paths) => [...new Map(paths.map((path) => [compositeKey([
			path.kind,
			path.value,
			String(path.allowSuffix)
		]), path])).values()].sort((left, right) => compareUnicodeCodePoints(compositeKey([left.kind, left.value]), compositeKey([right.kind, right.value])));
		pathSuffixes = (path) => {
			const parts = path.split("/");
			return parts.map((_, index) => parts.slice(index).join("/"));
		};
	})))();
}

// dist/domain/javascript/sourceToBundleComparison.js
var compareSourceToBundle, projectComparison, compareMappings, comparisonCoverage, scoringModel, classifyMapping, markMergedMappings, mappingId, comparisonSummary, coverageStatus, comparisonLimitations, hasSignal, compareCandidates;
function init_sourceToBundleComparison() {
	return (init_sourceToBundleComparison = __esmMin((() => {
		init_appendToMapList();
		init_canonicalOrdering();
		init_unicodeCodePointOrder();
		init_comparisonSemantics();
		init_coverage();
		init_canonicalDigest();
		init_javascriptApplicationEvidenceSchemas();
		init_sourceToBundleComparisonSchemas();
		init_sourceToBundleSignals();
		compareSourceToBundle = (input) => {
			const projection = projectComparison(input);
			const mappings = compareMappings(input, projection);
			const mappedCurrentIds = new Set();
			for (const { current_node_ids: nodeIds, candidates } of mappings.items) {
				for (const id of nodeIds) mappedCurrentIds.add(id);
				const selected = new Set(nodeIds);
				for (const candidate of candidates) {
					if (candidate.representation_node_ids === undefined || !selected.has(candidate.current_node_id)) continue;
					for (const id of candidate.representation_node_ids) mappedCurrentIds.add(id);
				}
			}
			const unmappedCurrentNodeIds = projection.currentNodes.map(({ node_id: nodeId }) => nodeId).filter((nodeId) => !mappedCurrentIds.has(nodeId));
			const semanticResult = {
				reference: {
					root_sha256: input.reference.root_sha256,
					inventory_state: input.reference.inventory_state
				},
				application: {
					evidence_id: input.application.evidenceId,
					graph_id: input.application.graph.graph_id,
					root_artifact_sha256: input.application.rootArtifactSha256
				},
				scoring: scoringModel(),
				summary: comparisonSummary(mappings.items),
				items: mappings.items,
				unmapped_current_node_ids: unmappedCurrentNodeIds,
				coverage: comparisonCoverage(projection, mappings, input),
				evidence_links: [input.application.evidenceId],
				limitations: comparisonLimitations(input)
			};
			return sourceToBundleComparisonResultSchema.parse({
				...semanticResult,
				comparison_id: `stbc_${digestCanonicalValue(semanticResult, "Source-to-bundle comparison")}`
			});
		};
		projectComparison = (input) => {
			const sources = historicalSourceFiles(input.reference);
			const currentNodes = sourceBearingNodes(input.application.graph.nodes);
			const index = buildSourceToBundleCandidateIndex(currentNodes);
			return {
				sources,
				currentNodes,
				index,
				absenceComplete: input.reference.inventory_state === "complete" && absenceClaimable(input.application.graph.coverage)
			};
		};
		compareMappings = (input, projection) => {
			let candidateEvaluations = 0;
			const provisionalItems = [];
			for (const source of projection.sources) {
				const candidateIds = candidateIdsForSource(source, projection.index);
				candidateEvaluations += candidateIds.length;
				const scored = candidateIds.map((nodeId) => scoreSourceToBundleCandidate(source, nodeId, projection.index)).filter((candidate) => candidate !== null).sort(compareCandidates);
				const classification = classifyMapping(scored, projection.absenceComplete, (candidate) => source.sha256 !== null && candidateHasDigest(projection.index, candidate));
				const semantic = {
					source_path: source.path,
					source_sha256: source.sha256,
					source_language: source.language,
					status: classification.status,
					confidence: classification.confidence,
					current_node_ids: classification.currentNodeIds,
					candidates: scored,
					limitations: uniqueSorted([...source.limitations, classification.limitation])
				};
				provisionalItems.push({
					mapping_id: mappingId(input, semantic),
					...semantic
				});
			}
			return {
				items: markMergedMappings(input, provisionalItems),
				candidateEvaluations
			};
		};
		comparisonCoverage = (projection, mappings, input) => ({
			status: coverageStatus(input),
			reference_inventory_state: input.reference.inventory_state,
			application_graph_status: input.application.graph.coverage.status,
			retained_source_files: projection.sources.length,
			retained_application_nodes: projection.currentNodes.length,
			candidate_evaluations: mappings.candidateEvaluations
		});
		scoringModel = () => ({
			algorithm: "rea-source-to-bundle-signals",
			minimum_candidate_score: 20,
			weights: SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS.map(([signal, weight]) => ({
				signal,
				weight
			}))
		});
		classifyMapping = (candidates, absenceComplete, digestComparable) => {
			const exact = candidates.filter((candidate) => hasSignal(candidate, "exact-source-digest"));
			if (exact.length === 1) return {
				status: "unchanged",
				confidence: "exact",
				currentNodeIds: [exact[0]?.current_node_id ?? ""].filter(Boolean),
				limitation: "Exact byte identity does not establish equivalent load context or runtime behavior."
			};
			if (exact.length > 1) return {
				status: "duplicated",
				confidence: "exact",
				currentNodeIds: uniqueSorted(exact.map(({ current_node_id: nodeId }) => nodeId)),
				limitation: "The same historical source digest occurs in multiple current source occurrences."
			};
			const pathCandidates = candidates.filter((candidate) => candidate.signals.some(({ kind }) => [
				"source-map-original-path",
				"current-path-exact",
				"current-path-suffix"
			].includes(kind)));
			const topScore = pathCandidates[0]?.score;
			const topPathCandidates = topScore === undefined ? [] : pathCandidates.filter(({ score }) => score === topScore);
			if (topPathCandidates.length === 1) {
				const candidate = topPathCandidates[0];
				if (candidate !== undefined && digestComparable(candidate)) return {
					status: "modified",
					confidence: candidate.confidence === "high" ? "high" : "medium",
					currentNodeIds: [candidate.current_node_id],
					limitation: "Location evidence links the source to the current node, but their source digests differ."
				};
				return {
					status: "unknown",
					confidence: "unknown",
					currentNodeIds: candidate === undefined ? [] : [candidate.current_node_id],
					limitation: "Location evidence links the source to the current node, but comparable source digests are unavailable."
				};
			}
			if (topPathCandidates.length > 1) return {
				status: "split",
				confidence: "medium",
				currentNodeIds: uniqueSorted(topPathCandidates.map(({ current_node_id: nodeId }) => nodeId)),
				limitation: "Multiple equally scored current source occurrences retain the historical source path; this is a static split inference, not runtime proof."
			};
			if (candidates.length > 0) return {
				status: "unknown",
				confidence: "unknown",
				currentNodeIds: [],
				limitation: candidates.some((candidate) => hasSignal(candidate, "unicode-equivalent-path")) ? "Unicode-equivalent paths are inferred candidates only; filesystem paths with distinct Unicode spellings may identify different files, so no mapping was forced." : "Only weak basename or extension signals were available; no mapping was forced."
			};
			return absenceComplete ? {
				status: "removed",
				confidence: "high",
				currentNodeIds: [],
				limitation: "No retained current node matched exact digest or path signals within complete static inventories."
			} : {
				status: "unknown",
				confidence: "unknown",
				currentNodeIds: [],
				limitation: "No candidate was observed, but incomplete input or graph coverage prevents a removal claim."
			};
		};
		markMergedMappings = (input, items) => {
			const sourcesByNode = new Map();
			for (const item of items) {
				if (item.status !== "unchanged" || item.current_node_ids.length !== 1) continue;
				const nodeId = item.current_node_ids[0];
				const candidate = item.candidates.find((candidate) => candidate.current_node_id === nodeId);
				if (candidate === undefined) continue;
				const key = sourceToBundleCandidateIdentity(candidate);
				appendToMapList(sourcesByNode, key, item.source_path);
			}
			const mergedSources = new Set([...sourcesByNode.values()].filter((group) => group.length > 1).flat());
			return items.map((item) => {
				if (!mergedSources.has(item.source_path)) return item;
				const { mapping_id: previousMappingId, ...base } = item;
				void previousMappingId;
				const semantic = {
					...base,
					status: "merged",
					confidence: "exact",
					limitations: uniqueSorted([...item.limitations, "Multiple historical source paths have exact digest identity with the same current source occurrence."])
				};
				return {
					...semantic,
					mapping_id: mappingId(input, semantic)
				};
			});
		};
		mappingId = (input, item) => `stbc_item_${digestCanonicalValue({
			reference_root_sha256: input.reference.root_sha256,
			application_graph_id: input.application.graph.graph_id,
			...item
		}, "Source-to-bundle comparison")}`;
		comparisonSummary = (items) => {
			const summary = {
				unchanged: 0,
				modified: 0,
				removed: 0,
				split: 0,
				merged: 0,
				duplicated: 0,
				unknown: 0
			};
			for (const { status } of items) summary[status] += 1;
			return summary;
		};
		coverageStatus = (input) => {
			const graph = applicationCoverageKnowledge(input.application.graph.coverage.status);
			const status = joinCoverageStatus([input.reference.inventory_state, graph]);
			return status === "complete" ? "complete-within-inputs" : status;
		};
		comparisonLimitations = (input) => uniqueSorted([
			"Static digest and location signals do not establish runtime behavior, semantic equivalence, or absence of dynamically generated modules.",
			...input.reference.limitations,
			...input.application.graph.limitations,
			...input.reference.inventory_state === "complete" ? [] : [`Historical source inventory is ${input.reference.inventory_state}; unmatched files remain unknown.`],
			...input.application.graph.coverage.status === "complete" ? [] : [`Application graph coverage is ${input.application.graph.coverage.status}; unmatched files remain unknown.`]
		]);
		hasSignal = (candidate, kind) => candidate.signals.some((signal) => signal.kind === kind);
		compareCandidates = (left, right) => right.score - left.score || compareUnicodeCodePoints(sourceToBundleCandidateIdentity(left), sourceToBundleCandidateIdentity(right));
	})))();
}

// dist/application/javascript/JavaScriptApplicationWorkflowService.js
var comparisonSource, parseApplicationGraphPair, traceApplicationFeatureEvidence, compareApplicationVersionsEvidence, executeSourceToBundleComparison, compareSourceToBundleEvidence, compareJavaScriptExportShapesEvidence;
function init_JavaScriptApplicationWorkflowService() {
	return (init_JavaScriptApplicationWorkflowService = __esmMin((() => {
		init_EvidenceInputResolver();
		init_applicationWorkflowInputContracts();
		init_inputIssueProjection();
		init_javascriptApplicationVersionComparison();
		init_javascriptApplicationVersionComparisonSchemas();
		init_javascriptExportShapeComparison();
		init_javascriptExportShapeComparisonSchemas();
		init_javascriptFeatureTrace();
		init_javascriptFeatureTraceSchemas();
		init_result();
		init_sourceToBundleComparison();
		init_JavaScriptApplicationEvidenceGraph();
		init_JavaScriptApplicationWorkflowEvidence();
		comparisonSource = ({ evidence, rootArtifactSha256, graph }) => ({
			evidenceId: evidence.evidence_id,
			rootArtifactSha256,
			graph
		});
		parseApplicationGraphPair = (operation, input) => {
			const left = readApplicationGraph(operation, input.left, "left");
			if (!left.ok) return left;
			const right = readApplicationGraph(operation, input.right, "right");
			if (!right.ok) return right;
			return ok({
				left: left.value,
				right: right.value
			});
		};
		traceApplicationFeatureEvidence = (rawInput, lookup, options = {}) => {
			const operation = "trace_application_feature";
			const request = resolveEvidenceRequest(operation, rawInput, traceApplicationFeatureRequestSchema, lookup, {
				...options,
				completeProducers: applicationGraphSummaryProducers
			});
			if (!request.ok) return request;
			const input = request.value.input;
			const sourceResult = readApplicationGraph(operation, input.application);
			if (!sourceResult.ok) return sourceResult;
			const nativeResult = parseNativeApplicationEvidence(input.native_observations, ["native_observations"]);
			if (!nativeResult.ok) return err(applicationGraphEvidenceInputError(operation, nativeResult.error));
			const source = sourceResult.value;
			const nativeEvidence = nativeResult.value;
			const identities = applicationTraceIdentitiesSchema.safeParse({ native_observations: nativeEvidence });
			if (!identities.success) return err(analysisInputErrorFromIssues(operation, identities.error.issues, input));
			const result = traceApplicationFeature({
				sourceEvidenceId: source.evidence.evidence_id,
				graph: source.graph,
				semanticGraph: source.semanticGraph,
				...input.semantic_page === undefined ? {} : { semanticPage: input.semantic_page },
				nativeEvidence,
				seed: input.seed,
				direction: input.direction
			});
			const evidence = createApplicationFeatureTraceEvidence(applicationGraphSubjectTarget(source), {
				application_evidence_id: source.evidence.evidence_id,
				native_evidence_ids: nativeEvidence.map(({ evidence_id: id }) => id),
				seed: input.seed,
				direction: input.direction,
				...input.semantic_page === undefined ? {} : { semantic_page: input.semantic_page }
			}, result);
			return ok({
				evidence,
				result,
				sources: [source.evidence, ...nativeEvidence]
			});
		};
		compareApplicationVersionsEvidence = (rawInput, lookup, options = {}) => {
			const operation = "compare_application_versions";
			const request = resolveEvidenceRequest(operation, rawInput, compareApplicationVersionsRequestSchema, lookup, {
				...options,
				completeProducers: applicationGraphSummaryProducers
			});
			if (!request.ok) return request;
			const input = request.value.input;
			const pair = parseApplicationGraphPair(operation, input);
			if (!pair.ok) return pair;
			const { left, right } = pair.value;
			const leftNativeResult = parseNativeApplicationEvidence(input.left_native_observations, ["left_native_observations"]);
			if (!leftNativeResult.ok) return err(applicationGraphEvidenceInputError(operation, leftNativeResult.error));
			const rightNativeResult = parseNativeApplicationEvidence(input.right_native_observations, ["right_native_observations"]);
			if (!rightNativeResult.ok) return err(applicationGraphEvidenceInputError(operation, rightNativeResult.error));
			const leftNative = leftNativeResult.value;
			const rightNative = rightNativeResult.value;
			const identities = applicationVersionIdentitiesSchema.safeParse({
				left: left.evidence,
				right: right.evidence,
				left_native_observations: leftNative,
				right_native_observations: rightNative
			});
			if (!identities.success) return err(analysisInputErrorFromIssues(operation, identities.error.issues, input));
			const result = compareJavaScriptApplicationVersions({
				left: comparisonSource(left),
				right: comparisonSource(right),
				leftNativeEvidence: leftNative,
				rightNativeEvidence: rightNative
			});
			const evidence = createApplicationVersionComparisonEvidence({
				left_evidence_id: left.evidence.evidence_id,
				right_evidence_id: right.evidence.evidence_id,
				left_native_evidence_ids: leftNative.map(({ evidence_id: id }) => id),
				right_native_evidence_ids: rightNative.map(({ evidence_id: id }) => id)
			}, result);
			return ok({
				evidence,
				result,
				sources: [
					left.evidence,
					right.evidence,
					...leftNative,
					...rightNative
				]
			});
		};
		executeSourceToBundleComparison = async (rawInput, lookup, resources, options = {}) => {
			const selected = resolveEvidenceRequest("compare_source_to_bundle", rawInput, compareSourceToBundleRequestSchema, lookup, {
				...options,
				completeProducers: applicationGraphSummaryProducers
			});
			if (!selected.ok) return selected;
			const { resolveSourceToBundleReference } = await import("./application__javascript__SourceToBundleReference-CEJcFNw-.js");
			const reference = await resolveSourceToBundleReference(selected.value.input.reference, options.signal, resources, options.requestedReferencePath);
			return reference.ok ? compareSourceToBundleEvidence({
				...reference.value,
				application: selected.value.input.application
			}) : reference;
		};
		compareSourceToBundleEvidence = (input) => {
			const operation = "compare_source_to_bundle";
			const applicationResult = readApplicationGraph(operation, input.application);
			if (!applicationResult.ok) return applicationResult;
			const application = applicationResult.value;
			const result = compareSourceToBundle({
				reference: input.reference,
				application: comparisonSource(application)
			});
			const evidence = createSourceToBundleComparisonEvidence({
				reference_root_sha256: input.reference.root_sha256,
				application_evidence_id: application.evidence.evidence_id,
				...input.reference_source === undefined ? {} : { reference_source: input.reference_source }
			}, result);
			return ok({
				evidence,
				result,
				sources: [application.evidence]
			});
		};
		compareJavaScriptExportShapesEvidence = (rawInput, lookup, options = {}) => {
			const operation = "compare_javascript_export_shapes";
			const request = resolveEvidenceRequest(operation, rawInput, compareJavaScriptExportShapesRequestSchema, lookup, {
				...options,
				completeProducers: applicationGraphSummaryProducers
			});
			if (!request.ok) return request;
			const input = request.value.input;
			const pair = parseApplicationGraphPair(operation, input);
			if (!pair.ok) return pair;
			const { left, right } = pair.value;
			const identities = javaScriptExportShapeIdentitiesSchema.safeParse({
				left: left.evidence,
				right: right.evidence
			});
			if (!identities.success) return err(analysisInputErrorFromIssues(operation, identities.error.issues, input));
			const result = compareJavaScriptExportShapes({
				left: {
					evidenceId: left.evidence.evidence_id,
					graph: left.graph,
					modulePath: input.left_module_path,
					exportName: input.left_export_name
				},
				right: {
					evidenceId: right.evidence.evidence_id,
					graph: right.graph,
					modulePath: input.right_module_path,
					exportName: input.right_export_name
				}
			});
			const evidence = createJavaScriptExportShapeComparisonEvidence({
				left_evidence_id: left.evidence.evidence_id,
				right_evidence_id: right.evidence.evidence_id,
				left_module_path: input.left_module_path,
				left_export_name: input.left_export_name,
				right_module_path: input.right_module_path,
				right_export_name: input.right_export_name
			}, result);
			return ok({
				evidence,
				result,
				sources: [left.evidence, right.evidence]
			});
		};
	})))();
}

init_JavaScriptApplicationWorkflowService();
export { compareApplicationVersionsEvidence, compareJavaScriptExportShapesEvidence, executeSourceToBundleComparison, traceApplicationFeatureEvidence };