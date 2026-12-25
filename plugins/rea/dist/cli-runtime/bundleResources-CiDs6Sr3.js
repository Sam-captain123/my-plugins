import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCancelledError, AnalysisCapabilityUnavailableError, AnalysisError, AnalysisSnapshotMismatchError, AnalysisTargetFailureError, EvidenceIntegrityError, NO_TARGET_RECOVERY, NoBinaryOpenError, OwnerCancellation, ProviderAdapterError, ProviderCleanupError, ProviderSelectionError, ResourceSnapshotMismatchError, analysisErrorRemediationAction, cancelledBy, carriedReason, cleanupRetryRemediation, closedAnalysisClientError, compareUnicodeCodePoints, currentAnalysisRefusalSpelling, init_analysisErrorBase, init_analysisErrorCore, init_analysisErrorPresentation, init_analysisErrorProjection, init_analysisErrorRecovery, init_analysisRefusalSpelling, init_configurationErrors, init_doctorProviderIds, init_evidenceErrors, init_internalInvariant, init_jsonValue, init_providerAdapterError, init_providerCleanupError, init_providerSelectionError, init_targetFailure, init_unicodeCodePointOrder, invariantViolation, isAborted, isDoctorProviderId, jsonObjectSchema, jsonValueSchema, primaryAnalysisError, projectAnalysisError, targetFailureOfKind, targetFailureRecovery } from "./cliOutput-BEhRRYpR.js";
import { analysisErrorWithCleanupDependencies, analysisErrorWithCloseRejection, analysisErrorWithCloseRejections, init_analysisErrorCleanup } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ArtifactReaderFailure, ArtifactResourceScope, bindArtifactFileCleanup, init_ArtifactFileOperation, init_ArtifactReader, init_ArtifactResourceScope, init_TextFileWrite, init_resources, writeTextFile } from "./resources-CK9M-Lve.js";
import { analysisProviderIdSchema, analysisProviderSelectorSchema, init_providerSelection } from "./providerSelection-BPT2rx1O.js";
import { bindRegularFileCleanup, init_RegularFileRead } from "./RegularFileRead-CAu4HnYU.js";
import { analysisErrorWithCancellation, init_analysisErrorCancellation } from "./analysisErrorCancellation-DcM_k8HB.js";
import { AbortedWait, init_AbortablePromise, waitForAbortable } from "./AbortablePromise-avMzgOTT.js";
import { init_AppBundleExecutable, resolveAppBundleResourceRoot } from "./AppBundleExecutable-Dl6u7JG_.js";
import { artifactTargetSelectedPath, init_binaryTargetTypes } from "./binaryTargetTypes-WbbORHmu.js";
import { binaryTargetSelection, init_rawBinary, init_targetIdentity, isLegacyRawLoad, rawLoadAddressFields, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { engineCloseReportOf, init_engineCloseReport, retainCloseOutcome } from "./toolOutputSchemaGroups-CgsVBB8R.js";
import { analysisProfileSchema, analysisProfilesEqual, createEvidence, init_analysisProfile, init_evidence, init_evidenceFormat, isUnsupportedEvidenceFormat } from "./evidence-DV6bNxTV.js";
import { bundleExecutableProvenance, init_bundleExecutableProvenance } from "./artifactExtractionSummarySchemas-CE4JzwkE.js";
import { describeValidationFailure, init_validationFailure } from "./validationFailure-DGzf2P5Y.js";
import { init_evidenceValidation, validationIssueOptions } from "./evidenceValidation-CLDEAv3k.js";
import { evidenceBundleForTarget, init_evidenceBundle } from "./evidenceBundle-0vaflmkc.js";
import { init_providerReleaseVerification, providerReleaseVerificationSchema } from "./toolOutputSchemaPrimitives-koa-iVTT.js";
import { AnalysisCleanupRelease, init_analysisCleanupRelease } from "./DarwinHelperCache-ClVQl82v.js";
import { finalizedResult, init_runOwned, runOwned } from "./runOwned-tVNGxzM3.js";
import { createAnalysisExecutionEvidence, init_analysisObservation } from "./analysisObservation-DGV0Blji.js";
import { evidenceBundleExportReceipt, init_EvidenceBundleFiles, init_analysisSnapshot, parsePreparedAnalysisSnapshot, prepareSnapshotEntry, serializeAnalysisSnapshot, snapshotBindingMismatch, snapshotMatchesTarget, snapshotTarget, writeEvidenceBundle } from "./EvidenceBundleFiles-DdFjVpq3.js";
import { init_JsonFiles, readJsonObjectMembersFile } from "./JsonFiles-Yw_Hh_k3.js";
import { admitCompletedAnalysis, admitInvestigationAuthentication, bindFreshNativeExecution, bindSessionEvidenceExecution, bindSnapshotReplayExecution, carrySessionExecutionProvenance, init_InvestigationRetention, init_SessionEvidenceReuse, init_admitCompletedAnalysis, init_recordEvidenceSources, init_sourcePublicationRecovery, recordEvidenceSources, recoverProviderSourceFailure, sessionExecutionEvidenceMetadata, withSessionExecutionProvenance } from "./recordEvidenceSources-DlahDLy4.js";
import { init_BinaryTargetResolver, parseBinaryTarget } from "./BinaryTargetResolver-Dr7r06JF.js";
import { init_ownedProcessAvailability, ownedProcessPrerequisiteAvailability } from "./ownedProcessAvailability-Ze40B47M.js";
import { SharedStartupAttempt, init_SharedStartupAttempt } from "./SharedStartupAttempt-Bef-xt_f.js";
import { AnalysisSnapshotCache, BUNDLE_ARTIFACT_RESOURCE_OPERATIONS, BUNDLE_NATIVE_RESOURCE_OPERATIONS, BUNDLE_RESOURCE_OPERATIONS, hasOnlyProfilelessNativeDispatchEntries, init_AnalysisSnapshotCache, init_BundleResourceOperations, init_ProfilelessNativeWorkflowSnapshot, init_SessionProviderPolicy, init_WorkflowAnalysisProfile, isBundleResourceOperation, isSnapshotCacheable, isSourceEvidenceRetainable, oneShotSnapshotReplayRefusal, profilelessNativeDispatchProfile, profilelessSnapshotMismatch, replaysOnlyFromImportedSnapshot, requestsStandaloneDecompile, requiresNativeSourceAdmissionBeforeReplay, routeAllowsSnapshotReplay, routeProviderIdentity, snapshotNotSavedLimitation, workflowAnalysisProfile } from "./BundleResourceOperations-CbUtmnFH.js";
import { binarySessionStatus, binaryTargetSummary, currentRouteCapability, init_BinarySessionStatus, init_BinaryTargetSummary } from "./BinarySessionStatus-LhaLBKso.js";
import { TOOL_CONTRACTS, init_toolContracts } from "./toolContracts-YDzjvZ31.js";
import { deliverSessionLimitations, init_SessionLimitationContext } from "./SessionLimitationContext-BtUjoG0C.js";
import { EvidenceLedger, init_EvidenceLedger } from "./EvidenceLedger-CoqD-i2X.js";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { setImmediate } from "node:timers/promises";

// dist/ports/ProviderInspectionScope.js
var ProviderInspectionScope;
function init_ProviderInspectionScope() {
	return (init_ProviderInspectionScope = __esmMin((() => {
		ProviderInspectionScope = class {
			#active = true;
			get active() {
				return this.#active;
			}
			close() {
				this.#active = false;
			}
		};
	})))();
}

// dist/application/binary/AnalysisProviderCandidateDiagnostics.js
var withCandidateRejections, candidateRejections, selectedRejection;
function init_AnalysisProviderCandidateDiagnostics() {
	return (init_AnalysisProviderCandidateDiagnostics = __esmMin((() => {
		withCandidateRejections = (status) => ({
			...status,
			rejections: candidateRejections(status)
		});
		candidateRejections = (candidate) => {
			const rejections = [];
			if (candidate.availability.status === "unavailable") rejections.push(selectedRejection(candidate, "availability", candidate.availability));
			if (candidate.targetSupport.status === "unsupported") rejections.push(selectedRejection(candidate, "target", candidate.targetSupport));
			return rejections;
		};
		selectedRejection = (candidate, origin, rejection) => ({
			providerId: candidate.provider.id,
			origin,
			code: rejection.code,
			reason: rejection.reason,
			..."remediation" in rejection ? { remediation: rejection.remediation } : {},
			diagnostics: rejection.diagnostics
		});
	})))();
}

// dist/application/binary/AnalysisProviderEvaluation.js
var evaluateAnalysisProviderCandidate, profileRemediation, rejectedProfile;
function init_AnalysisProviderEvaluation() {
	return (init_AnalysisProviderEvaluation = __esmMin((() => {
		init_analysisProfile();
		init_analysisErrorCore();
		init_analysisErrorBase();
		init_jsonValue();
		init_result();
		init_AnalysisProviderCandidateDiagnostics();
		init_providerAdapterError();
		init_doctorProviderIds();
		init_providerReleaseVerification();
		init_analysisErrorPresentation();
		evaluateAnalysisProviderCandidate = async (candidate, status, target, options = {}) => {
			const { signal } = options;
			if (isAborted(signal)) return err(cancelledBy("open_binary", signal));
			let resolved;
			try {
				resolved = await candidate.resolveAnalysisProfile(target, options);
			} catch (cause) {
				resolved = err(cause instanceof AnalysisError ? cause : new ProviderAdapterError(status.provider.id, "resolve_analysis_profile", {
					cause,
					diagnostics: { reason: "Provider profile resolution threw" }
				}));
			}
			if (!resolved.ok && resolved.error instanceof AnalysisCancelledError) return err(resolved.error);
			if (!resolved.ok) {
				const error = resolved.error;
				const unsupported = targetFailureOfKind(error, "unsupported", "unrecognized");
				const rejection = unsupported !== undefined && error instanceof AnalysisTargetFailureError ? {
					candidate,
					status: withCandidateRejections({
						...status,
						targetSupport: {
							status: "unsupported",
							code: "target_format_unsupported",
							reason: unsupported.detail,
							diagnostics: {
								path: error.path,
								error_tag: error._tag
							}
						}
					})
				} : rejectedProfile(candidate, status, {
					reason: error.message,
					remediation: analysisErrorRemediationAction(error)
				}, { error_tag: error._tag });
				return ok({
					...rejection,
					profileError: error
				});
			}
			if (isAborted(signal)) return err(cancelledBy("open_binary", signal));
			try {
				if (resolved.value.profile === null) return ok(rejectedProfile(candidate, status, {
					reason: "Provider version or analysis profile could not be resolved",
					remediation: profileRemediation(candidate)
				}));
				const profile = analysisProfileSchema.parse(resolved.value.profile);
				const identity = candidate.identity();
				if (profile.provider.id !== identity.id || profile.provider.name !== identity.name || identity.version !== null && profile.provider.version !== identity.version) return ok(rejectedProfile(candidate, status, {
					reason: "Resolved analysis profile has mismatched provider identity",
					remediation: profileRemediation(candidate)
				}));
				const verification = resolved.value.releaseVerification === undefined ? undefined : providerReleaseVerificationSchema.safeParse(resolved.value.releaseVerification);
				if (verification?.success === false) return ok(rejectedProfile(candidate, status, {
					reason: "Provider returned invalid release verification",
					remediation: profileRemediation(candidate)
				}));
				return ok({
					candidate,
					status,
					profile,
					...verification === undefined ? {} : { releaseVerification: verification.data },
					...resolved.value.refreshAfterRetirement === undefined ? {} : { refreshAfterRetirement: resolved.value.refreshAfterRetirement },
					...resolved.value.createClient === undefined ? {} : { createClient: resolved.value.createClient }
				});
			} catch (cause) {
				void cause;
				return ok(rejectedProfile(candidate, status, {
					reason: "Provider returned an invalid analysis profile",
					remediation: profileRemediation(candidate)
				}));
			}
		};
		profileRemediation = (candidate) => {
			const providerId = candidate.identity().id;
			return isDoctorProviderId(providerId) ? `Run rea doctor --provider ${providerId} to check this provider's installation and version, then reopen the target, or select another analysis provider.` : `Check the ${providerId} provider's installation and version against its documented requirements, then reopen the target, or select another analysis provider.`;
		};
		rejectedProfile = (candidate, status, rejection, diagnostics = {}) => ({
			candidate,
			status: withCandidateRejections({
				...status,
				availability: {
					status: "unavailable",
					code: "version_unresolved",
					...rejection,
					diagnostics: jsonObjectSchema.parse({
						...status.availability.diagnostics,
						...diagnostics
					})
				}
			})
		});
	})))();
}

// dist/application/binary/AnalysisProviderRegistry.js
var AnalysisProviderRegistry, candidateStatus, projectCandidateStatus, selectedResult, replaceCandidate, selectionError, selectionRejections, cloneCandidateObservation, providerInspectionFailure;
function init_AnalysisProviderRegistry() {
	return (init_AnalysisProviderRegistry = __esmMin((() => {
		init_ProviderInspectionScope();
		init_resources();
		init_SharedStartupAttempt();
		init_providerAdapterError();
		init_analysisErrorProjection();
		init_providerCleanupError();
		init_providerSelection();
		init_analysisErrorCore();
		init_analysisErrorBase();
		init_analysisCleanupRelease();
		init_providerSelectionError();
		init_jsonValue();
		init_result();
		init_AnalysisProviderEvaluation();
		init_AnalysisProviderCandidateDiagnostics();
		init_unicodeCodePointOrder();
		init_ownedProcessAvailability();
		init_targetFailure();
		AnalysisProviderRegistry = class {
			canInspectWithoutDeepProvider;
			#providers;
			#byId;
			#declaredOperations;
			#defaultSelector;
			#selections = new Set();
			#discoveries = new Set();
			#selectionCleanup = new Set();
			#candidateCleanup = new Map();
			#profileResources = new ArtifactResourceScope();
			#profileOwner = this.#profileResources.forCloseOwners();
			#closing;
			constructor(providers, defaultSelector = "auto", canInspectWithoutDeepProvider) {
				this.canInspectWithoutDeepProvider = canInspectWithoutDeepProvider;
				this.#defaultSelector = analysisProviderSelectorSchema.parse(defaultSelector);
				const byId = new Map();
				const declaredOperations = new Set();
				for (const provider of providers) {
					const identity = provider.identity();
					if (!analysisProviderIdSchema.safeParse(identity.id).success) throw new TypeError(`Invalid analysis provider ID: ${identity.id}`);
					if (byId.has(identity.id)) throw new TypeError(`Duplicate analysis provider ID: ${identity.id}`);
					const providerOperations = new Set();
					for (const capability of provider.capabilities()) {
						if (capability.provider.id !== identity.id || capability.provider.name !== identity.name || capability.provider.version !== identity.version) throw new TypeError(`Provider ${identity.id} published mismatched capability provenance for ${capability.operation}`);
						if (providerOperations.has(capability.operation)) throw new TypeError(`Provider ${identity.id} declares operation ${capability.operation} more than once`);
						providerOperations.add(capability.operation);
						declaredOperations.add(capability.operation);
					}
					byId.set(identity.id, provider);
				}
				this.#providers = Object.freeze([...providers].sort((left, right) => compareUnicodeCodePoints(left.identity().id, right.identity().id)));
				this.#byId = byId;
				this.#declaredOperations = Object.freeze([...declaredOperations].sort((left, right) => compareUnicodeCodePoints(left, right)));
			}
			defaultSelector() {
				return this.#defaultSelector;
			}
			identities() {
				return this.#providers.map((provider) => structuredClone(provider.identity()));
			}
			hasPendingOwnedResources() {
				return this.#selections.size > 0 || this.#discoveries.size > 0 || this.#profileResources.hasPending || [...this.#selectionCleanup].some((error) => error.cleanupIncomplete) || this.#providers.some((provider) => provider.hasPendingOwnedResources?.() === true);
			}
			async #settleClosing() {
				while (this.#closing !== undefined) {
					const closed = await this.#closing;
					if (!closed.ok) return closed;
				}
				return ok(null);
			}
			closeOwnedResources() {
				this.#closing ??= Promise.resolve().then(() => this.#closeOwnedResources()).finally(() => {
					this.#closing = undefined;
				});
				return this.#closing;
			}
			async #closeOwnedResources() {
				const selections = [...this.#selections];
				const discoveries = [...this.#discoveries];
				for (const discovery of discoveries) discovery.close();
				for (const selection of selections) selection.close();
				await Promise.allSettled([...discoveries.map((discovery) => discovery.promise), ...selections.map((selection) => selection.promise)]);
				const failures = [];
				try {
					await this.#profileResources.retryCleanup();
				} catch (cause) {
					const cleanup = ArtifactReaderFailure.cleanupObservation(cause, "provider profile files");
					const failure = new ProviderCleanupError("rea", cleanup.resources, { reason: cleanup.reason }, { cause });
					bindArtifactFileCleanup(cause, failure);
					failures.push(failure);
				}
				for (const provider of this.#providers) {
					if (provider.closeOwnedResources === undefined) continue;
					let result;
					try {
						result = await provider.closeOwnedResources();
					} catch (cause) {
						result = err(cause);
					}
					if (result.ok) {
						this.#candidateCleanup.get(provider)?.confirm();
						this.#candidateCleanup.delete(provider);
					} else {
						const failure = result.error instanceof AnalysisError && result.error.cleanupIncomplete ? result.error : new ProviderCleanupError(provider.identity().id, ["provider-owned resources"], { reason: "provider resource close did not confirm completion" }, {
							cause: result.error,
							cleanupPrimary: result.error instanceof AnalysisError ? result.error : undefined
						});
						failures.push(failure);
						const release = this.#candidateCleanup.get(provider) ?? new AnalysisCleanupRelease();
						release.bind(failure);
						this.#candidateCleanup.set(provider, release);
						this.#selectionCleanup.add(failure);
					}
				}
				for (const failure of this.#selectionCleanup) {
					if (failure.cleanupIncomplete) failures.push(failure);
					else this.#selectionCleanup.delete(failure);
				}
				const distinct = [...new Set(failures)];
				if (distinct.length === 0) return ok(null);
				if (distinct.length === 1) return err(distinct[0]);
				const failure = new ProviderCleanupError("rea", [...new Set(distinct.flatMap((failure) => failure.cleanupResources))], { reason: distinct.map((failure) => failure.message).join("; ") }, { cause: new AggregateError(distinct) });
				if (distinct.every((failure) => failure.cleanupIncomplete)) failure.bindCleanupDependencies(distinct);
				return err(failure);
			}
			declaredOperations() {
				return [...this.#declaredOperations];
			}
			async candidates(target, options = {}) {
				if (options.signal?.aborted) throw cancelledBy("binary_session", options.signal);
				if (this.#closing !== undefined) return this.#providers.map((provider) => ({
					provider: structuredClone(provider.identity()),
					availability: {
						status: "unknown",
						code: null,
						reason: "Provider ownership finalization is in progress; readiness has not been re-observed.",
						diagnostics: { finalization: "in_progress" }
					},
					targetSupport: target === undefined ? {
						status: "unknown",
						code: null,
						reason: "No target is open.",
						diagnostics: {}
					} : {
						status: "unknown",
						code: null,
						reason: "Target support has not been re-observed during provider finalization.",
						diagnostics: {}
					},
					selected: false,
					capabilities: provider.capabilities().map((capability) => structuredClone(capability)),
					selectionSource: null,
					rejections: []
				}));
				const scope = new ProviderInspectionScope();
				const discovery = new SharedStartupAttempt((signal) => Promise.resolve().then(() => this.#discoverCandidates(target, {
					signal,
					scope,
					resourceScope: this.#profileOwner,
					operation: "binary_session"
				})), options.signal);
				this.#discoveries.add(discovery);
				try {
					const result = await discovery.promise;
					if (!result.ok) throw result.error;
					if (discovery.signal.aborted) throw cancelledBy("binary_session", discovery.signal, { diagnostics: { readiness_candidates: jsonValueSchema.parse(result.value) } });
					return result.value;
				} finally {
					scope.close();
					this.#discoveries.delete(discovery);
				}
			}
			async #discoverCandidates(target, context) {
				const { signal, operation } = context;
				if (signal.aborted) return err(cancelledBy(operation, signal));
				const results = await Promise.allSettled(this.#providers.map((provider) => candidateStatus(provider, target, context)));
				const statuses = [];
				const failures = [];
				for (const [index, result] of results.entries()) {
					if (result.status === "fulfilled") statuses.push(result.value);
					else failures.push({
						providerId: this.#providers[index].identity().id,
						error: result.reason instanceof AnalysisError ? result.reason : new ProviderAdapterError(this.#providers[index].identity().id, operation, { cause: result.reason })
					});
				}
				for (const { error } of failures) if (error.cleanupIncomplete) this.#selectionCleanup.add(error);
				if (failures.length > 0) return err(providerInspectionFailure(failures, {
					operation,
					candidates: statuses
				}, signal));
				return ok(statuses);
			}
			async select(target, requestedSelector, options = {}) {
				if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				if (this.#closing !== undefined) {
					const settled = await this.#settleClosing();
					if (!settled.ok) return settled;
				}
				for (const failure of this.#selectionCleanup) if (!failure.cleanupIncomplete) this.#selectionCleanup.delete(failure);
				if ([...this.#selectionCleanup].some((failure) => failure.cleanupIncomplete)) {
					if (this.#selections.size > 0 || this.#discoveries.size > 0) return err([...this.#selectionCleanup].find((failure) => failure.cleanupIncomplete));
					const closed = await this.closeOwnedResources();
					if (!closed.ok) return closed;
				}
				if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				if (this.#closing !== undefined) {
					const admitted = await this.#settleClosing();
					if (!admitted.ok) return admitted;
					if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				}
				const selection = new SharedStartupAttempt((signal) => Promise.resolve().then(() => this.#selectTarget(target, requestedSelector, signal)), options.signal);
				this.#selections.add(selection);
				void selection.promise.then((result) => {
					this.#selections.delete(selection);
					if (!result.ok && result.error.cleanupIncomplete) this.#selectionCleanup.add(result.error);
				}, () => {
					this.#selections.delete(selection);
				});
				const waited = await selection.wait(options.signal);
				if (waited.status !== "cancelled") {
					if (!waited.value.ok) return waited.value;
					if (!selection.signal.aborted) return waited.value;
					return err(cancelledBy("open_binary", selection.signal));
				}
				return err(cancelledBy("open_binary", carriedReason(waited.reason)));
			}
			async #selectTarget(target, requestedSelector, signal) {
				const scope = new ProviderInspectionScope();
				try {
					if (isAborted(signal)) return err(cancelledBy("open_binary", signal));
					const discovery = await this.#discoverCandidates(target, {
						signal,
						scope,
						resourceScope: this.#profileOwner,
						operation: "open_binary"
					});
					if (!discovery.ok) return discovery;
					const baseline = discovery.value;
					const parsedRequest = requestedSelector === undefined ? undefined : analysisProviderSelectorSchema.safeParse(requestedSelector);
					if (parsedRequest !== undefined && !parsedRequest.success) return err(selectionError("invalid_options", typeof requestedSelector === "string" ? requestedSelector : "<invalid>", baseline));
					const request = parsedRequest?.data;
					const selector = request ?? this.#defaultSelector;
					if (isAborted(signal)) return err(cancelledBy("open_binary", signal));
					if (selector === "auto" && this.canInspectWithoutDeepProvider?.(target)) return ok({
						requestedProviderId: selector,
						binding: null,
						candidates: baseline
					});
					if (request === undefined && this.#byId.has(selector) && baseline.length > 0 && baseline.every(({ targetSupport }) => targetSupport.status === "unsupported")) return ok({
						requestedProviderId: selector,
						binding: null,
						candidates: baseline
					});
					if (selector !== "auto") return await this.#selectConcrete({
						target,
						baseline,
						signal,
						scope
					}, selector, request === undefined ? "environment" : "request");
					return await this.#selectAutomatically({
						target,
						baseline,
						signal,
						scope
					});
				} finally {
					scope.close();
				}
			}
			unboundOperationError(operation, selection) {
				const reason = selection.candidates.length > 0 && selection.candidates.every(({ targetSupport }) => targetSupport.status === "unsupported") ? "target_unsupported" : "provider_unavailable";
				return selectionError(reason, selection.requestedProviderId, selection.candidates, { operation });
			}
			async #selectConcrete(context, providerId, source) {
				const { baseline, signal, target, scope } = context;
				const provider = this.#byId.get(providerId);
				if (provider === undefined) return err(selectionError("unknown_provider", providerId, baseline));
				const initial = baseline.find(({ provider: identity }) => identity.id === providerId);
				if (initial === undefined) throw new TypeError("Registered provider is absent from discovery output");
				if (initial.targetSupport.status === "unsupported") return err(selectionError("target_unsupported", providerId, baseline));
				if (initial.availability.status === "unavailable") return err(selectionError("provider_unavailable", providerId, baseline));
				if (initial.targetSupport.status === "unknown") return err(selectionError("provider_unavailable", providerId, baseline));
				const evaluation = await evaluateAnalysisProviderCandidate(provider, initial, target, {
					signal,
					resourceScope: this.#profileOwner,
					scope
				});
				if (!evaluation.ok) return evaluation;
				const evaluated = evaluation.value;
				const statuses = replaceCandidate(baseline, withCandidateRejections(evaluated.status));
				const refusal = evaluated.profileError;
				if (refusal instanceof AnalysisTargetFailureError && targetFailureOfKind(refusal, "unsupported", "unrecognized") !== undefined && !refusal.cleanupIncomplete) return err(selectionError("target_unsupported", providerId, statuses, { refusal: {
					userMessage: refusal.message,
					remediationAction: targetFailureRecovery(refusal.operation, refusal.failure, refusal.related),
					capturedOutput: refusal.capturedOutput,
					diagnostics: refusal.diagnostics,
					partialObservation: refusal.partialObservation,
					cause: refusal
				} }));
				if (refusal !== undefined) return err(refusal);
				if (evaluated.profile === undefined) return err(selectionError("provider_unavailable", providerId, statuses));
				return ok(selectedResult(providerId, source, {
					...evaluated,
					profile: evaluated.profile
				}, statuses));
			}
			async #selectAutomatically(context) {
				const { baseline, signal, target, scope } = context;
				const results = await Promise.all(this.#providers.map(async (provider) => {
					const status = baseline.find(({ provider: identity }) => identity.id === provider.identity().id);
					if (status === undefined) throw new TypeError("Registered provider is absent from discovery output");
					return status.availability.status === "available" && status.targetSupport.status === "supported" ? evaluateAnalysisProviderCandidate(provider, status, target, {
						signal,
						resourceScope: this.#profileOwner,
						scope
					}) : ok({
						candidate: provider,
						status
					});
				}));
				const evaluations = results.flatMap((result) => result.ok ? [result.value] : []);
				const failures = results.flatMap((result, index) => {
					const error = result.ok ? result.value.profileError : result.error;
					return error === undefined ? [] : [{
						providerId: this.#providers[index].identity().id,
						error
					}];
				});
				if (results.some((result) => !result.ok) || failures.some(({ error }) => error.cleanupIncomplete) || isAborted(signal)) return err(providerInspectionFailure(failures, { operation: "resolve_analysis_profile" }, signal));
				const statuses = evaluations.map(({ status }) => withCandidateRejections(status));
				const usable = evaluations.filter((evaluation) => evaluation.profile !== undefined);
				if (usable.length === 0) return ok({
					requestedProviderId: "auto",
					binding: null,
					candidates: statuses
				});
				if (usable.length > 1) return err(selectionError("ambiguous", "auto", usable.map(({ status }) => status), { rejectionCandidates: statuses }));
				const selected = usable[0];
				if (selected === undefined) throw new TypeError("Usable provider selection disappeared");
				return ok(selectedResult("auto", "auto-single-candidate", selected, statuses));
			}
		};
		candidateStatus = async (provider, target, context) => {
			const { signal, scope, resourceScope, operation } = context;
			if (signal.aborted) throw cancelledBy(operation, signal);
			let readiness;
			try {
				readiness = provider.inspectReadinessSnapshot === undefined ? {
					availability: await provider.inspectAvailability({
						signal,
						scope,
						resourceScope
					}),
					capabilities: provider.capabilities()
				} : await provider.inspectReadinessSnapshot({
					signal,
					scope,
					resourceScope
				});
			} catch (cause) {
				const availability = operation === "binary_session" ? ownedProcessPrerequisiteAvailability(cause) : undefined;
				if (availability === undefined) throw cause;
				readiness = {
					availability,
					capabilities: provider.capabilities()
				};
			}
			return await projectCandidateStatus(provider, target, readiness, {
				signal,
				scope,
				resourceScope
			});
		};
		projectCandidateStatus = async (provider, target, readiness, options) => {
			return withCandidateRejections({
				provider: structuredClone(provider.identity()),
				availability: cloneCandidateObservation(readiness.availability),
				targetSupport: target === undefined ? {
					status: "unknown",
					code: null,
					reason: "No target is open.",
					diagnostics: {}
				} : cloneCandidateObservation(await (provider.inspectTargetSupportWithOptions?.(target, options) ?? provider.inspectTargetSupport(target))),
				selected: false,
				capabilities: readiness.capabilities.map((capability) => structuredClone(capability)),
				selectionSource: null,
				rejections: []
			});
		};
		selectedResult = (requestedProviderId, source, evaluated, statuses) => {
			const identity = evaluated.profile.provider;
			const capabilities = evaluated.status.capabilities.map((capability) => ({
				...capability,
				provider: structuredClone(identity)
			}));
			const selectedStatus = withCandidateRejections({
				...evaluated.status,
				provider: structuredClone(identity),
				selected: true,
				capabilities,
				selectionSource: source
			});
			return {
				requestedProviderId,
				binding: {
					provider: evaluated.candidate,
					identity: structuredClone(identity),
					selectionSource: source,
					profile: structuredClone(evaluated.profile),
					...evaluated.releaseVerification === undefined ? {} : { releaseVerification: structuredClone(evaluated.releaseVerification) },
					...evaluated.refreshAfterRetirement === undefined ? {} : { refreshAfterRetirement: evaluated.refreshAfterRetirement },
					...evaluated.createClient === undefined ? {} : { createClient: evaluated.createClient },
					capabilities
				},
				candidates: replaceCandidate(statuses, selectedStatus)
			};
		};
		replaceCandidate = (statuses, replacement) => statuses.map((status) => status.provider.id === replacement.provider.id ? replacement : status);
		selectionError = (reason, requestedProviderId, candidateChoices, options = {}) => new ProviderSelectionError({
			...options.refusal,
			operation: options.operation ?? "open_binary",
			reason,
			requestedProviderId,
			candidateIds: candidateChoices.map(({ provider }) => provider.id),
			rejections: selectionRejections(options.rejectionCandidates ?? candidateChoices)
		});
		selectionRejections = (candidates) => candidates.flatMap(({ rejections }) => rejections);
		cloneCandidateObservation = (observation) => ({
			...observation,
			diagnostics: jsonObjectSchema.parse(observation.diagnostics)
		});
		providerInspectionFailure = (failures, context, signal) => {
			const primary = failures.find(({ error }) => !(error instanceof AnalysisCancelledError)) ?? failures[0];
			if (primary === undefined) return cancelledBy(context.operation === "resolve_analysis_profile" ? "open_binary" : context.operation, carriedReason(signal?.reason));
			if (failures.length === 1 && (context.operation === "resolve_analysis_profile" || context.candidates.length === 0)) return primary.error;
			const cleanupFailures = failures.filter(({ error }) => error.cleanupIncomplete).map(({ error }) => error);
			const options = {
				diagnostics: {
					[context.operation === "resolve_analysis_profile" ? "profile_errors" : "readiness_errors"]: failures.map(({ providerId, error }) => ({
						provider_id: providerId,
						error: projectAnalysisError(error)
					})),
					...context.operation === "resolve_analysis_profile" ? {} : { readiness_candidates: jsonValueSchema.parse(context.candidates) }
				},
				...primary.error.capturedOutput === undefined ? {} : { capturedOutput: primary.error.capturedOutput },
				...primary.error.partialObservation === undefined ? {} : { partialObservation: primary.error.partialObservation },
				...cleanupFailures.length === 0 ? {} : {
					cleanupPrimary: primary.error,
					cleanup: {
						reason: cleanupFailures.map((error) => error.message).join("; "),
						resources: [...new Set(cleanupFailures.flatMap((error) => error.cleanupResources))]
					}
				}
			};
			const failure = primary.error instanceof AnalysisCancelledError ? cancelledBy(context.operation === "resolve_analysis_profile" ? "open_binary" : context.operation, carriedReason(primary.error.cause), { ...options }) : new ProviderAdapterError("rea", context.operation, {
				...options,
				userMessage: projectAnalysisError(primary.error).message,
				cause: new AggregateError(failures.map(({ error }) => error), "Provider inspections failed", { cause: primary.error })
			});
			return failure.bindCleanupDependencies(cleanupFailures);
		};
	})))();
}

