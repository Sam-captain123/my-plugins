import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { AsyncLocalStorage } from "node:async_hooks";

// dist/domain/analysisRefusalSpelling.js
var MCP_REFUSAL_SPELLING, spellings, runWithAnalysisRefusalSpelling, currentAnalysisRefusalSpelling;
function init_analysisRefusalSpelling() {
	return (init_analysisRefusalSpelling = __esmMin((() => {
		MCP_REFUSAL_SPELLING = {
			operationLabel: (operation) => operation,
			control: (parameter) => parameter,
			call: (operation) => `the next ${operation} call`,
			providerSelection: (providerId) => `open_binary with provider_id "${providerId}"`
		};
		spellings = new AsyncLocalStorage();
		runWithAnalysisRefusalSpelling = (spelling, run) => spellings.run(spelling, run);
		currentAnalysisRefusalSpelling = () => spellings.getStore() ?? MCP_REFUSAL_SPELLING;
	})))();
}

// dist/domain/selectorRecovery.js
var freezeSelectorRecovery, selectorRecoveryOperations, remapSelectorRecoveryParameter, redactSelectorRecovery, renderSelectorRecovery;
function init_selectorRecovery() {
	return (init_selectorRecovery = __esmMin((() => {
		init_analysisRefusalSpelling();
		freezeSelectorRecovery = (recovery) => Object.freeze(recovery.map((part) => part.kind === "text" || part.kind === "parameter" ? Object.freeze({ ...part }) : Object.freeze({
			...part,
			names: Object.freeze([...part.names])
		})));
		selectorRecoveryOperations = (recovery) => [...new Set(recovery.flatMap((part) => part.kind === "operations" ? part.names : []))];
		remapSelectorRecoveryParameter = (recovery, fromName, toName) => freezeSelectorRecovery(recovery.map((part) => part.kind === "parameter" && part.name === fromName ? {
			kind: "parameter",
			name: toName
		} : part));
		redactSelectorRecovery = (recovery, text) => freezeSelectorRecovery(recovery.map((part) => part.kind === "text" ? {
			...part,
			text: text(part.text)
		} : part.kind === "parameter" ? { ...part } : {
			...part,
			prefix: text(part.prefix),
			suffix: text(part.suffix)
		}));
		renderSelectorRecovery = (recovery, spelling = currentAnalysisRefusalSpelling()) => {
			const label = spelling.operationLabel ?? ((name) => name);
			return recovery.map((part) => {
				if (part.kind === "text") return part.text;
				if (part.kind === "parameter") return part.name;
				const names = [...new Set(part.names.flatMap((name) => {
					const rendered = label(name);
					return rendered === undefined ? [] : [rendered];
				}))];
				if (names.length === 0) return "";
				const listed = names.length === 1 ? names[0] : names.slice(0, -1).join(", ") + " " + (part.conjunction ?? "or") + " " + names.at(-1);
				return part.prefix + listed + part.suffix;
			}).join("").trim();
		};
	})))();
}

