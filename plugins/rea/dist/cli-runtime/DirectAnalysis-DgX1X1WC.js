import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCapabilityUnavailableError, AnalysisInputError, AnalysisOutputError, AnalysisSnapshotMismatchError, CallerAbort, EvidenceFileError, cancelledBy, classifyAnalysisError, compareUnicodeCodePoints, init_analysisErrorClassification, init_analysisErrorCore, init_evidenceErrors, init_isRecord, init_selectorRecovery, init_unicodeCodePointOrder, isRecord, remapSelectorRecoveryParameter } from "./cliOutput-BEhRRYpR.js";
import { stat } from "node:fs/promises";
import { absoluteCallerPath, init_callerPath } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_logger, silentLogger } from "./logger-DG0XuJAV.js";
import { classifyBinaryTargetFilesystemFailure, init_binaryTargetFilesystemFailure } from "./resources-CK9M-Lve.js";
import { analysisErrorWithCancellation, init_analysisErrorCancellation } from "./analysisErrorCancellation-DcM_k8HB.js";
import { indexEvidenceById, init_evidence, withEvidenceCallerInputPath } from "./evidence-DV6bNxTV.js";
import { init_nativeProviderOutput, outputContractDiagnostics } from "./nativeProviderOutput-DGN_Ep3s.js";
import { init_nativeOperationFacts, listNamesFact, resolveContainingProcedureFact } from "./artifactExtractionSummarySchemas-CE4JzwkE.js";
import { init_evidenceValidation, recognizeEvidence } from "./evidenceValidation-CLDEAv3k.js";
import { createImmutableEvidenceBundle, init_evidenceBundle } from "./evidenceBundle-0vaflmkc.js";
import { dispatchQueuedInterrupts, init_queuedInterrupts } from "./queuedInterrupts-BVv1LPVe.js";
import { REA_WORKFLOW_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { createAnalysisExecutionEvidence, init_analysisObservation } from "./analysisObservation-DGV0Blji.js";
import { completeProviderEvidence, init_ProviderOperationExecution } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { admitSelectedAnalysisInput, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { init_analysisSnapshot, snapshotBindingMismatch, snapshotEvidenceForQuery } from "./EvidenceBundleFiles-DdFjVpq3.js";
import { carrySessionExecutionProvenance, completedOperationEvidence, init_SessionEvidenceReuse, init_recordEvidenceSources, retainAnalysisResultSources } from "./recordEvidenceSources-DlahDLy4.js";
import { ARTIFACT_ANALYSIS_OPERATIONS, artifactInspectionInputSchema, init_artifactToolContracts } from "./artifactToolContracts-D3TGenDQ.js";
import { directAnalysisCleanupFailure, init_DirectAnalysisCleanup, managedAnalysisCleanupFailure, projectDirectAnalysisFailure, projectInvocationFailure, withSessionCleanup } from "./DirectAnalysisCleanup-X0vqkngd.js";
import { init_ArtifactPathInspection, runInRetainedArtifactScope, selectedArtifactDirectory } from "./ArtifactPathInspection-CC4gh_37.js";
import { init_managedToolContracts, isManagedToolName } from "./managedToolContracts-P4fm27gp.js";
import { collectInvestigationEvidenceClosure, createInvestigationEvidenceClosureChecker, init_InvestigationEvidence } from "./InvestigationEvidence-aJydDl9X.js";
import { init_pathExists, pathExists } from "./pathExists-BNJ7umdg.js";
import { BUNDLE_RESOURCE_OPERATIONS, init_AnalysisSnapshotCache, init_BundleResourceOperations, init_ProfilelessNativeWorkflowSnapshot, init_SessionProviderPolicy, init_WorkflowAnalysisProfile, profilelessNativeDispatchProfile, requestsStandaloneDecompile, requiresNativeSourceAdmissionBeforeReplay, routeAllowsSnapshotReplay, routeProviderIdentity, workflowAnalysisProfile } from "./BundleResourceOperations-CbUtmnFH.js";

// dist/application/CapabilityFallback.js
var permitsCapabilityFallback;
function init_CapabilityFallback() {
	return (init_CapabilityFallback = __esmMin((() => {
		init_analysisErrorCore();
		permitsCapabilityFallback = (error) => error instanceof AnalysisCapabilityUnavailableError && !error.cleanupIncomplete;
	})))();
}

// dist/domain/native/nativeSymbolSelector.js
var QUALIFIER, libraryQualified, select, selectNativeSymbol;
function init_nativeSymbolSelector() {
	return (init_nativeSymbolSelector = __esmMin((() => {
		init_unicodeCodePointOrder();
		QUALIFIER = "::";
		libraryQualified = (value) => {
			const index = value.indexOf(QUALIFIER);
			return index <= 0 || index + QUALIFIER.length >= value.length ? undefined : {
				library: value.slice(0, index),
				name: value.slice(index + QUALIFIER.length)
			};
		};
		select = (matches, match) => {
			const byAddress = new Map();
			for (const row of matches) if (!byAddress.has(row.address)) byAddress.set(row.address, row.value);
			if (byAddress.size === 0) return undefined;
			const candidates = [...byAddress].map(([address, name]) => ({
				address,
				name
			})).sort((left, right) => compareUnicodeCodePoints(left.address, right.address));
			return candidates.length === 1 ? {
				status: "resolved",
				...candidates[0],
				match
			} : {
				status: "ambiguous",
				match,
				candidates
			};
		};
		selectNativeSymbol = (rows, selector) => {
			const exact = select(rows.filter((row) => row.value === selector), "exact_name");
			if (exact !== undefined) return exact;
			const qualified = libraryQualified(selector);
			const imported = select(rows.filter((row) => {
				if (row.symbol?.external !== true) return false;
				const reported = libraryQualified(row.value);
				if (reported === undefined) return false;
				return qualified === undefined ? reported.name === selector : reported.name === qualified.name && reported.library.toUpperCase() === qualified.library.toUpperCase();
			}), "import_name");
			if (imported !== undefined) return imported;
			if (qualified === undefined) return {
				status: "unresolved",
				candidates: []
			};
			const candidates = new Map();
			for (const row of rows) if (row.value === qualified.name && !candidates.has(row.address)) candidates.set(row.address, row.value);
			return {
				status: "unresolved",
				candidates: [...candidates].map(([address, name]) => ({
					address,
					name
				})).sort((left, right) => compareUnicodeCodePoints(left.address, right.address))
			};
		};
	})))();
}

// dist/application/AnalysisOperationFacts.js
var executeFact;
function init_AnalysisOperationFacts() {
	return (init_AnalysisOperationFacts = __esmMin((() => {
		init_analysisObservation();
		init_analysisErrorCore();
		init_nativeProviderOutput();
		init_result();
		executeFact = async (port, contract, parameters, options) => {
			const executed = await port.execute(contract.operation, parameters, options);
			if (!executed.ok) return executed;
			const parsed = contract.schema.safeParse(executed.value.result);
			if (parsed.success) return ok({
				execution: executed.value,
				fact: parsed.data
			});
			return err(new AnalysisOutputError(contract.operation, `Provider returned an invalid ${contract.subject}`, {
				cause: parsed.error,
				diagnostics: outputContractDiagnostics(parsed.error, executed.value.result)
			}).retainPartialObservation(createAnalysisExecutionEvidence(contract.operation, parameters, executed.value, "observed")));
		};
	})))();
}

// dist/application/ProcedureAddressResolution.js
var resolveProcedureAddress, remapRecovery, remapContinuingGuidance, remapObservedSelector, copySharedOptions, remapInputErrorOptions, remapProcedureAddressError, parseProcedureAddress;
function init_ProcedureAddressResolution() {
	return (init_ProcedureAddressResolution = __esmMin((() => {
		init_analysisErrorCore();
		init_selectorRecovery();
		init_isRecord();
		init_result();
		resolveProcedureAddress = async (call, procedure, signal) => {
			const result = await call("procedure_address", { procedure }, signal);
			if (!result.ok) return result;
			return parseProcedureAddress(result.value);
		};
		remapRecovery = (recovery, field) => recovery === undefined ? undefined : remapSelectorRecoveryParameter(recovery, "procedure", field);
		remapContinuingGuidance = (guidance, field) => guidance?.selectorRecovery === undefined ? guidance : {
			...guidance,
			selectorRecovery: remapSelectorRecoveryParameter(guidance.selectorRecovery, "procedure", field)
		};
		remapObservedSelector = (observed, field) => {
			if (!isRecord(observed) || !Object.hasOwn(observed, "procedure") || Object.hasOwn(observed, field)) {
				return observed;
			}
			const remapped = {};
			for (const [key, value] of Object.entries(observed)) {
				if (value !== undefined) {
					remapped[key === "procedure" ? field : key] = value;
				}
			}
			return remapped;
		};
		copySharedOptions = (error, field) => {
			const related = error.related === undefined ? undefined : {
				...error.related,
				...error.related.parameters === undefined ? {} : { parameters: error.related.parameters.map((parameter) => parameter === "procedure" ? field : parameter) }
			};
			const continuingCallerGuidance = remapContinuingGuidance(error.continuingCallerGuidance, field);
			return {
				...error.cause === undefined ? {} : { cause: error.cause },
				...error.cleanupPrimary === undefined ? {} : { cleanupPrimary: error.cleanupPrimary },
				...error.diagnostics === undefined ? {} : { diagnostics: error.diagnostics },
				...error.limit === undefined ? {} : { limit: error.limit },
				...related === undefined ? {} : { related },
				...continuingCallerGuidance === undefined ? {} : { continuingCallerGuidance },
				...error.invocationDiagnostics === undefined ? {} : { invocationDiagnostics: error.invocationDiagnostics },
				...error.capturedOutput === undefined ? {} : { capturedOutput: error.capturedOutput },
				...error.cleanup === undefined ? {} : { cleanup: error.cleanup },
				...error.partialObservation === undefined ? {} : { partialObservation: error.partialObservation }
			};
		};
		remapInputErrorOptions = (error, field) => {
			const sharedOptions = copySharedOptions(error, field);
			const selectorRecovery = remapRecovery(error.selectorRecovery, field);
			if (error.ambiguousSelector !== undefined) {
				const remappedField = error.ambiguousSelector.field[0] === "procedure" ? [field, ...error.ambiguousSelector.field.slice(1)] : error.ambiguousSelector.field;
				return {
					...sharedOptions,
					...selectorRecovery === undefined ? {} : { selectorRecovery },
					...error.conformsToInputContract ? { conformsToInputContract: true } : {},
					...error.userMessage === undefined ? {} : { userMessage: error.userMessage },
					...error.remediationAction === undefined ? {} : { remediationAction: error.remediationAction },
					ambiguousSelector: {
						...error.ambiguousSelector,
						field: remappedField
					}
				};
			}
			if (error.conformsToInputContract && error.userMessage !== undefined && selectorRecovery !== undefined) {
				return {
					...sharedOptions,
					conformsToInputContract: true,
					userMessage: error.userMessage,
					selectorRecovery
				};
			}
			if (error.conformsToInputContract && error.userMessage !== undefined && error.remediationAction !== undefined) {
				return {
					...sharedOptions,
					conformsToInputContract: true,
					userMessage: error.userMessage,
					remediationAction: error.remediationAction
				};
			}
			return {
				...sharedOptions,
				...selectorRecovery === undefined ? {} : { selectorRecovery },
				conformsToInputContract: false,
				...error.userMessage === undefined ? {} : { userMessage: error.userMessage },
				...error.remediationAction === undefined ? {} : { remediationAction: error.remediationAction }
			};
		};
		remapProcedureAddressError = (error, operation, field) => {
			if (!(error instanceof AnalysisInputError) || error.operation !== "procedure_address") {
				return error;
			}
			const remappedIssues = error.issues.map((issue) => issue.path[0] === "procedure" ? {
				...issue,
				path: [field, ...issue.path.slice(1)],
				...issue.observed === undefined ? {} : { observed: remapObservedSelector(issue.observed, field) }
			} : issue);
			return new AnalysisInputError(operation, remapInputErrorOptions(error, field), remappedIssues);
		};
		parseProcedureAddress = (value) => typeof value === "string" && value.length > 0 ? ok(value) : err(new AnalysisOutputError("procedure_address", "provider returned no canonical procedure address"));
	})))();
}

// dist/application/NativeSymbolSelection.js
var selectorField, isLookupMiss, lookupOptions, resolveNativeSymbol, procedureLookupResolution, ADDRESS_SELECTOR, unresolvedNameError, refusesAddressFormatOnly, answersSymbolByAddress, nameSelector, answeredByAddress, executeWithNativeSymbolSelection, executeIncoming, executeXrefs;
function init_NativeSymbolSelection() {
	return (init_NativeSymbolSelection = __esmMin((() => {
		init_SessionEvidenceReuse();
		init_CapabilityFallback();
		init_nativeOperationFacts();
		init_nativeSymbolSelector();
		init_AnalysisOperationFacts();
		init_analysisErrorCore();
		init_analysisErrorClassification();
		init_result();
		init_ProcedureAddressResolution();
		selectorField = (operation) => operation === "find_xrefs_to_name" ? "name" : operation === "xrefs" ? "address" : "procedure";
		isLookupMiss = (error) => !error.cleanupIncomplete && !(error instanceof AnalysisInputError && error.ambiguousSelector !== undefined) && classifyAnalysisError(error).category === "invalid_input";
		lookupOptions = (options) => ({
			...options?.signal === undefined ? {} : { signal: options.signal },
			...options?.snapshotContext === undefined ? {} : { snapshotContext: options.snapshotContext }
		});
		resolveNativeSymbol = async (analysis, selector, operation, signal, { procedureLookup, snapshotContext }) => {
			if (signal?.aborted) return err(cancelledBy(operation, signal));
			const options = lookupOptions({
				...signal === undefined ? {} : { signal },
				...snapshotContext === undefined ? {} : { snapshotContext }
			});
			const inventory = await executeFact(analysis, listNamesFact, {}, options);
			if (!inventory.ok) {
				if (!procedureLookup || !permitsCapabilityFallback(inventory.error) || inventory.error.operation !== "list_names") return inventory;
				return procedureLookupResolution(analysis, selector, signal, [], snapshotContext);
			}
			if (signal?.aborted) return err(cancelledBy(operation, signal));
			const rows = inventory.value.fact;
			for (let index = 0; index < rows.length; index += 1) if (rows[index].address.length === 0) return err(new AnalysisOutputError("list_names", `Invalid symbol inventory entry at index ${index}`));
			const selection = selectNativeSymbol(rows, selector);
			if (selection.status === "resolved") return ok(selection);
			if (selection.status === "ambiguous") return err(new AnalysisInputError(operation, {
				conformsToInputContract: true,
				ambiguousSelector: {
					field: [selectorField(operation)],
					candidates: selection.candidates.map(({ address }) => address)
				},
				remediationAction: "Select an exact address from the candidates and retry with that address."
			}, [{
				path: [selectorField(operation)],
				reason: "invalid_value",
				message: `Analyzed symbol name ${JSON.stringify(selector)} is ambiguous at ${selection.candidates.map(({ address, name }) => name === selector ? address : `${address} (${name})`).join(", ")}. Select an exact address.`
			}]));
			return procedureLookup ? procedureLookupResolution(analysis, selector, signal, selection.candidates, snapshotContext) : ok(selection);
		};
		procedureLookupResolution = async (analysis, selector, signal, candidates, snapshotContext) => {
			const resolved = await resolveProcedureAddress(async (operation, parameters, signal) => {
				const result = await analysis.execute(operation, parameters, lookupOptions({
					...signal === undefined ? {} : { signal },
					...snapshotContext === undefined ? {} : { snapshotContext }
				}));
				return result.ok ? ok(result.value.result) : result;
			}, selector, signal);
			if (resolved.ok) return ok({
				status: "resolved",
				address: resolved.value,
				name: selector,
				match: "procedure_lookup"
			});
			return isLookupMiss(resolved.error) ? ok({
				status: "unresolved",
				candidates
			}) : resolved;
		};
		ADDRESS_SELECTOR = /^(?:[A-Za-z_][\w.-]*:)?0x[0-9a-f]+$/iu;
		unresolvedNameError = (operation, selector, candidates) => {
			const xrefsInventory = operation === "xrefs";
			const relatedOperations = xrefsInventory ? [
				"list_names",
				"find_xrefs_to_name",
				"search_strings"
			] : ["search_procedures", "list_names"];
			const selectorRecovery = [
				{
					kind: "operations",
					names: relatedOperations,
					prefix: xrefsInventory ? "Find an observed code or data name with " : "Find an observed name or address with ",
					suffix: xrefsInventory ? ", " : ", then retry. "
				},
				...xrefsInventory ? [{
					kind: "operations",
					names: ["xrefs"],
					prefix: "then retry ",
					suffix: " with that exact name or its hexadecimal address. "
				}] : [],
				{
					kind: "text",
					text: "An inventory miss leaves the symbol's presence in the artifact unknown."
				}
			];
			return new AnalysisInputError(operation, {
				conformsToInputContract: true,
				...candidates.length > 0 ? {} : { related: { operations: [...relatedOperations] } },
				userMessage: candidates.length > 0 ? `No observed name equals ${JSON.stringify(selector)}.` : `No analyzed symbol is named ${JSON.stringify(selector)}.`,
				...candidates.length > 0 ? { remediationAction: `Retry with one of the observed names or addresses: ${candidates.map(({ address, name }) => `${name} at ${address}`).join(", ")}. The provider does not report which library each name is imported from.` } : { selectorRecovery }
			}, [{
				path: [selectorField(operation)],
				reason: "invalid_value",
				message: candidates.length > 0 ? `No observed name equals ${JSON.stringify(selector)}; the provider reports the imported name without its library.` : xrefsInventory ? `Unknown analyzed symbol name ${JSON.stringify(selector)}. Use an exact analyzed code or data name or a hexadecimal address.` : `Unknown analyzed symbol name ${JSON.stringify(selector)}. Use an exact analyzed name or a hexadecimal address.`
			}]);
		};
		refusesAddressFormatOnly = (error) => error instanceof AnalysisInputError && error.issues.length > 0 && error.issues.every(({ path, reason }) => path.length === 1 && path[0] === "address" && reason === "invalid_format");
		answersSymbolByAddress = async (analysis, address, options) => {
			const containing = await executeFact(analysis, resolveContainingProcedureFact, { address }, lookupOptions(options));
			if (!containing.ok) return permitsCapabilityFallback(containing.error) ? ok(false) : containing;
			const fact = containing.value.fact;
			return ok(fact.found ? fact.procedure.address === address : fact.reason === "not_in_procedure");
		};
		nameSelector = (operation, parameters) => {
			const field = operation === "xrefs" ? "address" : operation === "procedure_callers" || operation === "procedure_references" && parameters.direction === "incoming" ? "procedure" : undefined;
			if (field === undefined) return undefined;
			const selector = parameters[field];
			return typeof selector === "string" && !ADDRESS_SELECTOR.test(selector) ? {
				operation,
				selector
			} : undefined;
		};
		answeredByAddress = (analysis, operation, parameters, answered, selector, resolution, options) => {
			if (!answered.ok || resolution.address === selector) return answered;
			const { evidenceId: _resolvedEvidenceId, ...execution } = answered.value;
			const resolvedExecution = carrySessionExecutionProvenance(answered.value, {
				...execution,
				limitations: [`REA resolved ${JSON.stringify(selector)} to ${resolution.name === selector ? "" : `${resolution.name} at `}${resolution.address} (${resolution.match}) and the provider answered by that address.`, ...execution.limitations]
			});
			return analysis.retainResolvedExecution === undefined ? ok(resolvedExecution) : analysis.retainResolvedExecution(operation, parameters, resolvedExecution, options?.snapshotContext === undefined ? {} : { snapshotContext: options.snapshotContext });
		};
		executeWithNativeSymbolSelection = async (analysis, operation, parameters, execute, options) => {
			const named = nameSelector(operation, parameters);
			if (named === undefined) return execute(parameters);
			return named.operation === "xrefs" ? executeXrefs(analysis, parameters, execute, named.selector, options) : executeIncoming(analysis, parameters, execute, named, options);
		};
		executeIncoming = async (analysis, parameters, execute, { operation, selector }, options) => {
			if (options?.signal?.aborted) return err(cancelledBy(operation, options.signal));
			const cached = analysis.lookupCachedExecution?.(operation, parameters, options?.snapshotContext === undefined ? {} : { snapshotContext: options.snapshotContext });
			if (cached !== undefined) return ok(cached);
			const resolved = await resolveNativeSymbol(analysis, selector, operation, options?.signal, {
				procedureLookup: false,
				...options?.snapshotContext === undefined ? {} : { snapshotContext: options.snapshotContext }
			});
			if (!resolved.ok) return permitsCapabilityFallback(resolved.error) ? execute(parameters) : resolved;
			const resolution = resolved.value;
			if (resolution.status === "resolved") {
				const answers = await answersSymbolByAddress(analysis, resolution.address, options);
				if (!answers.ok) return answers;
				if (answers.value) return answeredByAddress(analysis, operation, parameters, await execute({
					...parameters,
					procedure: resolution.address
				}), selector, resolution, options);
				return execute(parameters);
			}
			const provided = await execute(parameters);
			return !provided.ok && resolution.candidates.length > 0 && isLookupMiss(provided.error) ? err(unresolvedNameError(operation, selector, resolution.candidates)) : provided;
		};
		executeXrefs = async (analysis, parameters, execute, selector, options) => {
			const first = await execute(parameters);
			if (first.ok || !isLookupMiss(first.error)) return first;
			const resolved = await resolveNativeSymbol(analysis, selector, "xrefs", options?.signal, {
				procedureLookup: true,
				...options?.snapshotContext === undefined ? {} : { snapshotContext: options.snapshotContext }
			});
			if (!resolved.ok) return permitsCapabilityFallback(resolved.error) ? first : resolved;
			const resolution = resolved.value;
			if (resolution.status === "unresolved") return resolution.candidates.length > 0 || refusesAddressFormatOnly(first.error) ? err(unresolvedNameError("xrefs", selector, resolution.candidates)) : first;
			if (resolution.address === selector) return first;
			return answeredByAddress(analysis, "xrefs", parameters, await execute({
				...parameters,
				address: resolution.address
			}), selector, resolution, options);
		};
	})))();
}

// dist/application/DirectAnalysis.js
var DirectAnalysis_exports = /* @__PURE__ */ __exportAll({
	runDirectAnalysis: () => runDirectAnalysis,
	runManagedProviderEvidence: () => runManagedProviderEvidence,
	runManagedProviderExecution: () => runManagedProviderExecution,
	runProviderAnalysis: () => runProviderAnalysis
});
var NATIVE_INSPECTION_OPERATIONS, ARTIFACT_ANALYSIS_OPERATION_SET, runDirectAnalysis, targetSelection, runProviderAnalysis, runManagedProviderEvidence, managedCallerEvidence, runManagedProviderExecution, runManagedProviderAnalysis, runAnalysis, retainFinalCancellation, SNAPSHOT_UNWRITTEN_TOOLS, workflowSnapshotNotSavedLimitation, executeAnalysisTool, withProcessCancellation, prepareSnapshot, inspectBundleResourceInput, analysisProfileForRoute, nativeDispatchBindingProfile, analysisProfileForEvidence, isWorkflowEvidenceTool, cliError;
function init_DirectAnalysis() {
	return (init_DirectAnalysis = __esmMin((() => {
		init_pathExists();
		init_AnalysisInput();
		init_SessionEvidenceReuse();
		init_ArtifactPathInspection();
		init_queuedInterrupts();
		init_SessionProviderPolicy();
		init_logger();
		init_evidence();
		init_evidenceBundle();
		init_evidenceValidation();
		init_recordEvidenceSources();
		init_InvestigationEvidence();
		init_artifactToolContracts();
		init_managedToolContracts();
		init_evidenceErrors();
		init_analysisErrorCancellation();
		init_callerPath();
		init_AnalysisSnapshotCache();
		init_analysisSnapshot();
		init_ProfilelessNativeWorkflowSnapshot();
		init_result();
		init_analysisObservation();
		init_investigationProviders();
		init_WorkflowAnalysisProfile();
		init_NativeSymbolSelection();
		init_analysisErrorCore();
		init_DirectAnalysisCleanup();
		init_ProviderOperationExecution();
		init_BundleResourceOperations();
		init_binaryTargetFilesystemFailure();
		NATIVE_INSPECTION_OPERATIONS = new Set([
			"inspect_macho",
			"inspect_signature",
			"list_architectures",
			"inspect_plist",
			"demangle_swift"
		]);
		ARTIFACT_ANALYSIS_OPERATION_SET = new Set(ARTIFACT_ANALYSIS_OPERATIONS);
		runDirectAnalysis = async (dependencies, path, tool, arguments_, options = {}) => withProcessCancellation(options.signal, async (signal) => {
			const { admitOneShotOperation } = await import("./application__oneShotOperationInput-BYV7R4S4.js");
			const admitted = admitOneShotOperation(tool, arguments_, signal);
			if (!admitted.ok) return err(cliError(admitted.error, path));
			return runAnalysis(dependencies, path, admitted.value.name, admitted.value.input, {
				evidenceParameters: arguments_,
				logger: options.logger ?? silentLogger,
				snapshotPath: options.snapshotPath,
				signal,
				...options.includeEvidenceSources === true ? { includeEvidenceSources: true } : {},
				...options.progress === undefined ? {} : { progress: options.progress },
				...targetSelection(options),
				...options.providerId === undefined ? {} : { providerId: options.providerId }
			});
		});
		targetSelection = (options) => ({
			...options.loadSelection === undefined ? {} : { loadSelection: options.loadSelection },
			...options.espFlash === undefined ? {} : { espFlash: options.espFlash }
		});
		runProviderAnalysis = async (dependencies, ...[path, tool, arguments_, logger = silentLogger, signal, selection]) => withProcessCancellation(signal, async (operationSignal) => {
			const evidenceParameters = {
				...arguments_,
				input_path: path
			};
			if (isManagedToolName(tool)) {
				const evidence = await managedCallerEvidence(dependencies, path, tool, arguments_, operationSignal);
				return evidence.ok ? evidence : err(cliError(evidence.error, path));
			}
			const admitted = tool === "inspect_artifact" ? admitSelectedAnalysisInput(tool, arguments_, artifactInspectionInputSchema, operationSignal) : (await import("./application__oneShotOperationInput-BYV7R4S4.js")).admitOneShotOperation(tool, arguments_, operationSignal);
			if (!admitted.ok) return err(cliError(admitted.error, path));
			return runAnalysis(dependencies, path, admitted.value.name, admitted.value.input, {
				logger,
				snapshotPath: undefined,
				signal: operationSignal,
				evidenceParameters,
				...targetSelection(selection ?? {}),
				...ARTIFACT_ANALYSIS_OPERATION_SET.has(tool) ? { createSession: dependencies.createArtifactBinarySession } : NATIVE_INSPECTION_OPERATIONS.has(tool) ? { createSession: dependencies.createNativeBinarySession } : {}
			});
		});
		runManagedProviderEvidence = (dependencies, path, tool, arguments_, signal) => withProcessCancellation(signal, (operationSignal) => managedCallerEvidence(dependencies, path, tool, arguments_, operationSignal));
		managedCallerEvidence = async (dependencies, path, tool, arguments_, operationSignal) => {
			const original = await runManagedProviderAnalysis(dependencies, path, tool, arguments_, {
				...arguments_,
				input_path: path
			}, operationSignal);
			await dispatchQueuedInterrupts();
			if (!original.ok) return err(retainFinalCancellation(original.error, tool, operationSignal));
			const evidence = withEvidenceCallerInputPath(original.value, path);
			if (operationSignal.aborted) return err(cancelledBy(tool, operationSignal, { partialObservation: evidence }));
			return ok(evidence);
		};
		runManagedProviderExecution = async (dependencies, path, tool, signal, parameters = {}, recoveryParameters) => withProcessCancellation(signal, async (operationSignal) => {
			const { admitOneShotOperation } = await import("./application__oneShotOperationInput-BYV7R4S4.js");
			const admitted = admitOneShotOperation(tool, parameters, operationSignal);
			if (!admitted.ok) return admitted;
			const session = await dependencies.createManagedBinarySession();
			return withSessionCleanup(session, async () => {
				const opened = await session.open(path, { signal: operationSignal });
				if (!opened.ok) return opened;
				return recoveryParameters === undefined || session.executeForDirectObservation === undefined ? await session.execute(admitted.value.name, admitted.value.input, { signal: operationSignal }) : await session.executeForDirectObservation(admitted.value.name, admitted.value.input, recoveryParameters, { signal: operationSignal });
			}, managedAnalysisCleanupFailure);
		});
		runManagedProviderAnalysis = async (dependencies, path, tool, arguments_, evidenceParameters, signal) => {
			const execution = await runManagedProviderExecution(dependencies, path, tool, signal, arguments_, evidenceParameters);
			if (!execution.ok) return execution;
			const value = execution.value;
			return ok(createAnalysisExecutionEvidence(tool, evidenceParameters, value, "observed", { immutable: true }));
		};
		runAnalysis = async (dependencies, path, tool, arguments_, options) => {
			const { logger, signal, snapshotPath } = options;
			const evidenceParameters = options.evidenceParameters ?? arguments_;
			let session;
			if (options.createSession !== undefined) {
				session = await options.createSession();
			} else {
				const config = dependencies.readConfiguration();
				if (!config.ok) return err(cliError(config.error));
				session = await (tool === "inspect_native_dispatch_metadata" && snapshotPath === undefined ? dependencies.createNativeDispatchBinarySession : dependencies.createBinarySession)(config.value, logger);
			}
			let publishedSnapshot;
			let sourceEvidence;
			const captureSources = (evidence, supplied = []) => {
				if (!options.includeEvidenceSources) return ok(null);
				const records = indexEvidenceById(supplied);
				const collected = collectInvestigationEvidenceClosure({ evidenceForAnalysis: (id) => records.get(id) ?? session.evidenceForAnalysis(id) }, evidence.evidence_links);
				sourceEvidence = collected.records;
				return collected.result;
			};
			const execute = async () => {
				const directory = tool === "inspect_artifact" && dependencies.inspectArtifactDirectory !== undefined ? await selectedArtifactDirectory(path) : undefined;
				if (directory !== undefined && dependencies.inspectArtifactDirectory) {
					const inspectDirectory = dependencies.inspectArtifactDirectory;
					const execution = await runInRetainedArtifactScope(session.resourceScope, path, () => inspectDirectory(directory, arguments_, { signal }, session.resourceScope));
					if (!execution.ok) return execution;
					const evidence = withEvidenceCallerInputPath(createAnalysisExecutionEvidence(tool, evidenceParameters, execution.value, "observed"), path);
					const captured = captureSources(evidence, execution.value.sourceEvidence);
					if (!captured.ok) return err(captured.error.retainPartialObservation(evidence));
					return ok(evidence);
				}
				let isDirectory = false;
				if (BUNDLE_RESOURCE_OPERATIONS.has(tool)) {
					const inspected = await inspectBundleResourceInput(path);
					if (!inspected.ok) return inspected;
					isDirectory = inspected.value;
				}
				if (BUNDLE_RESOURCE_OPERATIONS.has(tool) && isDirectory) {
					const opened = await session.openBundleResources(path, { signal });
					if (!opened.ok) return opened;
					const execution = await session.execute(tool, arguments_, { signal });
					if (!execution.ok) return execution;
					return ok(withEvidenceCallerInputPath(createAnalysisExecutionEvidence(tool, evidenceParameters, execution.value, "observed"), path));
				}
				const prepared = await prepareSnapshot({
					session,
					path,
					snapshotPath,
					signal,
					...targetSelection(options)
				});
				if (!prepared.ok) return prepared;
				const { snapshot } = prepared.value;
				let resolvedTarget;
				if (snapshot !== undefined && prepared.value.target !== undefined) {
					const preview = await session.previewTarget(prepared.value.target, {
						signal,
						snapshot,
						...targetSelection(options),
						...options.providerId === undefined ? {} : { providerId: options.providerId }
					});
					if (!preview.ok) return preview;
					resolvedTarget = preview.value;
					const route = preview.value.route;
					const bindingProfile = route.profile ?? nativeDispatchBindingProfile(route, tool);
					const evidenceProfile = analysisProfileForRoute(route, tool);
					if (bindingProfile !== undefined && evidenceProfile !== undefined && !requiresNativeSourceAdmissionBeforeReplay(route.binding?.identity.id) && tool !== "trace_native_ui_action" && tool !== "decompile_all" && !requestsStandaloneDecompile(tool, arguments_) && routeAllowsSnapshotReplay(route, tool)) {
						const cached = snapshotEvidenceForQuery(snapshot, {
							target: preview.value.target,
							bindingProfile,
							operation: tool,
							parameters: arguments_,
							provider: isWorkflowEvidenceTool(tool) ? REA_WORKFLOW_PROVIDER : routeProviderIdentity(route, tool),
							evidenceProfile
						});
						if (cached !== undefined) {
							const records = new Map(snapshot.evidence_bundle.records.map((record) => [record.evidence_id, record]));
							const checkClosure = createInvestigationEvidenceClosureChecker({ evidenceForAnalysis: (id) => records.get(id) });
							if (checkClosure(cached.evidence_links)) {
								const evidence = withEvidenceCallerInputPath(cached, path);
								const captured = captureSources(evidence, snapshot.evidence_bundle.records);
								if (!captured.ok) return err(captured.error.retainPartialObservation(evidence));
								return ok(evidence);
							}
						}
					}
				}
				const openOptions = {
					signal,
					...targetSelection(options),
					...snapshot === undefined ? {} : { snapshot },
					...options.providerId === undefined ? {} : { providerId: options.providerId }
				};
				const opened = resolvedTarget === undefined ? await session.open(path, openOptions) : await session.openResolvedTarget(resolvedTarget, openOptions);
				if (!opened.ok) return opened;
				const evidenceProfile = analysisProfileForEvidence(session, tool);
				const executed = await executeAnalysisTool({
					session,
					openedTarget: opened.value,
					tool,
					arguments: arguments_,
					evidenceParameters,
					signal,
					evidenceProfile,
					saveSnapshot: snapshotPath !== undefined,
					...options.progress === undefined ? {} : { progress: options.progress }
				});
				if (!executed.ok) {
					if (options.includeEvidenceSources) {
						const partial = recognizeEvidence(executed.error.partialObservation);
						if (!partial.ok) executed.error.retainSecondaryFailure(partial.error);
						else if (partial.value !== undefined) {
							const captured = captureSources(partial.value);
							if (!captured.ok) executed.error.retainSecondaryFailure(captured.error);
						}
					}
					return executed;
				}
				const { cachePolicy } = executed.value;
				const evidence = withEvidenceCallerInputPath(executed.value.evidence, path);
				const captured = captureSources(evidence);
				if (!captured.ok) return err(captured.error.retainPartialObservation(evidence));
				const recorded = session.importEvidenceBundle(createImmutableEvidenceBundle([evidence]));
				if (!recorded.ok) return err(recorded.error.retainPartialObservation(evidence));
				if (isWorkflowEvidenceTool(tool)) {
					const { recordWorkflowUnknowns } = await import("./application__WorkflowEvidence-eeYo-W-Z.js");
					const unknowns = recordWorkflowUnknowns({
						name: tool,
						result: evidence.normalized_result,
						evidenceId: evidence.evidence_id,
						recordUnknown: (unknown) => session.recordUnknown(unknown),
						evidenceRetained: true
					});
					if (!unknowns.ok) return err(unknowns.error.retainPartialObservation(evidence));
				}
				if (isWorkflowEvidenceTool(tool) && tool !== "trace_native_ui_action" && snapshotPath !== undefined && session.allowsSnapshotReplay(tool)) {
					const { workflowSnapshotRecord } = await import("./application__WorkflowEvidence-eeYo-W-Z.js");
					const workflowRecord = workflowSnapshotRecord(evidence, tool, evidenceProfile, cachePolicy);
					if (workflowRecord !== undefined) {
						const recorded = session.recordWorkflowSnapshot(workflowRecord);
						if (!recorded.ok) return err(recorded.error.retainPartialObservation(evidence));
					}
				}
				if (!SNAPSHOT_UNWRITTEN_TOOLS.has(tool) && snapshotPath !== undefined) {
					const snapshot = session.exportAnalysisSnapshot();
					if (!snapshot.ok) return err(snapshot.error.retainPartialObservation(evidence));
					const written = await session.writeAnalysisSnapshot(snapshot.value, snapshotPath, true);
					if (written.ok) publishedSnapshot = written.value;
					else {
						const published = written.error instanceof EvidenceFileError ? written.error.published : undefined;
						if (published?.path !== undefined) publishedSnapshot = {
							path: published.path,
							bytes: published.bytes
						};
						const released = published !== undefined && (await session.closeFileResources()).ok;
						if (!released || published?.path === undefined) return err(written.error.retainPartialObservation(evidence));
					}
				}
				return ok(evidence);
			};
			const outcome = await withSessionCleanup(session, async () => {
				const result = await execute();
				if (!result.ok && result.error.sourcePublicationRecovery?.completed.kind === "retained-evidence") {
					const retained = session.evidenceForAnalysis(result.error.sourcePublicationRecovery.completed.evidence_id);
					if (retained !== undefined) result.error.sourcePublicationRecovery = {
						...result.error.sourcePublicationRecovery,
						completed: {
							kind: "inline-evidence",
							retention: "one-shot-session",
							source_closure: "not-established",
							evidence: retained
						}
					};
				}
				return { result };
			}, (value, cleanupError) => ({
				...value,
				cleanupError
			}));
			await dispatchQueuedInterrupts();
			const result = outcome.result.ok ? completeProviderEvidence(outcome.result.value, signal) : err(retainFinalCancellation(outcome.result.error, tool, signal));
			if (!result.ok && publishedSnapshot !== undefined) result.error.retainDiagnostics({ analysis_snapshot: { ...publishedSnapshot } });
			if (outcome.cleanupError !== undefined) {
				if (result.ok && publishedSnapshot !== undefined) outcome.cleanupError.retainDiagnostics({ analysis_snapshot: { ...publishedSnapshot } });
				return {
					...err(directAnalysisCleanupFailure(result, outcome.cleanupError, path)),
					...sourceEvidence === undefined ? {} : { sourceEvidence }
				};
			}
			return {
				...result.ok ? ok(result.value) : err(cliError(result.error, path)),
				...sourceEvidence === undefined ? {} : { sourceEvidence }
			};
		};
		retainFinalCancellation = (failure, tool, signal) => signal.aborted ? analysisErrorWithCancellation(failure, cancelledBy(tool, signal)) : failure;
		SNAPSHOT_UNWRITTEN_TOOLS = new Set(["decompile_all", "trace_native_ui_action"]);
		workflowSnapshotNotSavedLimitation = (reason) => `Not saved for snapshot replay as a composed answer: ${reason}. The snapshot records this Evidence and the source reads it can replay; repeating the call composes the answer again, starting the provider only for reads the snapshot lacks.`;
		executeAnalysisTool = async (input) => {
			const { session, tool, signal, evidenceProfile } = input;
			if (tool === "analyze_function") {
				const { executeFunctionAnalysisEvidence } = await import("./application__FunctionAnalysisEvidence-Ciug686h.js");
				let result = await executeFunctionAnalysisEvidence(session, input.arguments, input.openedTarget, {
					signal,
					...input.saveSnapshot ? { snapshotContext: "one-shot-target" } : {}
				}, {
					admitRecovery: session.admitRecoveryObservation.bind(session),
					evidenceById: (id) => session.evidenceForAnalysis(id)
				});
				result = retainAnalysisResultSources(tool, (source) => session.recordEvidence(source), result);
				return result.ok ? ok({ evidence: result.value }) : result;
			}
			if (isWorkflowEvidenceTool(tool)) {
				const [{ EnhancedTools }, { composedLimitationBudget, executeComposedWorkflow, createWorkflowEvidence, retainPartialWorkflowEvidence }] = await Promise.all([import("./application__EnhancedTools-BUvE_4g_.js"), import("./application__WorkflowEvidence-eeYo-W-Z.js")]);
				let result = await executeComposedWorkflow(session, (observed) => new EnhancedTools(observed).execute(tool, input.arguments, signal, input.progress), composedLimitationBudget(tool));
				retainPartialWorkflowEvidence(result, {
					target: input.openedTarget,
					operation: tool,
					parameters: input.evidenceParameters,
					upstreamProfile: evidenceProfile
				});
				result = retainAnalysisResultSources(tool, (source) => session.recordEvidence(source), result);
				if (!result.ok) return result;
				const workflowReplayRefusal = !input.saveSnapshot ? undefined : SNAPSHOT_UNWRITTEN_TOOLS.has(tool) ? `Not saved: ${tool} does not write analysis snapshots, so --snapshot recorded nothing for this call.` : session.allowsSnapshotReplay(tool) && evidenceProfile !== undefined && result.value.cachePolicy !== "live" ? undefined : workflowSnapshotNotSavedLimitation(result.value.cachePolicy === "live" ? "it depends on live provider answers" : "it is not bound to a replayable provider profile");
				const evidence = createWorkflowEvidence({
					target: input.openedTarget,
					operation: tool,
					parameters: input.evidenceParameters,
					result: result.value.result,
					upstreamProfile: evidenceProfile,
					upstreamLimitations: workflowReplayRefusal === undefined ? result.value.limitations : [...result.value.limitations, workflowReplayRefusal],
					...result.value.evidenceLinks === undefined ? {} : { upstreamEvidenceLinks: result.value.evidenceLinks }
				});
				return ok({
					evidence,
					...result.value.cachePolicy === undefined ? {} : { cachePolicy: result.value.cachePolicy }
				});
			}
			const executionOptions = {
				signal,
				...input.saveSnapshot ? { snapshotContext: "one-shot-target" } : {}
			};
			const result = await executeWithNativeSymbolSelection(session, tool, input.arguments, (arguments_) => session.executeForDirectObservation(tool, arguments_, input.evidenceParameters, executionOptions), executionOptions);
			if (!result.ok) return result;
			const evidence = completedOperationEvidence(tool, input.evidenceParameters, result.value, {
				target: input.openedTarget,
				admitRecovery: session.admitRecoveryObservation.bind(session),
				evidenceById: (id) => session.evidenceForAnalysis(id)
			});
			return evidence.ok ? ok({ evidence: evidence.value }) : evidence;
		};
		withProcessCancellation = async (suppliedSignal, operation) => {
			if (suppliedSignal !== undefined) return operation(suppliedSignal);
			const controller = new AbortController();
			const interrupt = () => controller.abort(CallerAbort.forProcessSignal("SIGINT"));
			const terminate = () => controller.abort(CallerAbort.forProcessSignal("SIGTERM"));
			process.on("SIGINT", interrupt);
			process.on("SIGTERM", terminate);
			try {
				return await operation(controller.signal);
			} finally {
				process.off("SIGINT", interrupt);
				process.off("SIGTERM", terminate);
			}
		};
		prepareSnapshot = async (options) => {
			const { path, snapshotPath, session } = options;
			if (snapshotPath === undefined || !await pathExists(snapshotPath)) return ok({});
			const loaded = await session.readAnalysisSnapshot(snapshotPath, options.signal);
			if (!loaded.ok) return loaded;
			const target = await session.resolveTarget(path, {
				signal: options.signal,
				...targetSelection(options)
			});
			if (!target.ok) return target;
			const mismatch = snapshotBindingMismatch(loaded.value, target.value, undefined);
			if (mismatch?.target !== undefined) return err(new AnalysisSnapshotMismatchError("Analysis snapshot target does not match the requested binary", mismatch));
			return ok({
				snapshot: loaded.value,
				target: target.value
			});
		};
		inspectBundleResourceInput = async (path) => {
			const callerPath = absoluteCallerPath(path);
			try {
				return ok((await stat(callerPath)).isDirectory());
			} catch (cause) {
				const failure = classifyBinaryTargetFilesystemFailure(callerPath, cause);
				if (failure !== undefined) return err(failure);
				throw cause;
			}
		};
		analysisProfileForRoute = (route, tool) => {
			const profile = route.profile;
			const nativeDispatchProfile = profile === null || profile === undefined ? nativeDispatchBindingProfile(route, tool) : undefined;
			if (profile === null || profile === undefined) {
				if (nativeDispatchProfile === undefined) return undefined;
				return isWorkflowEvidenceTool(tool) ? workflowAnalysisProfile(nativeDispatchProfile, tool) : nativeDispatchProfile;
			}
			if (isWorkflowEvidenceTool(tool)) return workflowAnalysisProfile(profile, tool);
			const provider = routeProviderIdentity(route, tool);
			return provider.id === profile.provider.id ? profile : undefined;
		};
		nativeDispatchBindingProfile = (route, operation) => {
			if (operation !== "inspect_native_dispatch_metadata") return undefined;
			return profilelessNativeDispatchProfile(route);
		};
		analysisProfileForEvidence = (session, tool) => {
			if (!isWorkflowEvidenceTool(tool)) return session.analysisProfile(tool);
			return session.analysisProfile() ?? session.analysisProfile(tool);
		};
		isWorkflowEvidenceTool = (tool) => tool === "binary_overview" || tool === "inspect_native_api" || tool === "inspect_procedure_hardware_instructions" || tool === "inspect_native_dispatch_metadata" || tool === "trace_feature" || tool === "trace_native_values" || tool === "trace_native_ui_action" || tool === "decompile_all";
		cliError = (error, callerInputPath) => ({
			error: "Analysis failed",
			...callerInputPath === undefined ? projectInvocationFailure(error) : projectDirectAnalysisFailure(error, callerInputPath)
		});
	})))();
}

export { DirectAnalysis_exports, executeFact, init_AnalysisOperationFacts, init_CapabilityFallback, init_DirectAnalysis, init_NativeSymbolSelection, init_ProcedureAddressResolution, parseProcedureAddress, permitsCapabilityFallback, remapProcedureAddressError, resolveNativeSymbol, resolveProcedureAddress };