// dist/application/investigation/UnknownEvidence.js
var UNKNOWN_REGISTRY_PROVIDER, unknownMutationEvidence, unknownEvidenceLinks;
function init_UnknownEvidence() {
	return (init_UnknownEvidence = __esmMin((() => {
		init_targetIdentity();
		init_evidence();
		UNKNOWN_REGISTRY_PROVIDER = {
			id: "rea-unknown-registry",
			name: "REA residual unknown registry",
			version: "1"
		};
		unknownMutationEvidence = (target, mutation) => createEvidence(target ?? unknownTarget("not-observed"), UNKNOWN_REGISTRY_PROVIDER, {
			predicateType: "rea.residual-unknown-mutation",
			operation: mutation.operation,
			parameters: { ...mutation.input },
			result: mutation.operation === "record_unknown" ? {
				action: "record",
				question: mutation.input.question,
				required_authority: mutation.input.required_authority,
				required_confidence: mutation.input.required_confidence
			} : {
				action: "update",
				status: mutation.input.status
			},
			confidence: "derived",
			authority: "analyst-inference",
			evidenceLinks: unknownEvidenceLinks(mutation.input),
			limitations: ["Registry mutation evidence records analyst intent, not proof of the answer."]
		});
		unknownEvidenceLinks = (input) => [...new Set([
			...input.supporting_evidence_ids,
			...input.contradicting_evidence_ids,
			..."resolution" in input && input.resolution !== null ? input.resolution.evidence_ids : []
		])];
	})))();
}