// dist/domain/analysisErrorBase.js
var ANALYSIS_ERROR_TAGS, DOMAIN_ERROR_TAGS, isAnalysisErrorTag, domainErrorTag, providerErrorTag, appendCleanupObservation, AnalysisError, ProviderOwnedAnalysisError, resolvedAnalysisError, primaryAnalysisError, sourcePublicationRecoveryOf;
function init_analysisErrorBase() {
	return (init_analysisErrorBase = __esmMin((() => {
		init_selectorRecovery();
		ANALYSIS_ERROR_TAGS = [
			"AnalysisProtocolError",
			"AnalysisInputError",
			"AnalysisAccessDeniedError",
			"AnalysisArtifactChangedError",
			"AnalysisOutputError",
			"AnalysisCapabilityUnavailableError",
			"AnalysisTargetFailureError",
			"AnalysisCancelledError",
			"AnalysisTimeoutError",
			"AnalysisResourceConstraintError",
			"ProviderSelectionError",
			"ProviderAdapterError",
			"BrowserObservationError",
			"ArtifactOperationError",
			"ProcessCaptureError",
			"EvidenceIntegrityError",
			"EvidenceFileError",
			"UnknownRegistryError",
			"ConfigurationError",
			"NoBinaryOpenError",
			"BinaryTargetError"
		];
		DOMAIN_ERROR_TAGS = new Set(ANALYSIS_ERROR_TAGS);
		isAnalysisErrorTag = (tag) => DOMAIN_ERROR_TAGS.has(tag);
		domainErrorTag = (error) => isAnalysisErrorTag(error._tag) ? error._tag : undefined;
		providerErrorTag = (tag) => tag;
		appendCleanupObservation = (previous, next) => previous === undefined ? next : {
			reason: `${previous.reason}; ${next.reason}`,
			resources: [...new Set([...previous.resources, ...next.resources])]
		};
		AnalysisError = class extends Error {
			selectorRecovery;
			limit;
			bindLimit(limit) {
				this.limit = Object.freeze({ ...limit });
				return this;
			}
			#cleanupPrimary;
			#cleanupDependencies;
			#cleanupResourceProjection;
			diagnostics;
			related;
			continuingCallerGuidance;
			invocationDiagnostics;
			#capturedOutput;
			get capturedOutput() {
				return this.#capturedOutput;
			}
			cleanup;
			#cleanupIncomplete;
			#carriesCleanup;
			#ownedCleanupResources;
			#cleanupResourceOwner;
			#cleanupCompletionOwner;
			#cleanupReleaseClaims = new Set();
			#cleanupRetry;
			#secondaryFailures = [];
			constructor(message, options) {
				super(message, options);
				this.selectorRecovery = options?.selectorRecovery === undefined ? undefined : freezeSelectorRecovery(options.selectorRecovery);
				this.#cleanupPrimary = options?.cleanupPrimary;
				if (options?.limit !== undefined) this.bindLimit(options.limit);
				this.related = options?.related === undefined ? undefined : Object.freeze({
					...options.related.parameters === undefined ? {} : { parameters: Object.freeze([...options.related.parameters]) },
					...options.related.operations === undefined ? {} : { operations: Object.freeze([...options.related.operations]) },
					...options.related.providers === undefined ? {} : { providers: Object.freeze([...options.related.providers]) }
				});
				this.diagnostics = options?.diagnostics === undefined ? undefined : structuredClone(options.diagnostics);
				this.continuingCallerGuidance = options?.continuingCallerGuidance === undefined ? undefined : Object.freeze({
					...options.continuingCallerGuidance,
					...options.continuingCallerGuidance.selectorRecovery === undefined ? {} : { selectorRecovery: freezeSelectorRecovery(options.continuingCallerGuidance.selectorRecovery) }
				});
				this.invocationDiagnostics = options?.invocationDiagnostics === undefined ? undefined : structuredClone(options.invocationDiagnostics);
				this.#capturedOutput = options?.capturedOutput === undefined ? undefined : { ...options.capturedOutput };
				this.cleanup = options?.cleanup;
				this.#cleanupIncomplete = options?.cleanup !== undefined;
				this.#carriesCleanup = this.#cleanupIncomplete;
				this.#ownedCleanupResources = [...options?.cleanup?.resources ?? []];
				this.partialObservation = options?.partialObservation;
			}
			ownPresentation() {
				return undefined;
			}
			redactOwnPresentation(_text, _options) {
				return undefined;
			}
			get providerWide() {
				return false;
			}
			providerRequest() {
				return undefined;
			}
			userMessage = undefined;
			userCategory = undefined;
			executionFailure = undefined;
			partialObservation;
			#argumentObservations = [];
			get argumentObservations() {
				return this.#argumentObservations;
			}
			sourcePublicationRecovery;
			workflowUnknownPublication;
			retainSourcePublication(completed) {
				this.sourcePublicationRecovery = {
					source: this.partialObservation,
					completed
				};
				this.partialObservation = undefined;
				return this;
			}
			get cleanupPrimary() {
				return this.#cleanupPrimary;
			}
			get cleanupIncomplete() {
				if (!this.#cleanupIncomplete) return false;
				if (this.#ownCleanupPending()) return true;
				for (const dependency of this.#cleanupDependencies ?? []) if (dependency.cleanupIncomplete) return true;
				this.#cleanupIncomplete = false;
				this.#cleanupDependencies?.clear();
				this.#cleanupReleaseClaims.clear();
				return false;
			}
			#ownCleanupPending() {
				if (this.#cleanupReleaseClaims.size === 0) return this.#cleanupDependencies === undefined;
				for (const claim of this.#cleanupReleaseClaims) if (claim.cleanupReleased) return false;
				return true;
			}
			bindCleanupReleaseClaim(claim) {
				this.#carriesCleanup = true;
				this.#cleanupReleaseClaims.add(claim);
				return this;
			}
			markCleanupIncomplete(incomplete) {
				this.#cleanupIncomplete = incomplete;
				if (incomplete) this.#carriesCleanup = true;
			}
			get secondaryFailures() {
				return [...this.#secondaryFailures];
			}
			cleanupReport = undefined;
			get cleanupResources() {
				const own = this.#cleanupResourceOwner?.cleanupResources ?? this.#ownedCleanupResources;
				if (this.#cleanupDependencies === undefined) return own;
				const pending = [...this.#cleanupDependencies].filter((dependency) => dependency.cleanupIncomplete);
				if (pending.length > 0) return this.#cleanupResourceProjection?.cleanupResources ?? [...new Set(pending.flatMap((dependency) => dependency.cleanupResources))];
				return this.#cleanupIncomplete && this.#ownCleanupPending() ? own : [];
			}
			get hasCleanupOwner() {
				return this.#cleanupResourceOwner !== undefined || this.#cleanupCompletionOwner !== undefined || this.#cleanupDependencies !== undefined;
			}
			get carriesCleanup() {
				return this.#carriesCleanup || this.hasCleanupOwner;
			}
			bindCleanupResourceOwner(owner) {
				this.#cleanupResourceOwner = owner;
				return this;
			}
			bindCleanupCompletionOwner(owner) {
				this.#cleanupCompletionOwner = owner;
				return this;
			}
			get cleanupRetry() {
				return this.cleanupIncomplete ? this.#cleanupRetry : undefined;
			}
			bindCleanupRetry(retry) {
				this.#cleanupRetry = Object.freeze({ ...retry });
				return this;
			}
			setCleanupResources(resources) {
				this.#ownedCleanupResources = [...resources];
			}
			retainDiagnostics(diagnostics) {
				Object.assign(this, {
					diagnostics: structuredClone({
						...this.diagnostics,
						...diagnostics
					}),
					...this.invocationDiagnostics === undefined ? {} : { invocationDiagnostics: structuredClone({
						...this.invocationDiagnostics,
						...diagnostics
					}) }
				});
				return this;
			}
			retainPrimaryDiagnostics(diagnostics) {
				for (let error = this; error !== undefined; error = error.cleanupPrimary) error.retainDiagnostics(diagnostics);
				return this;
			}
			diagnosticsFor(callerLifetime) {
				return callerLifetime === "invocation" ? this.invocationDiagnostics ?? this.diagnostics : this.diagnostics;
			}
			retainSecondaryFailure(failure, diagnostics) {
				if (diagnostics !== undefined) this.retainDiagnostics(diagnostics);
				this.#secondaryFailures.push(failure);
				return this;
			}
			bindCleanupDependencies(dependencies, resourceProjection) {
				if (this.#carriesCleanup && !this.cleanupIncomplete) {
					this.#cleanupDependencies?.clear();
					return this;
				}
				const incomplete = dependencies.filter((dependency) => dependency.cleanupIncomplete);
				if (!this.#carriesCleanup && incomplete.length > 0) this.#cleanupIncomplete = true;
				this.#carriesCleanup = true;
				const pending = this.#cleanupDependencies ??= new Set();
				if (resourceProjection !== undefined) this.#cleanupResourceProjection = resourceProjection;
				for (const dependency of incomplete) pending.add(dependency);
				return this;
			}
			retainPartialObservation(observation) {
				this.partialObservation ??= observation;
				return this;
			}
			retainArgumentObservation(argument, observation) {
				if (!this.#argumentObservations.some((kept) => kept.argument === argument)) this.#argumentObservations.push(Object.freeze({
					argument,
					observation
				}));
				return this;
			}
			retainCapturedOutput(output) {
				this.#capturedOutput ??= { ...output };
				return this;
			}
			retainWorkflowUnknownPublication(publication) {
				this.workflowUnknownPublication ??= Object.freeze({ ...publication });
				return this;
			}
		};
		ProviderOwnedAnalysisError = class extends AnalysisError {};
		resolvedAnalysisError = (error) => {
			while (!error.cleanupIncomplete && error.cleanupPrimary !== undefined) error = error.cleanupPrimary;
			return error;
		};
		primaryAnalysisError = (error) => {
			while (error.cleanupPrimary !== undefined) error = error.cleanupPrimary;
			return error;
		};
		sourcePublicationRecoveryOf = (error) => {
			for (let owner = error; owner !== undefined; owner = owner.cleanupPrimary) if (owner.sourcePublicationRecovery !== undefined) return owner.sourcePublicationRecovery;
			return undefined;
		};
	})))();
}

// dist/domain/targetFailure.js
var TARGET_FAILURE_KINDS, FORMAT_TARGET_FAILURE_KINDS, isFormatTargetFailureKind, TARGET_FAILURE_PROJECTIONS, unhandledTargetFailureCase, targetFailureRetryClass, targetFailureDetails, MCP_TARGET_FAILURE_SPELLING, listed, alternativeClause, renderTargetFailureRecovery, targetFailureRecovery;
function init_targetFailure() {
	return (init_targetFailure = __esmMin((() => {
		TARGET_FAILURE_KINDS = [
			"selection",
			"unrecognized",
			"unsupported",
			"malformed",
			"truncated",
			"integrity",
			"conflict",
			"changed",
			"access",
			"io"
		];
		FORMAT_TARGET_FAILURE_KINDS = [
			"unrecognized",
			"malformed",
			"truncated",
			"unsupported"
		];
		isFormatTargetFailureKind = (kind) => FORMAT_TARGET_FAILURE_KINDS.includes(kind);
		TARGET_FAILURE_PROJECTIONS = {
			selection: {
				title: "Unselectable",
				code: "invalid_request",
				category: "invalid_input",
				retryClass: "change_first",
				recovery: "fix_request"
			},
			unrecognized: {
				title: "Unrecognized",
				code: "unsupported_target",
				category: "unsupported_target",
				retryClass: "never",
				recovery: "choose_another_tool"
			},
			unsupported: {
				title: "Unsupported",
				code: "unsupported_target",
				category: "unsupported_target",
				retryClass: "never",
				recovery: "choose_another_tool"
			},
			malformed: {
				title: "Malformed",
				code: "unsupported_target",
				category: "unsupported_target",
				retryClass: "never",
				recovery: "choose_another_target"
			},
			truncated: {
				title: "Truncated",
				code: "unsupported_target",
				category: "unsupported_target",
				retryClass: "never",
				recovery: "reacquire_complete_file"
			},
			integrity: {
				title: "Integrity-mismatched",
				code: "target_integrity_mismatch",
				category: "integrity_mismatch",
				retryClass: "never",
				recovery: "replace_or_record_integrity"
			},
			conflict: {
				title: "Conflicting",
				code: "input_conflict",
				category: "invalid_input",
				retryClass: "change_first",
				recovery: "check_input_pairing"
			},
			changed: {
				title: "Changed",
				code: "artifact_changed",
				category: "integrity_mismatch",
				retryClass: "same_call",
				recovery: "retry_on_stable_copy"
			},
			access: {
				title: "Inaccessible",
				code: "access_denied",
				category: "unavailable",
				retryClass: "change_first",
				recovery: "fix_permissions"
			},
			io: {
				title: "Unreadable",
				code: "host_io_failed",
				category: "execution_failure",
				retryClass: "never",
				recovery: "check_host"
			}
		};
		unhandledTargetFailureCase = (value) => {
			throw new TypeError(`Unhandled target failure case: ${JSON.stringify(value)}`);
		};
		targetFailureRetryClass = (failure) => failure.kind === "io" && failure.transient ? "same_call" : TARGET_FAILURE_PROJECTIONS[failure.kind].retryClass;
		targetFailureDetails = (failure) => {
			const common = {
				failure_kind: failure.kind,
				format: failure.format,
				...failure.offset === undefined ? {} : { offset: failure.offset },
				...failure.field === undefined ? {} : { field: failure.field }
			};
			switch (failure.kind) {
				case "truncated": return {
					...common,
					...failure.extent === undefined ? {} : {
						available_bytes: failure.extent.availableBytes,
						required_bytes: failure.extent.requiredBytes
					}
				};
				case "conflict": return {
					...common,
					inputs: failure.inputs.map(({ field, path }) => ({
						field,
						path
					}))
				};
				case "selection":
				case "unrecognized":
				case "unsupported":
				case "malformed":
				case "integrity":
				case "changed":
				case "access":
				case "io": return common;
				default: return unhandledTargetFailureCase(failure);
			}
		};
		MCP_TARGET_FAILURE_SPELLING = {
			operation: (operation) => operation,
			provider: (providerId) => `open_binary with provider_id "${providerId}"`
		};
		listed = (names) => names.length <= 1 ? names[0] ?? "" : `${names.slice(0, -1).join(", ")} or ${names.at(-1) ?? ""}`;
		alternativeClause = (alternatives, spelling) => {
			const operations = (alternatives?.operations ?? []).map(spelling.operation);
			const providers = (alternatives?.providers ?? []).map(spelling.provider);
			if (operations.length > 0 && providers.length > 0) return `Use ${listed(operations)} for this target, or reopen it with ${listed(providers)}`;
			if (operations.length > 0) return `Use ${listed(operations)} for this target`;
			if (providers.length > 0) return `Reopen this target with ${listed(providers)}`;
			return "Choose another operation or provider for this target";
		};
		renderTargetFailureRecovery = (facts, spelling) => {
			const operation = spelling.operation(facts.operation);
			const { recovery } = TARGET_FAILURE_PROJECTIONS[facts.kind];
			switch (recovery) {
				case "fix_request": return "Correct the request so it names a valid target for this operation, then retry.";
				case "choose_another_tool": return `The selected target's ${facts.format} form is outside what ${operation} reads. ${alternativeClause(facts.alternatives, spelling)}.`;
				case "choose_another_target": return `The selected target's ${facts.format} bytes break that format's rules where ${operation} reads them. The request arguments are not at fault, so changing them will not help. ${alternativeClause(facts.alternatives, spelling)}, or select a well-formed copy.`;
				case "reacquire_complete_file": return `The selected target's ${facts.format} bytes end before a structure they declare. The request arguments are not at fault. Re-acquire the complete file and retry; do not pad or cut the bytes.`;
				case "replace_or_record_integrity": return "The target's bytes contradict a checksum or digest they declare. Get a fresh copy, or rerun with integrity_policy=record-and-continue to keep the observed bytes as untrusted.";
				case "check_input_pairing": return `The selected inputs (${facts.inputFields === undefined || facts.inputFields.length === 0 ? "all inputs" : facts.inputFields.join(", ")}) each parse but disagree, so neither is reported as damaged. Select inputs from the same build. If they are from the same build, either may be damaged or its layout may be outside coverage; each input can still be read on its own.`;
				case "retry_on_stable_copy": return "The target changed while it was read. Retry once it is stable, or copy it first.";
				case "fix_permissions": return "Host permissions denied the read. Grant read access to the selected path, then retry.";
				case "check_host": return facts.transient === true ? "The host reported a transient read failure. Retry with backoff." : "The host could not read the target. Check the device and file before retrying.";
				default: return unhandledTargetFailureCase(recovery);
			}
		};
		targetFailureRecovery = (operation, failure, alternatives, spelling = MCP_TARGET_FAILURE_SPELLING) => renderTargetFailureRecovery({
			operation,
			kind: failure.kind,
			format: failure.format,
			...failure.kind === "conflict" ? { inputFields: failure.inputs.map(({ field }) => field) } : {},
			transient: failure.kind === "io" && failure.transient,
			...alternatives === undefined ? {} : { alternatives }
		}, spelling);
	})))();
}

// dist/domain/analysisErrorCore.js
var AnalysisTargetFailureError, unsupportedTarget, unrecognizedTarget, targetFailureOfKind, ANALYSIS_RESOURCE_KINDS, AnalysisResourceConstraintError, measuredHeapConstraint, resourceConstraintRecoveryFrom, reattributedResourceConstraint, fixedCeilingConstraint, parameterFileSizeConstraint, occupiedHostCapacityConstraint, sessionSettingConstraint, resourceConstraintRecovery, AnalysisProtocolError, AnalysisInputError, AnalysisOutputError, AnalysisCapabilityUnavailableError, AnalysisCancelledError, OWNER_CANCELLATION_MESSAGES, OwnerCancellation, CALLER_ABORT_MESSAGES, CallerAbort, carriedReason, isAborted, cancellationCause, cancelledBy, AnalysisTimeoutError, AnalysisAccessDeniedError, AnalysisArtifactChangedError;
function init_analysisErrorCore() {
	return (init_analysisErrorCore = __esmMin((() => {
		init_targetFailure();
		init_analysisErrorBase();
		AnalysisTargetFailureError = class extends AnalysisError {
			operation;
			path;
			_tag = "AnalysisTargetFailureError";
			failure;
			constructor(operation, path, failure, options) {
				super(`${TARGET_FAILURE_PROJECTIONS[failure.kind].title} ${failure.format} target for ${operation} at ${path}: ${failure.detail}`, options);
				this.operation = operation;
				this.path = path;
				this.failure = Object.freeze({ ...failure });
			}
		};
		unsupportedTarget = (operation, path, format, detail, { undecodedContent = false, offset, field, ...options } = {}) => new AnalysisTargetFailureError(operation, path, {
			kind: "unsupported",
			format,
			detail,
			undecodedContent,
			...offset === undefined ? {} : { offset },
			...field === undefined ? {} : { field }
		}, options);
		unrecognizedTarget = (operation, path, format, detail, options = {}) => new AnalysisTargetFailureError(operation, path, {
			kind: "unrecognized",
			format,
			detail
		}, options);
		targetFailureOfKind = (error, ...kinds) => error instanceof AnalysisTargetFailureError && kinds.includes(error.failure.kind) ? error.failure : undefined;
		ANALYSIS_RESOURCE_KINDS = [
			"memory",
			"cpu",
			"file-size",
			"transport",
			"capacity"
		];
		AnalysisResourceConstraintError = class extends AnalysisError {
			operation;
			resource;
			reason;
			reportedLimits;
			_tag = "AnalysisResourceConstraintError";
			/**
			* The one recovery this refusal carries. A fixed allowance and a separate
			* remediation sentence do not co-occur; retryability belongs to that same
			* object.
			*/
			recovery;
			/**
			* Whether the refused request reached its peer: false when it was refused
			* before anything was sent, true when the peer received it and may have
			* acted on it. Undefined when the producer does not know.
			*/
			requestSent;
			constructor(operation, resource, reason, reportedLimits, options) {
				super(`Resource constraint during ${operation}: ${reason}`, options);
				this.operation = operation;
				this.resource = resource;
				this.reason = reason;
				this.reportedLimits = reportedLimits;
				this.recovery = resourceConstraintRecoveryFrom(options);
				this.requestSent = options?.requestSent;
			}
			/** Projection of `recovery`. Absent when recovery names a fixed allowance. */
			get remediationAction() {
				return this.recovery.remediationAction;
			}
			/**
			* Projection of `recovery`. The fixed format, decoder, or capture allowance
			* that refused the request. Worker limits and host resources do not raise
			* it, so recovery derives from this allowance rather than from `resource`.
			*/
			get fixedAllowance() {
				return this.recovery.fixedAllowance;
			}
			/** Launch-derived host admission facts, preserved through reattribution. */
			get hostCapacity() {
				return this.recovery.hostCapacity;
			}
			/**
			* Projection of `recovery`. Whether retrying the same request can succeed.
			* A caller-selected bound is deterministic for the same input, so it is not
			* retryable even when its resource kind would otherwise be treated as
			* admission capacity.
			*/
			get retryable() {
				return this.recovery.retryable;
			}
		};
		measuredHeapConstraint = (operation, reason, reportedLimits, remediationAction) => new AnalysisResourceConstraintError(operation, "memory", reason, reportedLimits, {
			measuredExhaustion: true,
			remediationAction
		});
		resourceConstraintRecoveryFrom = (options) => {
			if (options?.hostCapacity !== undefined) return {
				hostCapacity: {
					...options.hostCapacity,
					derivation: { ...options.hostCapacity.derivation }
				},
				retryable: false
			};
			if (options?.fixedAllowance !== undefined) return {
				fixedAllowance: options.fixedAllowance,
				...options.retryable === undefined ? {} : { retryable: options.retryable }
			};
			return {
				...options?.remediationAction === undefined ? {} : { remediationAction: options.remediationAction },
				...options?.measuredExhaustion === undefined ? {} : { measuredExhaustion: options.measuredExhaustion },
				...options?.retryable === undefined ? {} : { retryable: options.retryable }
			};
		};
		reattributedResourceConstraint = (operation, error, options) => new AnalysisResourceConstraintError(operation, error.resource, error.reason, error.reportedLimits, {
			...options,
			...resourceConstraintRecovery(error),
			...error.related === undefined ? {} : { related: error.related },
			...error.requestSent === undefined ? {} : { requestSent: error.requestSent }
		});
		fixedCeilingConstraint = (operation, resource, reason, ceiling, options) => new AnalysisResourceConstraintError(operation, resource, reason, null, {
			...options,
			retryable: false,
			fixedAllowance: ceiling
		});
		parameterFileSizeConstraint = (operation, reason, limit, observedBytes, options) => {
			if (observedBytes !== undefined && observedBytes > BigInt(limit.maximum)) return fixedCeilingConstraint(operation, "file-size", reason, {
				name: `${limit.parameter} maximum`,
				kind: "input",
				limit: limit.maximum,
				unit: limit.unit
			}, options);
			const { parameter, effective_value: effective } = limit;
			const required = observedBytes === undefined || observedBytes > BigInt(Number.MAX_SAFE_INTEGER) ? undefined : Number(observedBytes);
			return new AnalysisResourceConstraintError(operation, "file-size", reason, {
				[parameter]: effective,
				...required === undefined ? {} : { observed_file_bytes: required }
			}, {
				...options,
				retryable: false,
				limit: {
					...limit,
					...required === undefined ? {} : { required_value: required }
				}
			});
		};
		occupiedHostCapacityConstraint = (operation, reason, reportedLimits, options) => new AnalysisResourceConstraintError(operation, "capacity", reason, reportedLimits, {
			...options,
			retryable: true,
			measuredExhaustion: true
		});
		sessionSettingConstraint = (operation, resource, reason, reportedLimits, options) => new AnalysisResourceConstraintError(operation, resource, reason, reportedLimits, {
			...options,
			retryable: false
		});
		resourceConstraintRecovery = (error, text = (value) => value) => {
			const recovery = error.recovery;
			if (recovery.hostCapacity !== undefined) return {
				hostCapacity: {
					...recovery.hostCapacity,
					derivation: {
						...recovery.hostCapacity.derivation,
						source: text(recovery.hostCapacity.derivation.source)
					}
				},
				retryable: false
			};
			const mapped = recovery.fixedAllowance !== undefined ? {
				fixedAllowance: {
					...recovery.fixedAllowance,
					name: text(recovery.fixedAllowance.name),
					...recovery.fixedAllowance.narrowing === undefined ? {} : { narrowing: text(recovery.fixedAllowance.narrowing) }
				},
				...recovery.retryable === undefined ? {} : { retryable: recovery.retryable }
			} : {
				...recovery.remediationAction === undefined ? {} : { remediationAction: text(recovery.remediationAction) },
				...recovery.measuredExhaustion === undefined ? {} : { measuredExhaustion: recovery.measuredExhaustion },
				...recovery.retryable === undefined ? {} : { retryable: recovery.retryable }
			};
			const limit = error.limit;
			if (limit === undefined) return mapped;
			if ("control_kind" in limit && limit.control_kind === "environment") return {
				...mapped,
				limit
			};
			return {
				limit,
				..."measuredExhaustion" in recovery && recovery.measuredExhaustion !== undefined ? { measuredExhaustion: recovery.measuredExhaustion } : {},
				...recovery.retryable === undefined ? {} : { retryable: recovery.retryable }
			};
		};
		AnalysisProtocolError = class extends AnalysisError {
			_tag = "AnalysisProtocolError";
		};
		AnalysisInputError = class extends AnalysisError {
			operation;
			issues;
			_tag = "AnalysisInputError";
			userMessage;
			/** Refusal-specific correction, when the generic input-contract advice cannot fix it. */
			remediationAction;
			/**
			* The refused values satisfy the advertised input contract; the selected
			* target lacks the requested fact for them. Re-reading the schema cannot
			* correct such a refusal, so it carries no input-contract recovery.
			*/
			conformsToInputContract;
			/** A schema-valid selector that matched several candidates. */
			ambiguousSelector;
			constructor(operation, options, issues = []) {
				super(`Invalid analysis input for ${operation}`, options);
				this.operation = operation;
				this.issues = issues;
				this.userMessage = options?.userMessage;
				this.remediationAction = options?.remediationAction;
				this.ambiguousSelector = options?.ambiguousSelector;
				this.conformsToInputContract = options?.conformsToInputContract ?? options?.ambiguousSelector !== undefined;
			}
		};
		AnalysisOutputError = class extends AnalysisError {
			operation;
			reason;
			_tag = "AnalysisOutputError";
			userMessage;
			remediationAction;
			cleanupOnly;
			constructor(operation, reason, options) {
				super(`Invalid analysis output for ${operation}: ${reason}`, options);
				this.operation = operation;
				this.reason = reason;
				this.userMessage = options?.userMessage;
				this.remediationAction = options?.remediationAction;
				this.cleanupOnly = options?.cleanupOnly ?? false;
			}
		};
		AnalysisCapabilityUnavailableError = class extends AnalysisError {
			providerId;
			operation;
			reason;
			_tag = "AnalysisCapabilityUnavailableError";
			userMessage;
			remediationAction;
			/** General recovery used only when a consumer has no more specific action. */
			fallbackRemediationAction;
			siblingOperations;
			siblingReasons;
			/**
			* Whether the capability can become available: `same_call` when the
			* condition may clear by itself, `change_first` when the caller must act
			* first (such as settling a debugger inferior), `never` when the provider
			* does not support the operation. Incomplete cleanup is applied once, by
			* the projection.
			*/
			retry;
			/** The unchanged request may succeed once the condition clears. */
			get retryable() {
				return this.retry === "same_call" && !this.cleanupIncomplete;
			}
			/**
			* Operations the caller can run now that observe part of what this one
			* would answer; the remediation states what they do not establish.
			*/
			alternatives;
			constructor(providerId, operation, reason, options) {
				super(`Provider ${providerId} cannot execute ${operation}: ${reason}`, options);
				this.providerId = providerId;
				this.operation = operation;
				this.reason = reason;
				this.userMessage = options?.userMessage;
				this.remediationAction = options?.remediationAction;
				this.fallbackRemediationAction = options?.fallbackRemediationAction;
				this.siblingOperations = options?.siblingOperations;
				this.siblingReasons = options?.siblingReasons;
				this.retry = options?.retry ?? "never";
				this.alternatives = Object.freeze([...options?.alternatives ?? []]);
			}
		};
		AnalysisCancelledError = class extends AnalysisError {
			operation;
			_tag = "AnalysisCancelledError";
			userMessage;
			constructor(operation, options) {
				super(`Analysis operation was cancelled: ${operation}`, options);
				this.operation = operation;
				this.userMessage = options?.userMessage;
			}
		};
		OWNER_CANCELLATION_MESSAGES = {
			"owner-closed": "REA closed the owner of this operation before it completed",
			"startup-owner-closed": "REA closed the owner of this operation before it completed",
			"deadline-elapsed": "An internal REA bound on this operation elapsed",
			"no-longer-needed": "REA stopped work whose result is no longer needed"
		};
		OwnerCancellation = class OwnerCancellation extends Error {
			kind;
			name = "OwnerCancellation";
			constructor(kind) {
				super(OWNER_CANCELLATION_MESSAGES[kind]);
				this.kind = kind;
			}
			/**
			* One shared reason per kind, so repeated owner cancellations compare equal
			* the way repeated observations of one caller abort do.
			*/
			static ownerClosed = new OwnerCancellation("owner-closed");
			/** Reserved for the owner of a `SharedStartupAttempt`; see its kind. */
			static startupOwnerClosed = new OwnerCancellation("startup-owner-closed");
			/** An internal bound elapsed; see its kind. */
			static deadlineElapsed = new OwnerCancellation("deadline-elapsed");
			/** Work nobody will consume was stopped; see its kind. */
			static noLongerNeeded = new OwnerCancellation("no-longer-needed");
		};
		CALLER_ABORT_MESSAGES = {
			interrupt: "The caller interrupted this operation (SIGINT)",
			terminate: "The caller terminated this operation (SIGTERM)",
			"request-cancelled": "The MCP client cancelled this request",
			"client-disconnected": "The client disconnected before this request settled"
		};
		CallerAbort = class CallerAbort extends DOMException {
			kind;
			clientReason;
			constructor(kind, clientReason) {
				super(CALLER_ABORT_MESSAGES[kind], "AbortError");
				this.kind = kind;
				this.clientReason = clientReason;
			}
			/** The reason for a process signal delivered to a one-shot command. */
			static forProcessSignal(signal) {
				return new CallerAbort(signal === "SIGINT" ? "interrupt" : "terminate");
			}
		};
		carriedReason = (reason) => ({ carried: reason });
		isAborted = (signal) => signal?.aborted === true;
		cancellationCause = (reason) => {
			if (reason instanceof AnalysisCancelledError) return reason.cause;
			if (reason instanceof OwnerCancellation) return reason;
			if ("carried" in reason) return reason.carried;
			return reason.reason;
		};
		cancelledBy = (operation, reason, options) => new AnalysisCancelledError(operation, {
			...options,
			cause: cancellationCause(reason)
		});
		AnalysisTimeoutError = class extends AnalysisError {
			operation;
			timeoutMs;
			_tag = "AnalysisTimeoutError";
			userMessage;
			remediationAction;
			constructor(operation, timeoutMs, options) {
				super(`Analysis operation timed out after ${String(timeoutMs)}ms: ${operation}`, options);
				this.operation = operation;
				this.timeoutMs = timeoutMs;
				this.userMessage = options?.userMessage;
				this.remediationAction = options?.remediationAction;
			}
		};
		AnalysisAccessDeniedError = class extends AnalysisError {
			operation;
			path;
			systemCode;
			_tag = "AnalysisAccessDeniedError";
			constructor(operation, path, systemCode, options) {
				super(`Host filesystem read access denied (${systemCode}) for ${path} during ${operation}`, options);
				this.operation = operation;
				this.path = path;
				this.systemCode = systemCode;
			}
		};
		AnalysisArtifactChangedError = class extends AnalysisError {
			operation;
			path;
			reason;
			_tag = "AnalysisArtifactChangedError";
			/** The consistency check the producing reader named, when it named one. */
			integrityCheck;
			constructor(operation, path, reason, options) {
				super(`Selected artifact changed during acquisition: ${reason}`, options);
				this.operation = operation;
				this.path = path;
				this.reason = reason;
				this.integrityCheck = options?.integrityCheck;
			}
		};
	})))();
}

export { init_targetFailure as A, primaryAnalysisError as B, resourceConstraintRecovery as C, unsupportedTarget as D, unrecognizedTarget as E, AnalysisError as F, redactSelectorRecovery as G, resolvedAnalysisError as H, ProviderOwnedAnalysisError as I, selectorRecoveryOperations as J, remapSelectorRecoveryParameter as K, appendCleanupObservation as L, targetFailureDetails as M, targetFailureRecovery as N, TARGET_FAILURE_KINDS as O, targetFailureRetryClass as P, domainErrorTag as R, reattributedResourceConstraint as S, targetFailureOfKind as T, sourcePublicationRecoveryOf as U, providerErrorTag as V, init_selectorRecovery as W, init_analysisRefusalSpelling as X, currentAnalysisRefusalSpelling as Y, init_analysisErrorCore as _, AnalysisCapabilityUnavailableError as a, occupiedHostCapacityConstraint as b, AnalysisProtocolError as c, AnalysisTimeoutError as d, CallerAbort as f, fixedCeilingConstraint as g, carriedReason as h, AnalysisCancelledError as i, isFormatTargetFailureKind as j, TARGET_FAILURE_PROJECTIONS as k, AnalysisResourceConstraintError as l, cancelledBy as m, AnalysisAccessDeniedError as n, AnalysisInputError as o, OwnerCancellation as p, renderSelectorRecovery as q, AnalysisArtifactChangedError as r, AnalysisOutputError as s, ANALYSIS_RESOURCE_KINDS as t, AnalysisTargetFailureError as u, isAborted as v, sessionSettingConstraint as w, parameterFileSizeConstraint as x, measuredHeapConstraint as y, init_analysisErrorBase as z };