import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { compareUnicodeCodePoints, compositeKey, init_isRecord, init_schemaAnnotations, init_unicodeCodePointOrder, isRecord, presentCompleteObservation, presentRootDiscriminator } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, digestCanonicalValue, groupByNonNullKey, init_appendToMapList, init_canonicalDigest } from "./peSectionHeader-DEa34S86.js";
import { consumeCount, countValues, incrementCount, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";
import { comparisonStatusForRows, init_comparisonStatus } from "./evidenceBundle-0vaflmkc.js";
import { declareEvidenceReferenceAlternative, init_evidenceInputContract } from "./evidenceInputContract-Bx9no1H1.js";
import { init_evidenceReference, retainedEvidenceReferenceSchema } from "./evidenceReference-BbGmuxi6.js";
import { browserEvidenceEffects, evidenceEffects, init_toolEffects, toolContractMetadata, toolEffects } from "./toolEffects-DgJN0Jho.js";
import { evidenceResultOf, init_toolOutputSchemaPrimitives } from "./toolOutputSchemaPrimitives-koa-iVTT.js";
import { browserTargetListSchema, init_browserObservationSchemas, webPageInspectionSchema } from "./browserObservationSchemas-Cm0jo8KF.js";
import { emptyArraySchema, init_emptyArraySchema } from "./emptyArraySchema-Cmwd0lFK.js";
import { init_browserObservation, inspectWebPageShapeSchema, listBrowserTargetsInputSchema, refineInspectWebPageInput } from "./browserObservation-p9g0eDoR.js";
import { analyzeWebBundleInputSchema, init_webBundleAnalysis, webBundleAnalysisSchema } from "./webBundleAnalysis-xZ45bIbx.js";
import { init_javascriptRoutesSummarySchema, init_javascriptRoutesView, javaScriptRoutesCompleteDeliveryShape, javaScriptRoutesViewResultSchema, webRoutesSummaryDeliveryShape } from "./javascriptRoutesSummarySchema-CSp40qEu.js";
import { analysisDetailSchema, init_analysisDetail } from "./analysisDetail-BSHvU2Jw.js";
import { captureWebScreenshotInputSchema, compareWebScreenshotsInputSchema, init_webScreenshot, webScreenshotDiffSchema, webScreenshotSchema } from "./webScreenshot-D1PeO-t1.js";
import { discoverWebMcpToolsInputSchema, init_browserSession, init_webInventory, init_webMcpDiscovery, observeWebSessionInputSchema, webMcpDiscoverySchema, webObservationSessionSchema, webResourceComparisonIdentity } from "./webInventory-BKeegyvu.js";
import { DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS, browserScenarioCaptureSchema, init_browserScenarioCapture, init_browserScenarioCaptureLimits, retainedBrowserScenarioCaptureSchema } from "./browserScenarioCapture-DjzW03KB.js";
import { indexBrowserScenarioTransactions, init_browserScenarioTransactions } from "./browserScenarioTransactions-CHDwRwrt.js";
import { init_webBundleSummarySchemas, init_webPageSummarySchemas, webBundlePageViewResultSchema, webBundleSummaryViewResultSchema, webPagePageViewResultSchema, webPageSummaryViewResultSchema } from "./webPageSummarySchemas-DCLTN_bN.js";

// dist/domain/browserScenarioDiffValues.js
var browserScenarioArtifactKindSchema, normalizableArtifactKindSchema, normalizationRuleSchema, normalizationInputSchema, compareBrowserScenariosInputSchema, evidenceStateSchema, artifactDiffSchema, alignmentFailureSchema, BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES, builtInNormalizationSchema, browserScenarioDiffSchema;
function init_browserScenarioDiffValues() {
	return (init_browserScenarioDiffValues = __esmMin((() => {
		init_browserScenarioCapture();
		init_schemaAnnotations();
		browserScenarioArtifactKindSchema = z.enum([
			"action_state",
			"screenshot",
			"dom",
			"accessibility",
			"url",
			"history",
			"storage",
			"events"
		]);
		normalizableArtifactKindSchema = z.enum([
			"action_state",
			"dom",
			"accessibility",
			"url",
			"history",
			"storage",
			"events"
		]);
		normalizationRuleSchema = z.strictObject({
			rule_id: z.string().trim().min(1).describe("Stable rule identity; rules execute in rule_id order."),
			artifacts: z.array(normalizableArtifactKindSchema).min(1).describe("Artifact families whose durable string fields use this rule."),
			match: z.string().min(1).describe("Exact public literal to replace; regular expressions are not used."),
			replacement: z.string().describe("Recorded replacement text used in normalized comparison.")
		});
		normalizationInputSchema = z.strictObject({ rules: z.array(normalizationRuleSchema).default([]) }).superRefine((normalization, context) => {
			const ruleIds = new Set();
			for (const [index, rule] of normalization.rules.entries()) {
				if (ruleIds.has(rule.rule_id)) context.addIssue({
					code: "custom",
					path: [
						"rules",
						index,
						"rule_id"
					],
					message: "Normalization rule IDs must be unique"
				});
				ruleIds.add(rule.rule_id);
				if (new Set(rule.artifacts).size !== rule.artifacts.length) context.addIssue({
					code: "custom",
					path: [
						"rules",
						index,
						"artifacts"
					],
					message: "Normalization rule artifact kinds must be unique"
				});
			}
		});
		compareBrowserScenariosInputSchema = z.strictObject({
			before_scenario: presentCompleteObservation(retainedBrowserScenarioCaptureSchema.describe("Earlier complete normalized_result from capture_browser_scenario.")),
			after_scenario: presentCompleteObservation(retainedBrowserScenarioCaptureSchema.describe("Later complete normalized_result from capture_browser_scenario.")),
			normalization: normalizationInputSchema.default({ rules: [] }).describe("Exact-literal rules committed in the comparison result.")
		});
		evidenceStateSchema = z.enum([
			"captured",
			"not_requested",
			"missing",
			"truncated"
		]);
		artifactDiffSchema = z.strictObject({
			artifact: browserScenarioArtifactKindSchema,
			status: z.enum(["changed", "unknown"]),
			before_state: evidenceStateSchema,
			after_state: evidenceStateSchema,
			before_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			after_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			reason: z.string().min(1).nullable()
		});
		alignmentFailureSchema = z.strictObject({
			code: z.enum([
				"duplicate_before_step_id",
				"duplicate_after_step_id",
				"missing_before_step",
				"missing_after_step",
				"action_mismatch",
				"capture_context_mismatch"
			]),
			step_id: z.string().min(1).nullable(),
			reason: z.string().min(1)
		});
		BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES = [
			"ignore_step_elapsed_ms",
			"ignore_event_sequence",
			"ignore_event_step_index",
			"compare_screenshot_content_digest",
			"compare_normalized_text_content",
			"compare_storage_entries_as_unordered_collection",
			"ignore_capture_local_network_transaction_ids",
			"ignore_network_request_timing",
			"attribute_network_transactions_to_request_step",
			"compare_network_transactions_as_unordered_collection",
			"preserve_redirect_transaction_ancestry"
		];
		builtInNormalizationSchema = z.enum(BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES);
		browserScenarioDiffSchema = z.strictObject({
			comparison_kind: z.literal("browser_scenario"),
			overall_status: z.enum([
				"changed",
				"unchanged",
				"unknown"
			]),
			normalization: z.strictObject({
				built_in_rules: z.array(builtInNormalizationSchema).length(BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES.length),
				rules: z.array(normalizationRuleSchema),
				sha256: z.string().regex(/^[a-f0-9]{64}$/u)
			}),
			alignment: z.strictObject({
				status: z.enum([
					"aligned",
					"partial",
					"failed"
				]),
				aligned_steps: z.int().min(0),
				before_only: z.array(z.string().min(1)),
				after_only: z.array(z.string().min(1)),
				failures: z.array(alignmentFailureSchema)
			}),
			steps: z.array(z.strictObject({
				step_id: z.string().min(1),
				before_step_index: z.int().min(0),
				after_step_index: z.int().min(0),
				before_action: z.string().min(1),
				after_action: z.string().min(1),
				status: z.enum([
					"changed",
					"unchanged",
					"unknown"
				]),
				artifact_diffs: z.array(artifactDiffSchema)
			})),
			artifact_diffs: z.strictObject({ total: z.int().min(0) }),
			limitations: z.array(z.string().min(1))
		});
	})))();
}

// dist/domain/browserScenarioNormalization.js
var commitBrowserScenarioNormalization, digestNormalizedScenarioValue, normalizeScenarioValue, compareStorageEntries, compareStorageField;
function init_browserScenarioNormalization() {
	return (init_browserScenarioNormalization = __esmMin((() => {
		init_canonicalDigest();
		init_unicodeCodePointOrder();
		init_browserScenarioDiffValues();
		init_isRecord();
		commitBrowserScenarioNormalization = (input) => {
			const rules = [...input.rules].map((rule) => ({
				...rule,
				artifacts: [...rule.artifacts].sort()
			})).sort((left, right) => left.rule_id < right.rule_id ? -1 : left.rule_id > right.rule_id ? 1 : 0);
			const commitment = {
				built_in_rules: [...BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES],
				rules
			};
			return {
				...commitment,
				sha256: digestCanonicalValue(commitment, "Browser scenario")
			};
		};
		digestNormalizedScenarioValue = (value, artifact, rules) => digestCanonicalValue(normalizeScenarioValue(value, artifact, rules), "Browser scenario");
		normalizeScenarioValue = (value, artifact, rules) => {
			if (artifact === "screenshot") return value;
			if (typeof value === "string") return rules.filter(({ artifacts }) => artifacts.includes(artifact)).reduce((normalized, rule) => normalized.split(rule.match).join(rule.replacement), value);
			if (Array.isArray(value)) {
				const normalized = value.map((item) => normalizeScenarioValue(item, artifact, rules));
				return artifact === "storage" ? normalized.sort(compareStorageEntries) : normalized;
			}
			if (typeof value !== "object" || value === null) return value;
			return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizeScenarioValue(item, artifact, rules)]));
		};
		compareStorageEntries = (left, right) => {
			if (!isRecord(left) || !isRecord(right)) return compareUnicodeCodePoints(digestCanonicalValue(left, "Browser scenario"), digestCanonicalValue(right, "Browser scenario"));
			const fields = Object.hasOwn(left, "domain") || Object.hasOwn(right, "domain") ? [
				"domain",
				"http_only",
				"name",
				"path",
				"same_site",
				"secure",
				"value_sha256",
				"value_state"
			] : [
				"name",
				"value_sha256",
				"value_state"
			];
			for (const field of fields) {
				const compared = compareStorageField(left[field], right[field]);
				if (compared !== 0) return compared;
			}
			return 0;
		};
		compareStorageField = (left, right) => {
			if (left === right) return 0;
			if (left === null) return -1;
			if (right === null) return 1;
			if (typeof left === "string" && typeof right === "string") return compareUnicodeCodePoints(left, right);
			if (typeof left === "boolean" && typeof right === "boolean") return left ? 1 : -1;
			return compareUnicodeCodePoints(String(left), String(right));
		};
	})))();
}