// dist/application/investigation/InvestigationRecords.js
var InvestigationRecords;
function init_InvestigationRecords() {
	return (init_InvestigationRecords = __esmMin((() => {
		init_EvidenceLedger();
		init_UnknownEvidence();
		init_InvestigationRetention();
		InvestigationRecords = class {
			retentionPolicy;
			#evidence;
			constructor(retentionPolicy = {}) {
				this.retentionPolicy = retentionPolicy;
				this.#evidence = new EvidenceLedger(retentionPolicy);
			}
			statistics() {
				return this.#evidence.statistics();
			}
			admitRecoveryObservation(input, operation, additional) {
				return admitInvestigationAuthentication(input, operation, this.retentionPolicy, additional);
			}
			recordEvidence(evidence) {
				return this.#evidence.record(evidence);
			}
			recordEvidenceWithMetadata(evidence) {
				return this.#evidence.recordWithMetadata(evidence);
			}
			hasEvidence(evidenceId) {
				return this.#evidence.has(evidenceId);
			}
			evidenceById(evidenceId) {
				return this.#evidence.get(evidenceId);
			}
			evidenceForAnalysis(evidenceId) {
				return this.#evidence.forAnalysis(evidenceId);
			}
			recordsForAnalysis() {
				return this.#evidence.recordsForAnalysis();
			}
			exportEvidenceBundle() {
				return this.#evidence.export();
			}
			evidenceInspectionRecords() {
				return this.#evidence.evidenceInspectionRecords();
			}
			immutableEvidenceBundle() {
				return this.#evidence.immutableBundle();
			}
			mergeEvidenceBundle(bundle) {
				return this.#evidence.import(bundle);
			}
			clear() {
				this.#evidence.clear();
			}
			recordUnknown(input, target) {
				const admitted = admitInvestigationAuthentication(input, "record_unknown", this.retentionPolicy);
				if (!admitted.ok) return admitted;
				return this.#evidence.recordUnknown(input, unknownMutationEvidence(target, {
					operation: "record_unknown",
					input
				}));
			}
			recordEvidenceWithUnknown(evidence, input) {
				const admitted = admitInvestigationAuthentication(input, "record_unknown", this.retentionPolicy);
				if (!admitted.ok) return admitted;
				return this.#evidence.recordWithUnknown(evidence, input, unknownMutationEvidence(undefined, {
					operation: "record_unknown",
					input
				}));
			}
			updateUnknown(input, target) {
				const admitted = admitInvestigationAuthentication(input, "update_unknown", this.retentionPolicy);
				if (!admitted.ok) return admitted;
				const evidence = unknownMutationEvidence(target, {
					operation: "update_unknown",
					input
				});
				return this.#evidence.updateUnknown(input, evidence);
			}
			listUnknowns(filters = {}) {
				return this.#evidence.listUnknowns(filters);
			}
			listUnknownsPage(query = {}) {
				return this.#evidence.listUnknownsPage(query);
			}
			verifyUnknownResolution(unknownId) {
				return this.#evidence.verifyUnknownResolution(unknownId);
			}
		};
	})))();
}

// dist/providers/AnalysisClientCleanup.js
var closeAnalysisClient;
function init_AnalysisClientCleanup() {
	return (init_AnalysisClientCleanup = __esmMin((() => {
		init_providerCleanupError();
		init_result();
		init_analysisErrorBase();
		closeAnalysisClient = async (client, providerId, options = {}, closeRejectionRelease) => {
			const reported = new Set();
			const report = (failure) => {
				if (reported.has(failure)) return;
				reported.add(failure);
				options.onCleanupFailure?.(failure);
			};
			let result;
			try {
				result = await client.close({
					...options,
					...options.onCleanupFailure === undefined ? {} : { onCleanupFailure: report }
				});
			} catch (cause) {
				if (cause instanceof AnalysisError && cause.cleanupIncomplete) {
					result = err(cause);
				} else {
					const failure = new ProviderCleanupError(providerId, ["provider-client"], { reason: "provider client close rejected unexpectedly" }, { cause });
					if (closeRejectionRelease !== undefined) failure.bindCleanupReleaseClaim(closeRejectionRelease);
					result = err(failure);
				}
			}
			if (!result.ok) report(result.error);
			return result;
		};
	})))();
}

