import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisSnapshotMismatchError, EvidenceIntegrityError, HOST_PLATFORM, NoBinaryOpenError, compareUnicodeCodePoints, init_HostPlatform, init_configurationErrors, init_evidenceErrors, init_immutableJson, init_unicodeCodePointOrder, isImmutableJsonSnapshot } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_targetIdentity, sameTargetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { analysisProfilesEqual, createAnalysisProfile, evidenceSubject, evidenceSubjectDisplay, evidenceSubjectTarget, init_analysisProfile, init_evidence, rebindEvidenceSubjectTargetPath } from "./evidence-DV6bNxTV.js";
import { REA_WORKFLOW_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { ENHANCED_TOOL_CONTRACTS, OFFICIAL_TOOL_CONTRACTS, init_enhancedToolContracts, init_officialToolContracts } from "./officialToolContracts-CejBwlws.js";
import { analysisQueryId, createAnalysisSnapshotEntry, createAnalysisSnapshotWorkflowEntry, evidenceMatchesEntry, evidenceMatchesWorkflowEntry, immutableAnalysisSnapshot, init_analysisSnapshot, parseAnalysisSnapshot, snapshotBinding, snapshotBindingMismatch, snapshotMatchesProfile, snapshotTarget } from "./EvidenceBundleFiles-DdFjVpq3.js";
import { createInvestigationEvidenceClosureChecker, init_InvestigationEvidence } from "./InvestigationEvidence-aJydDl9X.js";

// dist/application/binary/SessionProviderPolicy.js
var OFFICIAL_OPERATIONS, ENHANCED_OPERATIONS, routeProviderIdentity, routeAllowsSnapshotReplay;
function init_SessionProviderPolicy() {
	return (init_SessionProviderPolicy = __esmMin((() => {
		init_enhancedToolContracts();
		init_officialToolContracts();
		OFFICIAL_OPERATIONS = new Set(OFFICIAL_TOOL_CONTRACTS.map(({ name }) => name));
		ENHANCED_OPERATIONS = new Set(ENHANCED_TOOL_CONTRACTS.map(({ name }) => name));
		routeProviderIdentity = (route, operation) => {
			let selected = route.binding?.identity ?? route.identity;
			if (operation !== undefined) {
				const exact = route.capabilities.get(operation)?.provider;
				if (exact !== undefined) selected = exact;
				else if (ENHANCED_OPERATIONS.has(operation)) {
					const providers = new Map();
					for (const descriptor of route.capabilities.values()) if (descriptor.available && OFFICIAL_OPERATIONS.has(descriptor.operation)) providers.set(descriptor.provider.id, descriptor.provider);
					if (providers.size === 1) {
						const provider = providers.values().next().value;
						if (provider !== undefined) selected = provider;
					}
				}
			}
			return structuredClone(selected);
		};
		routeAllowsSnapshotReplay = (route, operation) => {
			const descriptor = route?.capabilities.get(operation);
			if (descriptor !== undefined) return descriptor.cachePolicy !== "live";
			return ![...route?.capabilities.values() ?? []].some(({ cachePolicy }) => cachePolicy === "live");
		};
	})))();
}

// dist/application/binary/AnalysisSnapshotReplayBinding.js
var snapshotReplayBinding;
function init_AnalysisSnapshotReplayBinding() {
	return (init_AnalysisSnapshotReplayBinding = __esmMin((() => {
		init_InvestigationEvidence();
		snapshotReplayBinding = (evidence, lookup, checkClosure = createInvestigationEvidenceClosureChecker({ evidenceForAnalysis: lookup })) => {
			if (!checkClosure(evidence.evidence_links)) return null;
			const sources = [];
			for (const id of evidence.evidence_links) {
				const source = lookup(id);
				if (source === undefined) return null;
				sources.push(source);
			}
			sources.push(evidence);
			return {
				evidenceId: evidence.evidence_id,
				sourceEvidence: Object.freeze(sources)
			};
		};
	})))();
}

// dist/application/binary/AnalysisSnapshotCache.js
var RELATIONSHIP_OPERATIONS, RESOURCE_SCOPED_OPERATIONS, STATEFUL_OPERATIONS, CURSOR_DEFAULT_OPERATIONS, DOCUMENT_SCOPED_OPERATIONS, SNAPSHOT_CACHE_ENTRY_CEILING, withoutDisplayName, replayDocumentSelected, isSoleProgramRead, DOCUMENTLESS_SOURCE_EVIDENCE_OPERATIONS, isSourceEvidenceRetainable, replaysOnlyFromImportedSnapshot, requestsStandaloneDecompile, isSnapshotCacheable, oneShotSnapshotReplayRefusal, snapshotNotSavedLimitation, executionReplayRefusal, SNAPSHOT_REPLAY_LIMITATION, requiresNativeSourceAdmissionBeforeReplay, AnalysisSnapshotCache;
function init_AnalysisSnapshotCache() {
	return (init_AnalysisSnapshotCache = __esmMin((() => {
		init_HostPlatform();
		init_immutableJson();
		init_evidenceErrors();
		init_configurationErrors();
		init_evidence();
		init_targetIdentity();
		init_result();
		init_analysisSnapshot();
		init_officialToolContracts();
		init_unicodeCodePointOrder();
		init_AnalysisSnapshotReplayBinding();
		init_InvestigationEvidence();
		RELATIONSHIP_OPERATIONS = new Set(["procedure_callers", "procedure_callees"]);
		RESOURCE_SCOPED_OPERATIONS = new Set([
			"decode_interface_builder",
			"inspect_asset_catalog",
			"inspect_keyed_archive",
			"trace_dylib_resolution"
		]);
		STATEFUL_OPERATIONS = new Set([
			"health",
			"current_address",
			"current_procedure",
			"current_document",
			"goto_address",
			"list_documents"
		]);
		CURSOR_DEFAULT_OPERATIONS = new Set([
			"address_name",
			"comment",
			"inline_comment",
			"next_address",
			"prev_address",
			"xrefs"
		]);
		DOCUMENT_SCOPED_OPERATIONS = new Set(OFFICIAL_TOOL_CONTRACTS.map(({ name }) => name).filter((name) => name !== "current_document" && name !== "list_documents"));
		SNAPSHOT_CACHE_ENTRY_CEILING = 1e4;
		withoutDisplayName = ({ name: _name, ...target }) => target;
		replayDocumentSelected = (operation, parameters) => !DOCUMENT_SCOPED_OPERATIONS.has(operation) || typeof parameters.document === "string";
		isSoleProgramRead = (descriptor, context) => context !== undefined && descriptor?.provider.id === "ghidra";
		DOCUMENTLESS_SOURCE_EVIDENCE_OPERATIONS = new Set(["procedure_callers", "procedure_callees"]);
		isSourceEvidenceRetainable = (operation, descriptor, parameters, options = {}) => !STATEFUL_OPERATIONS.has(operation) && !RESOURCE_SCOPED_OPERATIONS.has(operation) && (!DOCUMENT_SCOPED_OPERATIONS.has(operation) || typeof parameters.document === "string" || DOCUMENTLESS_SOURCE_EVIDENCE_OPERATIONS.has(operation) || options.requiresSourceEvidence === true || isSoleProgramRead(descriptor, options.snapshotContext)) && (!CURSOR_DEFAULT_OPERATIONS.has(operation) || typeof parameters.address === "string") && descriptor?.effects.mutatesArtifact === false && (options.requiresSourceEvidence === true || descriptor.cachePolicy === "snapshot" || descriptor.effects.mayWriteFilesystem === false) && descriptor.effects.changesPermissions === false;
		replaysOnlyFromImportedSnapshot = (operation, parameters, context) => context === "session-target" && !replayDocumentSelected(operation, parameters);
		requestsStandaloneDecompile = (operation, parameters) => operation === "procedure_pseudo_code" && (parameters.analysis === "independent_fresh" || parameters.analysis === "call_destination");
		isSnapshotCacheable = (operation, descriptor, parameters, context) => !requestsStandaloneDecompile(operation, parameters) && isSourceEvidenceRetainable(operation, descriptor, parameters, { snapshotContext: context }) && (replayDocumentSelected(operation, parameters) || isSoleProgramRead(descriptor, context)) && descriptor.cachePolicy !== "live";
		oneShotSnapshotReplayRefusal = ({ operation, descriptor, parameters, execution, profiled }) => {
			const context = "one-shot-target";
			if (profiled && isSnapshotCacheable(operation, descriptor, parameters, context) && execution.cachePolicy !== "live") return undefined;
			const reason = descriptor.cachePolicy === "live" || execution.cachePolicy === "live" ? `${descriptor.provider.id} declares this result live, so it must be observed again` : requestsStandaloneDecompile(operation, parameters) ? "a standalone decompile always runs" : `${descriptor.provider.id} does not bind this read to the snapshot's target and profile`;
			return snapshotNotSavedLimitation(reason);
		};
		snapshotNotSavedLimitation = (reason) => `Not saved for snapshot replay: ${reason}. The snapshot records this Evidence, and repeating the call runs the provider again.`;
		executionReplayRefusal = (execution) => execution.referencesTruncated === true || execution.referenceClassifications !== undefined || execution.referenceCoverageGaps !== undefined ? "the snapshot format cannot keep this result's reference truncation or classifications" : undefined;
		SNAPSHOT_REPLAY_LIMITATION = "Loaded from a local REA analysis snapshot; this call did not re-run the provider.";
		requiresNativeSourceAdmissionBeforeReplay = (providerId) => HOST_PLATFORM.platform === "win32" && providerId === "ghidra";
		AnalysisSnapshotCache = class {
			#entries = new Map();
			#replayBindings = new Map();
			#workflowEntries = new Map();
			#target;
			#binding;
			#imported = false;
			get holdsImportedSnapshot() {
				return this.#imported;
			}
			matches(target, profile) {
				return this.mismatch(target, profile) === undefined;
			}
			mismatch(target, profile) {
				if (this.#target === undefined && this.#binding === undefined) return undefined;
				if (this.#target === undefined || this.#binding === undefined) return { staged_binding: "incomplete" };
				return snapshotBindingMismatch({
					target: this.#target,
					binding: this.#binding
				}, target, profile);
			}
			select(target, profile) {
				if (!this.matches(target, profile)) this.#clearEntries();
				this.#target = snapshotTarget(target);
				this.#binding = snapshotBinding(profile);
			}
			stage(snapshot) {
				snapshot = immutableAnalysisSnapshot(snapshot);
				if (this.#target !== undefined && !sameTargetIdentity(this.#target.identity, snapshot.target.identity) || this.#binding !== undefined && !snapshotMatchesProfile(this.#binding, snapshot.binding.analysis_profile)) this.#clearEntries();
				this.#target = structuredClone(snapshot.target);
				this.#binding = structuredClone(snapshot.binding);
				let imported = 0;
				const stagedQueryIds = new Set();
				for (const entry of snapshot.entries) {
					if (!this.#entries.has(entry.query_id) && !this.#hasCapacity()) continue;
					if (!this.#entries.has(entry.query_id)) imported += 1;
					this.#entries.set(entry.query_id, entry);
					stagedQueryIds.add(entry.query_id);
					this.#replayBindings.delete(entry.query_id);
				}
				const evidenceByQuery = new Map();
				const records = new Map(snapshot.evidence_bundle.records.map((record) => [record.evidence_id, record]));
				const lookup = (id) => records.get(id);
				const checkClosure = createInvestigationEvidenceClosureChecker({ evidenceForAnalysis: lookup });
				const ambiguous = new Set();
				for (const evidence of snapshot.evidence_bundle.records) {
					const queryId = analysisQueryId(snapshot.target, snapshot.binding, evidence.operation, evidence.parameters);
					if (!stagedQueryIds.has(queryId)) continue;
					const entry = this.#entries.get(queryId);
					if (entry === undefined || !evidenceMatchesEntry(evidence, entry, snapshot)) continue;
					const previous = evidenceByQuery.get(queryId);
					if (previous !== undefined && previous.evidence_id !== evidence.evidence_id) ambiguous.add(queryId);
					else evidenceByQuery.set(queryId, evidence);
				}
				for (const [queryId, evidence] of evidenceByQuery) {
					if (ambiguous.has(queryId)) {
						this.#replayBindings.set(queryId, null);
						continue;
					}
					this.#replayBindings.set(queryId, snapshotReplayBinding(evidence, lookup, checkClosure) ?? { pendingEvidenceId: evidence.evidence_id });
				}
				for (const entry of snapshot.workflow_entries) {
					if (!this.#workflowEntries.has(entry.query_id) && !this.#hasCapacity()) continue;
					if (!this.#workflowEntries.has(entry.query_id)) imported += 1;
					this.#workflowEntries.set(entry.query_id, entry);
				}
				return imported;
			}
			refreshEvidenceMetadata(replacements) {
				if (replacements.length === 0 || this.#target === undefined || this.#binding === undefined) return;
				const currentRecords = new Map(replacements.map(({ current }) => [current.evidence_id, current]));
				for (const [queryId, binding] of this.#replayBindings) {
					if (binding === null || "pendingEvidenceId" in binding || binding.sourceEvidence === undefined) continue;
					const sources = binding.sourceEvidence;
					if (!sources.some((source) => currentRecords.has(source.evidence_id))) continue;
					this.#replayBindings.set(queryId, {
						evidenceId: binding.evidenceId,
						sourceEvidence: Object.freeze(sources.map((source) => currentRecords.get(source.evidence_id) ?? source))
					});
				}
				const header = {
					target: this.#target,
					binding: this.#binding
				};
				for (const { previous, current } of replacements) {
					const display = evidenceSubjectDisplay(current);
					if (display === undefined || evidenceSubjectDisplay(previous)?.local_path === display.local_path) continue;
					const queryId = analysisQueryId(header.target, header.binding, previous.operation, previous.parameters);
					const entry = this.#entries.get(queryId);
					const entryIdentity = entry?.execution.subject.identity;
					if (entry !== undefined && entryIdentity?.kind === "file" && evidenceMatchesEntry(previous, entry, header)) this.#entries.set(queryId, {
						...entry,
						execution: {
							...entry.execution,
							subject: {
								identity: entryIdentity,
								...display
							}
						}
					});
					const workflow = this.#workflowEntries.get(queryId);
					const workflowIdentity = workflow?.execution.subject.identity;
					if (workflow !== undefined && workflowIdentity?.kind === "file" && evidenceMatchesWorkflowEntry(previous, workflow, header)) this.#workflowEntries.set(queryId, {
						...workflow,
						execution: {
							...workflow.execution,
							subject: {
								identity: workflowIdentity,
								...display
							}
						}
					});
				}
			}
			export(target, profile, evidenceBundle) {
				if (target === undefined || profile === undefined) return err(new NoBinaryOpenError());
				try {
					const persistedTarget = snapshotTarget(target);
					const namesTarget = (subject) => subject.identity.kind === "file" && subject.identity.sha256 === target.sha256;
					const binding = snapshotBinding(profile);
					const entries = [...this.#entries.values()].filter((entry) => namesTarget(entry.execution.subject)).sort((left, right) => compareUnicodeCodePoints(left.query_id, right.query_id));
					const workflows = [...this.#workflowEntries.values()].filter((entry) => namesTarget(entry.execution.subject)).sort((left, right) => compareUnicodeCodePoints(left.query_id, right.query_id));
					return ok(parseAnalysisSnapshot({
						target: persistedTarget,
						binding,
						entries,
						workflow_entries: workflows,
						evidence_bundle: evidenceBundle
					}));
				} catch (cause) {
					return err(new EvidenceIntegrityError("Analysis snapshot validation failed", { cause }));
				}
			}
			import(snapshot, active, mergeEvidence) {
				let validated;
				try {
					validated = immutableAnalysisSnapshot(snapshot);
				} catch (cause) {
					return err(new EvidenceIntegrityError("Analysis snapshot validation failed", { cause }));
				}
				if (active !== undefined) {
					const mismatch = snapshotBindingMismatch(validated, active.target, active.profile);
					if (mismatch !== undefined) return err(new AnalysisSnapshotMismatchError("Analysis snapshot target, provider, or analysis profile does not match the active binary", mismatch));
				}
				const importedEvidence = mergeEvidence(validated.evidence_bundle);
				if (!importedEvidence.ok) return importedEvidence;
				const staged = this.stage(validated);
				this.#imported = true;
				return ok(staged);
			}
			entries() {
				return [...this.#entries.values()].sort((left, right) => compareUnicodeCodePoints(left.query_id, right.query_id)).map((entry) => structuredClone(entry));
			}
			workflowEntries() {
				return [...this.#workflowEntries.values()].sort((left, right) => compareUnicodeCodePoints(left.query_id, right.query_id)).map((entry) => structuredClone(entry));
			}
			recordWorkflow(input) {
				this.select(input.target, input.profile);
				const resolvedTarget = this.#target ?? snapshotTarget(input.target);
				const resolvedBinding = this.#binding ?? snapshotBinding(input.profile);
				const queryId = analysisQueryId(resolvedTarget, resolvedBinding, input.operation, input.parameters);
				if (!this.#workflowEntries.has(queryId) && !this.#hasCapacity()) return;
				const entry = createAnalysisSnapshotWorkflowEntry({
					target: resolvedTarget,
					binding: resolvedBinding,
					operation: input.operation,
					parameters: input.parameters,
					execution: input.execution
				});
				this.#workflowEntries.set(entry.query_id, entry);
			}
			lookup(target, profile, operation, parameters, lookup) {
				const queryId = analysisQueryId(snapshotTarget(target), snapshotBinding(profile), operation, parameters);
				const cached = this.#entries.get(queryId);
				if (cached === undefined) return undefined;
				let binding = this.#replayBindings.get(queryId);
				if (binding === null) return undefined;
				if (binding !== undefined && "pendingEvidenceId" in binding) {
					const parent = lookup?.(binding.pendingEvidenceId);
					if (parent === undefined || lookup === undefined) return undefined;
					const restored = snapshotReplayBinding(parent, lookup);
					if (restored === null) return undefined;
					this.#replayBindings.set(queryId, restored);
					binding = restored;
				}
				const cachedTarget = evidenceSubjectTarget(cached.execution.subject);
				const subject = cachedTarget === undefined ? null : rebindEvidenceSubjectTargetPath(withoutDisplayName(cachedTarget), target);
				const resultPayload = isImmutableJsonSnapshot(cached.execution.result) ? cached.execution.result : structuredClone(cached.execution.result);
				const rawPayload = isImmutableJsonSnapshot(cached.execution.raw_result) ? cached.execution.raw_result : structuredClone(cached.execution.raw_result);
				const execution = {
					...binding === undefined ? {} : { evidenceId: binding.evidenceId },
					result: resultPayload,
					rawResult: rawPayload,
					provider: structuredClone(cached.execution.provider),
					analysisProfile: structuredClone(profile),
					limitations: [...cached.execution.limitations, SNAPSHOT_REPLAY_LIMITATION],
					...cached.execution.relationship_coverage === null && RELATIONSHIP_OPERATIONS.has(operation) ? { relationshipCoverage: {
						status: "unknown",
						reason: "Snapshot entry does not report relationship coverage.",
						limited_directions: operation === "procedure_callers" ? ["callers"] : operation === "procedure_callees" ? ["callees"] : ["callers", "callees"]
					} } : cached.execution.relationship_coverage === null ? {} : { relationshipCoverage: structuredClone(cached.execution.relationship_coverage) },
					locations: structuredClone(cached.execution.locations),
					subject: subject === null ? null : structuredClone(subject)
				};
				return binding?.sourceEvidence === undefined ? execution : {
					...execution,
					sourceEvidence: binding.sourceEvidence
				};
			}
			record(input, lookup) {
				const { target, profile, operation, parameters, execution } = input;
				this.select(target, profile);
				if (executionReplayRefusal(execution) !== undefined) return;
				let sourceBinding;
				if ((execution.sourceEvidence?.length ?? 0) > 0) {
					if (execution.evidenceId === undefined || lookup === undefined) return;
					const parent = lookup(execution.evidenceId);
					if (parent === undefined) return;
					const closed = snapshotReplayBinding(parent, lookup);
					if (closed === null) return;
					sourceBinding = closed;
				}
				const resolvedTarget = this.#target ?? snapshotTarget(target);
				const resolvedBinding = this.#binding ?? snapshotBinding(profile);
				const queryId = analysisQueryId(resolvedTarget, resolvedBinding, operation, parameters);
				if (!this.#entries.has(queryId) && !this.#hasCapacity()) return;
				const entry = createAnalysisSnapshotEntry({
					target: resolvedTarget,
					binding: resolvedBinding,
					operation,
					parameters,
					execution: {
						...execution,
						subject: evidenceSubject(execution.subject === undefined ? target : execution.subject ?? unknownTarget("not-observed"))
					}
				});
				this.#entries.set(entry.query_id, entry);
				if (execution.evidenceId === undefined) this.#replayBindings.delete(entry.query_id);
				else this.#replayBindings.set(entry.query_id, sourceBinding ?? {
					evidenceId: execution.evidenceId,
					...input.evidence === undefined ? {} : { sourceEvidence: Object.freeze([input.evidence]) }
				});
			}
			recordingRefusal(input) {
				const refused = executionReplayRefusal(input.execution);
				if (refused !== undefined) return refused;
				if (this.#hasCapacity() || !this.matches(input.target, input.profile)) return undefined;
				const queryId = analysisQueryId(this.#target ?? snapshotTarget(input.target), this.#binding ?? snapshotBinding(input.profile), input.operation, input.parameters);
				return this.#entries.has(queryId) ? undefined : `the snapshot already holds its ${String(SNAPSHOT_CACHE_ENTRY_CEILING)}-entry maximum`;
			}
			clear() {
				this.#clearEntries();
				this.#target = undefined;
				this.#binding = undefined;
			}
			#clearEntries() {
				this.#entries.clear();
				this.#replayBindings.clear();
				this.#workflowEntries.clear();
				this.#imported = false;
			}
			#hasCapacity() {
				return this.#entries.size + this.#workflowEntries.size < SNAPSHOT_CACHE_ENTRY_CEILING;
			}
		};
	})))();
}

// dist/application/WorkflowAnalysisProfile.js
var workflowRevisions, workflowAnalysisProfile, workflowAnalysisProfileParameters;
function init_WorkflowAnalysisProfile() {
	return (init_WorkflowAnalysisProfile = __esmMin((() => {
		init_analysisProfile();
		init_investigationProviders();
		workflowRevisions = new Map([
			["binary_overview", 5],
			["batch_decompile", 4],
			["trace_feature", 9],
			["get_call_graph", 3],
			["trace_native_values", 3],
			["trace_call_path", 2],
			["inspect_native_dispatch_metadata", 3]
		]);
		workflowAnalysisProfile = (upstream, operation) => createAnalysisProfile(REA_WORKFLOW_PROVIDER, workflowAnalysisProfileParameters(upstream, operation));
		workflowAnalysisProfileParameters = (upstream, operation) => ({
			upstream_analysis_profile: upstream,
			source_limitations: "provider-operation-caveats-v1",
			...operation === "trace_native_values" ? {
				value_flow_limitations: "provider-attributed-v1",
				value_flow_absence: "recorded-versus-unavailable-v1"
			} : {},
			workflow_revision: workflowRevisions.get(operation) ?? 1
		});
	})))();
}

// dist/application/binary/ProfilelessNativeWorkflowSnapshot.js
var profilelessNativeDispatchProfile, profilelessSnapshotMismatch, hasOnlyProfilelessNativeDispatchEntries;
function init_ProfilelessNativeWorkflowSnapshot() {
	return (init_ProfilelessNativeWorkflowSnapshot = __esmMin((() => {
		init_analysisProfile();
		init_analysisSnapshot();
		init_WorkflowAnalysisProfile();
		profilelessNativeDispatchProfile = (route) => {
			const descriptor = route.capabilities.get("inspect_native_dispatch_metadata");
			const profile = descriptor?.analysisProfile;
			if (descriptor === undefined || descriptor.operation !== "inspect_native_dispatch_metadata" || !descriptor.available || descriptor.provider.id !== "native-macos" || profile === undefined || profile.provider.id !== descriptor.provider.id || profile.provider.name !== descriptor.provider.name || profile.provider.version.length === 0) return undefined;
			return structuredClone(profile);
		};
		profilelessSnapshotMismatch = (snapshot, target, profile) => {
			const mismatch = snapshotBindingMismatch(snapshot, target, profile);
			if (mismatch !== undefined) return mismatch;
			if (profile === undefined || snapshot.entries.length !== 0 || !hasOnlyProfilelessNativeDispatchEntries(snapshot.workflow_entries, profile)) return { workflow_scope: "incompatible" };
			return undefined;
		};
		hasOnlyProfilelessNativeDispatchEntries = (entries, profile) => entries.length > 0 && entries.every((entry) => entry.operation === "inspect_native_dispatch_metadata" && analysisProfilesEqual(entry.execution.analysis_profile, workflowAnalysisProfile(profile, entry.operation)));
	})))();
}

// dist/ports/BundleResourceOperations.js
var BUNDLE_NATIVE_RESOURCE_OPERATIONS, BUNDLE_ARTIFACT_RESOURCE_OPERATIONS, BUNDLE_RESOURCE_OPERATIONS, isBundleResourceOperation;
function init_BundleResourceOperations() {
	return (init_BundleResourceOperations = __esmMin((() => {
		BUNDLE_NATIVE_RESOURCE_OPERATIONS = new Set(["inspect_plist"]);
		BUNDLE_ARTIFACT_RESOURCE_OPERATIONS = new Set([
			"decode_interface_builder",
			"inspect_asset_catalog",
			"inspect_keyed_archive"
		]);
		BUNDLE_RESOURCE_OPERATIONS = new Set([...BUNDLE_NATIVE_RESOURCE_OPERATIONS, ...BUNDLE_ARTIFACT_RESOURCE_OPERATIONS]);
		isBundleResourceOperation = (name) => {
			for (const operation of BUNDLE_RESOURCE_OPERATIONS) if (operation === name) return true;
			return false;
		};
	})))();
}

export { AnalysisSnapshotCache, BUNDLE_ARTIFACT_RESOURCE_OPERATIONS, BUNDLE_NATIVE_RESOURCE_OPERATIONS, BUNDLE_RESOURCE_OPERATIONS, hasOnlyProfilelessNativeDispatchEntries, init_AnalysisSnapshotCache, init_BundleResourceOperations, init_ProfilelessNativeWorkflowSnapshot, init_SessionProviderPolicy, init_WorkflowAnalysisProfile, isBundleResourceOperation, isSnapshotCacheable, isSourceEvidenceRetainable, oneShotSnapshotReplayRefusal, profilelessNativeDispatchProfile, profilelessSnapshotMismatch, replaysOnlyFromImportedSnapshot, requestsStandaloneDecompile, requiresNativeSourceAdmissionBeforeReplay, routeAllowsSnapshotReplay, routeProviderIdentity, snapshotNotSavedLimitation, workflowAnalysisProfile, workflowAnalysisProfileParameters };