// dist/domain/browserScenarioNetworkComparison.js
var ScenarioNetworkFingerprintError, scenarioNetworkTransactionSchema, scenarioNetworkTransactions, SCENARIO_NETWORK_COVERAGE_GUIDANCE, scenarioNetworkCoverageReason, withoutRequestTiming, fingerprintScenarioNetworkTransactions;
function init_browserScenarioNetworkComparison() {
	return (init_browserScenarioNetworkComparison = __esmMin((() => {
		init_canonicalDigest();
		init_browserScenarioNormalization();
		init_browserScenarioTransactions();
		ScenarioNetworkFingerprintError = class extends Error {
			_tag = "ScenarioNetworkFingerprintError";
			code = "missing_fingerprint";
			constructor() {
				super("missing_fingerprint");
				this.name = "ScenarioNetworkFingerprintError";
			}
		};
		scenarioNetworkTransactionSchema = z.strictObject({
			events: z.array(z.unknown()),
			predecessor: z.int().min(-2),
			step_index: z.int().min(0)
		});
		scenarioNetworkTransactions = (capture) => {
			const { requestCounts } = indexBrowserScenarioTransactions(capture.events.items);
			const sourceSteps = new Map(capture.events.items.map((event) => [event.sequence, event.step_index]));
			const requests = new Map(capture.events.items.flatMap((event) => event.kind === "request" && requestCounts.get(event.transaction_id) === 1 ? [[event.transaction_id, event]] : []));
			const grouped = new Map();
			for (const { sequence: _sequence, step_index: step, ...event } of capture.events.items) {
				if (!("transaction_id" in event)) continue;
				const id = event.transaction_id;
				const request = requests.get(id);
				const receiptStep = event.kind === "network-content" ? sourceSteps.get(event.source_event_sequence) : step;
				const requestStep = request?.step_index ?? receiptStep;
				let evidence;
				let predecessor;
				let predecessorState;
				if (event.kind === "network-content") {
					const { transaction_id: _id, source_event_sequence: _source, ...content } = event;
					evidence = content;
					predecessor = request?.redirected_from_transaction_id ?? null;
					predecessorState = request?.redirected_from_transaction_state;
				} else {
					const { transaction_id: _id, redirected_from_transaction_id: parent, redirected_from_transaction_state: _state, ...network } = event;
					evidence = withoutRequestTiming(network);
					predecessor = request === undefined ? parent : request.redirected_from_transaction_id;
					predecessorState = request === undefined ? event.redirected_from_transaction_state : request.redirected_from_transaction_state;
				}
				const previous = grouped.get(id);
				if (previous === undefined) grouped.set(id, {
					events: [evidence],
					predecessor,
					predecessorState,
					predecessorConflict: event.kind !== "network-content" && request !== undefined && (event.redirected_from_transaction_id !== null && event.redirected_from_transaction_id !== request.redirected_from_transaction_id || event.redirected_from_transaction_state === "root" && request.redirected_from_transaction_id !== null),
					stepIndex: requestStep ?? step
				});
				else {
					previous.events.push(evidence);
					if (event.kind !== "network-content") {
						const parent = event.redirected_from_transaction_id;
						const state = event.redirected_from_transaction_state;
						const knownParent = previous.predecessor;
						if (parent !== null && (knownParent !== null ? parent !== knownParent : previous.predecessorState === "root")) previous.predecessorConflict = true;
						else if (parent !== null && knownParent === null) {
							previous.predecessor = parent;
							previous.predecessorState = state;
						} else if (parent === null && state === "root" && knownParent !== null) previous.predecessorConflict = true;
						else if (parent === null && state === "root" && previous.predecessorState !== "root") previous.predecessorState = "root";
					}
				}
			}
			const indices = new Map([...grouped.keys()].map((id, index) => [id, index]));
			return [...grouped.values()].map((node) => ({
				events: node.events,
				predecessor: node.predecessorConflict ? -2 : node.predecessor === null ? node.predecessorState === "root" ? -1 : -2 : indices.get(node.predecessor) ?? -2,
				step_index: node.stepIndex
			}));
		};
		SCENARIO_NETWORK_COVERAGE_GUIDANCE = {
			duplicateRequest: "Multiple requests share a transaction ID; network transaction identity remains unknown.",
			cycle: "Redirect ancestry contains a cycle; network transaction identity remains unknown.",
			missingPredecessor: "Redirect predecessor evidence is missing; network transaction identity remains unknown."
		};
		scenarioNetworkCoverageReason = (capture, nodes = scenarioNetworkTransactions(capture)) => {
			const { requestCounts } = indexBrowserScenarioTransactions(capture.events.items);
			if ([...requestCounts.values()].some((count) => count > 1)) return SCENARIO_NETWORK_COVERAGE_GUIDANCE.duplicateRequest;
			const finished = new Set();
			for (let start = 0; start < nodes.length; start += 1) {
				const path = new Set();
				let index = start;
				while (index >= 0 && !finished.has(index)) {
					if (path.has(index)) return SCENARIO_NETWORK_COVERAGE_GUIDANCE.cycle;
					path.add(index);
					const node = nodes[index];
					if (node === undefined) return SCENARIO_NETWORK_COVERAGE_GUIDANCE.missingPredecessor;
					index = node.predecessor;
				}
				if (index === -2) return SCENARIO_NETWORK_COVERAGE_GUIDANCE.missingPredecessor;
				for (const item of path) finished.add(item);
			}
			return undefined;
		};
		withoutRequestTiming = (event) => {
			const { observed_at: _observed, started_at: _started, elapsed_ms: _elapsed, ...rest } = event;
			return rest;
		};
		fingerprintScenarioNetworkTransactions = (nodes, rules = []) => {
			const own = nodes.map((node) => node.events.map((event) => digestCanonicalValue(normalizeScenarioValue(event, "events", rules), "Browser scenario")).sort());
			const fingerprints = new Map();
			for (let start = 0; start < nodes.length; start += 1) {
				const path = [];
				const positions = new Map();
				let index = start;
				while (index >= 0 && nodes[index] !== undefined && !fingerprints.has(index)) {
					const position = positions.get(index);
					if (position !== undefined) {
						for (const member of path.slice(position)) fingerprints.set(member, digestCanonicalValue({
							events: own[member],
							redirected_from: { state: "cycle" }
						}, "Browser scenario"));
						break;
					}
					positions.set(index, path.length);
					path.push(index);
					index = nodes[index]?.predecessor ?? -2;
				}
				for (const member of path.reverse()) {
					if (fingerprints.has(member)) continue;
					const predecessor = nodes[member]?.predecessor ?? -2;
					const parent = predecessor === -1 ? null : fingerprints.get(predecessor) ?? { state: "missing" };
					fingerprints.set(member, digestCanonicalValue({
						events: own[member],
						redirected_from: parent
					}, "Browser scenario"));
				}
			}
			return nodes.map((_, index) => {
				const fingerprint = fingerprints.get(index);
				if (fingerprint === undefined) throw new ScenarioNetworkFingerprintError();
				return fingerprint;
			});
		};
	})))();
}

// dist/domain/browserScenarioDiffEvidence.js
var includesCompletenessSection, artifactEvidenceState, EVENT_SECTIONS, eventEvidenceState, actionState, storageProjection, storageFingerprintCoverageReason, prepareScenarioEvents, networkContentCoverageReason, eventFamilyCoverageReason, familyList, captured, screenshotProjection;
function init_browserScenarioDiffEvidence() {
	return (init_browserScenarioDiffEvidence = __esmMin((() => {
		init_appendToMapList();
		init_browserScenarioNetworkComparison();
		includesCompletenessSection = (completeness, collection, section) => {
			const sections = completeness[collection];
			return sections.includes(section);
		};
		artifactEvidenceState = (artifact, state, step) => {
			if (state.state !== "captured") return state.state;
			const section = artifact === "action_state" ? "action" : artifact;
			if (includesCompletenessSection(step.completeness, "truncated_sections", section)) return "truncated";
			return includesCompletenessSection(step.completeness, "missing_sections", section) ? "missing" : "captured";
		};
		EVENT_SECTIONS = [
			"events",
			"frames",
			"workers",
			"popups",
			"websockets"
		];
		eventEvidenceState = (capture, step) => {
			const listed = (collection) => EVENT_SECTIONS.some((section) => includesCompletenessSection(capture.completeness, collection, section) || includesCompletenessSection(step.completeness, collection, section));
			if (capture.events.dropped > 0 || listed("truncated_sections")) return "truncated";
			return listed("missing_sections") ? "missing" : "captured";
		};
		actionState = (step) => ({
			action: step.action,
			status: step.status,
			before_url: step.before_url,
			after_url: step.after_url,
			error: step.error
		});
		storageProjection = ({ cookies, local_storage, session_storage }) => ({
			cookies,
			local_storage,
			session_storage
		});
		storageFingerprintCoverageReason = (...states) => states.some((state) => state.state === "captured" && state.value.fingerprint_version === undefined && [
			state.value.cookies,
			state.value.local_storage,
			state.value.session_storage
		].some((entries) => entries.some(({ value_state }) => value_state === "hashed"))) ? "Legacy storage fingerprints used lossy UTF-8; recapture both sides with code-unit-preserving storage fingerprints before comparing values." : undefined;
		prepareScenarioEvents = (capture, rules) => {
			const eventsByStep = new Map();
			for (const { sequence: _sequence, step_index, ...event } of capture.events.items) {
				if ("transaction_id" in event) continue;
				appendToMapList(eventsByStep, step_index, event);
			}
			const nodes = scenarioNetworkTransactions(capture);
			const fingerprints = fingerprintScenarioNetworkTransactions(nodes, rules);
			const networkByStep = new Map();
			for (const [index, node] of nodes.entries()) {
				const fingerprint = fingerprints[index];
				if (fingerprint === undefined) throw new ScenarioNetworkFingerprintError();
				appendToMapList(networkByStep, node.step_index, fingerprint);
			}
			for (const fingerprintsForStep of networkByStep.values()) fingerprintsForStep.sort();
			return {
				coverageReason: scenarioNetworkCoverageReason(capture, nodes),
				forStep: (stepIndex) => ({
					events: eventsByStep.get(stepIndex) ?? [],
					network_transactions: networkByStep.get(stepIndex) ?? []
				})
			};
		};
		networkContentCoverageReason = (before, after) => {
			const left = before.scenario.network_content;
			const right = after.scenario.network_content;
			return left.request_body !== right.request_body || left.response_body !== right.response_body || left.header_values !== right.header_values ? "Network content selections differ; capture both sides with matching content selection before comparing network evidence." : undefined;
		};
		eventFamilyCoverageReason = (before, after) => {
			const left = before.scenario.event_families;
			const right = after.scenario.event_families;
			if (left === undefined || right === undefined) return "Event family selection was not recorded in at least one retained capture; event evidence remains unknown. Recapture both sides with explicit matching selections.";
			const leftFamilies = new Set(left);
			const rightFamilies = new Set(right);
			return leftFamilies.size === rightFamilies.size && [...leftFamilies].every((family) => rightFamilies.has(family)) ? undefined : `Event family selections differ (${familyList(leftFamilies)} before, ${familyList(rightFamilies)} after); capture both sides with matching event families before comparing event evidence.`;
		};
		familyList = (families) => families.size === 0 ? "none" : [...families].sort().join(", ");
		captured = (value) => ({
			state: "captured",
			value
		});
		screenshotProjection = (screenshot) => ({
			sha256: screenshot.sha256,
			bytes: screenshot.bytes,
			media_type: screenshot.media_type
		});
	})))();
}