// dist/application/binary/CompositeProvider.js
var compositeProviderIdentity, allClientsReleased, closeCompositeClients, executeCompositeHealth, CompositeProvider;
function init_CompositeProvider() {
	return (init_CompositeProvider = __esmMin((() => {
		init_analysisErrorCore();
		init_providerCleanupError();
		init_analysisCleanupRelease();
		init_providerAdapterError();
		init_analysisErrorProjection();
		init_result();
		init_AnalysisClientCleanup();
		init_engineCloseReport();
		init_unicodeCodePointOrder();
		compositeProviderIdentity = (identities) => ({
			id: `composite:${identities.map(({ id }) => id).sort().join("+")}`,
			name: "REA composite analysis provider",
			version: null
		});
		allClientsReleased = (releases) => ({ get cleanupReleased() {
			return releases.every((release) => release.cleanupReleased);
		} });
		closeCompositeClients = (identity, clients) => {
			const releases = new WeakMap();
			return async (options) => {
				const outcomes = await Promise.all([...clients.entries()].map(async ([provider, client]) => {
					const providerId = provider.identity().id;
					let release = releases.get(client);
					if (release === undefined) {
						release = new AnalysisCleanupRelease();
						releases.set(client, release);
					}
					if (release.cleanupReleased) return {
						providerId,
						release,
						result: ok(null)
					};
					const result = await closeAnalysisClient(client, providerId, options, release);
					if (result.ok) release.confirm();
					return {
						providerId,
						release,
						result
					};
				}));
				const failures = outcomes.flatMap(({ providerId, release, result }) => result.ok ? [] : [{
					providerId,
					release,
					error: result.error
				}]);
				const report = engineCloseReportOf(...outcomes.map(({ result }) => result));
				if (failures.length === 0) return ok(report);
				if (failures.length === 1) {
					const failure = failures[0];
					if (failure !== undefined) return err(retainCloseOutcome(failure.error, report));
				}
				const unknownReleases = failures.flatMap(({ error, release }) => error.carriesCleanup ? [] : [release]);
				const aggregate = new ProviderCleanupError(identity.id, [], {
					reason: "Multiple composed provider clients could not be confirmed closed.",
					failures: failures.map(({ providerId, error }) => ({
						provider_id: providerId,
						message: error.message,
						resources: [...error.cleanupResources],
						...error.diagnostics === undefined ? {} : { diagnostics: error.diagnostics }
					}))
				}, {
					remediationAction: [...new Set(failures.map(({ error }) => projectAnalysisError(error).remediation.action))].join("\n"),
					cause: new AggregateError(failures.map(({ error }) => error), "Composed provider cleanup failed.")
				}).bindCleanupDependencies(failures.map(({ error }) => error)).bindCleanupReleaseClaim(allClientsReleased(unknownReleases));
				return err(retainCloseOutcome(aggregate, report));
			};
		};
		executeCompositeHealth = async (identity, clients, options) => {
			for (const [provider, client] of clients) {
				const health = client.operationHealthSnapshot?.();
				if (health !== undefined && health.state !== "idle" && health.state !== "busy") return err(new ProviderAdapterError(provider.identity().id, "health", { diagnostics: { reason: `instantiated provider client is ${health.state}` } }));
				const checked = await client.execute("health", {}, options);
				if (!checked.ok) return checked;
			}
			return ok({
				result: null,
				rawResult: null,
				provider: identity,
				limitations: [],
				locations: [],
				subject: null
			});
		};
		CompositeProvider = class {
			providers;
			#identity;
			#capabilities;
			#providerByOperation;
			#boundClientFactories;
			constructor(providers, boundClientFactories = new Map()) {
				this.providers = providers;
				this.#boundClientFactories = boundClientFactories;
				if (providers.length === 0) throw new RangeError("CompositeProvider requires at least one provider");
				this.#identity = Object.freeze(compositeProviderIdentity(providers.map((provider) => provider.identity())));
				const routes = new Map();
				const capabilities = [];
				for (const provider of providers) {
					for (const descriptor of provider.capabilities()) {
						if (routes.has(descriptor.operation)) throw new TypeError(`Multiple providers declare operation ${descriptor.operation}`);
						routes.set(descriptor.operation, provider);
						capabilities.push(descriptor);
					}
				}
				this.#providerByOperation = routes;
				this.#capabilities = Object.freeze(capabilities.sort((left, right) => compareUnicodeCodePoints(left.operation, right.operation) || compareUnicodeCodePoints(left.provider.id, right.provider.id)));
			}
			identity() {
				return this.#identity;
			}
			capabilities() {
				return this.#capabilities;
			}
			createClient(target, profile, context) {
				const clients = new Map();
				const clientFor = (provider) => {
					const existing = clients.get(provider);
					if (existing !== undefined) return existing;
					const providerProfile = profile?.provider.id === provider.identity().id ? profile : undefined;
					const factory = this.#boundClientFactories.get(provider.identity().id);
					const created = factory !== undefined && providerProfile !== undefined ? factory(target, providerProfile, context) : provider.createClient(target, providerProfile, context);
					clients.set(provider, created);
					return created;
				};
				let closed = false;
				const closeClients = closeCompositeClients(this.#identity, clients);
				const close = (options) => {
					closed = true;
					return closeClients(options);
				};
				return {
					executeIfReady: (operation, parameters, options) => {
						const provider = this.#providerByOperation.get(operation);
						const client = provider === undefined || closed ? undefined : clients.get(provider);
						return client?.executeIfReady?.(operation, parameters, options) ?? Promise.resolve(undefined);
					},
					execute: async (operation, parameters, options) => {
						if (closed) return err(closedAnalysisClientError(this.#identity.id, operation));
						if (operation === "health") return executeCompositeHealth(this.#identity, clients, options);
						const provider = this.#providerByOperation.get(operation);
						return provider === undefined ? Promise.resolve(err(new AnalysisCapabilityUnavailableError(this.#identity.id, operation, "operation is not declared by this provider set"))) : clientFor(provider).execute(operation, parameters, options);
					},
					runtimeLineageSnapshots: () => [...clients.values()].flatMap((client) => client.runtimeLineageSnapshots?.() ?? []).sort((left, right) => compareUnicodeCodePoints(left.provider.id, right.provider.id)),
					requestActivitySnapshots: () => [...clients.values()].flatMap((client) => client.requestActivitySnapshots?.() ?? []).sort((left, right) => compareUnicodeCodePoints(left.provider.id, right.provider.id)),
					reuseReadiness: () => {
						if (closed) return "blocked";
						const states = [...clients.values()].map((client) => client.reuseReadiness?.() ?? "unknown");
						if (states.some((state) => state === "blocked")) return "blocked";
						return states.some((state) => state === "unknown") ? "unknown" : "ready";
					},
					unsavedCloseReport: () => [...clients.values()].map((client) => client.unsavedCloseReport?.() ?? null).find((report) => report !== null) ?? null,
					operationHealthSnapshot: () => {
						const snapshots = [...clients.values()].map((client) => client.operationHealthSnapshot?.());
						const failed = snapshots.find((snapshot) => snapshot !== undefined && (snapshot.state === "exited" || snapshot.state === "unreachable" || snapshot.state === "not_started"));
						if (failed !== undefined) return failed;
						const nonIdle = snapshots.find((snapshot) => snapshot !== undefined && snapshot.state !== "idle");
						if (nonIdle !== undefined) return nonIdle;
						if (snapshots.some((snapshot) => snapshot === undefined)) return undefined;
						return snapshots[0];
					},
					close
				};
			}
		};
	})))();
}

// dist/application/OperationAlternatives.js
var INSTRUCTION_OBSERVATIONS, OPERATION_ALTERNATIVES, offeredOperationAlternatives, alternativeProviderFor;
function init_OperationAlternatives() {
	return (init_OperationAlternatives = __esmMin((() => {
		init_unicodeCodePointOrder();
		INSTRUCTION_OBSERVATIONS = {
			question: "instruction-level questions",
			alternatives: [
				{
					operation: "inspect_native_instruction",
					observes: "the decoded instruction or data at one exact address, with its length and static flow"
				},
				{
					operation: "read_function_instructions",
					observes: "one analyzed procedure's instruction listing in address order"
				},
				{
					operation: "procedure_assembly",
					observes: "one analyzed procedure's assembly text"
				}
			],
			limitation: "None navigates arbitrary analyzed objects such as data or addresses outside a procedure, and neither listing order nor address plus length proves executed control flow."
		};
		OPERATION_ALTERNATIVES = new Map([["next_address", INSTRUCTION_OBSERVATIONS], ["prev_address", INSTRUCTION_OBSERVATIONS]]);
		offeredOperationAlternatives = (operation, isOffered) => {
			const relation = OPERATION_ALTERNATIVES.get(operation);
			if (relation === undefined) return undefined;
			const offered = relation.alternatives.filter((alternative) => isOffered(alternative.operation));
			if (offered.length === 0) return undefined;
			const described = offered.map(({ operation: alternative, observes }) => `${alternative} (${observes})`);
			const listed = described.length === 1 ? described[0] : `${described.slice(0, -1).join(", ")} and ${described.at(-1)}`;
			return {
				operations: offered.map((alternative) => alternative.operation),
				remediation: `For ${relation.question}, the current provider offers ${listed}. ${relation.limitation} Running ${operation} itself requires a provider that declares it.`
			};
		};
		alternativeProviderFor = (operation, candidates) => {
			const qualifying = candidates.filter((candidate) => candidate.available && candidate.targetSupported && candidate.operations.some((declared) => declared.operation === operation && declared.available)).map((candidate) => candidate.provider.id).sort(compareUnicodeCodePoints);
			const [providerId] = qualifying;
			return providerId === undefined ? undefined : { providerId };
		};
	})))();
}

// dist/application/binary/SessionProviderRouter.js
var SessionProviderRouter, selectableRoute, emptyClient, emptyProviderIdentity, capabilityMap, assertDisjoint, assertUniqueProviderIds;
function init_SessionProviderRouter() {
	return (init_SessionProviderRouter = __esmMin((() => {
		init_analysisErrorCore();
		init_providerSelectionError();
		init_result();
		init_AnalysisProviderRegistry();
		init_CompositeProvider();
		init_OperationAlternatives();
		SessionProviderRouter = class SessionProviderRouter {
			registry;
			auxiliaryProviders;
			route;
			constructor(registry, auxiliaryProviders, route) {
				this.registry = registry;
				this.auxiliaryProviders = auxiliaryProviders;
				this.route = route;
			}
			static selectable(registry, auxiliaryProviders) {
				const identities = [...registry.identities(), ...auxiliaryProviders.map((provider) => provider.identity())];
				assertUniqueProviderIds(identities);
				const auxiliaryOperations = assertDisjoint(auxiliaryProviders);
				for (const operation of registry.declaredOperations()) if (auxiliaryOperations.has(operation)) throw new TypeError(`Deep and auxiliary providers both declare operation ${operation}`);
				const initialRoute = selectableRoute(auxiliaryProviders, undefined);
				return new SessionProviderRouter(registry, [...auxiliaryProviders], initialRoute);
			}
			initialRoute() {
				return this.route;
			}
			auxiliaryOnly() {
				return new SessionProviderRouter(new AnalysisProviderRegistry([]), this.auxiliaryProviders, this.route);
			}
			closeOwnedResources() {
				return this.registry.closeOwnedResources();
			}
			hasPendingOwnedResources() {
				return this.registry.hasPendingOwnedResources();
			}
			async resolve(target, providerId, signal) {
				const resolutionOptions = signal === undefined ? undefined : { signal };
				const selected = await this.registry.select(target, providerId, resolutionOptions);
				return selected.ok ? ok(selectableRoute(this.auxiliaryProviders, selected.value)) : selected;
			}
			async refreshAfterRetirement(route, target, signal) {
				if (route.refreshAfterRetirement !== true || route.binding === null) return ok(route);
				const refreshed = await this.registry.select(target, route.binding.identity.id, signal === undefined ? {} : { signal });
				if (!refreshed.ok) return refreshed;
				return ok(selectableRoute(this.auxiliaryProviders, {
					...refreshed.value,
					requestedProviderId: route.selection?.requestedProviderId ?? refreshed.value.requestedProviderId,
					binding: refreshed.value.binding === null ? null : {
						...refreshed.value.binding,
						selectionSource: route.binding.selectionSource
					}
				}));
			}
			async candidateStatuses(route, options = {}) {
				const { signal, target, refresh = false } = options;
				const candidates = refresh && route.selection !== undefined ? await this.registry.candidates(target, signal === undefined ? {} : { signal }) : route.selection?.candidates ?? await this.registry.candidates(undefined, signal === undefined ? {} : { signal });
				const binding = route.binding;
				if (binding === null) return candidates;
				return candidates.map((candidate) => {
					const selected = candidate.provider.id === binding.identity.id;
					return {
						...candidate,
						selected,
						selectionSource: selected ? binding.selectionSource : null
					};
				});
			}
			alternativeProviderFor(route, operation) {
				const binding = route.binding;
				if (binding === null) return undefined;
				return alternativeProviderFor(operation, (route.selection?.candidates ?? []).filter((candidate) => candidate.provider.id !== binding.identity.id).map((candidate) => ({
					provider: candidate.provider,
					available: candidate.availability.status === "available",
					targetSupported: candidate.targetSupport.status === "supported",
					operations: candidate.capabilities
				})));
			}
			unboundOperationError(operation, route) {
				if (route.binding !== null || route.selection === undefined || !this.registry.declaredOperations().includes(operation)) return undefined;
				return this.registry.unboundOperationError(operation, route.selection);
			}
		};
		selectableRoute = (auxiliaryProviders, selection) => {
			const binding = selection?.binding ?? null;
			const providers = [...auxiliaryProviders, ...binding === null ? [] : [binding.provider]];
			const provider = binding === null && providers.length === 1 ? providers[0] : providers.length === 0 ? undefined : new CompositeProvider(providers, binding?.createClient === undefined ? new Map() : new Map([[binding.identity.id, binding.createClient]]));
			const identity = provider?.identity() ?? emptyProviderIdentity();
			const capabilities = capabilityMap([...auxiliaryProviders.flatMap((auxiliary) => auxiliary.capabilities()), ...binding?.capabilities ?? []]);
			return {
				identity,
				capabilities,
				profile: binding?.profile ?? null,
				...binding?.refreshAfterRetirement === undefined ? {} : { refreshAfterRetirement: binding.refreshAfterRetirement },
				binding,
				selection,
				createClient: (target, context) => provider?.createClient(target, binding?.profile, context) ?? emptyClient(identity)
			};
		};
		emptyClient = (identity) => ({
			execute: (operation) => operation === "health" ? Promise.resolve(ok({
				result: null,
				rawResult: null,
				provider: identity,
				limitations: [],
				locations: [],
				subject: null
			})) : Promise.resolve(err(new AnalysisCapabilityUnavailableError(identity.id, operation, "operation is not declared by this provider set"))),
			close: () => Promise.resolve(ok(null))
		});
		emptyProviderIdentity = () => ({
			id: "composite:none",
			name: "REA composite analysis provider",
			version: null
		});
		capabilityMap = (capabilities) => new Map(capabilities.map((descriptor) => [descriptor.operation, descriptor]));
		assertDisjoint = (providers) => {
			const routes = new Set();
			for (const provider of providers) for (const { operation } of provider.capabilities()) {
				if (routes.has(operation)) throw new TypeError(`Multiple auxiliary providers declare operation ${operation}`);
				routes.add(operation);
			}
			return routes;
		};
		assertUniqueProviderIds = (identities) => {
			const ids = new Set();
			for (const identity of identities) {
				if (ids.has(identity.id)) throw new TypeError(`Duplicate configured provider ID: ${identity.id}`);
				ids.add(identity.id);
			}
		};
	})))();
}

// dist/application/binary/openTargetOverwrite.js
var overwriteExceptOpenTarget;
function init_openTargetOverwrite() {
	return (init_openTargetOverwrite = __esmMin((() => {
		overwriteExceptOpenTarget = (overwrite, target) => overwrite && target !== undefined ? { exceptOpenTarget: target.callerInputPath === undefined ? [target.path] : [target.path, target.callerInputPath] } : overwrite;
	})))();
}

// dist/application/binary/AnalysisSnapshotFiles.js
var READ_OPERATION, readAnalysisSnapshot, locateEntryFailure, snapshotEntryReader, writeAnalysisSnapshot, snapshotValidationError;
function init_AnalysisSnapshotFiles() {
	return (init_AnalysisSnapshotFiles = __esmMin((() => {
		init_analysisSnapshot();
		init_evidenceErrors();
		init_result();
		init_validationFailure();
		init_evidenceValidation();
		init_evidenceFormat();
		init_analysisErrorCore();
		init_JsonFiles();
		init_resources();
		READ_OPERATION = "open_binary";
		readAnalysisSnapshot = async (path, signal, resources) => {
			const entries = snapshotEntryReader("provider");
			const workflows = snapshotEntryReader("workflow");
			const header = {};
			const metadata = new Map([
				"target",
				"binding",
				"evidence_bundle"
			].map((name) => [name, {
				mode: "value",
				begin: () => {
					delete header[name];
				},
				accept: (value) => {
					header[name] = value;
				},
				reject: (cause) => {
					throw cause;
				}
			}]));
			try {
				const loaded = await readJsonObjectMembersFile(path, [new Map([["entries", entries.reader], ["workflow_entries", workflows.reader]]), metadata], signal, resources, READ_OPERATION);
				if (!loaded.ok) return loaded;
				signal?.throwIfAborted();
				const snapshot = parsePreparedAnalysisSnapshot(header, entries.finish(), workflows.finish());
				await setImmediate();
				signal?.throwIfAborted();
				return ok(snapshot);
			} catch (cause) {
				if (signal?.aborted === true) return err(cancelledBy(READ_OPERATION, signal));
				return err(snapshotValidationError(cause));
			}
		};
		locateEntryFailure = (cause, collection, index) => cause instanceof z.ZodError ? new z.ZodError(cause.issues.map((issue) => ({
			...issue,
			path: [
				collection,
				index,
				...issue.path
			]
		}))) : cause;
		snapshotEntryReader = (kind) => {
			const collection = kind === "provider" ? "entries" : "workflow_entries";
			let seen = false;
			let entries = [];
			let failure;
			const reader = {
				mode: "array",
				begin: () => {
					seen = true;
					entries = [];
					failure = undefined;
				},
				accept: (value) => {
					if (failure !== undefined) return;
					try {
						entries.push(prepareSnapshotEntry(value, kind));
					} catch (cause) {
						throw locateEntryFailure(cause, collection, entries.length);
					}
				},
				reject: (cause) => {
					failure ??= { cause };
				}
			};
			return {
				reader,
				finish: () => {
					if (!seen) throw new TypeError(`Analysis snapshot ${collection} is missing`);
					if (failure !== undefined) throw failure.cause;
					return entries;
				}
			};
		};
		writeAnalysisSnapshot = async (snapshot, path, overwrite, resources, recovery) => {
			let encoded;
			try {
				encoded = serializeAnalysisSnapshot(snapshot);
			} catch (cause) {
				return err(snapshotValidationError(cause));
			}
			return writeTextFile(encoded, path, overwrite, resources, recovery);
		};
		snapshotValidationError = (cause) => {
			const message = cause instanceof z.ZodError ? `Analysis snapshot validation failed ${describeValidationFailure(cause)}` : cause instanceof TypeError || isUnsupportedEvidenceFormat(cause) ? cause.message : "Analysis snapshot validation failed";
			return new EvidenceIntegrityError(message, {
				cause,
				...validationIssueOptions(cause, [])
			});
		};
	})))();
}

// dist/application/binary/BinarySessionRecords.js
var invalidatedSnapshot, snapshotUnavailable, BinarySessionRecords;
function init_BinarySessionRecords() {
	return (init_BinarySessionRecords = __esmMin((() => {
		init_SessionEvidenceReuse();
		init_analysisProfile();
		init_evidenceBundle();
		init_evidenceErrors();
		init_analysisErrorCore();
		init_result();
		init_AnalysisSnapshotCache();
		init_InvestigationRecords();
		init_openTargetOverwrite();
		init_resources();
		init_RegularFileRead();
		init_AnalysisSnapshotFiles();
		init_providerCleanupError();
		init_WorkflowAnalysisProfile();
		init_ProfilelessNativeWorkflowSnapshot();
		invalidatedSnapshot = (reason) => new EvidenceIntegrityError(reason, { userMessage: `${reason}. Export session observations through export_evidence_bundle if needed. Close the active target without saving a snapshot, then reopen it before importing or saving a snapshot.` });
		snapshotUnavailable = (reason) => new AnalysisCapabilityUnavailableError("rea", "export_analysis_snapshot", reason, {
			userMessage: `Analysis snapshot unavailable: ${reason}`,
			remediationAction: "Export session observations with export_evidence_bundle if needed, or call close_binary without snapshot_path to close the session."
		});
		BinarySessionRecords = class {
			#records;
			fileResources = new ArtifactResourceScope();
			resourceScope = {
				retain: (owner, resource) => this.fileResources.retain({
					kind: "lease",
					resource,
					lease: { release: () => owner.close() }
				}),
				run: (operation) => this.fileResources.run(operation)
			};
			get hasPendingFileResources() {
				return this.fileResources.hasPending;
			}
			#snapshot = new AnalysisSnapshotCache();
			#snapshotInvalidated = false;
			#investigationDisposed = false;
			#snapshotListeners = new Set();
			constructor(records = new InvestigationRecords()) {
				this.#records = records;
			}
			onAnalysisSnapshotChanged(listener) {
				this.#snapshotListeners.add(listener);
				return () => this.#snapshotListeners.delete(listener);
			}
			recordEvidence(evidence) {
				if (this.#investigationDisposed) return err(cancelledBy("record_evidence", OwnerCancellation.ownerClosed));
				const recorded = this.#records.recordEvidenceWithMetadata(evidence);
				if (!recorded.ok) return recorded;
				this.#snapshot.refreshEvidenceMetadata(recorded.value.replacements);
				if (recorded.value.disposition === "added" || recorded.value.replacements.length > 0) this.#emitSnapshotChanged();
				return ok(recorded.value.disposition);
			}
			admitRecoveryObservation(input, operation, additional) {
				return this.#records.admitRecoveryObservation(input, operation, additional);
			}
			retainedEvidenceCount() {
				return this.#records.statistics().evidenceRecords;
			}
			hasEvidence(evidenceId) {
				return this.#records.hasEvidence(evidenceId);
			}
			evidenceById(evidenceId) {
				return this.#records.evidenceById(evidenceId);
			}
			evidenceForAnalysis(evidenceId) {
				return this.#records.evidenceForAnalysis(evidenceId);
			}
			recordsForAnalysis() {
				return this.#records.recordsForAnalysis();
			}
			exportEvidenceBundle() {
				return this.#records.exportEvidenceBundle();
			}
			evidenceInspectionRecords() {
				return this.#records.evidenceInspectionRecords();
			}
			immutableEvidenceBundle() {
				return this.#records.immutableEvidenceBundle();
			}
			readAnalysisSnapshot(path, signal) {
				return readAnalysisSnapshot(path, signal, this.fileResources);
			}
			writeAnalysisSnapshot(snapshot, path, overwrite) {
				return writeAnalysisSnapshot(snapshot, path, overwriteExceptOpenTarget(overwrite, this.activeAnalysisBinding()?.target), this.fileResources, { operation: "close_binary" });
			}
			async closeFileResources() {
				try {
					await this.fileResources.retryCleanup();
					return ok(null);
				} catch (cause) {
					const observation = ArtifactReaderFailure.cleanupObservation(cause, "analysis session files");
					const error = new ProviderCleanupError("rea", observation.resources, { reason: observation.reason }, {
						cause,
						operation: "close_binary"
					});
					bindRegularFileCleanup(cause, error);
					return err(error);
				}
			}
			importEvidenceBundle(bundle) {
				if (this.#investigationDisposed) return err(cancelledBy("import_evidence_bundle", OwnerCancellation.ownerClosed));
				const imported = this.#records.mergeEvidenceBundle(bundle);
				if (!imported.ok) return imported;
				this.#snapshot.refreshEvidenceMetadata(imported.value.replacements);
				if (imported.value.changed) this.#emitSnapshotChanged();
				return ok({
					recordsAdded: imported.value.recordsAdded,
					unknownsAdded: imported.value.unknownsAdded,
					totalRecords: this.#records.statistics().evidenceRecords
				});
			}
			exportAnalysisSnapshot() {
				const active = this.activeAnalysisBinding();
				if (this.#snapshotInvalidated) return err(invalidatedSnapshot("Analysis snapshots are unavailable because analysis metadata may have changed"));
				const target = active?.target;
				const profile = active?.profile ?? active?.profilelessWorkflowProfile ?? undefined;
				if (target !== undefined && profile === undefined) return err(snapshotUnavailable("The active target has no provider analysis profile for a snapshot."));
				if (active?.profile === null && (target === undefined || profile === undefined || !this.#snapshot.matches(target, profile) || this.#snapshot.entries().length !== 0 || !hasOnlyProfilelessNativeDispatchEntries(this.#snapshot.workflowEntries(), profile))) return err(snapshotUnavailable("The active session does not have a supported snapshot binding with replayable workflow observations for this target."));
				return this.#snapshot.export(target, profile, target === undefined ? this.#records.immutableEvidenceBundle() : evidenceBundleForTarget(this.#records.immutableEvidenceBundle(), target.sha256));
			}
			importAnalysisSnapshot(snapshot) {
				if (this.#investigationDisposed) return err(cancelledBy("import_analysis_snapshot", OwnerCancellation.ownerClosed));
				const active = this.activeAnalysisBinding();
				if (active !== undefined && this.#snapshotInvalidated) return err(invalidatedSnapshot("Analysis snapshots cannot be imported because analysis metadata may have changed"));
				const profile = active?.profile ?? active?.profilelessWorkflowProfile;
				if (active?.profile === null) {
					const mismatch = profilelessSnapshotMismatch(snapshot, active.target, profile);
					if (mismatch !== undefined) return err(new AnalysisSnapshotMismatchError("Analysis snapshot is not bound to the active native dispatch reader", mismatch));
				}
				const imported = this.#snapshot.import(snapshot, active === undefined ? undefined : profile === undefined ? undefined : {
					target: active.target,
					profile
				}, (bundle) => {
					const imported = this.#records.mergeEvidenceBundle(bundle);
					if (!imported.ok) return imported;
					this.#snapshot.refreshEvidenceMetadata(imported.value.replacements);
					return ok(imported.value.recordsAdded);
				});
				if (imported.ok) this.#emitSnapshotChanged();
				return imported;
			}
			snapshotMismatch(target, profile) {
				return this.#snapshot.mismatch(target, profile ?? undefined);
			}
			selectSnapshot(target, profile) {
				this.#snapshot.select(target, profile);
				this.#emitSnapshotChanged();
			}
			lookupSnapshot(target, profile, operation, parameters, context) {
				if (this.#snapshotInvalidated) return undefined;
				if (!this.#snapshot.holdsImportedSnapshot && replaysOnlyFromImportedSnapshot(operation, parameters, context)) return undefined;
				const replay = this.#snapshot.lookup(target, profile, operation, parameters, (id) => this.evidenceForAnalysis(id));
				if (replay?.evidenceId === undefined) return replay;
				const source = this.evidenceForAnalysis(replay.evidenceId);
				return source === undefined ? replay : bindSnapshotReplayExecution(replay, source);
			}
			snapshotRecordingRefusal(input) {
				return this.#snapshotInvalidated ? "a metadata write in this session invalidated its snapshot" : this.#snapshot.recordingRefusal(input);
			}
			recordSnapshot(input) {
				if (this.#snapshotInvalidated) return;
				this.#snapshot.record(input, (id) => this.evidenceForAnalysis(id));
				this.#emitSnapshotChanged();
			}
			recordWorkflowSnapshot(input) {
				const active = this.activeAnalysisBinding();
				if (active === undefined) return err(new EvidenceIntegrityError("Workflow snapshot entries require an active concrete provider profile"));
				if (this.#snapshotInvalidated) return ok(null);
				const profile = active.profile ?? active.profilelessWorkflowProfile;
				if (profile === undefined || !analysisProfilesEqual(profile, input.bindingProfile) || !analysisProfilesEqual(input.execution.analysisProfile, workflowAnalysisProfile(profile, input.operation)) || active.profile === null && input.operation !== "inspect_native_dispatch_metadata") return err(new EvidenceIntegrityError("Workflow snapshot entry does not match the active reader profile"));
				try {
					this.#snapshot.recordWorkflow({
						target: active.target,
						profile,
						...input
					});
					this.#emitSnapshotChanged();
					return ok(null);
				} catch (cause) {
					return err(new EvidenceIntegrityError(cause instanceof Error ? cause.message : "Workflow snapshot entry validation failed", { cause }));
				}
			}
			invalidateSnapshot() {
				this.#snapshot.clear();
				this.#snapshotInvalidated = true;
				this.#emitSnapshotChanged();
			}
			resetSnapshotInvalidation() {
				if (!this.#snapshotInvalidated) return;
				this.#snapshot.clear();
				this.#snapshotInvalidated = false;
				this.#emitSnapshotChanged();
			}
			clearSnapshot() {
				this.#snapshot.clear();
				this.#emitSnapshotChanged();
			}
			clearEngineRecords() {
				this.#snapshot.clear();
				this.#snapshotInvalidated = false;
				this.#emitSnapshotChanged();
			}
			clearInvestigationRecords() {
				this.#records.clear();
				this.clearSnapshot();
			}
			disposeInvestigationRecords() {
				this.#investigationDisposed = true;
				this.clearInvestigationRecords();
			}
			investigationStatistics() {
				const statistics = this.#records.statistics();
				return {
					evidence_records: statistics.evidenceRecords,
					unknown_revisions: statistics.unknownRevisions,
					unknown_heads: statistics.unknownHeads,
					retained_representation_bytes: statistics.retainedRepresentationBytes,
					maximum_representation_bytes: statistics.maximumRepresentationBytes,
					persistence: "memory"
				};
			}
			#emitSnapshotChanged() {
				for (const listener of this.#snapshotListeners) {
					try {
						const notification = listener();
						if (notification !== undefined) void notification.catch((cause) => {
							void cause;
						});
					} catch (cause) {
						void cause;
					}
				}
			}
			recordUnknown(input) {
				if (this.#investigationDisposed) return err(cancelledBy("record_unknown", OwnerCancellation.ownerClosed));
				const target = this.activeAnalysisBinding()?.target;
				const recorded = this.#records.recordUnknown(input, target);
				if (recorded.ok) this.#emitSnapshotChanged();
				return recorded;
			}
			recordEvidenceWithUnknown(evidence, input) {
				if (this.#investigationDisposed) return err(cancelledBy("record_evidence_with_unknown", OwnerCancellation.ownerClosed));
				const recorded = this.#records.recordEvidenceWithUnknown(evidence, input);
				if (recorded.ok) this.#emitSnapshotChanged();
				return recorded;
			}
			updateUnknown(input) {
				if (this.#investigationDisposed) return err(cancelledBy("update_unknown", OwnerCancellation.ownerClosed));
				const target = this.activeAnalysisBinding()?.target;
				const updated = this.#records.updateUnknown(input, target);
				if (updated.ok) this.#emitSnapshotChanged();
				return updated;
			}
			listUnknowns(filters = {}) {
				return this.#records.listUnknowns(filters);
			}
			listUnknownsPage(query = {}) {
				return this.#records.listUnknownsPage(query);
			}
			verifyUnknownResolution(unknownId) {
				return this.#records.verifyUnknownResolution(unknownId);
			}
		};
	})))();
}

// dist/application/binary/SessionRuntimeAvailability.js
var publishedRemediation, runtimeFailureReason, inferredUnavailabilityReason, SessionRuntimeAvailability, outcomes, newer;
function init_SessionRuntimeAvailability() {
	return (init_SessionRuntimeAvailability = __esmMin((() => {
		init_analysisErrorCore();
		publishedRemediation = (error) => error.ownPresentation()?.remediation ?? ("remediationAction" in error && typeof error.remediationAction === "string" ? error.remediationAction : undefined);
		runtimeFailureReason = (failure) => {
			if (failure._tag === "AnalysisCapabilityUnavailableError") return publishedRemediation(failure) === undefined ? failure.userMessage ?? failure.message : failure.message;
			return failure.providerWide ? `${failure._tag}: ${failure.message}` : undefined;
		};
		inferredUnavailabilityReason = (providerId, failure) => `Inferred from the ${failure.operation} failure (${failure.reason}). Retry after repairing the provider; a later successful ${providerId} request clears this.`;
		SessionRuntimeAvailability = class {
			#operations = new Map();
			#providers = new Map();
			#projected = new Map();
			#dispatched = 0;
			get entries() {
				return this.#projected;
			}
			dispatch() {
				this.#dispatched += 1;
				return this.#dispatched;
			}
			observe(dispatch, capability, route, result) {
				const operation = outcomes(this.#operations, capability.operation);
				const provider = outcomes(this.#providers, capability.provider.id);
				if (result.ok) {
					operation.succeeded = Math.max(operation.succeeded, dispatch);
					provider.succeeded = Math.max(provider.succeeded, dispatch);
					const siblingUnavailability = typeof result.value === "object" && result.value !== null && "siblingUnavailability" in result.value && result.value.siblingUnavailability instanceof AnalysisCapabilityUnavailableError ? result.value.siblingUnavailability : undefined;
					if (siblingUnavailability !== undefined) {
						this.#observeSiblingUnavailability(dispatch, capability.operation, siblingUnavailability);
					} else if (this.#projected.size === 0) {
						return false;
					}
				} else {
					const reason = runtimeFailureReason(result.error);
					if (reason === undefined) return false;
					const remediation = publishedRemediation(result.error);
					operation.failure = newer(operation.failure, {
						dispatch,
						reason,
						...remediation === undefined ? {} : { remediation }
					});
					if (result.error instanceof AnalysisCapabilityUnavailableError && result.error.siblingOperations !== undefined) {
						this.#observeSiblingUnavailability(dispatch, capability.operation, result.error);
					}
					if (result.error.providerWide) provider.failure = newer(provider.failure, {
						dispatch,
						reason,
						operation: capability.operation,
						...remediation === undefined ? {} : { remediation }
					});
				}
				return this.#project(route);
			}
			#observeSiblingUnavailability(dispatch, currentOperation, error) {
				if (error.siblingOperations === undefined) return;
				for (const sibling of error.siblingOperations) {
					if (sibling !== currentOperation) {
						const siblingOutcomes = outcomes(this.#operations, sibling);
						const activeFailure = siblingOutcomes.failure !== undefined && siblingOutcomes.failure.dispatch > siblingOutcomes.succeeded ? siblingOutcomes.failure : undefined;
						const failure = activeFailure ?? {
							reason: error.siblingReasons?.[sibling] ?? `Provider ${error.providerId} cannot execute ${sibling}: ${error.reason}`,
							...error.remediationAction === undefined ? {} : { remediation: error.remediationAction }
						};
						siblingOutcomes.failure = newer(siblingOutcomes.failure, {
							...failure,
							dispatch
						});
					}
				}
			}
			clear() {
				this.#operations.clear();
				this.#providers.clear();
				if (this.#projected.size === 0) return false;
				this.#projected = new Map();
				return true;
			}
			#project(route) {
				const projected = new Map();
				for (const descriptor of route) {
					const observation = this.#unavailableObservation(descriptor);
					if (observation !== undefined) projected.set(descriptor.operation, observation);
				}
				const changed = projected.size !== this.#projected.size || [...projected].some(([operation, observation]) => {
					const previous = this.#projected.get(operation);
					return previous?.reason !== observation.reason || previous?.remediation !== observation.remediation;
				});
				this.#projected = projected;
				return changed;
			}
			#unavailableObservation(descriptor) {
				const operation = this.#operations.get(descriptor.operation);
				if (operation?.failure !== undefined && operation.failure.dispatch > operation.succeeded) return {
					reason: operation.failure.reason,
					...operation.failure.remediation === undefined ? {} : { remediation: operation.failure.remediation }
				};
				if (!descriptor.available) return undefined;
				const provider = this.#providers.get(descriptor.provider.id);
				return provider?.failure !== undefined && provider.failure.dispatch > provider.succeeded ? {
					reason: inferredUnavailabilityReason(descriptor.provider.id, provider.failure),
					...provider.failure.remediation === undefined ? {} : { remediation: provider.failure.remediation }
				} : undefined;
			}
		};
		outcomes = (owners, key) => {
			const existing = owners.get(key);
			if (existing !== undefined) return existing;
			const created = {
				failure: undefined,
				succeeded: 0
			};
			owners.set(key, created);
			return created;
		};
		newer = (current, next) => current !== undefined && current.dispatch > next.dispatch ? current : next;
	})))();
}

// dist/application/binary/BinarySessionOpen.js
var resolveSessionOpen, resolveSessionTarget, validateResolvedSessionTarget, sameSessionTarget, validateSnapshot;
function init_BinarySessionOpen() {
	return (init_BinarySessionOpen = __esmMin((() => {
		init_binaryTargetTypes();
		init_analysisSnapshot();
		init_BinaryTargetResolver();
		init_evidenceErrors();
		init_result();
		init_ProfilelessNativeWorkflowSnapshot();
		init_SessionProviderRouter();
		resolveSessionOpen = async (input) => {
			const { path, options } = input;
			const parsed = await parseBinaryTarget(path, {
				resources: input.resources,
				...options.targetKind === undefined ? {} : { targetKind: options.targetKind },
				...options.loadSelection === undefined ? {} : { loadSelection: options.loadSelection },
				...options.espFlash === undefined ? {} : { espFlash: options.espFlash },
				...options.signal === undefined ? {} : { signal: options.signal }
			});
			if (!parsed.ok) return parsed;
			return resolveSessionTarget({
				...input,
				target: parsed.value
			});
		};
		resolveSessionTarget = async (input) => {
			const { router, current, target, options } = input;
			const sameTarget = sameSessionTarget(current?.target, target);
			const resolvedRoute = sameTarget && options.providerId === undefined && current !== undefined ? {
				ok: true,
				value: current.route
			} : await router.resolve(target, options.providerId, options.signal);
			if (!resolvedRoute.ok) return resolvedRoute;
			return validateResolvedSessionTarget({
				...input,
				route: resolvedRoute.value
			});
		};
		validateResolvedSessionTarget = (input) => {
			const { current, target, route, options, stagedSnapshotMismatch } = input;
			const sameTarget = sameSessionTarget(current?.target, target);
			const snapshotError = validateSnapshot({
				snapshot: options.snapshot,
				target,
				profile: route.profile,
				profilelessWorkflowProfile: profilelessNativeDispatchProfile(route),
				current,
				stagedSnapshotMismatch
			});
			if (snapshotError !== undefined) return err(snapshotError);
			return {
				ok: true,
				value: {
					target,
					route,
					sameTarget
				}
			};
		};
		sameSessionTarget = (current, target) => current !== undefined && current.path === target.path && (current.sourcePath ?? current.path) === (target.sourcePath ?? target.path) && artifactTargetSelectedPath(current) === artifactTargetSelectedPath(target) && snapshotMatchesTarget(snapshotTarget(current), target);
		validateSnapshot = ({ snapshot, target, profile, profilelessWorkflowProfile, current, stagedSnapshotMismatch }) => {
			if (snapshot !== undefined) {
				const mismatch = profile === null ? profilelessSnapshotMismatch(snapshot, target, profilelessWorkflowProfile) : snapshotBindingMismatch(snapshot, target, profile);
				if (mismatch !== undefined) return new AnalysisSnapshotMismatchError("Analysis snapshot target, provider, or analysis profile does not match the requested binary", mismatch);
			}
			const stagedMismatch = current === undefined ? stagedSnapshotMismatch(target, profile ?? profilelessWorkflowProfile ?? null) : undefined;
			if (stagedMismatch !== undefined) return new AnalysisSnapshotMismatchError("Analysis snapshot does not match the staged target, provider, or analysis profile", stagedMismatch);
			return undefined;
		};
	})))();
}

// dist/domain/providerAlternativeRecovery.js
var selectionClause, providerAlternativeRemediation;
function init_providerAlternativeRecovery() {
	return (init_providerAlternativeRecovery = __esmMin((() => {
		init_analysisRefusalSpelling();
		selectionClause = (selection, spelling) => Object.entries(selection).map(([field, value]) => `${spelling.control(field, "open_binary")} ${JSON.stringify(value)}`).join(" and ");
		providerAlternativeRemediation = (facts) => {
			const spelling = currentAnalysisRefusalSpelling();
			const provider = spelling.providerSelection?.(facts.providerId) ?? `provider ${JSON.stringify(facts.providerId)}`;
			const selected = selectionClause(facts.selection, spelling);
			const target = JSON.stringify(facts.targetPath);
			return `Open the same target with ${provider}, which declares this operation available for it: ${selected === "" ? `select path ${target}` : `select path ${target} together with ${selected}`}, then retry ${spelling.call(facts.operation)}. Switching providers starts a separate analysis and discards session edits on the current one; retained Evidence is unaffected.`;
		};
	})))();
}

// dist/domain/targetSelectionInputs.js
var selectedFormat, targetSelectionInputs;
function init_targetSelectionInputs() {
	return (init_targetSelectionInputs = __esmMin((() => {
		init_rawBinary();
		selectedFormat = (target) => target.format === "dos-com" || target.format === "raw-binary" || target.format === "gamecube-dol" ? target.format : target.format === "esp-flash-image" && target.espFlash.selected ? "esp-flash-image" : undefined;
		targetSelectionInputs = (target) => {
			const inputs = {};
			if (target.format === "raw-binary") {
				const { rawLoad } = target;
				inputs.format = "raw-binary";
				inputs.architecture = target.architecture;
				return {
					...inputs,
					...isLegacyRawLoad(rawLoad) ? {} : rawLoadAddressFields(rawLoad),
					...rawLoad.entrySource.kind === "caller" ? { entry_point: rawLoad.entryPoint } : {}
				};
			}
			const format = selectedFormat(target);
			if (format === undefined) return inputs;
			inputs.format = format;
			if (target.format === "gamecube-dol") inputs.entry_point = target.entryPoint;
			if (target.format === "esp-flash-image") {
				if (target.espFlash.flashOffset !== null) inputs.flash_offset = `0x${target.espFlash.flashOffset.toString(16)}`;
				if (target.espFlash.partitionTableOffset !== null) inputs.partition_table_offset = `0x${target.espFlash.partitionTableOffset.toString(16)}`;
			}
			return inputs;
		};
	})))();
}

// dist/application/binary/BinarySessionExecution.js
var profileForCapability, undeclaredOperationGuidance, capabilityRefusal, prepareSessionExecution, commitExecutionProfile, bindExecutionTarget, isInspectedPlistSubject, isArtifactBundleSubject;
function init_BinarySessionExecution() {
	return (init_BinarySessionExecution = __esmMin((() => {
		init_binaryTargetTypes();
		init_analysisErrorCore();
		init_providerAdapterError();
		init_providerAlternativeRecovery();
		init_targetIdentity();
		init_targetSelectionInputs();
		init_result();
		init_OperationAlternatives();
		init_AnalysisSnapshotCache();
		profileForCapability = (profile, capability) => profile?.provider.id === capability.provider.id ? profile : undefined;
		undeclaredOperationGuidance = (operation, entryCommentAvailable) => {
			const entryComment = entryCommentAvailable && (operation === "set_comment" || operation === "set_inline_comment") ? `If the address is exactly a function entry and an entry comment is intended, use MCP annotate_native_function with procedure set to that entry and ${operation === "set_comment" ? "comment" : "inline_comment"}, or CLI rea annotate-native-function with the target, entry and ${operation === "set_comment" ? "--comment" : "--inline-comment"}. This edits session metadata, not arbitrary-address comments; whether CLI edits persist after the invocation depends on the provider and selected checkpoint mode. ` : "";
			return `${entryComment}In MCP, inspect binary_session with detail: "complete" for candidate availability, target support, and capabilities. If a suitable candidate is available, explicitly call open_binary with the same target and its provider_id. In CLI, use rea providers to inspect readiness and capabilities; target support remains unknown until a target is selected. Select an available candidate with --provider and check the result. Switching may discard provider session edits; retained Evidence does not restore them. Candidate availability does not guarantee support for this target.`;
		};
		capabilityRefusal = (input, capability) => {
			const { active, operation, isOperationAvailable, isOperationAdvertised, unboundOperationError, alternativeProvider } = input;
			const selectionError = unboundOperationError(operation, active.route);
			if (selectionError !== undefined) return selectionError;
			const providerId = capability?.provider.id ?? active.route.binding?.identity.id ?? active.route.identity.id;
			const reason = capability?.reason ?? "operation is not declared by this provider";
			const sibling = alternativeProvider(operation);
			const providerRecovery = sibling === undefined ? undefined : providerAlternativeRemediation({
				operation,
				providerId: sibling.providerId,
				targetPath: artifactTargetSelectedPath(active.target),
				selection: targetSelectionInputs(active.target)
			});
			if (capability === undefined) {
				const annotate = active.route.capabilities.get("annotate_native_function");
				const entryCommentAvailable = active.route.binding !== null && annotate?.available === true && annotate.provider.id === active.route.binding.identity.id;
				const isOffered = (alternative) => isOperationAvailable(alternative) && (isOperationAdvertised?.(alternative) ?? true);
				const offered = offeredOperationAlternatives(operation, isOffered);
				const metadataReader = "inspect_native_dispatch_metadata";
				const offerMetadata = input.callerOperation === "get_objc_classes" && operation === "list_names" && isOffered(metadataReader);
				const recovery = providerRecovery ?? offered?.remediation;
				const remediationAction = offerMetadata ? `Call ${metadataReader} on the open target for decoded dispatch metadata. The class-label inventory requires list_names.${recovery === undefined ? "" : ` ${recovery}`}` : recovery;
				const alternatives = offerMetadata ? [metadataReader] : offered?.operations;
				return new AnalysisCapabilityUnavailableError(providerId, operation, reason, {
					userMessage: `The selected provider does not declare ${operation}.`,
					fallbackRemediationAction: undeclaredOperationGuidance(operation, entryCommentAvailable),
					...alternatives === undefined ? {} : { alternatives },
					...remediationAction === undefined ? {} : { remediationAction }
				});
			}
			return new AnalysisCapabilityUnavailableError(providerId, operation, reason, {
				...capability.userMessage === undefined ? {} : { userMessage: capability.userMessage },
				...providerRecovery !== undefined ? { remediationAction: providerRecovery } : capability.remediation === undefined ? {} : { remediationAction: capability.remediation }
			});
		};
		prepareSessionExecution = (input) => {
			const { active, operation, parameters, nativeSourceAdmitted, lookupSnapshot } = input;
			const capability = active.route.capabilities.get(operation);
			if (capability?.available !== true) return err(capabilityRefusal(input, capability));
			if (requestsStandaloneDecompile(operation, parameters)) {
				const callDestination = parameters.analysis === "call_destination";
				const declared = callDestination ? capability.callDestinationDecompile : capability.independentDecompile;
				if (declared !== true) return err(new AnalysisCapabilityUnavailableError(capability.provider.id, operation, callDestination ? "This provider does not declare call-destination decompilation." : "This provider does not declare fresh independent decompilation."));
			}
			const profile = profileForCapability(active.profile, capability);
			const cacheable = profile !== undefined && isSnapshotCacheable(operation, capability, parameters, input.snapshotContext);
			const cached = cacheable && (!requiresNativeSourceAdmissionBeforeReplay(capability.provider.id) || nativeSourceAdmitted) ? lookupSnapshot(active.target, profile, operation, parameters) : undefined;
			return ok({
				active,
				capability,
				profile,
				cacheable,
				cached
			});
		};
		commitExecutionProfile = (operation, result, profile) => {
			if (!result.ok || profile === undefined) return result;
			const provider = result.value.provider;
			if (provider.id !== profile.provider.id || provider.name !== profile.provider.name || provider.version !== profile.provider.version) return err(new ProviderAdapterError(profile.provider.id, `${operation}:profile`));
			return ok({
				...result.value,
				analysisProfile: structuredClone(profile)
			});
		};
		bindExecutionTarget = (result, operation, target) => {
			if (!result.ok) return result;
			const selection = binaryTargetSelection(target);
			const subject = {
				path: target.path,
				sha256: target.sha256,
				format: target.format,
				...target.architecture === undefined ? {} : { architecture: target.architecture },
				...selection === null ? {} : { selection }
			};
			if (result.value.subject !== undefined && result.value.subject !== null && result.value.subject.sha256 !== target.sha256 && !isArtifactBundleSubject(operation, result.value.subject, target) && !isInspectedPlistSubject(operation, result.value.subject)) return err(new ProviderAdapterError(result.value.provider.id, `${operation}:subject`));
			const provided = result.value.subject;
			if (provided === undefined) return ok({
				...result.value,
				subject
			});
			return provided !== null && provided.selection === undefined && selection !== null && provided.sha256 === target.sha256 && provided.format === target.format ? ok({
				...result.value,
				subject: {
					...provided,
					selection
				}
			}) : result;
		};
		isInspectedPlistSubject = (operation, subject) => operation === "inspect_plist" && subject.format === "plist";
		isArtifactBundleSubject = (operation, subject, target) => target.bundleInfoPlist !== undefined && (operation === "inventory_artifact" || operation === "inspect_artifact" || operation === "extract_artifact") && subject.path === artifactTargetSelectedPath(target);
	})))();
}

// dist/application/binary/sessionAdmission.js
var OPEN_EXECUTABLE, CLOSE_SESSION, noTargetRefusal, admitActiveTargetOperation, admitTool, DECLARED_AVAILABILITY, admitDeclaredTool, admitExternalMutation, sessionRefusalError;
function init_sessionAdmission() {
	return (init_sessionAdmission = __esmMin((() => {
		init_toolContracts();
		init_analysisErrorCore();
		init_analysisErrorRecovery();
		init_configurationErrors();
		init_BundleResourceOperations();
		OPEN_EXECUTABLE = "open_binary";
		CLOSE_SESSION = "close_binary";
		noTargetRefusal = (cleanupRetry) => ({
			stage: "target",
			reason: "target_required",
			blocking: "no_target",
			nextTool: OPEN_EXECUTABLE,
			cause: "No target is open.",
			remediation: cleanupRetry === undefined ? NO_TARGET_RECOVERY : `${cleanupRetryRemediation(cleanupRetry)} After cleanup succeeds, call ${OPEN_EXECUTABLE} with a supported local target.`
		});
		admitActiveTargetOperation = (operation, lane) => {
			switch (lane.kind) {
				case "none": return noTargetRefusal(lane.cleanupRetry);
				case "bundle_resources": return isBundleResourceOperation(operation) ? undefined : {
					stage: "lane",
					reason: "target_unsupported",
					blocking: "bundle_resources",
					nextTool: OPEN_EXECUTABLE,
					cause: "The active session contains only app resource access, not an executable analysis target.",
					remediation: `Call ${OPEN_EXECUTABLE} with the app's executable (or the app bundle) to analyze it; that replaces the resource-only session.`
				};
				case "analysis": return undefined;
			}
		};
		admitTool = (tool, availability, lane) => availability === "active-target" ? admitActiveTargetOperation(tool, lane) : undefined;
		DECLARED_AVAILABILITY = new Map(TOOL_CONTRACTS.map((contract) => [contract.name, "availability" in contract ? contract.availability : undefined]));
		admitDeclaredTool = (tool, lane) => admitTool(tool, DECLARED_AVAILABILITY.get(tool), lane);
		admitExternalMutation = (lane) => {
			switch (lane.kind) {
				case "none": return undefined;
				case "bundle_resources": return {
					stage: "lane",
					reason: "target_unsupported",
					blocking: "bundle_resources",
					nextTool: CLOSE_SESSION,
					cause: "A resource-only session is active; external commands do not run beside it.",
					remediation: `Call ${CLOSE_SESSION} to end the resource-only session, then repeat this command.`
				};
				case "analysis": return lane.bindingId === "ghidra" ? {
					stage: "lane",
					reason: "target_unsupported",
					blocking: "ephemeral_analysis",
					nextTool: CLOSE_SESSION,
					cause: "A Ghidra analysis is active; rebinding after an external command would discard its ephemeral analysis edits.",
					remediation: `Preserve any Ghidra results you need, call ${CLOSE_SESSION}, then repeat this command.`
				} : undefined;
			}
		};
		sessionRefusalError = (operation, refusal) => refusal.blocking === "no_target" ? new NoBinaryOpenError(refusal.remediation) : new AnalysisCapabilityUnavailableError(refusal.blocking === "bundle_resources" ? "bundle-resources" : "ghidra", operation, refusal.cause, {
			userMessage: `${refusal.cause} ${refusal.remediation}`,
			remediationAction: refusal.remediation
		});
	})))();
}

// dist/application/binary/BinarySession.js
var trackCleanupFailures, unrecordedExecution, BinarySession;
function init_BinarySession() {
	return (init_BinarySession = __esmMin((() => {
		init_AbortablePromise();
		init_runOwned();
		init_SessionEvidenceReuse();
		init_admitCompletedAnalysis();
		init_EvidenceBundleFiles();
		init_analysisCleanupRelease();
		init_analysisProfile();
		init_analysisErrorCore();
		init_analysisErrorBase();
		init_analysisErrorProjection();
		init_result();
		init_analysisObservation();
		init_BinaryTargetSummary();
		init_SessionProviderRouter();
		init_SessionProviderPolicy();
		init_InvestigationRecords();
		init_recordEvidenceSources();
		init_sourcePublicationRecovery();
		init_BinarySessionRecords();
		init_BinarySessionStatus();
		init_SessionRuntimeAvailability();
		init_AnalysisSnapshotCache();
		init_BinarySessionOpen();
		init_BinarySessionExecution();
		init_engineCloseReport();
		init_AnalysisClientCleanup();
		init_bundleExecutableProvenance();
		init_analysisErrorCleanup();
		init_analysisErrorCancellation();
		init_providerAdapterError();
		init_ProfilelessNativeWorkflowSnapshot();
		init_evidenceErrors();
		init_BinaryTargetResolver();
		init_AppBundleExecutable();
		init_internalInvariant();
		init_openTargetOverwrite();
		init_sessionAdmission();
		init_SessionLimitationContext();
		trackCleanupFailures = (signal, operation) => {
			let error;
			let cleanupFailure;
			let cancellation;
			const observed = new Set();
			return {
				get error() {
					return error;
				},
				onFailure: (failure) => {
					if (observed.has(failure) || failure.cleanupPrimary !== undefined && observed.has(failure.cleanupPrimary)) return;
					observed.add(failure);
					if (cleanupFailure === undefined) {
						if (isAborted(signal)) cancellation = cancelledBy(operation, signal);
						cleanupFailure = failure;
					} else {
						cleanupFailure = analysisErrorWithCloseRejections(cleanupFailure, failure, operation);
					}
					error = cancellation === undefined ? cleanupFailure : analysisErrorWithCloseRejection(cancellation, cleanupFailure, operation);
				}
			};
		};
		unrecordedExecution = (result) => {
			if (!result.ok || !("evidenceId" in result.value)) return result;
			const observation = { ...result.value };
			delete observation.evidenceId;
			return ok(observation);
		};
		BinarySession = class BinarySession extends BinarySessionRecords {
			#active;
			#externalMutationCleanupFailure;
			#lastCloseCleanupFailure;
			#pendingCleanup;
			#transition = Promise.resolve();
			#transitionGeneration = 0;
			#transitionPending = 0;
			/** Process shutdown has begun; later target acquisition must not outlive it. */
			#shutdownStarted = false;
			#calls = new Map();
			#promptCompletionControllers = new Set();
			#sessionLimitations;
			#providerRouter;
			#bundleResourceFactory;
			#activeBundleResources;
			#pendingBundleResourceCleanup = [];
			#runtimeAvailability = new SessionRuntimeAvailability();
			#availabilityListeners = new Set();
			constructor(providerRouter, records = new InvestigationRecords(), bundleResourceFactory, sessionLimitations = "inline") {
				super(records);
				this.#providerRouter = providerRouter;
				this.#bundleResourceFactory = bundleResourceFactory;
				this.#sessionLimitations = sessionLimitations;
			}
			createManagedBinarySession() {
				return new BinarySession(this.#providerRouter.auxiliaryOnly());
			}
			openBundleResources(path, options = {}) {
				return this.#serialize(async (admittedThrough) => {
					const refused = this.#targetAcquisitionRefused("open_bundle_resources", options.signal);
					if (refused !== undefined) return refused;
					await this.#drainCalls(admittedThrough);
					if (isAborted(options.signal)) return err(cancelledBy("open_bundle_resources", options.signal));
					if (this.#externalMutationCleanupFailure?.cleanupIncomplete === true) return err(this.#externalMutationCleanupFailure);
					if (this.#bundleResourceFactory === undefined) return err(new AnalysisCapabilityUnavailableError("bundle-resources", "open_bundle_resources", "No app resource reader is configured."));
					const resolved = await resolveAppBundleResourceRoot(path);
					if (!resolved.ok) return resolved;
					if (isAborted(options.signal)) return err(cancelledBy("open_bundle_resources", options.signal));
					const unreported = this.#refuseUnreportedRelease("open_bundle_resources", { active: true });
					if (unreported !== undefined) return err(unreported);
					const pendingClosed = await this.#retryPendingCleanup();
					if (!pendingClosed.ok) return pendingClosed;
					const pendingResourcesClosed = await this.#retryPendingBundleResourceCleanup();
					if (!pendingResourcesClosed.ok) return pendingResourcesClosed;
					if (isAborted(options.signal)) return err(cancelledBy("open_bundle_resources", options.signal));
					const runId = randomUUID();
					let bundleClient;
					try {
						bundleClient = await this.#bundleResourceFactory.createClient(resolved.value);
					} catch (cause) {
						return err(cause instanceof AnalysisError ? cause : new ProviderAdapterError("bundle-resources", "open_bundle_resources", { cause }));
					}
					const candidate = {
						root: resolved.value,
						client: bundleClient.client,
						capabilities: bundleClient.capabilities,
						runId
					};
					const started = await candidate.client.execute("health", {}, options);
					if (!started.ok) {
						this.#pendingBundleResourceCleanup.push(candidate);
						const closed = await this.#retryPendingBundleResourceCleanup();
						return err(closed.ok ? started.error : analysisErrorWithCloseRejection(started.error, closed.error, "open_bundle_resources"));
					}
					if (isAborted(options.signal)) {
						const cancelled = cancelledBy("open_bundle_resources", options.signal);
						this.#pendingBundleResourceCleanup.push(candidate);
						const closed = await this.#retryPendingBundleResourceCleanup();
						return err(closed.ok ? cancelled : analysisErrorWithCloseRejection(cancelled, closed.error, "open_bundle_resources"));
					}
					const cleanupFailures = trackCleanupFailures(options.signal, "open_bundle_resources");
					const closed = await this.#closeActive({}, cleanupFailures.onFailure);
					if (!closed.ok) {
						this.#pendingBundleResourceCleanup.push(candidate);
						const candidateClosed = await this.#retryPendingBundleResourceCleanup(undefined, cleanupFailures.onFailure);
						const primary = cleanupFailures.error ?? closed.error;
						return err(cleanupFailures.error ?? (candidateClosed.ok ? primary : analysisErrorWithCloseRejections(primary, candidateClosed.error, "open_bundle_resources")));
					}
					if (isAborted(options.signal)) {
						const cancelled = cancelledBy("open_bundle_resources", options.signal);
						this.#pendingBundleResourceCleanup.push(candidate);
						const candidateClosed = await this.#retryPendingBundleResourceCleanup(undefined, cleanupFailures.onFailure);
						return err(cleanupFailures.error ?? (candidateClosed.ok ? cancelled : analysisErrorWithCloseRejection(cancelled, candidateClosed.error, "open_bundle_resources")));
					}
					this.#activeBundleResources = candidate;
					this.resetSnapshotInvalidation();
					return resolved;
				});
			}
			/**
			* Fast-path liveness gate (#1719): short-circuit only when the retained
			* client is genuinely alive. The probe reads the child's operation health
			* rather than the composite's unconditionally-ok `health`, so a dead child
			* falls through and a real client is started; an aborted caller leaves the
			* session untouched. Returns the fast-path result, or undefined to fall
			* through to the slow path.
			*/
			async #tryRetainedFastPath(retained, target, options) {
				const live = await this.#retainedClientLive(retained.client, options);
				if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				if (!live) return undefined;
				if (options.snapshot !== undefined) {
					const imported = this.importAnalysisSnapshot(options.snapshot);
					if (!imported.ok) return imported;
				}
				this.#active = {
					...retained,
					target
				};
				return ok(target);
			}
			providerIdentity(operation) {
				return routeProviderIdentity(this.#currentRoute(), operation);
			}
			allowsSnapshotReplay(operation) {
				if (operation === "decompile_all") return false;
				if (this.#activeBundleResources !== undefined) return false;
				return routeAllowsSnapshotReplay(this.#active?.route, operation);
			}
			analysisProfile(operation) {
				const profile = this.#active?.profile;
				if (profile === null || profile === undefined) {
					if (operation !== "inspect_native_dispatch_metadata") return undefined;
					return this.#active?.profilelessWorkflowProfile === undefined ? undefined : structuredClone(this.#active.profilelessWorkflowProfile);
				}
				if (operation !== undefined && this.providerIdentity(operation).id !== profile.provider.id) return undefined;
				return structuredClone(profile);
			}
			onAvailabilityChanged(listener) {
				this.#availabilityListeners.add(listener);
				return () => this.#availabilityListeners.delete(listener);
			}
			resolveTarget(path, options = {}) {
				return parseBinaryTarget(path, {
					...options,
					resources: this.fileResources
				});
			}
			async previewTarget(target, options = {}) {
				if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				return finalizedResult(await runOwned(() => resolveSessionTarget({
					router: this.#providerRouter,
					current: this.#active,
					target,
					options,
					stagedSnapshotMismatch: (target, profile) => this.snapshotMismatch(target, profile)
				}), {
					providerId: "rea",
					operation: "open_binary",
					signal: options.signal,
					diagnostics: () => undefined
				}));
			}
			open(path, options = {}) {
				return this.#open((admitted) => resolveSessionOpen({
					resources: this.fileResources,
					router: this.#providerRouter,
					current: this.#active,
					path,
					options: admitted,
					stagedSnapshotMismatch: (target, profile) => this.snapshotMismatch(target, profile)
				}), options);
			}
			openResolvedTarget(resolved, options = {}) {
				return this.#open(() => Promise.resolve(validateResolvedSessionTarget({
					...resolved,
					current: this.#active,
					options,
					stagedSnapshotMismatch: (target, profile) => this.snapshotMismatch(target, profile)
				})), options);
			}
			#open(resolve, options) {
				return this.#serialize(async (admittedThrough) => {
					const attempt = async () => {
						const refused = this.#targetAcquisitionRefused("open_binary", options.signal);
						if (refused !== undefined) return refused;
						const admitted = await this.#withLoadedSnapshot(options);
						if (!admitted.ok) return admitted;
						return this.#openWithinTransition(admittedThrough, () => resolve(admitted.value), admitted.value);
					};
					const result = await attempt();
					if (result.ok) return result;
					return {
						...result,
						selection: this.#openSelectionReceipt(),
						targetAtCompletion: this.#active === undefined ? null : binaryTargetSummary(this.#active.target),
						providerIdAtCompletion: this.#active?.route.binding?.identity.id ?? null
					};
				});
			}
			#openSelectionReceipt() {
				if (this.#active !== undefined) return {
					kind: "binary",
					path: this.#active.target.path,
					sha256: this.#active.target.sha256,
					...this.#active.target.callerInputPath === undefined ? {} : { caller_input_path: this.#active.target.callerInputPath }
				};
				if (this.#activeBundleResources !== undefined) return {
					kind: "resources",
					path: this.#activeBundleResources.root.canonicalPath,
					caller_path: this.#activeBundleResources.root.callerPath
				};
				return { kind: "none" };
			}
			async #withLoadedSnapshot(options) {
				if (options.loadSnapshot === undefined) return ok(options);
				if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				const loaded = await options.loadSnapshot();
				if (!loaded.ok) return loaded;
				const { loadSnapshot: _loaded, ...rest } = options;
				return ok({
					...rest,
					snapshot: loaded.value
				});
			}
			async #openWithinTransition(admittedThrough, resolve, options) {
				if (this.#externalMutationCleanupFailure?.cleanupIncomplete === true) return err(this.#externalMutationCleanupFailure);
				if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				const resolved = await resolve();
				if (!resolved.ok) return resolved;
				const { target, sameTarget } = resolved.value;
				let { route } = resolved.value;
				let { profile } = route;
				if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				const activeProfile = this.#active?.profile;
				const sameProfile = activeProfile === null || activeProfile === undefined ? profile === null : profile !== null && analysisProfilesEqual(activeProfile, profile);
				await this.#drainCalls(admittedThrough);
				if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				const unreported = this.#refuseUnreportedRelease("open_binary", { active: false });
				if (unreported !== undefined) return err(unreported);
				const pendingClosed = await this.#retryPendingCleanup();
				if (!pendingClosed.ok) return pendingClosed;
				const pendingResourcesClosed = await this.#retryPendingBundleResourceCleanup();
				if (!pendingResourcesClosed.ok) return pendingResourcesClosed;
				if (isAborted(options.signal)) return err(cancelledBy("open_binary", options.signal));
				const retained = sameTarget && sameProfile ? this.#active : undefined;
				if (retained !== undefined) {
					const fastPath = await this.#tryRetainedFastPath(retained, target, options);
					if (fastPath !== undefined) return fastPath;
				}
				const replacing = this.#refuseUnreportedRelease("open_binary", { active: true });
				if (replacing !== undefined) return err(replacing);
				const previous = this.#active;
				this.#active = undefined;
				if (previous !== undefined) {
					const closed = await this.#retireClient(previous);
					if (!closed.ok) {
						this.clearSnapshot();
						this.#clearRuntimeAvailability();
						if (isAborted(options.signal)) return err(analysisErrorWithCleanupDependencies(cancelledBy("open_binary", options.signal), closed.error, "open_binary"));
						return closed;
					}
				}
				if (isAborted(options.signal)) return err(await this.#restoreAfterFailedOpen(previous, cancelledBy("open_binary", options.signal)));
				if (previous !== undefined) {
					const refreshed = await this.#providerRouter.refreshAfterRetirement(route, target, options.signal);
					const admitted = refreshed.ok ? validateResolvedSessionTarget({
						target,
						route: refreshed.value,
						current: previous,
						options,
						stagedSnapshotMismatch: (target, profile) => this.snapshotMismatch(target, profile)
					}) : refreshed;
					if (!admitted.ok) return err(await this.#restoreAfterFailedOpen(previous, admitted.error));
					route = admitted.value.route;
					profile = route.profile;
				}
				const runId = randomUUID();
				const client = route.createClient(target, { runId });
				const run = {
					client,
					route,
					runId
				};
				const started = await client.execute("health", {}, options);
				if (!started.ok) {
					return err(await this.#failedOpen(run, previous, started.error));
				}
				if (isAborted(options.signal)) {
					return err(await this.#failedOpen(run, previous, cancelledBy("open_binary", options.signal)));
				}
				const cleanupFailures = trackCleanupFailures(options.signal, "open_binary");
				if (this.#activeBundleResources !== undefined) {
					this.#pendingBundleResourceCleanup.push(this.#activeBundleResources);
					this.#activeBundleResources = undefined;
					const retiredResources = await this.#retryPendingBundleResourceCleanup(undefined, cleanupFailures.onFailure);
					if (!retiredResources.ok) {
						const primary = cleanupFailures.error ?? retiredResources.error;
						const failed = await this.#failedOpen(run, previous, primary, cleanupFailures.onFailure);
						return err(cleanupFailures.error ?? failed);
					}
				}
				if (isAborted(options.signal)) {
					const cancelled = cancelledBy("open_binary", options.signal);
					const failed = await this.#failedOpen(run, previous, cancelled, cleanupFailures.onFailure);
					return err(cleanupFailures.error ?? failed);
				}
				const profilelessWorkflowProfile = profile === null ? profilelessNativeDispatchProfile(route) : undefined;
				this.#active = {
					target,
					profile,
					...profilelessWorkflowProfile === undefined ? {} : { profilelessWorkflowProfile },
					...run,
					nativeSourceAdmitted: false
				};
				this.#clearRuntimeAvailability();
				this.resetSnapshotInvalidation();
				if (options.snapshot === undefined) {
					if (profile === null) this.clearSnapshot();
					else this.selectSnapshot(target, profile);
				}
				if (options.snapshot !== undefined) {
					const imported = this.importAnalysisSnapshot(options.snapshot);
					if (!imported.ok) {
						this.#active = undefined;
						return err(await this.#failedOpen(run, previous, imported.error));
					}
				}
				return ok(target);
			}
			withAdmittedExternalMutation(_path, signal, operation, completionFailure, operationName = "execute_rizin_command", cleanupRecovery) {
				if (this.#shutdownStarted) return Promise.resolve(err(cancelledBy(operationName, isAborted(signal) ? signal : OwnerCancellation.ownerClosed)));
				return this.#serialize(async (admittedThrough) => {
					const refusal = admitExternalMutation(this.#lane());
					if (refusal !== undefined) return err(sessionRefusalError(operationName, refusal));
					if (isAborted(signal)) return err(cancelledBy(operationName, signal));
					await this.#drainCalls(admittedThrough);
					if (isAborted(signal)) return err(cancelledBy(operationName, signal));
					if (this.#externalMutationCleanupFailure?.cleanupIncomplete === true) {
						if (cleanupRecovery === undefined) return err(this.#externalMutationCleanupFailure);
						const recovered = await cleanupRecovery(this.#externalMutationCleanupFailure);
						if (!recovered.ok) return err(isAborted(signal) ? analysisErrorWithCancellation(recovered.error, cancelledBy(operationName, signal)) : recovered.error);
						if (this.#externalMutationCleanupFailure.cleanupIncomplete) return err(isAborted(signal) ? analysisErrorWithCancellation(this.#externalMutationCleanupFailure, cancelledBy(operationName, signal)) : this.#externalMutationCleanupFailure);
						this.#externalMutationCleanupFailure = undefined;
					}
					const unreported = this.#refuseUnreportedRelease(operationName, { active: true });
					if (unreported !== undefined) return err(unreported);
					const pendingCleanup = await this.#retryPendingCleanup();
					if (!pendingCleanup.ok) return err(isAborted(signal) ? analysisErrorWithCancellation(pendingCleanup.error, cancelledBy(operationName, signal)) : pendingCleanup.error);
					if (isAborted(signal)) return err(cancelledBy(operationName, signal));
					const activeAtDispatch = this.#active;
					const retireTarget = activeAtDispatch !== undefined;
					if (retireTarget) this.invalidateSnapshot();
					const value = await operation();
					this.#externalMutationCleanupFailure = !value.ok && value.error.cleanupIncomplete ? value.error : undefined;
					if (retireTarget) {
						const retired = await this.#closeActive({});
						if (!retired.ok) {
							const primary = completionFailure(value, retired.error);
							const failure = retired.error.cleanupIncomplete && primary !== retired.error ? analysisErrorWithCleanupDependencies(primary, retired.error, operationName) : primary;
							return err(isAborted(signal) ? analysisErrorWithCancellation(failure, cancelledBy(operationName, signal)) : failure);
						}
					}
					if (isAborted(signal)) return err(completionFailure(value, cancelledBy(operationName, signal)));
					return ok(value);
				});
			}
			beginShutdown() {
				this.#shutdownStarted = true;
			}
			#targetAcquisitionRefused(operation, signal) {
				if (!this.#shutdownStarted) return undefined;
				return err(cancelledBy(operation, isAborted(signal) ? signal : OwnerCancellation.ownerClosed));
			}
			close(options = {}) {
				return this.#serialize(async (admittedThrough) => {
					await this.#drainCalls(admittedThrough);
					return this.#offerCleanupRetry(await this.#closeActive(options), options.cleanupRetry);
				});
			}
			closeWithSnapshot(path, overwrite, options = {}) {
				return this.#serialize(async (admittedThrough) => {
					await this.#drainCalls(admittedThrough);
					const snapshot = this.exportAnalysisSnapshot();
					if (!snapshot.ok) return snapshot;
					const written = await this.writeAnalysisSnapshot(snapshot.value, path, overwrite);
					if (!written.ok) return written;
					const receipt = {
						...written.value,
						primitive_entries: snapshot.value.entries.length,
						workflow_entries: snapshot.value.workflow_entries.length,
						evidence_records: snapshot.value.evidence_bundle.records.length
					};
					const closed = this.#offerCleanupRetry(await this.#closeActive(options), options.cleanupRetry);
					return closed.ok ? ok(closed.value === null ? receipt : {
						...receipt,
						...closed.value
					}) : err(retainCloseOutcome(closed.error, { saved_snapshot: receipt }));
				});
			}
			dispose(options = {}) {
				this.beginShutdown();
				return this.#serialize(async (admittedThrough) => {
					await this.#drainCalls(admittedThrough);
					const closed = await this.#closeActive(options);
					if (!closed.ok) return closed;
					this.disposeInvestigationRecords();
					return ok(null);
				});
			}
			resetInvestigation(options = {}) {
				if (this.#shutdownStarted) return Promise.resolve(err(cancelledBy("reset_investigation", isAborted(options.signal) ? options.signal : OwnerCancellation.ownerClosed)));
				return this.#serialize(async (admittedThrough) => {
					await this.#drainCalls(admittedThrough);
					if (isAborted(options.signal)) return err(cancelledBy("reset_investigation", options.signal));
					const adapterResources = await options.retryCleanup?.();
					if (adapterResources !== undefined && !adapterResources.ok) return adapterResources;
					if (this.#externalMutationCleanupFailure?.cleanupIncomplete === true) return err(this.#externalMutationCleanupFailure);
					const unreported = this.#refuseUnreportedRelease("reset_investigation", { active: false });
					if (unreported !== undefined) return err(unreported);
					const pending = await this.#retryPendingCleanup();
					if (!pending.ok) return pending;
					const bundles = await this.#retryPendingBundleResourceCleanup();
					if (!bundles.ok) return bundles;
					const files = await this.closeFileResources();
					if (!files.ok) return files;
					if (this.#providerRouter.hasPendingOwnedResources()) {
						const candidates = await this.#providerRouter.closeOwnedResources();
						if (!candidates.ok) return candidates;
					}
					if (isAborted(options.signal)) return err(cancelledBy("reset_investigation", options.signal));
					const statistics = this.investigationStatistics();
					let saved;
					if (options.savePath !== undefined) {
						const bundle = this.immutableEvidenceBundle();
						const written = await writeEvidenceBundle(bundle, options.savePath, overwriteExceptOpenTarget(options.overwrite ?? false, this.activeTarget()), this.fileResources, options.signal, "reset_investigation", { operation: "reset_investigation" });
						if (!written.ok) return written;
						saved = evidenceBundleExportReceipt(bundle, written.value);
					}
					if (isAborted(options.signal)) return err(cancelledBy("reset_investigation", options.signal, saved === undefined ? {} : { diagnostics: { saved_bundle: saved } }));
					this.clearInvestigationRecords();
					return ok({
						cleared_evidence_records: statistics.evidence_records,
						cleared_unknown_revisions: statistics.unknown_revisions,
						cleared_unknown_heads: statistics.unknown_heads,
						retained_target: this.#active !== undefined || this.#activeBundleResources !== undefined,
						...saved === undefined ? {} : { saved_bundle: saved }
					});
				});
			}
			#offerCleanupRetry(closed, retry) {
				this.#lastCloseCleanupFailure = undefined;
				if (!closed.ok && retry !== undefined && closed.error.cleanupIncomplete && this.#retainsCloseCleanup()) {
					closed.error.bindCleanupRetry(retry);
					this.#lastCloseCleanupFailure = closed.error;
				}
				return closed;
			}
			sessionLane() {
				return this.#lane();
			}
			#lane() {
				if (this.#activeBundleResources !== undefined) return { kind: "bundle_resources" };
				if (this.#active === undefined) return {
					kind: "none",
					cleanupRetry: this.#statusCleanupRetry()
				};
				return {
					kind: "analysis",
					bindingId: this.#active.route.binding?.identity.id
				};
			}
			#statusCleanupRetry() {
				if (this.#active !== undefined || this.#activeBundleResources !== undefined || this.#externalMutationCleanupFailure?.cleanupIncomplete === true || !this.#retainsCloseCleanup()) return undefined;
				return this.#lastCloseCleanupFailure?.cleanupRetry;
			}
			#retainsCloseCleanup() {
				return this.#pendingCleanup !== undefined || this.#pendingBundleResourceCleanup.length > 0 || this.hasPendingFileResources || this.#providerRouter.hasPendingOwnedResources();
			}
			#refuseUnreportedRelease(operation, { active }) {
				const report = this.#pendingCleanup?.run.client.unsavedCloseReport?.() ?? (active ? this.#active?.client.unsavedCloseReport?.() ?? null : null);
				if (report === null) return undefined;
				return new AnalysisCapabilityUnavailableError(this.#pendingCleanup?.run.route.identity.id ?? this.#active?.route.identity.id ?? "rea", operation, "this session holds Program edits whose checkpoint save was refused, and this call would release them without reporting it", {
					userMessage: `Another REA session saved this target's checkpoint at ${JSON.stringify(report.checkpoint.directory)} first, so this session's Program edits cannot be saved; ${operation} would discard them.`,
					remediationAction: "Call close_binary first: it discards those edits and reports it. Then repeat this call, and reapply the edits to the current checkpoint if you still need them."
				});
			}
			async #closeActive(options, onCleanupFailure) {
				const previous = this.#active;
				const previousResources = this.#activeBundleResources;
				this.#active = undefined;
				this.#activeBundleResources = undefined;
				if (previousResources !== undefined) this.#pendingBundleResourceCleanup.push(previousResources);
				const closing = previous === undefined ? this.#retryPendingCleanup(options.progress, options.retainProviderDocuments, onCleanupFailure) : this.#retireClient(previous, {
					...options.progress === undefined ? {} : { progress: options.progress },
					...options.retainProviderDocuments === true ? { retainDocument: true } : {},
					...onCleanupFailure === undefined ? {} : { onCleanupFailure }
				});
				this.clearEngineRecords();
				this.#clearRuntimeAvailability();
				const closed = await closing;
				const fileResources = await this.closeFileResources();
				if (!fileResources.ok) onCleanupFailure?.(fileResources.error);
				const candidateResources = await this.#providerRouter.closeOwnedResources();
				if (!candidateResources.ok) onCleanupFailure?.(candidateResources.error);
				const bundleClosed = await this.#retryPendingBundleResourceCleanup(options.progress, onCleanupFailure);
				const resourceFailures = [
					...bundleClosed.ok ? [] : [bundleClosed.error],
					...fileResources.ok ? [] : [fileResources.error],
					...candidateResources.ok ? [] : [candidateResources.error]
				];
				let resourceFailure = resourceFailures[0];
				for (const next of resourceFailures.slice(1)) if (resourceFailure !== undefined) {
					resourceFailure = analysisErrorWithCloseRejections(resourceFailure, next, "close_binary");
				}
				if (resourceFailure === undefined) return closed;
				return err(retainCloseOutcome(closed.ok ? resourceFailure : analysisErrorWithCloseRejections(closed.error, resourceFailure, "close_binary"), closed));
			}
			async #retryPendingBundleResourceCleanup(progress, onCleanupFailure) {
				if (this.#pendingBundleResourceCleanup.length === 0) return ok(null);
				const pending = this.#pendingBundleResourceCleanup;
				const retained = [];
				let failure;
				for (const session of pending) {
					const closed = await closeAnalysisClient(session.client, "bundle-resources", {
						...progress === undefined ? {} : { progress },
						...onCleanupFailure === undefined ? {} : { onCleanupFailure }
					});
					if (!closed.ok) {
						retained.push(session);
						failure = failure === undefined ? closed.error : analysisErrorWithCloseRejections(failure, closed.error, "close_binary");
					}
				}
				this.#pendingBundleResourceCleanup = retained;
				return failure === undefined ? ok(null) : err(failure);
			}
			async #retireClient(run, options = {}) {
				this.#pendingCleanup = {
					run,
					retainDocument: options.retainDocument === true,
					release: new AnalysisCleanupRelease()
				};
				return this.#retryPendingCleanup(options.progress, undefined, options.onCleanupFailure);
			}
			async #retryPendingCleanup(progress, retainDocument, onCleanupFailure) {
				let pending = this.#pendingCleanup;
				if (pending === undefined) return ok(null);
				if (retainDocument !== undefined) {
					pending = {
						...pending,
						retainDocument
					};
					this.#pendingCleanup = pending;
				}
				const closed = await closeAnalysisClient(pending.run.client, pending.run.route.identity.id, {
					...progress === undefined ? {} : { progress },
					...pending.retainDocument ? { retainDocument: true } : {},
					onCleanupFailure: (failure) => {
						pending.release.bindUnowned(failure);
						onCleanupFailure?.(failure);
					}
				});
				if (closed.ok) {
					pending.release.confirm();
					this.#pendingCleanup = undefined;
				} else pending.release.bindUnowned(closed.error);
				return closed;
			}
			async #failedOpen(run, previous, primary, onCleanupFailure) {
				const closed = await this.#retireClient(run, onCleanupFailure === undefined ? {} : { onCleanupFailure });
				if (!closed.ok) {
					if (previous !== undefined) this.#clearUnrestoredSnapshot();
					return analysisErrorWithCloseRejection(primary, closed.error, "open_binary");
				}
				return this.#restoreAfterFailedOpen(previous, primary);
			}
			async #restoreAfterFailedOpen(previous, primary) {
				const restored = await this.#restore(previous);
				if (restored.ok) return primary;
				this.#clearUnrestoredSnapshot();
				primary.retainSecondaryFailure(restored.error, { restoration_error: projectAnalysisError(primaryAnalysisError(restored.error)) });
				return restored.error.cleanupIncomplete ? analysisErrorWithCloseRejection(primary, restored.error, "open_binary") : primary;
			}
			status(options = {}) {
				return options.refreshCandidates === true ? this.#serialize(() => this.#status(options), { abortPrompts: false }) : this.#status(options);
			}
			#status(options) {
				const resourceRun = this.#activeBundleResources;
				const run = this.#active ?? resourceRun ?? this.#pendingBundleResourceCleanup[0] ?? this.#pendingCleanup?.run;
				const client = run?.client;
				const cleanupRetry = this.#statusCleanupRetry();
				return binarySessionStatus({
					...options,
					investigation: this.investigationStatistics(),
					target: this.#active?.target,
					...resourceRun === undefined ? {} : {
						bundleResourceRoot: resourceRun.root,
						resourceCapabilities: resourceRun.capabilities
					},
					route: this.#currentRoute(),
					router: this.#providerRouter,
					runtimeUnavailability: this.#runtimeAvailability.entries,
					runId: run?.runId,
					runtimeLineageSnapshots: client?.runtimeLineageSnapshots?.() ?? [],
					requestActivitySnapshots: client?.requestActivitySnapshots?.() ?? [],
					providerOperationHealth: client?.operationHealthSnapshot?.() ?? null,
					...cleanupRetry === undefined ? {} : { cleanupRetry },
					cleanupPending: this.#externalMutationCleanupFailure?.cleanupIncomplete === true || this.#retainsCloseCleanup()
				});
			}
			activeTarget() {
				return this.#active === undefined ? undefined : structuredClone(this.#active.target);
			}
			exportAnalysisSnapshot() {
				if (this.#activeBundleResources !== undefined) return err(new ResourceSnapshotMismatchError("export"));
				return super.exportAnalysisSnapshot();
			}
			importAnalysisSnapshot(snapshot) {
				if (this.#activeBundleResources !== undefined) return err(new ResourceSnapshotMismatchError("import"));
				return super.importAnalysisSnapshot(snapshot);
			}
			activeAnalysisBinding() {
				return this.#active;
			}
			execute(name, arguments_, options) {
				return this.#trackedExecute(name, arguments_, options);
			}
			executeForDirectObservation(name, arguments_, evidenceParameters, options) {
				return this.#trackedExecute(name, arguments_, options, evidenceParameters);
			}
			#trackedExecute(name, arguments_, options, recoveryParameters) {
				if (this.#shutdownStarted) return Promise.resolve(err(cancelledBy(name, isAborted(options?.signal) ? options.signal : OwnerCancellation.ownerClosed)));
				const generation = this.#transitionGeneration;
				const call = this.#execute(name, arguments_, options, this.#transition, { recoveryParameters });
				this.#calls.set(call, generation);
				return call.finally(() => this.#calls.delete(call));
			}
			executeIfProviderReady(name, arguments_, options) {
				const active = this.#active;
				if (this.#shutdownStarted || this.#transitionPending > 0 || active === undefined || active.client.executeIfReady === undefined) return Promise.resolve(undefined);
				const controller = new AbortController();
				this.#promptCompletionControllers.add(controller);
				const signal = options?.signal === undefined ? controller.signal : AbortSignal.any([controller.signal, options.signal]);
				const generation = this.#transitionGeneration;
				const call = active.client.executeIfReady(name, arguments_, {
					...options,
					signal
				});
				this.#calls.set(call, generation);
				return call.finally(() => {
					this.#calls.delete(call);
					this.#promptCompletionControllers.delete(controller);
				});
			}
			withAdmittedAnalysis(operationName, signal, operation) {
				if (this.#shutdownStarted) return Promise.resolve(err(cancelledBy(operationName, isAborted(signal) ? signal : OwnerCancellation.ownerClosed)));
				const generation = this.#transitionGeneration;
				const transition = this.#transition;
				const call = (async () => {
					const admission = await this.#waitForTransition(operationName, signal, transition);
					if (!admission.ok) return admission;
					return ok(await operation({
						resourceScope: this.resourceScope,
						isOperationAvailable: (name) => this.#currentlyAvailable(name),
						execute: (name, arguments_, options) => this.#execute(name, arguments_, options, Promise.resolve(), { callerOperation: operationName }),
						lookupCachedExecution: (name, arguments_, options) => this.lookupCachedExecution(name, arguments_, options),
						retainResolvedExecution: (name, arguments_, execution, options) => this.retainResolvedExecution(name, arguments_, execution, options)
					}));
				})();
				this.#calls.set(call, generation);
				return call.finally(() => this.#calls.delete(call));
			}
			async #execute(name, arguments_, options, transition, { callerOperation, recoveryParameters } = {}) {
				const transitioned = await this.#waitForTransition(name, options?.signal, transition);
				if (!transitioned.ok) return transitioned;
				const admission = admitActiveTargetOperation(name, this.#lane());
				if (admission !== undefined) return err(sessionRefusalError(name, admission));
				const resources = this.#activeBundleResources;
				if (resources !== undefined) {
					const result = unrecordedExecution(await resources.client.execute(name, arguments_, options));
					if (!result.ok) return result;
					const execution = {
						...result.value,
						subject: null
					};
					return ok(execution);
				}
				const sessionBinding = this.#active;
				if (sessionBinding === undefined) throw invariantViolation(`Session admission admitted ${name} without a target`);
				const prepared = prepareSessionExecution({
					active: sessionBinding,
					operation: name,
					callerOperation,
					parameters: arguments_,
					snapshotContext: options?.snapshotContext,
					nativeSourceAdmitted: sessionBinding?.nativeSourceAdmitted === true,
					isOperationAvailable: (operation) => this.#currentlyAvailable(operation),
					isOperationAdvertised: options?.isOperationAdvertised,
					unboundOperationError: (operation, route) => this.#providerRouter.unboundOperationError(operation, route),
					alternativeProvider: (operation) => this.#providerRouter.alternativeProviderFor(sessionBinding.route, operation),
					lookupSnapshot: (target, profile, operation, parameters) => this.lookupSnapshot(target, profile, operation, parameters, options?.snapshotContext)
				});
				if (!prepared.ok) return prepared;
				const { active, capability, profile, cacheable, cached } = prepared.value;
				if (cached !== undefined) return ok(cached);
				if (capability.effects.mutatesArtifact) this.invalidateSnapshot();
				const dispatch = this.#runtimeAvailability.dispatch();
				const executionOptions = name === "inspect_macho" || name === "inspect_signature" ? {
					...options,
					bundleExecutableProvenance: bundleExecutableProvenance(active.target) ?? null
				} : options;
				const dispatched = await active.client.execute(name, arguments_, executionOptions);
				const result = unrecordedExecution(dispatched);
				const profiled = bindExecutionTarget(commitExecutionProfile(name, result, profile), name, active.target);
				const covered = profiled.ok && (name === "procedure_callers" || name === "procedure_callees") && profiled.value.relationshipCoverage === undefined ? ok({
					...profiled.value,
					relationshipCoverage: {
						status: "unknown",
						reason: "Provider did not report relationship coverage for this observation.",
						limited_directions: name === "procedure_callers" ? ["callers"] : ["callees"]
					}
				}) : profiled;
				const captured = covered.ok ? ok(bindFreshNativeExecution(covered.value, active.route)) : covered;
				const observed = captured.ok ? deliverSessionLimitations(captured.value, captured.value.subject ?? active.target, this.#sessionLimitations, (input, _contextOperation, additional) => this.admitRecoveryObservation(input, name, additional)) : captured;
				if (captured.ok && !observed.ok) {
					recoverProviderSourceFailure({
						error: observed.error,
						operation: name,
						parameters: recoveryParameters ?? arguments_,
						execution: carrySessionExecutionProvenance(captured.value, {
							...captured.value,
							sourceEvidence: captured.value.sourceEvidence ?? [],
							subject: captured.value.subject === undefined ? active.target : captured.value.subject
						}),
						admit: this.admitRecoveryObservation.bind(this),
						evidenceForAnalysis: this.evidenceForAnalysis.bind(this)
					});
				}
				const recordingRefusal = (execution, selected) => {
					const reason = this.snapshotRecordingRefusal({
						target: active.target,
						profile: selected,
						operation: name,
						parameters: arguments_,
						execution
					});
					return reason === undefined ? undefined : snapshotNotSavedLimitation(reason);
				};
				const refusal = observed.ok && options?.snapshotContext === "one-shot-target" ? oneShotSnapshotReplayRefusal({
					operation: name,
					descriptor: capability,
					parameters: arguments_,
					execution: observed.value,
					profiled: profile !== undefined
				}) ?? (profile === undefined ? undefined : recordingRefusal(observed.value, profile)) : undefined;
				const execution = refusal === undefined || !observed.ok ? observed : ok(carrySessionExecutionProvenance(observed.value, {
					...observed.value,
					limitations: [...observed.value.limitations, refusal]
				}));
				const currentBinding = this.#active;
				if (execution.ok && capability.provider.id === "ghidra" && currentBinding !== undefined && currentBinding.runId === sessionBinding?.runId) currentBinding.nativeSourceAdmitted = true;
				if (this.#runtimeAvailability.observe(dispatch, capability, active.route.capabilities.values(), execution)) this.#emitAvailabilityChanged();
				if (execution.ok && execution.value.sourceEvidence !== undefined) {
					const sourcesRecorded = recordEvidenceSources((source) => this.recordEvidence(source), execution.value.sourceEvidence);
					if (!sourcesRecorded.ok) {
						recoverProviderSourceFailure({
							error: sourcesRecorded.error,
							operation: name,
							parameters: recoveryParameters ?? arguments_,
							execution: carrySessionExecutionProvenance(execution.value, {
								...execution.value,
								sourceEvidence: execution.value.sourceEvidence,
								subject: execution.value.subject === undefined ? active.target : execution.value.subject
							}),
							admit: this.admitRecoveryObservation.bind(this),
							evidenceForAnalysis: this.evidenceForAnalysis.bind(this)
						});
						return sourcesRecorded;
					}
				}
				if (execution.ok) return this.#retainCompletedExecution({
					active,
					capability,
					profile,
					operation: name,
					parameters: arguments_,
					execution: execution.value,
					cacheable,
					...options?.snapshotContext === undefined ? {} : { snapshotContext: options.snapshotContext }
				});
				return execution;
			}
			lookupCachedExecution(name, arguments_, options) {
				if (this.#shutdownStarted || this.#activeBundleResources !== undefined) return undefined;
				const active = this.#active;
				if (active === undefined) return undefined;
				const capability = active.route.capabilities.get(name);
				if (capability?.available !== true) return undefined;
				const profile = profileForCapability(active.profile, capability);
				if (profile === undefined || !isSnapshotCacheable(name, capability, arguments_, options?.snapshotContext) || requiresNativeSourceAdmissionBeforeReplay(capability.provider.id) && !active.nativeSourceAdmitted) return undefined;
				return this.lookupSnapshot(active.target, profile, name, arguments_, options?.snapshotContext);
			}
			retainResolvedExecution(operation, parameters, execution, options) {
				if (this.#shutdownStarted || this.#activeBundleResources !== undefined) return ok(execution);
				const active = this.#active;
				if (active === undefined) return ok(execution);
				const capability = active.route.capabilities.get(operation);
				if (capability?.available !== true) return ok(execution);
				const profile = profileForCapability(active.profile, capability);
				const cacheable = profile !== undefined && isSnapshotCacheable(operation, capability, parameters, options?.snapshotContext);
				const refusal = options?.snapshotContext === "one-shot-target" && cacheable && execution.cachePolicy !== "live" && profile !== undefined ? this.snapshotRecordingRefusal({
					target: active.target,
					profile,
					operation,
					parameters,
					execution
				}) : undefined;
				const refusalLimitation = refusal === undefined ? undefined : snapshotNotSavedLimitation(refusal);
				const observed = refusalLimitation === undefined || execution.limitations.includes(refusalLimitation) ? execution : {
					...execution,
					limitations: [...execution.limitations, refusalLimitation]
				};
				return this.#retainCompletedExecution({
					active,
					capability,
					profile,
					operation,
					parameters,
					execution: carrySessionExecutionProvenance(execution, observed),
					cacheable,
					...options?.snapshotContext === undefined ? {} : { snapshotContext: options.snapshotContext }
				});
			}
			#retainCompletedExecution(input) {
				const { active, capability, profile, operation, parameters, execution, cacheable, snapshotContext } = input;
				if (!isSourceEvidenceRetainable(operation, capability, parameters, {
					snapshotContext,
					requiresSourceEvidence: execution.requiresSourceEvidence === true
				}) || profile === undefined) return ok(execution);
				const evidenceExecution = {
					...execution,
					analysisProfile: profile,
					subject: execution.subject === undefined ? active.target : execution.subject
				};
				const admitted = admitCompletedAnalysis(operation, parameters, evidenceExecution, {
					callerTarget: active.target,
					metadata: sessionExecutionEvidenceMetadata(execution),
					admit: this.admitRecoveryObservation.bind(this)
				});
				if (!admitted.ok) return admitted;
				const evidence = withSessionExecutionProvenance(execution, createAnalysisExecutionEvidence(operation, parameters, evidenceExecution, "observed", {
					callerTarget: active.target,
					immutable: true
				}));
				const recorded = this.recordEvidence(evidence);
				if (!recorded.ok) {
					recorded.error.retainPartialObservation(evidence);
					return recorded;
				}
				const authenticated = this.evidenceForAnalysis(evidence.evidence_id);
				const identified = carrySessionExecutionProvenance(execution, {
					...execution,
					evidenceId: evidence.evidence_id
				});
				const retained = authenticated === undefined ? identified : bindSessionEvidenceExecution(identified, authenticated, active.target.callerInputPath);
				if (cacheable && execution.cachePolicy !== "live") this.recordSnapshot({
					target: active.target,
					profile,
					operation,
					parameters,
					execution: retained,
					evidence: authenticated ?? evidence
				});
				return ok(retained);
			}
			#currentlyAvailable(operation) {
				const active = this.#active;
				const descriptor = active?.route.capabilities.get(operation);
				return descriptor !== undefined && currentRouteCapability(descriptor, active?.target, this.#runtimeAvailability.entries).available;
			}
			#clearRuntimeAvailability() {
				if (this.#runtimeAvailability.clear()) this.#emitAvailabilityChanged();
			}
			#emitAvailabilityChanged() {
				for (const listener of this.#availabilityListeners) {
					try {
						const notification = listener();
						if (notification !== undefined) {
							void notification.catch(() => undefined);
						}
					} catch (cause) {
						void cause;
					}
				}
			}
			#currentRoute() {
				return this.#active?.route ?? this.#providerRouter.initialRoute();
			}
			#serialize(operation, options = {}) {
				if (options.abortPrompts !== false) for (const controller of this.#promptCompletionControllers) controller.abort(OwnerCancellation.noLongerNeeded);
				this.#transitionPending += 1;
				const admittedThrough = this.#transitionGeneration++;
				const perform = () => operation(admittedThrough);
				const result = this.#transition.then(perform, perform);
				this.#transition = result.then(() => undefined, () => undefined);
				const finish = () => {
					this.#transitionPending -= 1;
				};
				void result.then(finish, finish);
				return result;
			}
			async #drainCalls(admittedThrough) {
				await Promise.allSettled([...this.#calls].filter(([, generation]) => generation <= admittedThrough).map(([call]) => call));
			}
			async #retainedClientLive(client, options) {
				if (client.reuseReadiness?.() === "blocked") return false;
				const snapshot = client.operationHealthSnapshot?.();
				if (snapshot !== undefined) return snapshot.state === "idle" || snapshot.state === "busy";
				try {
					return (await client.execute("health", {}, options)).ok;
				} catch {
					return false;
				}
			}
			/** The retired target did not return, so its snapshot binding must not block the next open. */
			#clearUnrestoredSnapshot() {
				if (this.#active !== undefined) return;
				this.clearSnapshot();
				this.#clearRuntimeAvailability();
			}
			async #restore(previous) {
				if (previous === undefined) return ok(null);
				const refreshed = await this.#providerRouter.refreshAfterRetirement(previous.route, previous.target);
				if (!refreshed.ok) return refreshed;
				const route = refreshed.value;
				const runId = randomUUID();
				const client = route.createClient(previous.target, { runId });
				const run = {
					client,
					route,
					runId
				};
				const started = await client.execute("health", {});
				if (started.ok) {
					this.#active = {
						...previous,
						profile: route.profile,
						...run,
						nativeSourceAdmitted: false
					};
					this.#clearRuntimeAvailability();
					return ok(null);
				}
				const closed = await this.#retireClient(run);
				return closed.ok ? err(started.error) : err(analysisErrorWithCloseRejection(started.error, closed.error, "open_binary"));
			}
			async #waitForTransition(operation, signal, transition) {
				const waited = await waitForAbortable(transition, signal);
				if (waited instanceof AbortedWait) return err(cancelledBy(operation, waited));
				if (isAborted(signal)) return err(cancelledBy(operation, signal));
				return ok(undefined);
			}
		};
	})))();
}