// dist/domain/browserScenarioDiff.js
var scenarioEventsValueSchema, compareBrowserScenarios, alignScenarioSteps, compareAlignedSteps, duplicateStepIds, uniqueSteps, duplicateFailures, missingFailures, captureContextsMatch, compareStepArtifacts, artifactDifference, compareScenarioEvents, digestScenarioEvents, compareCapturedValues, joinIncomparableReasons;
function init_browserScenarioDiff() {
	return (init_browserScenarioDiff = __esmMin((() => {
		init_canonicalDigest();
		init_comparisonStatus();
		init_browserScenarioDiffEvidence();
		init_browserScenarioDiffValues();
		init_browserScenarioNormalization();
		scenarioEventsValueSchema = z.strictObject({
			events: z.array(z.unknown()),
			network_transactions: z.array(z.string())
		});
		compareBrowserScenarios = (input) => {
			const normalization = commitBrowserScenarioNormalization(input.normalization);
			const beforeEvents = prepareScenarioEvents(input.before_scenario, normalization.rules);
			const afterEvents = prepareScenarioEvents(input.after_scenario, normalization.rules);
			const familyIncomparableReason = eventFamilyCoverageReason(input.before_scenario, input.after_scenario);
			const incomparableReason = joinIncomparableReasons(familyIncomparableReason, networkContentCoverageReason(input.before_scenario, input.after_scenario), beforeEvents.coverageReason, afterEvents.coverageReason);
			const alignment = alignScenarioSteps(input.before_scenario, input.after_scenario);
			const compared = compareAlignedSteps({
				beforeCapture: input.before_scenario,
				afterCapture: input.after_scenario,
				alignment,
				rules: normalization.rules,
				beforeEvents,
				afterEvents,
				incomparableReason,
				familyIncomparableReason
			});
			const failures = [...alignment.failures, ...compared.failures];
			const alignmentStatus = failures.length === 0 ? "aligned" : compared.steps.length === 0 ? "failed" : "partial";
			const equalityEligible = input.before_scenario.completeness.equality_eligible && input.after_scenario.completeness.equality_eligible && alignmentStatus === "aligned";
			const overallStatus = comparisonStatusForRows(compared.steps);
			return browserScenarioDiffSchema.parse({
				comparison_kind: "browser_scenario",
				overall_status: overallStatus === "unchanged" && !equalityEligible ? "unknown" : overallStatus,
				normalization,
				alignment: {
					status: alignmentStatus,
					aligned_steps: compared.steps.length,
					before_only: alignment.beforeOnly,
					after_only: alignment.afterOnly,
					failures
				},
				steps: compared.steps,
				artifact_diffs: { total: compared.totalArtifactDiffs },
				limitations: [
					"Steps align only by exact, unique step_id; missing, duplicate, or action-mismatched steps are reported and prevent an unchanged claim.",
					"Only declared literal normalization rules are applied, in canonical rule_id order, to already-redacted durable capture fields.",
					"Elapsed time, event sequence/index values, request observation times and durations, and capture-local transaction IDs are excluded as volatile; network transactions are compared as an unordered collection in the step that sent their request; cookies, local storage and session storage entries are compared as unordered collections after literal normalization; screenshot bytes are compared by content digest.",
					"A changed status proves an observed normalized difference. Missing or truncated evidence, incompatible capture context, or alignment failure prevents an unchanged claim."
				]
			});
		};
		alignScenarioSteps = (beforeCapture, afterCapture) => {
			const beforeDuplicates = duplicateStepIds(beforeCapture.steps);
			const afterDuplicates = duplicateStepIds(afterCapture.steps);
			const before = uniqueSteps(beforeCapture.steps, beforeDuplicates);
			const after = uniqueSteps(afterCapture.steps, afterDuplicates);
			const beforeOnly = [...before.keys()].filter((stepId) => !after.has(stepId) && !afterDuplicates.has(stepId)).sort();
			const afterOnly = [...after.keys()].filter((stepId) => !before.has(stepId) && !beforeDuplicates.has(stepId)).sort();
			const failures = [
				...duplicateFailures("before", beforeDuplicates),
				...duplicateFailures("after", afterDuplicates),
				...missingFailures("before", afterOnly),
				...missingFailures("after", beforeOnly)
			];
			if (!captureContextsMatch(beforeCapture, afterCapture)) failures.push({
				code: "capture_context_mismatch",
				step_id: null,
				reason: "Browser product/version or scenario origin scope differs between captures."
			});
			return {
				before,
				after,
				beforeOnly,
				afterOnly,
				failures
			};
		};
		compareAlignedSteps = (input) => {
			let totalArtifactDiffs = 0;
			const steps = [];
			const failures = [];
			for (const [stepId, beforeStep] of input.alignment.before) {
				const afterStep = input.alignment.after.get(stepId);
				if (afterStep === undefined) continue;
				if (beforeStep.action !== afterStep.action) failures.push({
					code: "action_mismatch",
					step_id: stepId,
					reason: `Aligned step action changed from ${beforeStep.action} to ${afterStep.action}.`
				});
				const artifacts = compareStepArtifacts(input, beforeStep, afterStep);
				const reportable = artifacts.flatMap(({ diff }) => diff === null ? [] : [diff]);
				totalArtifactDiffs += reportable.length;
				steps.push({
					step_id: stepId,
					before_step_index: beforeStep.step_index,
					after_step_index: afterStep.step_index,
					before_action: beforeStep.action,
					after_action: afterStep.action,
					status: comparisonStatusForRows(artifacts),
					artifact_diffs: reportable
				});
			}
			return {
				steps,
				failures,
				totalArtifactDiffs
			};
		};
		duplicateStepIds = (steps) => {
			const seen = new Set();
			const duplicates = new Set();
			for (const { step_id: stepId } of steps) {
				if (seen.has(stepId)) duplicates.add(stepId);
				seen.add(stepId);
			}
			return duplicates;
		};
		uniqueSteps = (steps, duplicates) => new Map(steps.flatMap((step) => duplicates.has(step.step_id) ? [] : [[step.step_id, step]]));
		duplicateFailures = (side, duplicates) => [...duplicates].sort().map((stepId) => ({
			code: side === "before" ? "duplicate_before_step_id" : "duplicate_after_step_id",
			step_id: stepId,
			reason: `${side} capture contains duplicate step_id ${stepId}.`
		}));
		missingFailures = (side, stepIds) => stepIds.map((stepId) => ({
			code: side === "before" ? "missing_before_step" : "missing_after_step",
			step_id: stepId,
			reason: `Step ${stepId} is missing from the ${side} capture.`
		}));
		captureContextsMatch = (before, after) => before.browser.product === after.browser.product && before.browser.version === after.browser.version && before.scenario.start_origin === after.scenario.start_origin;
		compareStepArtifacts = (input, beforeStep, afterStep) => {
			const common = {
				beforeStep,
				afterStep,
				rules: input.rules
			};
			const capturedPair = (artifact) => ({
				...common,
				artifact,
				before: beforeStep.artifacts[artifact],
				after: afterStep.artifacts[artifact]
			});
			return [
				compareCapturedValues({
					...common,
					artifact: "action_state",
					before: captured(actionState(beforeStep)),
					after: captured(actionState(afterStep))
				}),
				compareCapturedValues({
					...capturedPair("screenshot"),
					project: screenshotProjection
				}),
				compareCapturedValues({
					...capturedPair("dom"),
					project: ({ text }) => text
				}),
				compareCapturedValues({
					...capturedPair("accessibility"),
					project: ({ text }) => text
				}),
				compareCapturedValues(capturedPair("url")),
				compareCapturedValues(capturedPair("history")),
				compareCapturedValues({
					...capturedPair("storage"),
					project: storageProjection,
					incomparableReason: storageFingerprintCoverageReason(beforeStep.artifacts.storage, afterStep.artifacts.storage)
				}),
				compareScenarioEvents({
					...common,
					artifact: "events",
					before: captured(input.beforeEvents.forStep(beforeStep.step_index)),
					after: captured(input.afterEvents.forStep(afterStep.step_index)),
					beforeState: eventEvidenceState(input.beforeCapture, beforeStep),
					afterState: eventEvidenceState(input.afterCapture, afterStep),
					incomparableReason: input.incomparableReason,
					familyIncomparableReason: input.familyIncomparableReason
				})
			];
		};
		artifactDifference = (artifact, status, beforeState, afterState, beforeSha256, afterSha256, reason) => ({
			artifact,
			status,
			diff: {
				artifact,
				status,
				before_state: beforeState,
				after_state: afterState,
				before_sha256: beforeSha256,
				after_sha256: afterSha256,
				reason: reason ?? (status === "unknown" ? `Artifact coverage is not comparable (${beforeState} before, ${afterState} after).` : null)
			}
		});
		compareScenarioEvents = (input) => {
			const beforeState = input.beforeState ?? artifactEvidenceState(input.artifact, input.before, input.beforeStep);
			const afterState = input.afterState ?? artifactEvidenceState(input.artifact, input.after, input.afterStep);
			if (beforeState === "not_requested" && afterState === "not_requested") return {
				artifact: input.artifact,
				status: "not_compared",
				diff: null
			};
			const beforeValue = input.before.state === "captured" ? input.before.value : undefined;
			const afterValue = input.after.state === "captured" ? input.after.value : undefined;
			const isCaptured = beforeState === "captured" && afterState === "captured" && beforeValue !== undefined && afterValue !== undefined;
			const ordinaryEventsDigest = (value) => value === undefined ? null : digestNormalizedScenarioValue(value.events, "events", input.rules);
			const ordinaryBeforeDigest = ordinaryEventsDigest(beforeValue);
			const ordinaryAfterDigest = ordinaryEventsDigest(afterValue);
			const beforeSha256 = beforeState === "captured" && beforeValue !== undefined ? digestScenarioEvents(beforeValue, ordinaryBeforeDigest) : null;
			const afterSha256 = afterState === "captured" && afterValue !== undefined ? digestScenarioEvents(afterValue, ordinaryAfterDigest) : null;
			const changedOrdinaryEvents = isCaptured && ordinaryBeforeDigest !== ordinaryAfterDigest && input.familyIncomparableReason === undefined;
			const incomparable = !changedOrdinaryEvents && (!isCaptured || input.incomparableReason !== undefined || input.familyIncomparableReason !== undefined);
			if (!changedOrdinaryEvents && !incomparable) {
				if (beforeSha256 === null || afterSha256 === null) throw new TypeError("Captured event digest refinement failed");
				if (beforeSha256 === afterSha256) return {
					artifact: input.artifact,
					status: "unchanged",
					diff: null
				};
			}
			return artifactDifference(input.artifact, incomparable ? "unknown" : "changed", beforeState, afterState, beforeSha256, afterSha256, input.incomparableReason);
		};
		digestScenarioEvents = (value, ordinaryEventsDigest) => {
			const parsed = scenarioEventsValueSchema.parse(value);
			return digestCanonicalValue({
				ordinary_events_sha256: ordinaryEventsDigest,
				network_transactions: parsed.network_transactions
			}, "Browser scenario");
		};
		compareCapturedValues = (input) => {
			const { artifact, before, after, beforeStep, afterStep, rules, project = (value) => value } = input;
			const beforeState = input.beforeState ?? artifactEvidenceState(artifact, before, beforeStep);
			const afterState = input.afterState ?? artifactEvidenceState(artifact, after, afterStep);
			if (beforeState === "not_requested" && afterState === "not_requested") return {
				artifact,
				status: "not_compared",
				diff: null
			};
			const beforeSha256 = beforeState === "captured" && before.state === "captured" ? digestNormalizedScenarioValue(project(before.value), artifact, rules) : null;
			const afterSha256 = afterState === "captured" && after.state === "captured" ? digestNormalizedScenarioValue(project(after.value), artifact, rules) : null;
			const incomparable = beforeState !== "captured" || afterState !== "captured" || before.state !== "captured" || after.state !== "captured" || input.incomparableReason !== undefined;
			if (!incomparable) {
				if (beforeSha256 === null || afterSha256 === null) throw new TypeError("Captured artifact digest refinement failed");
				if (beforeSha256 === afterSha256) return {
					artifact,
					status: "unchanged",
					diff: null
				};
			}
			return artifactDifference(artifact, incomparable ? "unknown" : "changed", beforeState, afterState, beforeSha256, afterSha256, input.incomparableReason);
		};
		joinIncomparableReasons = (...reasons) => {
			const present = reasons.filter((reason) => reason !== undefined);
			return present.length === 0 ? undefined : [...new Set(present)].join(" ");
		};
	})))();
}

// dist/domain/webCaptureDiffSchemas.js
var captureSnapshotSchema, compareWebCapturesInputSchema, changeSchema, emptyDimensionShape, dimensionSchema, webCaptureDiffSchema;
function init_webCaptureDiffSchemas() {
	return (init_webCaptureDiffSchemas = __esmMin((() => {
		init_emptyArraySchema();
		init_comparisonStatus();
		init_schemaAnnotations();
		init_browserObservationSchemas();
		init_webMcpDiscovery();
		captureSnapshotSchema = z.object({
			inspection: presentCompleteObservation(webPageInspectionSchema.describe("Complete normalized_result from inspect_web_page, including capture identity, observations, completeness, and limitations.")),
			webmcp: presentCompleteObservation(webMcpDiscoverySchema).nullable().default(null).describe("Complete normalized_result from discover_webmcp_tools for this capture, or null when it was not recorded.")
		});
		compareWebCapturesInputSchema = z.strictObject({
			before: captureSnapshotSchema,
			after: captureSnapshotSchema
		});
		changeSchema = z.object({
			identity: z.string(),
			change: z.enum([
				"added",
				"removed",
				"modified"
			])
		});
		emptyDimensionShape = {
			total_changes: z.literal(0),
			changes: emptyArraySchema
		};
		dimensionSchema = z.union([
			z.object({
				status: z.literal("changed"),
				total_changes: z.int().min(1),
				changes: z.array(changeSchema),
				reason: z.null()
			}).superRefine((dimension, context) => {
				if (dimension.changes.length !== dimension.total_changes) context.addIssue({
					code: "custom",
					message: "Inline changes must equal total changes",
					path: ["total_changes"]
				});
			}),
			z.object({
				...emptyDimensionShape,
				status: z.literal("unchanged"),
				reason: z.null()
			}),
			z.object({
				...emptyDimensionShape,
				status: z.literal("unknown"),
				reason: z.string()
			})
		]);
		webCaptureDiffSchema = z.object({
			overall_status: z.enum([
				"changed",
				"unchanged",
				"unknown"
			]),
			before_target: z.object({
				target_id: z.string(),
				url: z.string()
			}),
			after_target: z.object({
				target_id: z.string(),
				url: z.string()
			}),
			dimensions: z.object({
				dom_structure: dimensionSchema,
				scripts: dimensionSchema,
				resources: dimensionSchema,
				network: dimensionSchema,
				metadata: dimensionSchema,
				webmcp: dimensionSchema,
				accessibility: dimensionSchema,
				storage: dimensionSchema
			}),
			limitations: z.array(z.string())
		}).superRefine((comparison, context) => {
			const expected = comparisonStatusForRows(Object.values(comparison.dimensions));
			if (comparison.overall_status !== expected) context.addIssue({
				code: "custom",
				message: "Overall status must summarize dimension statuses",
				path: ["overall_status"]
			});
		});
	})))();
}

// dist/domain/webCaptureFrameComparison.js
var WebCaptureFrameError, fingerprintWebCaptureFrames;
function init_webCaptureFrameComparison() {
	return (init_webCaptureFrameComparison = __esmMin((() => {
		init_appendToMapList();
		init_canonicalDigest();
		WebCaptureFrameError = class extends Error {
			code;
			_tag = "WebCaptureFrameError";
			constructor(code) {
				super(code);
				this.code = code;
				this.name = "WebCaptureFrameError";
			}
		};
		fingerprintWebCaptureFrames = (frames) => {
			const byId = new Map(frames.map((frame) => [frame.frame_id, frame]));
			if (byId.size !== frames.length) return null;
			const remaining = new Map(frames.map((frame) => [frame.frame_id, 0]));
			for (const frame of frames) {
				if (frame.parent_frame_id === null) continue;
				const count = remaining.get(frame.parent_frame_id);
				if (count === undefined) return null;
				remaining.set(frame.parent_frame_id, count + 1);
			}
			const ready = frames.filter((frame) => remaining.get(frame.frame_id) === 0);
			const children = new Map();
			const roots = [];
			let examined = 0;
			for (let index = 0; index < ready.length; index += 1) {
				const frame = ready[index];
				if (frame === undefined) throw new WebCaptureFrameError("missing_ready_frame");
				const fingerprint = digestCanonicalValue({
					url: frame.url,
					origin: frame.origin,
					children: (children.get(frame.frame_id) ?? []).sort()
				});
				examined += 1;
				const parentId = frame.parent_frame_id;
				if (parentId === null) {
					roots.push(fingerprint);
					continue;
				}
				appendToMapList(children, parentId, fingerprint);
				const count = (remaining.get(parentId) ?? 0) - 1;
				remaining.set(parentId, count);
				if (count === 0) {
					const parent = byId.get(parentId);
					if (parent === undefined) throw new WebCaptureFrameError("missing_parent_frame");
					ready.push(parent);
				}
			}
			return examined === frames.length ? digestCanonicalValue(roots.sort()) : null;
		};
	})))();
}