// dist/application/binary/BinarySessionComposition.js
var composeBinarySession;
function init_BinarySessionComposition() {
	return (init_BinarySessionComposition = __esmMin((() => {
		init_InvestigationRecords();
		init_AnalysisProviderRegistry();
		init_BinarySession();
		init_SessionProviderRouter();
		composeBinarySession = (registry, auxiliaryProviders = [], bundleResourceFactory, sessionLimitations) => new BinarySession(SessionProviderRouter.selectable(registry, auxiliaryProviders), new InvestigationRecords(), bundleResourceFactory, sessionLimitations);
	})))();
}

// dist/application/binary/BundleResourceSession.js
var combineBundleResourceClients;
function init_BundleResourceSession() {
	return (init_BundleResourceSession = __esmMin((() => {
		init_analysisErrorCore();
		init_analysisErrorCleanup();
		init_result();
		init_AnalysisClientCleanup();
		init_BundleResourceOperations();
		combineBundleResourceClients = (artifactClient, nativeClient) => ({
			execute: (operation, parameters, options) => {
				if (operation === "health") return artifactClient.execute(operation, parameters, options);
				if (!BUNDLE_RESOURCE_OPERATIONS.has(operation)) return Promise.resolve(err(new AnalysisCapabilityUnavailableError("bundle-resources", operation, "This session provides read-only app resource inspection only.")));
				return BUNDLE_NATIVE_RESOURCE_OPERATIONS.has(operation) ? nativeClient.execute(operation, parameters, options) : artifactClient.execute(operation, parameters, options);
			},
			close: async (options) => {
				const [artifact, native] = await Promise.all([closeAnalysisClient(artifactClient, "bundle-resources", options), closeAnalysisClient(nativeClient, "bundle-resources", options)]);
				if (!artifact.ok && !native.ok) {
					return err(analysisErrorWithCloseRejections(artifact.error, native.error, "close_binary"));
				}
				if (!artifact.ok) return artifact;
				if (!native.ok) return native;
				return ok(null);
			}
		});
	})))();
}