// dist/domain/webCaptureDiff.js
var compareWebCaptures, finishDimension, compareDimension, accessibilityDimension, storageDimension, compareWebCaptureDimensions, resourceInventoryReadable, compareResources, resourceGroups, resourceSizesContained, bodyShapesSelected, webSocketShapesSelected, networkIdentity, networkIdentityCoverage, networkResponseFields, redirectMetadataFields, sharedNetworkMetadata, redirectNetworkIdentity, networkInventoryComplete, webSocketEventHasOpcode, webSocketEventHasPayloadBytes, webSocketEventHasPayloadShape, webSocketOpcodesKnown, networkDimension, networkMap, networkComparisonMaps, samplesContained, webSocketGroups, webSocketMetadataMap, webSocketPayloadMaps, webMcpDimension, projectWebMcpTools, webMcpComplete, sectionsComplete, incompleteSections, compareAggregate, domValueLengthsComparable, domNodesDiffer, domDimension, declarationCountsExceed, metadataEntries, groupScriptMapFacts, scriptMapMetadataFitsAll, scriptMapGroupAssignmentExceeds, scriptMapFactsExceed, scriptsDimension, metadataProjection, singleton, accessibilityComparable, accessibilityMap, storageKeysComparable, storageFingerprintKey, storageMap, storageFingerprintIdentities, completeStorageFingerprintKeys;
function init_webCaptureDiff() {
	return (init_webCaptureDiff = __esmMin((() => {
		init_appendToMapList();
		init_valueCounts();
		init_canonicalDigest();
		init_comparisonStatus();
		init_unicodeCodePointOrder();
		init_webInventory();
		init_webCaptureDiffSchemas();
		init_webCaptureFrameComparison();
		compareWebCaptures = (input) => {
			const before = input.before.inspection;
			const after = input.after.inspection;
			const dimensions = compareWebCaptureDimensions(input);
			return webCaptureDiffSchema.parse({
				overall_status: comparisonStatusForRows(Object.values(dimensions)),
				before_target: {
					target_id: before.target.target_id,
					url: before.target.url
				},
				after_target: {
					target_id: after.target.target_id,
					url: after.target.url
				},
				dimensions,
				limitations: [
					"A changed status proves an observed difference; an unknown status means necessary comparison facts or coverage were unavailable.",
					...!domValueLengthsComparable(before.dom, after.dom) ? ["DOM value-length comparison is unknown because units are missing or different; independent structural differences can still establish a change."] : [],
					"Network comparison covers only activity observed after each CDP attachment. WebSocket connections with the same URL are compared as an unordered collection of ordered frame streams, retaining connection counts; their individual identities are not stable across captures.",
					"Accessibility structure is compared when the tree is complete; text additionally requires complete selected text capture. A missing role leaves that node's role comparison unknown; independently observed differences can still establish a change.",
					"Storage key inventories are compared only when selected and complete; usage and quota are compared only when reported. Redacted content is compared through complete SHA-256 fingerprints."
				]
			});
		};
		finishDimension = (changes, incompleteReason) => {
			if (changes.length > 0) return {
				status: "changed",
				total_changes: changes.length,
				changes,
				reason: null
			};
			return incompleteReason === null ? {
				status: "unchanged",
				total_changes: 0,
				changes: [],
				reason: null
			} : {
				status: "unknown",
				total_changes: 0,
				changes: [],
				reason: incompleteReason
			};
		};
		compareDimension = (before, after, complete, reason, inventoryComplete = complete) => {
			const membershipKnown = typeof inventoryComplete === "boolean" ? () => inventoryComplete : inventoryComplete;
			const changes = [];
			for (const [identity, fingerprint] of before) {
				const next = after.get(identity);
				if (next === undefined) {
					if (membershipKnown(identity)) changes.push({
						identity,
						change: "removed"
					});
				} else if (next !== fingerprint) changes.push({
					identity,
					change: "modified"
				});
			}
			for (const identity of after.keys()) if (!before.has(identity) && membershipKnown(identity)) changes.push({
				identity,
				change: "added"
			});
			changes.sort((left, right) => compareUnicodeCodePoints(left.identity, right.identity));
			return finishDimension(changes, complete ? null : reason);
		};
		accessibilityDimension = (before, after) => {
			const beforeAccess = accessibilityComparable(before);
			const afterAccess = accessibilityComparable(after);
			const textComparable = beforeAccess.text && afterAccess.text;
			const nodesComparable = beforeAccess.nodes && afterAccess.nodes;
			const rolesComplete = before.accessibility.nodes.every((node) => node.role !== null) && after.accessibility.nodes.every((node) => node.role !== null);
			const reason = "Accessibility tree, role, or text capture was incomplete in at least one observation.";
			if (!nodesComparable) return finishDimension([], reason);
			return compareDimension(accessibilityMap(before.accessibility, after.accessibility, textComparable), accessibilityMap(after.accessibility, before.accessibility, textComparable), textComparable && rolesComplete, reason);
		};
		storageDimension = (before, after) => {
			const keysComplete = storageKeysComparable(before) && storageKeysComparable(after);
			const usageComplete = before.storage.usage_bytes !== null && after.storage.usage_bytes !== null && before.storage.quota_bytes !== null && after.storage.quota_bytes !== null;
			const comparableFingerprints = storageFingerprintIdentities(before.storage, after.storage);
			return compareDimension(storageMap(before.storage, keysComplete, usageComplete, comparableFingerprints), storageMap(after.storage, keysComplete, usageComplete, comparableFingerprints), keysComplete && usageComplete && before.storage.fingerprints_complete && after.storage.fingerprints_complete, "Storage fingerprints, inventories, usage, or quota were unavailable or truncated in at least one observation.", keysComplete);
		};
		compareWebCaptureDimensions = (input) => {
			const before = input.before.inspection;
			const after = input.after.inspection;
			return {
				dom_structure: domDimension(before, after),
				scripts: scriptsDimension(before, after),
				resources: compareResources(before.resources, after.resources, sectionsComplete(before, ["resources"]), sectionsComplete(after, ["resources"]), resourceInventoryReadable(before), resourceInventoryReadable(after)),
				network: networkDimension(before, after),
				metadata: compareAggregate("metadata", metadataProjection(before), metadataProjection(after), sectionsComplete(before, ["metadata"]) && sectionsComplete(after, ["metadata"]), "Safe metadata capture was incomplete in at least one observation."),
				webmcp: webMcpDimension(input.before.webmcp, input.after.webmcp),
				accessibility: accessibilityDimension(before, after),
				storage: storageDimension(before, after)
			};
		};
		resourceInventoryReadable = (inspection) => !inspection.completeness.unavailable_sections.includes("resources");
		compareResources = (before, after, beforeComplete, afterComplete, beforeReadable, afterReadable) => {
			const reason = "Resource inventory or content-size evidence was incomplete in at least one observation.";
			if (!beforeReadable || !afterReadable) return finishDimension([], reason);
			const complete = beforeComplete && afterComplete;
			const left = resourceGroups(before);
			const right = resourceGroups(after);
			const changes = [];
			let unresolved = false;
			for (const identity of new Set([...left.keys(), ...right.keys()])) {
				const leftSizes = left.get(identity);
				const rightSizes = right.get(identity);
				if (leftSizes === undefined || rightSizes === undefined) {
					const absenceProven = leftSizes === undefined ? beforeComplete : afterComplete;
					if (absenceProven) changes.push({
						identity,
						change: leftSizes === undefined ? "added" : "removed"
					});
					else unresolved = true;
					continue;
				}
				if (leftSizes.has(null) || rightSizes.has(null)) {
					unresolved = true;
					continue;
				}
				if (beforeComplete && !resourceSizesContained(rightSizes, leftSizes) || afterComplete && !resourceSizesContained(leftSizes, rightSizes)) changes.push({
					identity,
					change: "modified"
				});
			}
			changes.sort((leftChange, rightChange) => compareUnicodeCodePoints(leftChange.identity, rightChange.identity));
			return finishDimension(changes, complete && !unresolved ? null : reason);
		};
		resourceGroups = (resources) => {
			const groups = new Map();
			for (const resource of resources) {
				const identity = webResourceComparisonIdentity(resource);
				const sizes = groups.get(identity);
				if (sizes === undefined) groups.set(identity, new Set([resource.content_size]));
				else sizes.add(resource.content_size);
			}
			return groups;
		};
		resourceSizesContained = (observed, complete) => [...observed].every((size) => complete.has(size));
		bodyShapesSelected = (inspection) => !inspection.completeness.excluded.some(({ section, reason }) => section === "json_body_shapes" && reason === "not_approved") && (inspection.network.requests.length === 0 || inspection.network.requests.some(({ body_shapes }) => body_shapes.status !== "not_approved"));
		webSocketShapesSelected = (inspection) => !inspection.completeness.excluded.some(({ section, reason }) => section === "websocket_shapes" && reason === "not_approved");
		networkIdentity = (request) => `net_${digestCanonicalValue({
			method: request.method,
			url: request.url,
			resource_type: request.resource_type
		})}`;
		networkIdentityCoverage = (before, after) => {
			const complete = [before, after].every((inspection) => inspection.network.requests.every(({ resource_type }) => resource_type !== null));
			const ambiguousIdentities = new Set();
			if (complete) return {
				complete,
				ambiguousIdentities
			};
			const matchKey = (request) => JSON.stringify([request.method, request.url]);
			const unknownTypes = (inspection) => {
				const groups = new Map();
				for (const request of inspection.network.requests) {
					const key = matchKey(request);
					groups.set(key, groups.get(key) === true || request.resource_type === null);
				}
				return groups;
			};
			const retainPotentialMatches = (inspection, peer) => {
				for (const request of inspection.network.requests) {
					const peerUnknown = peer.get(matchKey(request));
					if (peerUnknown === true || peerUnknown === false && request.resource_type === null) ambiguousIdentities.add(networkIdentity(request));
				}
			};
			retainPotentialMatches(before, unknownTypes(after));
			retainPotentialMatches(after, unknownTypes(before));
			return {
				complete,
				ambiguousIdentities
			};
		};
		networkResponseFields = [
			"status",
			"mime_type",
			"encoded_data_length"
		];
		redirectMetadataFields = [...networkResponseFields, "resource_type"];
		sharedNetworkMetadata = (before, after) => {
			const shared = new Map();
			let complete = true;
			const retainKnownFields = (identity, metadata, required) => {
				const fields = shared.get(identity) ?? new Set(required);
				for (const field of required) if (metadata[field] === null) {
					fields.delete(field);
					complete = false;
				}
				shared.set(identity, fields);
			};
			for (const inspection of [before, after]) for (const request of inspection.network.requests) {
				const identity = networkIdentity(request);
				retainKnownFields(identity, request, networkResponseFields);
				for (const [index, redirect] of request.redirects.entries()) retainKnownFields(redirectNetworkIdentity(identity, index), redirect, redirectMetadataFields);
			}
			return {
				fields: shared,
				complete
			};
		};
		redirectNetworkIdentity = (identity, index) => compositeKey([
			identity,
			"redirect",
			index
		]);
		networkInventoryComplete = (inspection, sections) => sectionsComplete(inspection, sections) && sections.every((section) => inspection.completeness.dropped_events[section] === 0);
		webSocketEventHasOpcode = (event) => event !== undefined && event.opcode !== null;
		webSocketEventHasPayloadBytes = (event) => webSocketEventHasOpcode(event) && event.payload_bytes !== null;
		webSocketEventHasPayloadShape = (event) => webSocketEventHasOpcode(event) && event.payload_shape !== null;
		webSocketOpcodesKnown = (inspection) => inspection.network.websocket_connections.every((connection) => connection.events.every(webSocketEventHasOpcode));
		networkDimension = (before, after) => {
			const requestsComplete = [before, after].every((inspection) => networkInventoryComplete(inspection, ["network_requests"]));
			const webSocketFramesComplete = [before, after].every((inspection) => networkInventoryComplete(inspection, ["websocket_connections", "websocket_frames"]));
			const webSocketInventoryComplete = webSocketFramesComplete && [before, after].every(webSocketOpcodesKnown);
			const requestIdentities = networkIdentityCoverage(before, after);
			const metadata = sharedNetworkMetadata(before, after);
			const selected = bodyShapesSelected(before) && bodyShapesSelected(after);
			const webSocketShapes = webSocketShapesSelected(before) && webSocketShapesSelected(after);
			const projection = {
				metadataFields: metadata.fields,
				ambiguousIdentities: requestIdentities.ambiguousIdentities,
				initiatorsComplete: [before, after].every((inspection) => sectionsComplete(inspection, ["network_initiators"]))
			};
			const sources = new Map();
			if (selected) {
				const observedSources = (inspection) => {
					const result = new Map();
					for (const request of inspection.network.requests) {
						const identity = networkIdentity(request);
						const previous = result.get(identity);
						result.set(identity, {
							request: previous?.request !== false && request.body_shapes.request !== null,
							response: previous?.response !== false && request.body_shapes.response !== null
						});
					}
					return result;
				};
				const left = observedSources(before);
				const right = observedSources(after);
				for (const [identity, coverage] of left) {
					const next = right.get(identity);
					sources.set(identity, {
						request: coverage.request && next?.request === true,
						response: coverage.response && next?.response === true
					});
				}
			}
			const shapesComplete = !selected || [before, after].every((inspection) => sectionsComplete(inspection, ["json_body_shapes"]) && inspection.network.requests.every(({ body_shapes }) => body_shapes.status === "included"));
			const webSocketShapesComplete = !webSocketShapes || [before, after].every((inspection) => sectionsComplete(inspection, ["websocket_shapes"]) && inspection.network.websocket_connections.every((connection) => connection.events.every(webSocketEventHasPayloadShape)));
			const webSocketPayloadBytesComplete = [before, after].every((inspection) => inspection.network.websocket_connections.every((connection) => connection.events.every(webSocketEventHasPayloadBytes)));
			const beforeWebSockets = webSocketGroups(before);
			const afterWebSockets = webSocketGroups(after);
			const [beforeWebSocketPayload, afterWebSocketPayload] = webSocketPayloadMaps(beforeWebSockets, afterWebSockets, webSocketShapes, webSocketFramesComplete);
			const [beforeRequests, afterRequests] = networkComparisonMaps(networkMap(before, sources, projection), networkMap(after, sources, projection), networkInventoryComplete(before, ["network_requests"]), networkInventoryComplete(after, ["network_requests"]));
			const compared = compareDimension(new Map([
				...beforeRequests,
				...webSocketInventoryComplete ? webSocketMetadataMap(beforeWebSockets) : [],
				...beforeWebSocketPayload
			]), new Map([
				...afterRequests,
				...webSocketInventoryComplete ? webSocketMetadataMap(afterWebSockets) : [],
				...afterWebSocketPayload
			]), requestsComplete && requestIdentities.complete && projection.initiatorsComplete && webSocketInventoryComplete && shapesComplete && webSocketPayloadBytesComplete && webSocketShapesComplete, requestIdentities.complete ? "Network capture or selected HTTP/WebSocket payload-shape coverage is limited, unavailable, incomplete, or includes dropped network events." : "HTTP request identity is incomplete because a resource type is unavailable; potentially matching type groups cannot establish membership/content changes or complete network equality.", (identity) => identity.startsWith("net_") ? true : identity.startsWith("ws_") && webSocketInventoryComplete);
			if (metadata.complete) return compared;
			const responseEvidenceReason = "HTTP response or redirect status, MIME type, byte count, or resource-type evidence is incomplete.";
			if (compared.status === "changed") return compared;
			return finishDimension([], compared.reason === null ? responseEvidenceReason : `${responseEvidenceReason} ${compared.reason}`);
		};
		networkMap = (inspection, sources, projection) => {
			const grouped = new Map();
			for (const request of inspection.network.requests) {
				const identity = networkIdentity(request);
				if (projection.ambiguousIdentities.has(identity)) continue;
				const shapes = sources.get(identity);
				const response = {};
				for (const field of projection.metadataFields.get(identity) ?? []) response[field] = request[field];
				const fingerprint = digestCanonicalValue({
					...response,
					redirects: request.redirects.map(({ request_timestamp: _requestTimestamp, redirect_event_timestamp: _redirectEventTimestamp, ...redirect }, index) => {
						const response = {};
						for (const field of projection.metadataFields.get(redirectNetworkIdentity(identity, index)) ?? []) if (redirect[field] !== null) response[field] = redirect[field];
						return {
							url: redirect.url,
							response_url: redirect.response_url,
							method: redirect.method,
							...response
						};
					}),
					...projection.initiatorsComplete ? { initiator: request.initiator } : {},
					...shapes?.request === true ? { request_shape: request.body_shapes.request } : {},
					...shapes?.response === true ? { response_shape: request.body_shapes.response } : {}
				});
				appendToMapList(grouped, identity, fingerprint);
			}
			return grouped;
		};
		networkComparisonMaps = (before, after, beforeComplete, afterComplete) => {
			const left = new Map();
			const right = new Map();
			for (const identity of new Set([...before.keys(), ...after.keys()])) {
				const previous = before.get(identity) ?? [];
				const next = after.get(identity) ?? [];
				if (!(beforeComplete && afterComplete) && !(beforeComplete && !samplesContained(next, previous)) && !(afterComplete && !samplesContained(previous, next))) continue;
				if (before.has(identity)) left.set(identity, digestCanonicalValue([...previous].sort()));
				if (after.has(identity)) right.set(identity, digestCanonicalValue([...next].sort()));
			}
			return [left, right];
		};
		samplesContained = (samples, complete) => {
			const counts = countValues(complete);
			for (const sample of samples) if (!consumeCount(counts, sample)) return false;
			return true;
		};
		webSocketGroups = (inspection) => {
			const groups = new Map();
			for (const connection of inspection.network.websocket_connections) {
				const stream = digestCanonicalValue(connection.events.map(({ direction, opcode }) => ({
					direction,
					opcode
				})));
				const key = digestCanonicalValue({
					url: connection.url,
					stream
				});
				const previous = groups.get(key);
				if (previous !== undefined) previous.connections.push(connection);
				else groups.set(key, {
					url: connection.url,
					stream,
					connections: [connection]
				});
			}
			return groups;
		};
		webSocketMetadataMap = (groups) => {
			const byUrl = new Map();
			for (const group of groups.values()) {
				const streams = byUrl.get(group.url) ?? [];
				for (let index = 0; index < group.connections.length; index += 1) streams.push(group.stream);
				byUrl.set(group.url, streams);
			}
			return new Map([...byUrl].map(([url, streams]) => [`ws_${digestCanonicalValue(url)}`, digestCanonicalValue(streams.sort(compareUnicodeCodePoints))]));
		};
		webSocketPayloadMaps = (beforeGroups, afterGroups, selected, inventoryComplete) => {
			const left = new Map();
			const right = new Map();
			if (!inventoryComplete) return [left, right];
			for (const [groupKey, beforeGroup] of beforeGroups) {
				const afterGroup = afterGroups.get(groupKey);
				if (afterGroup === undefined || beforeGroup.connections.length !== afterGroup.connections.length) continue;
				const eventCount = beforeGroup.connections[0]?.events.length ?? 0;
				const comparableBytes = new Set();
				const comparableShapes = new Set();
				for (let index = 0; index < eventCount; index += 1) {
					if (beforeGroup.connections.every((connection) => webSocketEventHasPayloadBytes(connection.events[index])) && afterGroup.connections.every((connection) => webSocketEventHasPayloadBytes(connection.events[index]))) comparableBytes.add(index);
					if (selected && beforeGroup.connections.every((connection) => webSocketEventHasPayloadShape(connection.events[index])) && afterGroup.connections.every((connection) => webSocketEventHasPayloadShape(connection.events[index]))) comparableShapes.add(index);
				}
				if (comparableBytes.size === 0 && comparableShapes.size === 0) continue;
				const project = (group) => digestCanonicalValue(group.connections.map((connection) => connection.events.map((event, index) => {
					const comparablePayload = {};
					if (comparableBytes.has(index)) comparablePayload.payload_bytes = event.payload_bytes;
					if (comparableShapes.has(index)) comparablePayload.payload_shape = event.payload_shape;
					return Object.keys(comparablePayload).length === 0 ? null : comparablePayload;
				})).map((stream) => digestCanonicalValue(stream)).sort(compareUnicodeCodePoints));
				const identity = `wss_${groupKey}`;
				left.set(identity, project(beforeGroup));
				right.set(identity, project(afterGroup));
			}
			return [left, right];
		};
		webMcpDimension = (before, after) => {
			const groups = (discovery) => groupByNonNullKey(discovery?.tools.items ?? [], ({ name, frame_url, owner_origin }) => `webmcp_${digestCanonicalValue({
				name,
				frame_url,
				owner_origin
			})}`);
			const previous = groups(before);
			const next = groups(after);
			const beforeComplete = webMcpComplete(before);
			const afterComplete = webMcpComplete(after);
			const inventoryComplete = beforeComplete && afterComplete;
			const left = new Map();
			const right = new Map();
			let valuesComplete = true;
			for (const identity of new Set([...previous.keys(), ...next.keys()])) {
				const beforeTools = previous.get(identity) ?? [];
				const afterTools = next.get(identity) ?? [];
				if (!beforeComplete && !afterComplete) {
					valuesComplete = false;
					continue;
				}
				if (beforeTools.length > 1 || afterTools.length > 1) {
					valuesComplete = false;
					if (inventoryComplete || beforeComplete && afterTools.length > beforeTools.length || afterComplete && beforeTools.length > afterTools.length) {
						if (beforeTools.length > 0) left.set(identity, String(beforeTools.length));
						if (afterTools.length > 0) right.set(identity, String(afterTools.length));
					}
					continue;
				}
				const projection = projectWebMcpTools(beforeTools[0], afterTools[0], beforeComplete, afterComplete);
				if (!projection.complete) valuesComplete = false;
				if (projection.before !== undefined) left.set(identity, projection.before);
				if (projection.after !== undefined) right.set(identity, projection.after);
			}
			return compareDimension(left, right, inventoryComplete && valuesComplete, "WebMCP discovery, owner correspondence, or declaration evidence was unavailable or incomplete in at least one capture.", (identity) => !previous.has(identity) ? beforeComplete : !next.has(identity) ? afterComplete : inventoryComplete);
		};
		projectWebMcpTools = (beforeTool, afterTool, beforeComplete, afterComplete) => {
			let valuesComplete = true;
			const inventoryComplete = beforeComplete && afterComplete;
			const paired = beforeTool !== undefined && afterTool !== undefined;
			const consequentialKnown = beforeTool?.annotations.consequential !== undefined && afterTool?.annotations.consequential !== undefined;
			if (beforeTool !== undefined && afterTool !== undefined && !consequentialKnown) valuesComplete = false;
			const beforeSource = beforeTool?.registration_source;
			const afterSource = afterTool?.registration_source;
			const sourcePresent = beforeSource != null && afterSource != null;
			const bothAbsent = beforeSource === null && afterSource === null && inventoryComplete;
			const sourceKnown = sourcePresent || bothAbsent;
			const lineKnown = sourcePresent && beforeSource.line !== null && afterSource.line !== null;
			const columnKnown = sourcePresent && beforeSource.column !== null && afterSource.column !== null;
			if (paired && (!sourceKnown || sourcePresent && (!lineKnown || !columnKnown))) valuesComplete = false;
			const schemaKnown = !paired || (beforeComplete || beforeTool.input_schema_sha256 !== null) && (afterComplete || afterTool.input_schema_sha256 !== null);
			const annotationKeys = [
				"read_only",
				"untrusted_content",
				"autosubmit"
			];
			const knownAnnotations = new Set(annotationKeys.filter((key) => !paired || (beforeComplete || beforeTool.annotations[key] !== null) && (afterComplete || afterTool.annotations[key] !== null)));
			if (paired && (!schemaKnown || knownAnnotations.size !== annotationKeys.length)) valuesComplete = false;
			const project = (tool) => {
				const { tool_key: _key, frame_id: _frameId, annotations, registration_source: source, input_schema: schema, input_schema_sha256: schemaDigest, ...content } = tool;
				return digestCanonicalValue({
					...content,
					...schemaKnown ? {
						input_schema: schema,
						input_schema_sha256: schemaDigest
					} : {},
					...sourceKnown ? { registration_source: source === null ? null : {
						url: source.url,
						...lineKnown ? { line: source.line } : {},
						...columnKnown ? { column: source.column } : {}
					} } : {},
					annotations: {
						...Object.fromEntries(annotationKeys.filter((key) => knownAnnotations.has(key)).map((key) => [key, annotations[key]])),
						...consequentialKnown ? { consequential: annotations.consequential } : {}
					}
				});
			};
			return {
				before: beforeTool === undefined ? undefined : project(beforeTool),
				after: afterTool === undefined ? undefined : project(afterTool),
				complete: valuesComplete
			};
		};
		webMcpComplete = (discovery) => discovery !== null && discovery.status === "available" && discovery.completeness.dropped_events.webmcp_tools === 0 && !incompleteSections(discovery.completeness).has("webmcp_tools");
		sectionsComplete = (inspection, sections) => {
			const incomplete = incompleteSections(inspection.completeness);
			return sections.every((section) => !incomplete.has(section));
		};
		incompleteSections = (completeness) => new Set([
			...completeness.policy_filtered_sections,
			...completeness.attach_limited_sections,
			...completeness.truncated_sections,
			...completeness.unavailable_sections
		]);
		compareAggregate = (identity, before, after, complete, reason) => compareDimension(complete ? singleton(identity, digestCanonicalValue(before)) : new Map(), complete ? singleton(identity, digestCanonicalValue(after)) : new Map(), complete, reason);
		domValueLengthsComparable = (before, after) => before.nodes.length === 0 && after.nodes.length === 0 || before.node_value_length_unit === after.node_value_length_unit;
		domNodesDiffer = (before, after, compareLengths) => before.length !== after.length || before.some((node, index) => {
			const next = after[index];
			return next === undefined || node.index !== next.index || node.parent_index !== next.parent_index || node.node_type !== next.node_type || node.node_name !== next.node_name || compareLengths && node.node_value_length !== next.node_value_length || node.attribute_names.length !== next.attribute_names.length || node.attribute_names.some((name, position) => name !== next.attribute_names[position]);
		});
		domDimension = (before, after) => {
			const beforeFrames = fingerprintWebCaptureFrames(before.frames);
			const afterFrames = fingerprintWebCaptureFrames(after.frames);
			const nodesComplete = [before, after].every((inspection) => sectionsComplete(inspection, ["dom"]) && inspection.dom.total_nodes === inspection.dom.nodes.length);
			const framesComplete = beforeFrames !== null && afterFrames !== null && [before, after].every((inspection) => sectionsComplete(inspection, ["frames"]));
			const changes = [];
			const lengthsComparable = domValueLengthsComparable(before.dom, after.dom);
			if (nodesComplete && domNodesDiffer(before.dom.nodes, after.dom.nodes, lengthsComparable)) changes.push({
				identity: "document",
				change: "modified"
			});
			if (framesComplete && beforeFrames !== afterFrames) changes.push({
				identity: "frames",
				change: "modified"
			});
			return finishDimension(changes, nodesComplete && framesComplete && lengthsComparable ? null : "DOM or frame capture was incomplete, frame ancestry was unresolved, or DOM value-length units were missing or different in at least one observation.");
		};
		declarationCountsExceed = (needed, slots) => {
			if (needed.length > slots.length) return true;
			let unknown = 0;
			const exact = new Map();
			for (const slot of slots) if (slot.unknown) unknown += 1;
			else incrementCount(exact, slot.declaration);
			const required = new Map();
			for (const { declaration } of needed) incrementCount(required, declaration);
			let surplus = 0;
			for (const [declaration, count] of required) {
				const available = exact.get(declaration) ?? 0;
				if (count > available + unknown) return true;
				if (count > available) surplus += count - available;
			}
			return surplus > unknown;
		};
		metadataEntries = (metadata) => {
			const record = metadata;
			return Object.keys(record).sort().map((key) => [key, record[key]]);
		};
		groupScriptMapFacts = (items, slotUnknown) => {
			const groups = new Map();
			for (const item of items) {
				const facts = [metadataEntries(item.metadata), item.declaration];
				if (slotUnknown !== undefined) facts.push(slotUnknown(item));
				const key = compositeKey(facts);
				const existing = groups.get(key);
				if (existing === undefined) groups.set(key, {
					...item,
					count: 1
				});
				else existing.count += 1;
			}
			return [...groups.values()];
		};
		scriptMapMetadataFitsAll = (needed, slots, metadataCompatible) => needed.every((item) => slots.every((slot) => metadataCompatible(item.metadata, slot.metadata)));
		scriptMapGroupAssignmentExceeds = (needed, slots, metadataCompatible) => {
			const residual = slots.map((slot) => slot.count);
			const demand = needed.map((item) => item.count);
			const edges = needed.map((item) => slots.flatMap((slot, index) => metadataCompatible(item.metadata, slot.metadata) && (slot.unknown || slot.declaration === item.declaration) ? [index] : []));
			const flow = new Map();
			const flowKey = (needIndex, slotIndex) => `${String(needIndex)}:${String(slotIndex)}`;
			const send = (needIndex, seen, cap) => {
				for (const slotIndex of edges[needIndex] ?? []) {
					if (seen.has(slotIndex)) continue;
					const free = residual[slotIndex] ?? 0;
					if (free <= 0) continue;
					seen.add(slotIndex);
					const pushed = Math.min(cap, free);
					residual[slotIndex] = free - pushed;
					flow.set(flowKey(needIndex, slotIndex), (flow.get(flowKey(needIndex, slotIndex)) ?? 0) + pushed);
					return pushed;
				}
				for (const slotIndex of edges[needIndex] ?? []) {
					if (seen.has(slotIndex)) continue;
					seen.add(slotIndex);
					for (let other = 0; other < needed.length; other += 1) {
						if (other === needIndex) continue;
						const moved = flow.get(flowKey(other, slotIndex)) ?? 0;
						if (moved <= 0) continue;
						const rerouted = send(other, seen, Math.min(cap, moved));
						if (rerouted <= 0) continue;
						flow.set(flowKey(other, slotIndex), moved - rerouted);
						flow.set(flowKey(needIndex, slotIndex), (flow.get(flowKey(needIndex, slotIndex)) ?? 0) + rerouted);
						return rerouted;
					}
				}
				return 0;
			};
			for (let index = 0; index < needed.length; index += 1) while ((demand[index] ?? 0) > 0) {
				const pushed = send(index, new Set(), demand[index] ?? 0);
				if (pushed === 0) return true;
				demand[index] = (demand[index] ?? 0) - pushed;
			}
			return false;
		};
		scriptMapFactsExceed = (needed, slots, metadataCompatible) => {
			if (needed.length === 0) return false;
			if (declarationCountsExceed(needed, slots)) return true;
			const needGroups = groupScriptMapFacts(needed);
			const slotGroups = groupScriptMapFacts(slots, ({ unknown }) => unknown);
			if (scriptMapMetadataFitsAll(needGroups, slotGroups, metadataCompatible)) return false;
			return scriptMapGroupAssignmentExceeds(needGroups, slotGroups, metadataCompatible);
		};
		scriptsDimension = (before, after) => {
			const groups = (inspection) => groupByNonNullKey(inspection.scripts.items, ({ url }) => `scrg_${digestCanonicalValue(url)}`);
			const previous = groups(before);
			const next = groups(after);
			const beforeComplete = sectionsComplete(before, ["scripts"]) && before.completeness.dropped_events.scripts === 0;
			const afterComplete = sectionsComplete(after, ["scripts"]) && after.completeness.dropped_events.scripts === 0;
			const declarationMayBeOmitted = (inspection) => inspection.completeness.policy_filtered_sections.includes("source_maps") || inspection.completeness.truncated_sections.includes("source_maps") || inspection.completeness.excluded.some((item) => item.section === "source_maps" && item.count !== 0 && [
				"disallowed_origin",
				"unsupported_url",
				"resource_budget_exhausted",
				"invalid_protocol_value"
			].includes(item.reason));
			const beforeMayOmitDeclaration = declarationMayBeOmitted(before);
			const afterMayOmitDeclaration = declarationMayBeOmitted(after);
			const left = new Map();
			const right = new Map();
			let valuesComplete = true;
			for (const identity of new Set([...previous.keys(), ...next.keys()])) {
				const prior = previous.get(identity) ?? [];
				const later = next.get(identity) ?? [];
				const bothObserved = prior.length > 0 && later.length > 0;
				const all = [...prior, ...later];
				const metadataFields = [
					"cdp_hash",
					"length",
					"is_module",
					"language"
				];
				const fields = metadataFields.filter((field) => all.every((script) => script[field] !== null));
				const sourceComparable = bothObserved && all.every((script) => script.source.included);
				const mapComparable = prior.every((script) => script.source_map_url !== null || !beforeMayOmitDeclaration) && later.every((script) => script.source_map_url !== null || !afterMayOmitDeclaration);
				const scriptMetadata = (script) => {
					const metadata = {};
					for (const field of metadataFields) {
						const value = script[field];
						if (value !== null) metadata[field] = value;
					}
					if (sourceComparable && script.source.included) metadata.source_sha256 = script.source.artifact.sha256;
					return metadata;
				};
				const metadataCompatible = (left, right) => [...metadataFields, "source_sha256"].every((field) => left[field] === undefined || right[field] === undefined || left[field] === right[field]);
				const mapFactsExceed = (observed, observedMayOmit, complete, completeMayOmit) => {
					const needed = observed.flatMap((script) => script.source_map_url === null && observedMayOmit ? [] : [{
						metadata: scriptMetadata(script),
						declaration: script.source_map_url
					}]);
					const slots = complete.map((script) => ({
						metadata: scriptMetadata(script),
						declaration: script.source_map_url,
						unknown: script.source_map_url === null && completeMayOmit
					}));
					return scriptMapFactsExceed(needed, slots, metadataCompatible);
				};
				const provenMapDifference = !mapComparable && bothObserved && (afterComplete && mapFactsExceed(prior, beforeMayOmitDeclaration, later, afterMayOmitDeclaration) || beforeComplete && mapFactsExceed(later, afterMayOmitDeclaration, prior, beforeMayOmitDeclaration));
				if (bothObserved && !mapComparable) valuesComplete = false;
				if (bothObserved && (!fields.includes("length") || !fields.includes("is_module") || !fields.includes("language") || !sourceComparable && (!fields.includes("cdp_hash") || all.some((script) => script.source.included)))) valuesComplete = false;
				const project = (items) => items.map((script) => digestCanonicalValue({
					url: script.url,
					...mapComparable ? { source_map_url: script.source_map_url } : {},
					...Object.fromEntries(fields.map((field) => [field, script[field]])),
					...sourceComparable && script.source.included ? { source_sha256: script.source.artifact.sha256 } : {}
				}));
				const priorSamples = project(prior);
				const laterSamples = project(later);
				if (!provenMapDifference && !(beforeComplete && afterComplete) && !(beforeComplete && !samplesContained(laterSamples, priorSamples)) && !(afterComplete && !samplesContained(priorSamples, laterSamples))) continue;
				const sampleDigest = (samples, side) => digestCanonicalValue({
					samples: samples.sort(),
					proof: provenMapDifference ? side : null
				});
				if (prior.length > 0) left.set(identity, sampleDigest(priorSamples, "before"));
				if (later.length > 0) right.set(identity, sampleDigest(laterSamples, "after"));
			}
			return compareDimension(left, right, beforeComplete && afterComplete && valuesComplete, "Script inventory, source-map declarations, or corresponding source/metadata evidence was incomplete in at least one observation.", true);
		};
		metadataProjection = (inspection) => ({
			responses: inspection.metadata.responses.map(({ request_id: _requestId, ...response }) => response).map((value) => digestCanonicalValue(value)).sort(),
			dom_urls: inspection.metadata.dom_urls.map((value) => digestCanonicalValue(value)).sort(),
			agent_hints: inspection.metadata.agent_hints.map((value) => digestCanonicalValue(value)).sort(),
			excluded_dom_urls: inspection.metadata.excluded_dom_urls,
			headers_allowlisted: inspection.metadata.headers_allowlisted
		});
		singleton = (key, value) => new Map([[key, value]]);
		accessibilityComparable = (inspection) => {
			const text = inspection.accessibility.text_capture.status === "included" && inspection.accessibility.text_capture.excluded_fields === 0;
			const { completeness } = inspection;
			const exclusions = completeness.excluded.filter(({ section }) => section === "accessibility");
			const textOnlyPolicyFilter = inspection.accessibility.text_capture.status === "not_approved" && exclusions.length > 0 && exclusions.every(({ reason }) => reason === "not_approved");
			const nodes = [
				completeness.truncated_sections,
				completeness.unavailable_sections,
				completeness.attach_limited_sections
			].every((sections) => !sections.includes("accessibility")) && (!completeness.policy_filtered_sections.includes("accessibility") || textOnlyPolicyFilter) && inspection.accessibility.total_nodes === inspection.accessibility.nodes.length;
			return {
				text,
				nodes
			};
		};
		accessibilityMap = (accessibility, other, includeText) => {
			const nodeIndexes = new Map(accessibility.nodes.map((node, index) => [node.node_id, index]));
			const projection = {
				total_nodes: accessibility.total_nodes,
				nodes: accessibility.nodes.map((node, index) => ({
					parent_index: node.parent_id === null ? null : nodeIndexes.get(node.parent_id) ?? -1,
					role: node.role === null || other.nodes[index]?.role === null ? null : node.role,
					ignored: node.ignored,
					states: node.states,
					...includeText ? {
						name: node.name,
						description: node.description
					} : {}
				}))
			};
			return singleton("accessibility_tree", digestCanonicalValue(projection));
		};
		storageKeysComparable = (inspection) => sectionsComplete(inspection, ["storage_keys"]);
		storageFingerprintKey = (fingerprint) => `${fingerprint.scope}:${fingerprint.identity_sha256}`;
		storageMap = (storage, includeKeys, includeUsage, fingerprintIdentities) => {
			const map = new Map([["storage:summary", digestCanonicalValue({
				origin: storage.origin,
				values_redacted: storage.values_redacted,
				...includeUsage ? {
					usage_bytes: storage.usage_bytes,
					quota_bytes: storage.quota_bytes
				} : {}
			})]]);
			const add = (kind, keys) => {
				for (const key of keys) {
					map.set(`storage:${kind}:${key}`, digestCanonicalValue(key));
				}
			};
			if (includeKeys) {
				add("local_storage", storage.local_storage_keys);
				add("session_storage", storage.session_storage_keys);
				add("indexed_db", storage.indexed_db_names);
				add("cache", storage.cache_names);
			}
			for (const fingerprint of storage.content_fingerprints) {
				const identity = storageFingerprintKey(fingerprint);
				if (!fingerprintIdentities.has(identity)) continue;
				map.set(`storage:content:${identity}`, digestCanonicalValue(fingerprint.value_sha256));
			}
			return map;
		};
		storageFingerprintIdentities = (before, after) => {
			const beforeComplete = completeStorageFingerprintKeys(before);
			const afterComplete = completeStorageFingerprintKeys(after);
			if (before.fingerprints_complete && after.fingerprints_complete) return new Set([...beforeComplete, ...afterComplete]);
			return new Set([...beforeComplete].filter((identity) => afterComplete.has(identity)));
		};
		completeStorageFingerprintKeys = (storage) => {
			const keys = new Set();
			for (const fingerprint of storage.content_fingerprints) if (fingerprint.complete) keys.add(storageFingerprintKey(fingerprint));
			return keys;
		};
	})))();
}

// dist/domain/browserCaptureComparison.js
var comparisonUnionOptions, browserCaptureComparisonInputSchema, observationOrRetained, captureSnapshotRequestSchema, browserCaptureComparisonRequestSchema, isScenarioCaptureDocument, browserCaptureComparisonSchema, compareBrowserCaptures;
function init_browserCaptureComparison() {
	return (init_browserCaptureComparison = __esmMin((() => {
		init_browserScenarioCapture();
		init_evidenceInputContract();
		init_evidenceReference();
		init_schemaAnnotations();
		init_browserObservationSchemas();
		init_webMcpDiscovery();
		init_browserScenarioDiff();
		init_webCaptureDiff();
		init_browserScenarioDiffValues();
		init_webCaptureDiffSchemas();
		comparisonUnionOptions = { error: (issue) => issue.code === "invalid_union" ? z.prettifyError(new z.ZodError(issue.errors.flat())) : undefined };
		browserCaptureComparisonInputSchema = z.union([compareWebCapturesInputSchema, compareBrowserScenariosInputSchema], comparisonUnionOptions);
		observationOrRetained = (observation, producer, summarized) => declareEvidenceReferenceAlternative(z.union([retainedEvidenceReferenceSchema, observation]).describe(`Complete normalized_result from ${producer}, or {"kind":"retained-evidence","evidence_id":...} naming that retained ${producer} Evidence${summarized ? " or its inspect_analysis_view summary" : ""}.`));
		captureSnapshotRequestSchema = z.object({
			inspection: observationOrRetained(presentCompleteObservation(webPageInspectionSchema), "inspect_web_page", true),
			webmcp: observationOrRetained(presentCompleteObservation(webMcpDiscoverySchema), "discover_webmcp_tools", false).nullable().default(null)
		});
		browserCaptureComparisonRequestSchema = z.union([z.strictObject({
			before: captureSnapshotRequestSchema,
			after: captureSnapshotRequestSchema
		}), compareBrowserScenariosInputSchema.extend({
			before_scenario: observationOrRetained(presentCompleteObservation(retainedBrowserScenarioCaptureSchema), "capture_browser_scenario", true),
			after_scenario: observationOrRetained(presentCompleteObservation(retainedBrowserScenarioCaptureSchema), "capture_browser_scenario", true)
		})], comparisonUnionOptions);
		isScenarioCaptureDocument = (document) => typeof document === "object" && document !== null && !("inspection" in document) && Object.keys(browserScenarioCaptureSchema.shape).some((field) => field in document);
		browserCaptureComparisonSchema = z.union([browserScenarioDiffSchema, webCaptureDiffSchema]);
		compareBrowserCaptures = (input) => "before_scenario" in input ? compareBrowserScenarios(input) : compareWebCaptures(input);
	})))();
}