// dist/composition/bundleResources.js
var createBundleResourceFactory;
function init_bundleResources() {
	return (init_bundleResources = __esmMin((() => {
		init_BundleResourceSession();
		init_BundleResourceOperations();
		createBundleResourceFactory = (environment, platform, settings) => {
			return { createClient: async (root) => {
				const [{ ArtifactProvider }, { NativeMacOSProvider }] = await Promise.all([import("./artifacts__ArtifactProvider-BNB9SHRM.js"), import("./native__NativeMacOSProvider-3csEUAG7.js")]);
				const artifact = new ArtifactProvider(environment, platform, settings);
				const native = new NativeMacOSProvider(environment, undefined, platform);
				const capabilities = [...artifact.capabilities().filter(({ operation }) => BUNDLE_ARTIFACT_RESOURCE_OPERATIONS.has(operation)), ...native.capabilities().filter(({ operation }) => BUNDLE_NATIVE_RESOURCE_OPERATIONS.has(operation))];
				return {
					client: combineBundleResourceClients(artifact.createBundleResourceClient(root), native.createBundleResourceClient(root)),
					capabilities
				};
			} };
		};
	})))();
}

export { AnalysisProviderRegistry, closeAnalysisClient, composeBinarySession, createBundleResourceFactory, init_AnalysisClientCleanup, init_AnalysisProviderRegistry, init_BinarySessionComposition, init_bundleResources };