// dist/contracts/browserToolContracts.js
function exampleScreenshot() {
	return {
		sha256: "cdb30873bdf16770bfea1fe86e44db7476e504c2dca1542b0660b20f47f523a7",
		bytes: 70,
		media_type: "image/png",
		data_base64: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
	};
}
var listOutputSchema, inspectWebPageRequestSchema, inspectionOutputSchema, analyzeWebBundleRequestSchema, bundleOutputSchema, observationSessionOutputSchema, webMcpOutputSchema, captureDiffOutputSchema, screenshotOutputSchema, screenshotDiffOutputSchema, endpoint, origin, scenarioUrl, scenarioCompleteness, scenarioArtifacts, exampleScenarioCapture, BROWSER_TOOL_CONTRACTS;
function init_browserToolContracts() {
	return (init_browserToolContracts = __esmMin((() => {
		init_javascriptRoutesView();
		init_javascriptRoutesSummarySchema();
		init_webBundleSummarySchemas();
		init_webPageSummarySchemas();
		init_analysisDetail();
		init_browserObservation();
		init_browserObservationSchemas();
		init_webBundleAnalysis();
		init_browserSession();
		init_webMcpDiscovery();
		init_browserCaptureComparison();
		init_browserScenarioCaptureLimits();
		init_webScreenshot();
		init_toolEffects();
		init_toolOutputSchemaPrimitives();
		init_schemaAnnotations();
		listOutputSchema = evidenceResultOf(browserTargetListSchema);
		inspectWebPageRequestSchema = inspectWebPageShapeSchema.extend({ detail: analysisDetailSchema }).superRefine(refineInspectWebPageInput);
		inspectionOutputSchema = evidenceResultOf(z.union([
			webPageInspectionSchema,
			webPageSummaryViewResultSchema,
			webPagePageViewResultSchema
		]));
		analyzeWebBundleRequestSchema = presentRootDiscriminator(z.discriminatedUnion("detail", [analyzeWebBundleInputSchema.extend(javaScriptRoutesCompleteDeliveryShape), analyzeWebBundleInputSchema.extend(webRoutesSummaryDeliveryShape)]), "detail");
		bundleOutputSchema = evidenceResultOf(z.union([
			webBundleAnalysisSchema,
			javaScriptRoutesViewResultSchema,
			webBundleSummaryViewResultSchema,
			webBundlePageViewResultSchema
		]));
		observationSessionOutputSchema = evidenceResultOf(webObservationSessionSchema);
		webMcpOutputSchema = evidenceResultOf(webMcpDiscoverySchema);
		captureDiffOutputSchema = evidenceResultOf(browserCaptureComparisonSchema);
		screenshotOutputSchema = evidenceResultOf(webScreenshotSchema);
		screenshotDiffOutputSchema = evidenceResultOf(webScreenshotDiffSchema);
		endpoint = "http://127.0.0.1:9222";
		origin = "https://app.example.test";
		scenarioUrl = {
			url: `${origin}/`,
			origin,
			query_parameter_names: [],
			redacted: false
		};
		scenarioCompleteness = {
			status: "complete",
			equality_eligible: true,
			missing_sections: [],
			truncated_sections: []
		};
		scenarioArtifacts = {
			screenshot: { state: "not_requested" },
			dom: { state: "not_requested" },
			accessibility: { state: "not_requested" },
			url: { state: "not_requested" },
			history: { state: "not_requested" },
			storage: { state: "not_requested" }
		};
		exampleScenarioCapture = () => ({
			browser: {
				mode: "connect",
				process_ownership: "external",
				cleanup: "disconnected-external",
				product: "Chromium",
				version: "149"
			},
			scenario: {
				start_origin: origin,
				action_count: 1,
				secret_references: [],
				network_content: {
					request_body: false,
					response_body: false,
					header_values: false
				},
				event_families: [],
				limits: DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS
			},
			duration_ms: 10,
			steps: [{
				step_index: 0,
				step_id: "scenario_start",
				action: "scenario_start",
				status: "completed",
				elapsed_ms: 0,
				before_url: scenarioUrl,
				after_url: scenarioUrl,
				error: null,
				event_sequence_start: 1,
				event_sequence_end: 0,
				artifacts: scenarioArtifacts,
				completeness: scenarioCompleteness
			}, {
				step_index: 1,
				step_id: "open-settings",
				action: "click",
				status: "completed",
				elapsed_ms: 10,
				before_url: scenarioUrl,
				after_url: scenarioUrl,
				error: null,
				event_sequence_start: 1,
				event_sequence_end: 0,
				artifacts: scenarioArtifacts,
				completeness: scenarioCompleteness
			}],
			events: {
				retained: 0,
				dropped: 0,
				items: [],
				omissions: {
					by_kind: [],
					network_transactions: [],
					network_transaction_range: null
				}
			},
			completeness: {
				status: "incomplete",
				equality_eligible: false,
				missing_sections: ["events"],
				truncated_sections: []
			},
			limitations: [
				"CDP attachment cannot recover pre-attach events or guarantee launch-time context options.",
				"Attached locale en-US applies to Intl formatting only; navigator.language(s) and Accept-Language remain caller-controlled. Use launch mode for matching page and request languages.",
				"Detaching a CDP page session may clear caller-owned navigator.platform emulation. REA cannot snapshot the caller's complete user-agent/client-hint state before attachment; use launch mode to avoid mutating that external browser."
			]
		});
		BROWSER_TOOL_CONTRACTS = [
			{
				name: "list_browser_targets",
				cli: true,
				...toolContractMetadata("list_browser_targets", browserEvidenceEffects),
				description: "List pages exposed by one loopback Chrome DevTools Protocol endpoint, optionally filtered by exact origin. Returns target IDs and URLs; query values and fragments are preserved, with URL userinfo credentials removed. Use a returned target ID with inspect_web_page. discovery_timeout_ms controls discovery; command_timeout_ms does not apply. Browser-socket endpoints remain shared by the active browser provider until it closes or target-session cleanup is unconfirmed; cancellation/deadline on a clean socket releases only this call’s lease.",
				kind: "browser-provider",
				inputSchema: listBrowserTargetsInputSchema,
				outputSchema: listOutputSchema,
				examples: [{
					title: "List browser page targets",
					input: { cdp_endpoint: endpoint }
				}]
			},
			{
				name: "inspect_web_page",
				cli: true,
				...toolContractMetadata("inspect_web_page", browserEvidenceEffects),
				description: "Passively inspect one selected page target through CDP without evaluating JavaScript, navigating, clicking, closing, or mutating the page. If no origin filter is supplied, capture is scoped to the target's current origin. Returns DOM structure, accessibility, scripts, resources, attach-window network and console metadata, workers, and redacted storage inventory as Evidence. Omitted detail returns the capture inline when it fits the agent result budget, else retains it and returns counts; page dom, accessibility, console, network, scripts or resources with inspect_analysis_view view {kind: \"web-page\", collection}. complete or summary forces that shape; compare_web_captures accepts either evidence_id.",
				kind: "browser-provider",
				inputSchema: inspectWebPageRequestSchema,
				outputSchema: inspectionOutputSchema,
				examples: [{
					title: "Inspect one browser page",
					input: {
						cdp_endpoint: endpoint,
						target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS"
					}
				}]
			},
			{
				name: "analyze_web_bundle",
				cli: true,
				...toolContractMetadata("analyze_web_bundle", toolEffects({
					...browserEvidenceEffects,
					launchesProcess: true,
					writesFilesystem: true
				})),
				description: "Recover a static chunk graph, route/endpoint candidates, vendor fingerprints and page-declared WebMCP metadata from JavaScript on one selected CDP page. May fetch source maps only from the target origin or explicitly selected origins; application JavaScript is not executed. detail summary retains complete Evidence; view {kind: \"web-bundle\", collection: \"endpoints\"} selects endpoint rows, and javascript-routes views select route patterns/occurrences/sources/unknowns. Read later pages with inspect_analysis_view. Static candidates do not establish runtime reachability or a complete route set.",
				kind: "browser-provider",
				inputSchema: analyzeWebBundleRequestSchema,
				outputSchema: bundleOutputSchema,
				examples: [{
					title: "Analyze a page bundle",
					input: {
						cdp_endpoint: endpoint,
						target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
						observation_ms: 500,
						include_accessibility_text: false,
						include_script_sources: true,
						include_storage_keys: false,
						fetch_source_maps: false
					}
				}]
			},
			{
				name: "observe_web_session",
				cli: true,
				...toolContractMetadata("observe_web_session", browserEvidenceEffects),
				description: "Arm a CDP observation window of the requested duration while the user operates the page. By default it follows the selected target's current origin; an explicit origin list controls which origins may be retained. Records navigation, redirect, lifecycle, and failure events.",
				kind: "browser-provider",
				inputSchema: observeWebSessionInputSchema,
				outputSchema: observationSessionOutputSchema,
				examples: [{
					title: "Observe one external user action",
					input: {
						cdp_endpoint: endpoint,
						target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
						observation_ms: 1e4
					}
				}]
			},
			{
				name: "discover_webmcp_tools",
				cli: true,
				...toolContractMetadata("discover_webmcp_tools", browserEvidenceEffects),
				description: "Passively inventory every page-registered WebMCP tool and its complete structural input-schema summary using the experimental CDP WebMCP domain. Metadata is page-declared-untrusted; REA never registers or invokes discovered tools.",
				kind: "browser-provider",
				inputSchema: discoverWebMcpToolsInputSchema,
				outputSchema: webMcpOutputSchema,
				examples: [{
					title: "Discover current WebMCP declarations",
					input: {
						cdp_endpoint: endpoint,
						target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
						observation_ms: 100
					}
				}]
			},
			{
				name: "compare_web_captures",
				cli: true,
				...toolContractMetadata("compare_web_captures", evidenceEffects),
				description: "Compare two passive page inspections or two recorded browser scenarios. For passive captures, pass before/after with each inspect_web_page capture in inspection and an optional discover_webmcp_tools result in webmcp. For scenarios, pass before_scenario/after_scenario capture_browser_scenario results; use exactly one input group. Each capture is its complete normalized_result or {kind: \"retained-evidence\", evidence_id} naming the retained producer Evidence or its inspect_analysis_view summary, so a summarized capture need not be resent. Returns artifact differences and alignment failures. Scenario steps align by exact IDs; optional literal normalization is recorded. HTTP requests and ordered WebSocket streams are compared without inventing stable identities for same-URL connections. Missing or truncated Evidence never proves equality.",
				availability: "standalone",
				kind: "browser-provider",
				inputSchema: browserCaptureComparisonRequestSchema,
				outputSchema: captureDiffOutputSchema,
				examples: [{
					title: "Compare two recorded browser scenarios",
					input: {
						before_scenario: exampleScenarioCapture(),
						after_scenario: exampleScenarioCapture(),
						normalization: { rules: [{
							rule_id: "volatile-build-id",
							artifacts: ["dom", "accessibility"],
							match: "build-123",
							replacement: "[BUILD_ID]"
						}] }
					}
				}]
			},
			{
				name: "capture_web_screenshot",
				cli: true,
				...toolContractMetadata("capture_web_screenshot", browserEvidenceEffects),
				description: "Capture the current visible viewport of one configured page as an inline, content-addressed PNG artifact. The operation never scrolls, navigates, or evaluates page JavaScript.",
				kind: "browser-provider",
				inputSchema: captureWebScreenshotInputSchema,
				outputSchema: screenshotOutputSchema,
				examples: [{
					title: "Capture a viewport",
					input: {
						cdp_endpoint: endpoint,
						target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS"
					}
				}]
			},
			{
				name: "compare_web_screenshots",
				cli: true,
				...toolContractMetadata("compare_web_screenshots", evidenceEffects),
				description: "Compare two self-verifying PNG screenshot artifacts with local pixel metrics, changed-pixel bounds, and optional rectangular regions in PNG pixels. Returns whole-image and per-region ratios and channel deltas without OCR or external services.",
				availability: "standalone",
				kind: "browser-provider",
				inputSchema: compareWebScreenshotsInputSchema,
				outputSchema: screenshotDiffOutputSchema,
				examples: [{
					title: "Compare two screenshot artifacts",
					input: {
						before: exampleScreenshot(),
						after: exampleScreenshot(),
						channel_threshold: 0,
						regions: [{
							x: 0,
							y: 0,
							width: 1,
							height: 1
						}]
					}
				}]
			}
		];
	})))();
}

export { BROWSER_TOOL_CONTRACTS, browserCaptureComparisonInputSchema, browserCaptureComparisonRequestSchema, browserCaptureComparisonSchema, commitBrowserScenarioNormalization, compareBrowserCaptures, init_browserCaptureComparison, init_browserScenarioNormalization, init_browserToolContracts, isScenarioCaptureDocument };