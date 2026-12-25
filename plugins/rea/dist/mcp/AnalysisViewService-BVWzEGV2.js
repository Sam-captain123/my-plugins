import { n as __exportAll, t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { Ai as analysisErrorWithCleanupDependencies, Gr as init_ArtifactReader, Jn as translateArtifactFailure, Pi as init_analysisErrorCleanup, ar as ArtifactResourceScope, or as init_ArtifactResourceScope, qn as init_ArtifactOperationFailure, t as init_resources, zr as ArtifactReaderFailure } from "./resources-DRqLRL6Q.js";
import { setImmediate } from "node:timers/promises";
import { D as unsupportedTarget, _ as init_analysisErrorCore, a as AnalysisCapabilityUnavailableError, l as AnalysisResourceConstraintError, m as cancelledBy, o as AnalysisInputError } from "./analysisErrorCore-b9O9_YS5.js";
import { G as isRetainedViewOperation, H as eachOf, J as init_nativeOperations, K as NATIVE_INVENTORY_OPERATIONS, U as init_retainedViewOperations, V as RETAINED_VIEW_OPERATIONS, X as isNativeObservationOperation, q as NATIVE_OBSERVATION_OPERATIONS } from "./appleBundleTypes-uuQCYmRH.js";
import { z } from "zod";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { lt as init_analysisResourceLimits, n as DEFAULT_AGENT_RESULT_BUDGET_BYTES } from "./analysisResourceLimits-8c5xlWq0.js";
import { S as isImmutableJsonSnapshot, b as immutableJsonSnapshotMember, h as cachedImmutableJsonIndex, l as jsonValueSchema, o as init_jsonValue, s as jsonObjectSchema, t as MAX_JSON_DEPTH, u as jsonValueValidationIssue, x as init_immutableJson } from "./jsonValue-CgKR-vlZ.js";
import { B as init_digests, E as compareUnicodeCodePoints, H as prefixedDigestSchema, L as init_fixedAllowanceRemediation, O as init_unicodeCodePointOrder, P as fixedAllowanceOptions, j as jsonStringByteLength, k as init_jsonStringByteLength } from "./jsonSerialization-6957i1gK.js";
import { $f as selectViewPageWithSingleRowFallback, $p as INSPECT_ANALYSIS_VIEW_OPERATION, Ap as viewParentIdentity, Bf as init_nativeProcedureReferencesView, Bt as validateManagedTokenScope, Bu as projectByteEntropyView, Cp as completeWithinViewCoverage, Dt as init_managedMemberViewSchemas, Ed as projectNativeFeatureTraceView, Ef as init_analysisViewBase, Ep as pageViewCoverage, Fu as fileStringsSchema, Gf as projectNativeProcedureReferencesView, Gp as ownedView, H as init_procedurePseudocodeSchemas, Hp as init_analysisViewShape, Hu as byteEntropySchema, Ip as parseAnalysisViewResult, It as projectManagedArtifactView, Iu as init_fileStrings, Jt as managedMemberInspectionSchema, Ju as init_byteEntropy, K as init_artifactFamilyClustering, Kf as PLACEHOLDER_COVERAGE, Lp as validateAnalysisViewSubject, Lt as init_managedInspectionEvidence, Mp as createReportProjector, Mu as projectFileStringsView, Nf as init_nativeObservationSchemas, Np as createSummaryReportProjector, Nt as managedViewIdentityUnknowns, Op as unavailableViewCoverage, Pp as init_analysisViewParent, Q as projectNativeByteReadView, Qf as selectByteBoundedViewRowsWithSingleRowFallback, Qp as ANALYSIS_VIEW_REFUSAL_PARENT_NOTE, Qu as init_nativeInventoryView, Rp as assertOwnedView, Tf as completeSummaryView, U as procedurePseudocodeSelectionSchema, W as artifactFamilyClusteringResultSchema, Wt as init_managedArtifact, Yf as init_byteBoundedViewRows, Yp as ANALYSIS_VIEW_PAGE_ALLOWANCE, Z as init_nativeByteReadView, Zf as selectByteBoundedViewRows, Zp as ANALYSIS_VIEW_PAGE_BYTES, _d as projectBatchDecompileView, _p as viewPageBytesWithDigest, _u as projectNativeLoadImageView, ad as init_functionMatching, am as invalidAnalysisViewSubject, bn as projectArtifactInventoryView, bp as boundedViewLimitations, cp as byteBoundedTextItemView, dt as init_machoView, em as analysisViewInputError, gd as init_batchDecompileView, gp as init_analysisViewPageBudget, hn as projectArtifactExtractionView, ht as projectMachoView, id as NATIVE_FUNCTION_MATCHING_PREDICATE, if as init_analysisViewCounts, jp as createAnalysisViewResultReader, jt as init_managedArtifactView, ju as init_fileStringsView, kp as init_viewParentIdentity, mn as init_artifactExtractionView, mp as createRowByteBudget, mu as init_nativeLoadImageView, nm as init_analysisViewErrors, ot as init_interfaceBuilderView, pp as WIDEST_VIEW_PAGE_COVERAGE, rd as projectNativeInventoryView, rm as invalidAnalysisView, sf as sortedCountEntries, sp as byteBoundedAnalysisTextPage, up as init_analysisViewText, ut as projectInterfaceBuilderView, vn as formatRecordPageSource, wp as init_analysisViewCoverage, xd as init_nativeFeatureTraceView, xp as boundedViewMessages, yn as init_artifactInventoryView, yp as artifactReportContext, zf as nativeSourceContextSchema, zu as init_byteEntropyView } from "./procedurePseudocodeSummarySchema-DrYs_WVW.js";
import { J as currentAgentResultBudget, X as init_agentResultBudget } from "./artifactIntegrityPolicy-BlL3JkXd.js";
import { n as jsonValueByteLength, t as init_jsonValueByteLength } from "./jsonValueByteLength-BXgP5t-5.js";
import { i as init_canonicalOrdering, s as uniqueSorted } from "./canonicalOrdering-DX_Y2CD_.js";
import { D as rebindEvidenceToTargetPath, S as init_evidence, Tt as isUnsupportedEvidenceFormat, d as evidenceLocalTarget, g as evidenceSubjectInput, h as evidenceSubjectDisplay, i as createEvidence, t as ANALYSIS_EVIDENCE_PREDICATE, v as evidenceSubjectTarget, wt as init_evidenceFormat, y as evidenceTargetIdentity } from "./evidence-bhL2B3g7.js";
import { o as projectAnalysisErrorWithoutCapturedOutput, r as init_analysisErrorProjection } from "./analysisErrorProjection-B_fsiI7B.js";
import { a as digestCanonicalValue, o as init_canonicalDigest } from "./hexLiteral-DPXOXoqi.js";
import { d as unknownTarget, o as init_targetIdentity } from "./targetIdentity-CjYPH7xw.js";
import { c as pickSourceOrderedFields, i as init_selectViewRows, l as selectViewRows, lt as unsupportedEvidenceFormatError, n as filterSet, st as safeParseEvidence, tt as init_evidenceValidation } from "./selectViewRows-CkkuQSbt.js";
import { r as init_inputIssueProjection, t as analysisInputErrorFromIssues } from "./inputIssueProjection-BHgDQgxf.js";
import { i as parseAnalysisInput, r as init_AnalysisInput } from "./AnalysisInput-CPa-MXNG.js";
import { n as init_addToMapSet, t as addToMapSet } from "./addToMapSet-DJw6D8mh.js";
import { r as init_appendToMapList, t as appendToMapList } from "./appendToMapList-C1fxnYcs.js";
import { a as resolveSummaryParent, f as readImmutableEvidenceBundle, n as resolveEvidenceInput, o as init_evidenceFileSource, s as readEvidenceFileSource, t as init_EvidenceInputResolver, u as init_EvidenceBundleFiles } from "./EvidenceInputResolver-Dd30RVmA.js";
import { q as init_investigationProviders, t as ANALYSIS_VIEW_PROVIDER } from "./investigationProviders-3e_nA6GX.js";
import { o as init_browserScenarioCapture, s as retainedBrowserScenarioCaptureSchema } from "./browserNetworkMediaType-DJll2TgI.js";
import { $d as SEGMENT_BYTES, $l as init_evmInterfaceView, $o as init_dartAotView, Aa as init_apkSignatureView, Af as projectJavaScriptRoutesView, Al as createEnvironmentManifestAccumulator, Au as projectRustBinaryView, Bd as init_javascriptModuleReferences, Bi as projectBamlDocumentView, Bl as init_WebNetworkProjectionAccumulator, Bn as projectAndroidPackageView, Bp as projectUefiFirmwareView, Br as projectCommandObservationView, Cm as projectWebSourceLocationView, Cr as init_binaryLayout, Cu as init_evidenceJsonView, Da as projectSqliteDatabaseView, Df as init_javascriptRoutesView, Dr as init_fridaSessionStatusView, Du as init_cyclonedxView, Ea as init_sqliteDatabaseView, Ef as projectWebPageView, Ep as projectErlangBeamView, Eu as projectNativeFunctionMatchingView, Fa as projectApiContractView, Ff as projectElfDependenciesView, Fn as init_androidClassView, Fs as projectEnvironmentCoverageView, Gn as isJavaScriptModuleUnit, Hi as projectVsixPackageView, Hl as init_analysisViewDataAdmission, Hn as javascriptApplicationSourceCoverage, Hp as init_uefiExtractionView, Ia as init_androidReferencesView, In as projectAndroidClassView, Jd as init_endpointComparisonView, Jl as projectWebNetworkCaptureView, Jr as init_peResourcesView, Kr as init_modelArtifactView, La as projectAndroidReferencesView, Ln as init_androidSymbolView, Ls as createEnvironmentStateAccumulator, Ma as init_nativeValueTraceView, Mf as init_webBundleView, Mi as init_uniffiLibraryView, Ml as projectEnvironmentManifestView, Mo as inspectAnalysisViewInputSchema, Mu as projectGoBinaryView, Na as projectNativeValueTraceView, Nf as projectWebBundleView, Ni as projectUniffiLibraryView, Nn as init_androidJniView, No as init_il2cppMetadataView, Oa as init_debPackageView, Or as projectFridaSessionStatusView, Ou as projectCycloneDxView, Pa as init_apiContractView, Pf as init_elfDependenciesView, Pn as projectAndroidJniView, Po as projectIl2cppMetadataView, Ps as init_environmentCoverageView, Qd as GROUP_BYTES, Ql as projectWasmArtifactView, Qp as projectFirmwareVectorTableView, Rd as init_featureTraceView, Rl as WebNetworkProjectionAccumulator, Rn as projectAndroidSymbolSummary, Rs as init_environmentStateView, Sm as init_webSourceLocationView, Ss as projectPcapCaptureView, Su as summarizeBrowserScenarioNetwork, Tf as init_webPageView, Ti as projectProtobufDescriptorsView, Tp as init_erlangBeamView, Tr as safeParseOwnedBinaryLayout, Tu as init_nativeFunctionMatchingView, Un as javascriptStaticSourceCoverageSummary, Up as projectUefiExtractionView, Vd as javascriptFactBasis, Vi as init_vsixPackageView, Vl as admitAnalysisViewData, Vn as init_javascriptApplicationCoverage, Wn as init_javascriptModuleUnits, Xf as projectNativeExportsView, Xp as projectLabviewArtifactView, Xr as init_peImportsView, Yd as projectEndpointComparisonView, Yf as init_nativeExportsView, Yn as init_javascriptApplicationAnalysis, Yp as init_labviewArtifactView, Yr as projectPeResourcesView, Zl as init_wasmArtifactView, Zn as parseOwnedJavaScriptApplicationAnalysisSteps, Zp as init_firmwareVectorTableView, Zr as projectPeImportsView, _a as projectNugetNupkgView, _i as init_managedFeatureInventoryView, _o as projectPlaywrightTraceView, af as textBytes, bf as projectWebExecutionView, bo as init_evtxArchiveView, bu as browserScenarioTransactionGroups, cm as init_espNvsView, dd as projectGpuCodeObjectsView, df as projectSourceToBundleView, dm as projectDevicetreeView, dp as init_pythonPycView, du as projectJavaScriptFactGroups, ef as init_webNetworkRouteTemplates, eo as init_apktoolResourcesView, es as projectDartAotView, eu as projectEvmInterfaceView, fm as init_nativeInstructionReferencesView, fp as projectPythonPycView, fu as projectJavaScriptFacts, ga as init_nugetNupkgView, go as init_playwrightTraceView, ia as projectPythonWheelView, if as scanRouteTemplate, ii as projectOciImageLayoutView, ja as projectApkSignatureView, jl as init_environmentManifestView, jo as init_analysisViewRequest, ju as init_goBinaryView, ka as projectDebPackageView, ku as init_rustBinaryView, lm as projectEspNvsView, lu as init_apiSurfaceSchema, mu as projectDesktopApplicationView, n as init_analysisViewResult, nf as readRecordedHeaderNames, om as init_firmwareMmioView, pm as projectNativeInstructionReferencesView, pu as init_desktopApplicationView, ql as init_webNetworkCaptureView, qr as projectModelArtifactView, ra as init_pythonWheelView, rf as readRecordedRequestLine, ri as init_ociImageLayoutView, sm as projectFirmwareMmioView, t as analysisViewResultSchema, tf as readQueryParameterNames, to as projectApktoolResourcesView, ud as init_gpuCodeObjectsView, uf as init_sourceToBundleView, um as init_devicetreeView, uu as init_javascriptFactsView, vi as projectManagedFeatureInventoryView, vu as ARTIFACT_SECTIONS, wi as init_protobufDescriptorsView, wu as projectEvidenceJsonView, xo as projectEvtxArchiveView, xs as init_pcapCaptureView, xu as init_browserScenarioNetworkView, yf as init_webExecutionView, yu as init_browserScenarioViewSchemas, zd as projectFeatureTraceView, zi as init_bamlDocumentView, zl as admitHarCaptureParent, zn as init_androidPackageView, zp as init_uefiFirmwareView, zr as init_commandObservationView, zs as projectEnvironmentStateView } from "./analysisViewResult-D_WbjATu.js";
import { a as init_functionDossier, n as functionDossierSchema } from "./functionDossier-BrZPbc6k.js";
import { Jn as nativeAddressListSchema, Yn as nativeObservationSourceSchemas, qn as init_nativeObservation } from "./nativeValueTrace-DV522SIo.js";
import { b as init_valueCounts, y as incrementCount } from "./javascriptSourceMapPaths-C8qX4bp9.js";
import { i as init_webNetworkCapture, n as WEB_NETWORK_CAPTURE_LIMITS } from "./webNetworkCapture-zyNv_j_Y.js";
import { i as mediaTypeEssence, t as init_recordedMediaType } from "./recordedMediaType-xATr_X54.js";
import { n as init_SystemdJournalArtifactReader, t as SystemdJournalArtifactReader } from "./SystemdJournalArtifactReader-BXsnV9zN.js";

// dist/process/queuedInterrupts.js
var dispatchQueuedInterrupts;
function init_queuedInterrupts() {
	return (init_queuedInterrupts = __esmMin((() => {
		dispatchQueuedInterrupts = async () => {
			await setImmediate();
			await setImmediate();
		};
	})))();
}

// dist/domain/analysisView/artifactFamilyClusteringView.js
var projectArtifactFamilyClusteringView;
function init_artifactFamilyClusteringView() {
	return (init_artifactFamilyClusteringView = __esmMin((() => {
		init_artifactFamilyClustering();
		init_analysisViewBase();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_viewParentIdentity();
		projectArtifactFamilyClusteringView = createSummaryReportProjector(artifactFamilyClusteringResultSchema, "Clustering supports summary; use evidence-json to read complete rows.", (parent, view, report) => completeSummaryView({
			...viewParentIdentity(parent, "cluster_artifacts"),
			artifact: null,
			limitations: boundedViewLimitations(parent, report.limitations, []),
			unknowns: ["Summary completeness does not upgrade the source inventories' coverage."]
		}, view, {
			status: report.status,
			counts: report.summary,
			source_coverage: report.coverage
		}));
	})))();
}

// dist/domain/analysisView/nativeGraphView.js
var canonicalDepth, compareGraphLevels, referenceCoverage, projectNativeGraphRows;
function init_nativeGraphView() {
	return (init_nativeGraphView = __esmMin((() => {
		init_jsonValueByteLength();
		init_unicodeCodePointOrder();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_nativeObservationSchemas();
		canonicalDepth = /^(?:0|[1-9][0-9]*)$/;
		compareGraphLevels = (left, right) => {
			const leftNumeric = canonicalDepth.test(left);
			const rightNumeric = canonicalDepth.test(right);
			if (leftNumeric && rightNumeric) {
				if (left.length !== right.length) return left.length - right.length;
				return compareUnicodeCodePoints(left, right);
			}
			if (leftNumeric !== rightNumeric) return leftNumeric ? -1 : 1;
			return compareUnicodeCodePoints(left, right);
		};
		referenceCoverage = (source, intern) => {
			const diagnostic = source.diagnostics === undefined ? {} : { diagnostic_ids: source.diagnostics.map(intern) };
			const discovery = source.discovery === undefined ? {} : { discovery: source.discovery };
			if (source.status === "complete") return {
				status: "complete",
				...diagnostic,
				...discovery
			};
			const directions = { limited_directions: source.limited_directions };
			return source.status === "partial" ? {
				status: "partial",
				limitation_ids: source.limitations.map(intern),
				...directions,
				...diagnostic,
				...discovery
			} : {
				status: "unknown",
				reason_id: intern(source.reason),
				...directions,
				...diagnostic,
				...discovery
			};
		};
		projectNativeGraphRows = (source, view, pageEnvelope) => {
			const messages = [];
			const known = new Map();
			const intern = (message) => {
				const prior = known.get(message);
				if (prior !== undefined) return prior;
				const id = messages.length;
				messages.push(message);
				known.set(message, id);
				return id;
			};
			let budgetBytes = pageEnvelope === undefined ? undefined : viewPageBytesWithDigest(pageEnvelope);
			let full = false;
			const rows = [];
			const rollbackMessages = (savedMessages) => {
				for (let index = messages.length - 1; index >= savedMessages; index -= 1) {
					known.delete(messages[index]);
				}
				messages.length = savedMessages;
			};
			const tryAdmit = (candidate, savedMessages) => {
				if (budgetBytes === undefined) {
					rows.push(candidate);
					return;
				}
				if (full) {
					rollbackMessages(savedMessages);
					return;
				}
				let delta = 0;
				for (let index = savedMessages; index < messages.length; index += 1) {
					const remaining = Math.max(0, ANALYSIS_VIEW_PAGE_BYTES - budgetBytes - delta);
					delta += Number(index > 0) + jsonValueByteLength(messages[index], remaining);
					if (budgetBytes + delta > 1048576) break;
				}
				if (budgetBytes + delta <= 1048576) {
					const remaining = Math.max(0, ANALYSIS_VIEW_PAGE_BYTES - budgetBytes - delta);
					delta += Number(rows.length > 0) + jsonValueByteLength(candidate, remaining);
				}
				if (budgetBytes + delta > 1048576) {
					full = true;
					if (rows.length === 0) {
						rows.push(candidate);
					} else {
						rollbackMessages(savedMessages);
					}
					return;
				}
				budgetBytes += delta;
				rows.push(candidate);
			};
			let total = 0;
			for (const level of Object.keys(source.graph).sort(compareGraphLevels)) {
				const nodes = source.graph[level];
				if (nodes.length === 0) {
					if (total >= view.offset && rows.length < view.limit && !full) tryAdmit({
						level,
						source_index: null,
						status: "empty-level"
					}, messages.length);
					total++;
					continue;
				}
				if (!full && rows.length < view.limit && total + nodes.length > view.offset) {
					const begin = Math.max(0, view.offset - total);
					const end = Math.min(nodes.length, begin + Math.max(0, view.limit - rows.length));
					for (let index = begin; index < end && !full; index++) {
						const node = nodes[index];
						const savedMessages = messages.length;
						const candidate = node.status === "error" ? {
							level,
							source_index: index,
							...node
						} : {
							level,
							source_index: index,
							address: node.address,
							status: node.status,
							calls: node.calls,
							relationship_coverage: referenceCoverage(node.relationship_coverage, intern),
							...node.limitations === undefined ? {} : { limitation_ids: node.limitations.map(intern) }
						};
						tryAdmit(candidate, savedMessages);
					}
				}
				total += nodes.length;
			}
			return {
				items: {
					type: "graph-nodes",
					messages,
					rows
				},
				total
			};
		};
	})))();
}

// dist/domain/analysisView/nativeObservationView.js
var XREFS_ADDRESS_PAGE_LIMITATION, readAddresses, readAddress, readResolution, readGraph, observationResult, readSource, readContext, recordRow, textRow, addressRow, observationRows, contextRows, projectNativeObservationView;
function init_nativeObservationView() {
	return (init_nativeObservationView = __esmMin((() => {
		init_evidence();
		init_canonicalDigest();
		init_jsonValue();
		init_inputIssueProjection();
		init_result();
		init_nativeObservation();
		init_byteBoundedViewRows();
		init_analysisViewShape();
		init_analysisViewParent();
		init_analysisViewErrors();
		init_analysisViewCoverage();
		init_nativeObservationSchemas();
		init_nativeGraphView();
		XREFS_ADDRESS_PAGE_LIMITATION = "This page contains source addresses only, not reference kinds or provenance. Retrieve or export the complete parent Evidence for any additional provider details it recorded.";
		readAddresses = createAnalysisViewResultReader(nativeAddressListSchema);
		readAddress = createAnalysisViewResultReader(nativeObservationSourceSchemas.procedure_address);
		readResolution = createAnalysisViewResultReader(nativeObservationSourceSchemas.resolve_containing_procedure);
		readGraph = createAnalysisViewResultReader(nativeObservationSourceSchemas.get_call_graph);
		observationResult = (operation, read) => read.ok ? ok({
			operation,
			result: read.value
		}) : read;
		readSource = (parent) => {
			switch (parent.operation) {
				case "procedure_callees":
				case "procedure_callers":
				case "xrefs": return observationResult(parent.operation, readAddresses(parent));
				case "procedure_address": return observationResult(parent.operation, readAddress(parent));
				case "resolve_containing_procedure": return observationResult(parent.operation, readResolution(parent));
				case "get_call_graph": return observationResult(parent.operation, readGraph(parent));
				default: return err(analysisViewInputError([{
					path: ["source"],
					reason: "invalid_value",
					message: "This parent does not record a supported native observation."
				}]));
			}
		};
		readContext = (parent, source) => {
			const values = {
				subject: parent.subject,
				provider: parent.provider,
				analysis_profile: parent.analysisProfile,
				authority: parent.authority,
				environment: parent.environment,
				limitations: parent.limitations,
				result_limitations: source.operation === "get_call_graph" ? source.result.limitations : null
			};
			const parsed = nativeSourceContextSchema.safeParse(values);
			return parsed.success ? ok(parsed.data) : err(analysisInputErrorFromIssues("inspect_analysis_view", parsed.error.issues.map((issue) => ({
				...issue,
				path: ["source", ...issue.path]
			})), { source: values }, { cause: parsed.error }));
		};
		recordRow = (record, source_index) => ({
			source_index,
			record
		});
		textRow = (text, source_index) => ({
			source_index,
			text
		});
		addressRow = (address, source_index) => ({
			source_index,
			address
		});
		observationRows = (source, view, baseEnvelope) => {
			switch (source.operation) {
				case "procedure_address":
				case "procedure_callees":
				case "procedure_callers":
				case "xrefs": {
					const addresses = source.operation === "procedure_address" ? [source.result] : source.result;
					const page = selectViewPageWithSingleRowFallback(addresses, view, {
						matches: undefined,
						project: addressRow
					}, baseEnvelope, `native observation ${source.operation}`, { envelope: {
						...baseEnvelope,
						items: {
							type: "addresses",
							rows: []
						}
					} });
					return {
						parent_operation: source.operation,
						total: page.coverage.total,
						items: {
							type: "addresses",
							rows: page.items
						}
					};
				}
				case "resolve_containing_procedure": {
					const page = selectViewPageWithSingleRowFallback([source.result], view, {
						matches: undefined,
						project: recordRow
					}, baseEnvelope, "native observation resolve_containing_procedure", { envelope: {
						...baseEnvelope,
						items: {
							type: "resolutions",
							rows: []
						}
					} });
					return {
						parent_operation: source.operation,
						total: page.coverage.total,
						items: {
							type: "resolutions",
							rows: page.items
						}
					};
				}
				case "get_call_graph": return {
					parent_operation: source.operation,
					...projectNativeGraphRows(source.result, view, {
						...baseEnvelope,
						items: {
							type: "graph-nodes",
							messages: [],
							rows: []
						}
					})
				};
			}
		};
		contextRows = (source, view, shared) => {
			const page = (facet, values, project) => {
				const viewWithFacet = {
					...view,
					facet
				};
				const { items: rows, coverage } = selectViewPageWithSingleRowFallback(values, view, {
					matches: undefined,
					project
				}, shared, `native context ${facet}`, { envelope: {
					...shared,
					facet,
					view: viewWithFacet,
					items: {
						type: facet,
						rows: []
					},
					coverage: PLACEHOLDER_COVERAGE
				} });
				return {
					facet,
					view: viewWithFacet,
					items: {
						type: facet,
						rows
					},
					coverage
				};
			};
			switch (view.facet) {
				case "overview": {
					const { analysis_profile, limitations: _limitations, result_limitations: _result, ...overview } = source;
					return page(view.facet, [{
						...overview,
						analysis_profile_digest: analysis_profile?.digest ?? null
					}], recordRow);
				}
				case "analysis-profile": return page(view.facet, [source.analysis_profile], recordRow);
				case "limitations": return page(view.facet, source.limitations, textRow);
				case "result-limitations": {
					const { result_limitations: limitations } = source;
					return limitations === null ? {
						facet: view.facet,
						view: {
							...view,
							facet: view.facet
						},
						items: {
							type: view.facet,
							rows: null
						},
						coverage: null
					} : page(view.facet, limitations, textRow);
				}
			}
		};
		projectNativeObservationView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "native-observation", "native-context");
			if (view === undefined) return invalidAnalysisView("Use summary, native-observation or native-context with this source.");
			const source = readSource(parent);
			if (!source.ok) return source;
			const context = readContext(parent, source.value);
			if (!context.ok) return context;
			const sourceContext = {
				materialization: "reference",
				digest: digestCanonicalValue({
					...context.value,
					subject: evidenceTargetIdentity(context.value)
				}, "Native source context"),
				evidence_limitation_count: context.value.limitations.length,
				result_limitation_count: context.value.result_limitations?.length ?? null
			};
			const common = {
				parent_evidence_id: parent.evidenceId,
				parent_digest: parent.evidenceId.slice(3),
				artifact: parent.artifact ?? null,
				source_provider: context.value.provider,
				source_analysis_profile_digest: context.value.analysis_profile?.digest ?? null,
				source_parameters: jsonValueSchema.parse(parent.parameters ?? {}),
				source_context: sourceContext,
				limitations: ["Source caveats require native-context."],
				unknowns: ["Interpretation beyond recorded rows is unknown until source caveats are read."]
			};
			if (view.kind === "native-context") {
				const shared = {
					...common,
					kind: "native-context",
					parent_operation: source.value.operation
				};
				const page = contextRows(context.value, view, shared);
				if (page.coverage === null) return ok({
					...shared,
					...page,
					coverage: unavailableViewCoverage(),
					unknowns: ["Result limitations are not applicable to this primitive observation; null does not report an examined empty list."]
				});
				return ok({
					...shared,
					...page
				});
			}
			const selection = view.kind === "summary" ? {
				offset: 0,
				limit: 64
			} : view;
			const observationPrefix = {
				...common,
				...source.value.operation === "xrefs" ? { unknowns: [...common.unknowns, XREFS_ADDRESS_PAGE_LIMITATION] } : {},
				parent_operation: source.value.operation
			};
			const page = observationRows(source.value, selection, {
				...observationPrefix,
				kind: view.kind,
				view,
				summary: { observations: Number.MAX_SAFE_INTEGER },
				coverage: PLACEHOLDER_COVERAGE
			});
			const { total, ...payload } = page;
			const observation = {
				...observationPrefix,
				...payload,
				summary: { observations: total },
				coverage: pageViewCoverage(selection.offset, page.items.rows.length, total)
			};
			return view.kind === "summary" ? ok({
				...observation,
				kind: "summary",
				view
			}) : ok({
				...observation,
				kind: "native-observation",
				view
			});
		};
	})))();
}

// dist/domain/analysisView/recordedArrayView.js
var exceedsEvidenceResultDepth, exceedsRecordedRowDepth, recordedArrayDepthRefusal, projectRecordedArrayView;
function init_recordedArrayView() {
	return (init_recordedArrayView = __esmMin((() => {
		init_viewParentIdentity();
		init_jsonValue();
		init_analysisErrorCore();
		init_fixedAllowanceRemediation();
		init_result();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		exceedsEvidenceResultDepth = (result) => jsonValueValidationIssue({ normalized_result: result }) !== undefined;
		exceedsRecordedRowDepth = (row) => jsonValueValidationIssue({ normalized_result: { rows: [row] } }) !== undefined;
		recordedArrayDepthRefusal = () => err(new AnalysisResourceConstraintError("inspect_analysis_view", "memory", `Recorded array view exceeds the maximum JSON nesting depth of ${MAX_JSON_DEPTH}.`, { maximum_json_depth: MAX_JSON_DEPTH }, fixedAllowanceOptions("The Evidence JSON nesting depth limit", "count", {
			limit: MAX_JSON_DEPTH,
			unit: "levels",
			narrowing: `${ANALYSIS_VIEW_REFUSAL_PARENT_NOTE} Retrieve or export the complete parent Evidence, or read it from the caller-supplied Evidence file or bundle.`
		})));
		projectRecordedArrayView = (parent, view) => {
			let value = parent.rawResult;
			for (const key of view.path) {
				if (typeof value !== "object" || value === null || Array.isArray(value) || !Object.hasOwn(value, key)) return invalidAnalysisView("The selected path does not identify an object member in recorded raw data.", "path");
				value = value[key];
			}
			if (!Array.isArray(value)) return invalidAnalysisView("The selected recorded raw value is not an array.", "path");
			const rows = [];
			let result = {
				...viewParentIdentity(parent, parent.operation),
				source_provider: parent.provider ?? null,
				source_analysis_profile_digest: parent.analysisProfile?.digest ?? null,
				source_parameters: parent.parameters ?? {},
				artifact: parent.artifact ?? null,
				kind: "recorded-array",
				view,
				rows,
				coverage: pageViewCoverage(view.offset, 0, value.length),
				limitations: ["These are raw provider-recorded values; interpretation and provider coverage require the parent Evidence.", "Raw rows may include values excluded from the parent operation's normalized result; use source parameters and parent caveats to interpret their scope."],
				unknowns: []
			};
			const pageBudget = () => createRowByteBudget({
				...result,
				coverage: WIDEST_VIEW_PAGE_COVERAGE
			}, "reject");
			const omitParameters = (reason) => {
				result = {
					...result,
					source_parameters: null,
					limitations: [...result.limitations, reason === "depth" ? "Source parameters were omitted because nesting them under this Evidence page exceeds the maximum JSON depth; retrieve the parent Evidence for their complete values." : "Source parameters were omitted to fit the page allowance; retrieve the parent Evidence for their complete values."]
				};
			};
			if (result.source_parameters !== null && exceedsEvidenceResultDepth(result)) omitParameters("depth");
			let budget = pageBudget();
			if (!budget.envelopeFits) {
				omitParameters("bytes");
				budget = pageBudget();
			}
			const tooLarge = () => err(new AnalysisResourceConstraintError("inspect_analysis_view", "memory", "Recorded array view exceeds the 1 MiB page allowance.", { maximum_page_bytes: ANALYSIS_VIEW_PAGE_BYTES }, fixedAllowanceOptions(ANALYSIS_VIEW_PAGE_ALLOWANCE, "bytes", {
				limit: ANALYSIS_VIEW_PAGE_BYTES,
				unit: "bytes",
				narrowing: `${ANALYSIS_VIEW_REFUSAL_PARENT_NOTE} Retrieve or export the complete parent Evidence, or read it from the caller-supplied Evidence file or bundle.`
			})));
			if (!budget.envelopeFits) return tooLarge();
			const end = Math.min(value.length, view.offset + view.limit);
			for (let i = view.offset; i < end; i++) {
				const row = value[i];
				let fits = budget.admit(row);
				if (!fits && rows.length === 0 && result.source_parameters !== null) {
					omitParameters("bytes");
					budget = pageBudget();
					if (!budget.envelopeFits) return tooLarge();
					fits = budget.admit(row);
				}
				if (!fits) {
					if (rows.length === 0) return tooLarge();
					break;
				}
				if (exceedsRecordedRowDepth(row)) {
					if (rows.length === 0) return recordedArrayDepthRefusal();
					break;
				}
				rows.push(row);
			}
			if (exceedsEvidenceResultDepth(result)) return recordedArrayDepthRefusal();
			return ok({
				...result,
				coverage: pageViewCoverage(view.offset, rows.length, value.length)
			});
		};
	})))();
}

// dist/domain/analysisView/browserScenarioView.js
var OPERATION, readCapture, sameUrl, stepSections, summaryStep, focusAccessibility, eventCounts, selected, stepRow, selectedPage, textPage, pageRecords, projectBrowserScenarioView;
function init_browserScenarioView() {
	return (init_browserScenarioView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_byteBoundedViewRows();
		init_analysisViewPageBudget();
		init_browserScenarioCapture();
		init_valueCounts();
		init_analysisViewCounts();
		init_selectViewRows();
		init_result();
		init_analysisViewErrors();
		init_analysisViewCoverage();
		init_analysisViewParent();
		init_analysisViewText();
		init_analysisViewShape();
		init_browserScenarioViewSchemas();
		init_browserScenarioNetworkView();
		OPERATION = "capture_browser_scenario";
		readCapture = createAnalysisViewResultReader(retainedBrowserScenarioCaptureSchema);
		sameUrl = (left, right) => left !== undefined && left.url === right.url && left.redacted === right.redacted;
		stepSections = (step) => {
			const sections = {
				captured: [],
				missing: [],
				truncated: []
			};
			for (const section of ARTIFACT_SECTIONS) {
				const { state } = step.artifacts[section];
				if (state !== "not_requested") sections[state].push(section);
			}
			return sections;
		};
		summaryStep = (step, previous) => ({
			step_index: step.step_index,
			step_id: step.step_id,
			action: step.action,
			status: step.status,
			error: step.error,
			elapsed_ms: step.elapsed_ms,
			...sameUrl(previous?.after_url, step.before_url) ? {} : { before_url: step.before_url },
			after_url: step.after_url,
			events: {
				sequence_start: step.event_sequence_start,
				sequence_end: step.event_sequence_end
			},
			sections: stepSections(step),
			completeness: step.completeness.status
		});
		focusAccessibility = (steps) => {
			const unsuccessful = steps.findIndex(({ status }) => status !== "completed");
			const focusIndex = unsuccessful === -1 ? steps.length - 1 : unsuccessful;
			const focus = steps[focusIndex];
			if (focus === undefined) throw new Error("Capture has no steps");
			const kind = unsuccessful === -1 ? "last-step" : "first-unsuccessful-step";
			let index = focusIndex;
			while (index >= 0 && steps[index]?.artifacts.accessibility?.state !== "captured") index -= 1;
			const source = index < 0 ? undefined : steps[index];
			return {
				focus_step_index: focusIndex,
				focus: kind,
				step_index: source === undefined ? null : index,
				accessibility: (source ?? focus).artifacts.accessibility
			};
		};
		eventCounts = (capture) => {
			const kinds = new Map();
			for (const event of capture.events.items) incrementCount(kinds, event.kind);
			const { omissions } = capture.events;
			return {
				retained: capture.events.retained,
				dropped: capture.events.dropped,
				by_kind: sortedCountEntries(kinds).map(([kind, count]) => ({
					kind,
					count
				})),
				omissions: {
					by_kind: omissions.by_kind,
					network_transactions: omissions.network_transactions.length,
					network_transaction_range: omissions.network_transaction_range
				}
			};
		};
		selected = (filter) => {
			if (filter === undefined) return () => true;
			const values = new Set(filter);
			return (value) => values.has(value);
		};
		stepRow = ({ artifacts: recorded, ...step }, selection) => {
			const artifacts = {};
			const omitted = [];
			for (const section of ARTIFACT_SECTIONS) {
				const artifact = recorded[section];
				if (selection.has(section)) Object.assign(artifacts, { [section]: artifact });
				else if (artifact.state !== "not_requested") omitted.push({
					section,
					state: artifact.state
				});
			}
			return {
				...step,
				artifacts,
				omitted_artifacts: omitted
			};
		};
		selectedPage = (source, view, matches, project, context) => {
			const page = selectByteBoundedViewRows(source, view, {
				matches,
				project
			}, {
				parentEvidenceId: context.parent_evidence_id,
				facet: `browser scenario ${view.collection}`,
				envelope: {
					...context,
					items: {
						collection: view.collection,
						rows: []
					},
					coverage: PLACEHOLDER_COVERAGE
				}
			});
			const { rows, total } = page.ok ? page.value : selectViewRows(source, {
				...view,
				limit: 1
			}, matches, project);
			return ok({
				items: {
					collection: view.collection,
					rows
				},
				coverage: pageViewCoverage(view.offset, rows.length, total)
			});
		};
		textPage = (capture, view, context) => {
			const artifact = capture.steps[view.step_index].artifacts[view.artifact];
			const value = artifact.state === "captured" ? artifact.value : null;
			const itemsBase = {
				collection: "text",
				step_index: view.step_index,
				artifact: view.artifact,
				state: artifact.state,
				reason: "reason" in artifact ? artifact.reason : null,
				sha256: value?.sha256 ?? null,
				bytes: value?.bytes ?? null,
				observed: artifact.state === "truncated" ? artifact.observed : null,
				retained: artifact.state === "truncated" ? artifact.retained : null
			};
			const page = value === null ? ok({
				item: { text: null },
				coverage: unavailableViewCoverage()
			}) : byteBoundedAnalysisTextPage(value.text, view, {
				...context,
				items: {
					...itemsBase,
					text: ""
				},
				coverage: WIDEST_VIEW_PAGE_COVERAGE
			}, "Scenario artifact text");
			if (!page.ok) return page;
			return ok({
				items: {
					...itemsBase,
					text: page.value.item.text
				},
				coverage: page.value.coverage
			});
		};
		pageRecords = (capture, view, context) => {
			const stepSelected = selected(view.step_indices);
			if (view.collection === "steps") {
				const artifacts = new Set(view.artifacts);
				return selectedPage(capture.steps, view, ({ step_index }) => stepSelected(step_index), (step) => stepRow(step, artifacts), context);
			}
			const kindSelected = selected(view.event_kinds);
			const transactionSelected = selected(view.transaction_ids);
			if (view.collection === "transactions") {
				return selectedPage(browserScenarioTransactionGroups(capture), view, (group) => transactionSelected(group.transaction_id) && (view.step_indices === undefined || group.source_item_indices.some((index) => stepSelected(capture.events.items[index].step_index))), (group) => {
					const events = [];
					const omitted = [];
					for (const item_index of group.source_item_indices) {
						const event = capture.events.items[item_index];
						if (kindSelected(event.kind)) events.push({
							item_index,
							event
						});
						else omitted.push({
							item_index,
							kind: event.kind
						});
					}
					return {
						transaction_id: group.transaction_id,
						source_item_indices: [...group.source_item_indices],
						events,
						omitted_events: omitted
					};
				}, context);
			}
			return selectedPage(capture.events.items, view, (event) => stepSelected(event.step_index) && kindSelected(event.kind) && (view.transaction_ids === undefined || "transaction_id" in event && transactionSelected(event.transaction_id)), (event, item_index) => ({
				item_index,
				event
			}), context);
		};
		projectBrowserScenarioView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "browser-scenario");
			if (view === undefined) return invalidAnalysisView("Parent Evidence operation \"capture_browser_scenario\" supports summary and browser-scenario views, plus compatible environment views.");
			const parsed = readCapture(parent);
			if (!parsed.ok) return parsed;
			const capture = parsed.value;
			const shared = {
				...viewParentIdentity(parent, OPERATION),
				artifact: null,
				limitations: [...parent.limitations],
				unknowns: [
					"Step states record one controlled replay; they do not establish the application's current state.",
					"Event step references record receipt attribution; they do not prove an action caused a transaction.",
					...capture.events.dropped > 0 ? [`${String(capture.events.dropped)} events were dropped by capture budgets; counts and pages cover retained events only.`] : []
				]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, {
				browser: capture.browser,
				scenario: capture.scenario,
				duration_ms: capture.duration_ms,
				completeness: capture.completeness,
				steps: capture.steps.map((step, index) => summaryStep(step, capture.steps[index - 1])),
				final_accessibility: focusAccessibility(capture.steps),
				events: eventCounts(capture),
				network: summarizeBrowserScenarioNetwork(capture),
				limitation_count: shared.limitations.length
			});
			if (view.collection === "text" && capture.steps[view.step_index] === undefined) return invalidAnalysisView("The selected step is not present in the retained capture.", "step_index");
			const context = {
				kind: "browser-scenario",
				view,
				...shared,
				source_completeness: capture.completeness,
				source_events: {
					retained: capture.events.retained,
					dropped: capture.events.dropped
				},
				source_network_omissions: {
					transactions: capture.events.omissions.network_transactions.length,
					transaction_range: capture.events.omissions.network_transaction_range
				}
			};
			const page = view.collection === "text" ? textPage(capture, view, context) : pageRecords(capture, view, context);
			if (!page.ok) return page;
			return ok({
				...context,
				...page.value
			});
		};
	})))();
}

// dist/domain/analysisView/binaryLayoutView.js
var layoutUnknowns, layoutNameIndex, namedRowIndices, selectNamed, selectIndexed, parentFields$2, layoutSummary, OTHER_VIEW_REQUIREMENTS, projectBinaryLayoutView, selectLayoutItem;
function init_binaryLayoutView() {
	return (init_binaryLayoutView = __esmMin((() => {
		init_byteBoundedViewRows();
		init_appendToMapList();
		init_analysisViewBase();
		init_analysisViewErrors();
		init_immutableJson();
		init_result();
		init_analysisViewShape();
		init_analysisViewCoverage();
		layoutUnknowns = (layout) => {
			const unknowns = [
				"runtime_load_base is unknown",
				"entry_point.execution_status is unknown",
				"relocation_inventory_completeness is unknown",
				"linkage.convenience_maps_completeness is unknown",
				"linkage.runtime_library_paths are unknown"
			];
			if (layout.mitigations.nx_indicator === null) unknowns.push("mitigations.nx_indicator is unknown");
			if (layout.mitigations.relro === null) unknowns.push("mitigations.relro is unknown");
			return unknowns;
		};
		layoutNameIndex = cachedImmutableJsonIndex((rows) => {
			const built = new Map();
			for (let i = 0; i < rows.length; i += 1) {
				const row = rows[i];
				if (row.name.unknown_reason !== null || row.name.bytes_base64 === null) continue;
				appendToMapList(built, row.name.bytes_base64, i);
			}
			return built;
		});
		namedRowIndices = (rows, name) => {
			const bytes = Buffer.from(name, "utf8");
			if (bytes.toString("utf8") !== name) return [];
			const encoded = bytes.toString("base64");
			const indexed = layoutNameIndex(rows);
			if (indexed !== undefined) return indexed.get(encoded) ?? [];
			const matches = [];
			for (let index = 0; index < rows.length; index += 1) {
				const row = rows[index];
				if (row.name.unknown_reason === null && row.name.bytes_base64 === encoded) matches.push(index);
			}
			return matches;
		};
		selectNamed = (collection, rows, name) => {
			const matches = namedRowIndices(rows, name);
			if (matches.length === 1) return ok(rows[matches[0]]);
			if (matches.length === 0) return invalidAnalysisView(`No ${collection} named ${JSON.stringify(name)}. Collection has ${String(rows.length)} entries; page it to inspect exact indexes and names.`, "selector", "name");
			return err(analysisViewInputError([{
				path: [
					"view",
					"selector",
					"name"
				],
				reason: "invalid_value",
				message: `Multiple ${collection} named ${JSON.stringify(name)}; select one by index.`,
				expected: matches.map((index) => ({ index }))
			}]));
		};
		selectIndexed = (collection, rows, index) => {
			const row = rows[index];
			if (row !== undefined) return ok(row);
			if (rows.length === 0) return invalidAnalysisView(`No retained ${collection} entries can be selected by index.`, "selector", "index");
			return err(analysisViewInputError([{
				path: [
					"view",
					"selector",
					"index"
				],
				reason: "out_of_range",
				message: `${collection} index ${String(index)} is outside 0..${String(rows.length - 1)} (${String(rows.length)} entries).`,
				minimum: 0,
				maximum: rows.length - 1
			}]));
		};
		parentFields$2 = (parent, layout) => ({
			...artifactReportContext(parent, "inspect_binary_layout", layout),
			unknowns: boundedViewMessages(layoutUnknowns(layout), parent.evidenceId, "unknowns")
		});
		layoutSummary = (layout) => ({
			bytes: layout.artifact.bytes,
			format: layout.format,
			architecture: layout.architecture,
			image_type: layout.image_type,
			entry: layout.entry_point,
			counts: {
				sections: layout.sections.length,
				segments: layout.segments.length,
				symbols: layout.symbols.length,
				relocations: layout.relocations.length
			},
			limitation_count: layout.limitations.length
		});
		OTHER_VIEW_REQUIREMENTS = new Map([
			["native", "Native views require analyze_function Evidence."],
			["inventory", "Inventory views require artifact Evidence."],
			["wasm", "WASM views require inspect_wasm_artifact Evidence."],
			["evm", "EVM views require inspect_evm_interface Evidence."]
		]);
		projectBinaryLayoutView = (parent, layout, view) => {
			const shared = parentFields$2(parent, layout);
			const requirement = OTHER_VIEW_REQUIREMENTS.get(view.kind);
			if (requirement !== undefined) return invalidAnalysisView(requirement);
			if (view.kind === "summary") {
				assertOwnedView(view, "summary");
				const examined = layout.sections.length + layout.segments.length + layout.symbols.length + layout.relocations.length;
				return completeSummaryView(shared, view, layoutSummary(layout), examined);
			}
			if (view.kind === "facet") {
				assertOwnedView(view, "facet");
				return ok({
					kind: "facet",
					view,
					facet: view.facet === "mitigations" ? layout.mitigations : layout.linkage,
					coverage: completeWithinViewCoverage(1),
					...shared
				});
			}
			if (view.kind !== "item" && view.kind !== "page") return invalidAnalysisView("Layout views require summary, facet, item or page selections.");
			assertOwnedView(view, "item", "page");
			if (view.collection === "modules") return invalidAnalysisView("modules collection applies to analyze_javascript_application Evidence.");
			if (view.kind === "item" && "name" in view.selector) immutableJsonSnapshotMember(layout, view.collection);
			const rows = layout[view.collection];
			if (view.kind === "item") {
				const selected = selectLayoutItem(view.collection, rows, view.selector);
				if (!selected.ok) return selected;
				return ok({
					kind: "item",
					view,
					item: selected.value,
					coverage: completeWithinViewCoverage(1),
					...shared
				});
			}
			const base = {
				kind: "page",
				view,
				...shared
			};
			const page = selectViewPageWithSingleRowFallback(rows, view, {
				matches: undefined,
				project: (row) => row
			}, base, `binary layout ${view.collection}`);
			return ok({
				...base,
				...page
			});
		};
		selectLayoutItem = (collection, rows, selector) => {
			if ("index" in selector) return selectIndexed(collection, rows, selector.index);
			if ("name" in selector) return selectNamed(collection, rows, selector.name);
			return invalidAnalysisView("Section and symbol items are selected by index or exact name.");
		};
	})))();
}

// dist/domain/analysisView/javascriptApplicationView.js
function* moduleEntries(nodes) {
	for (const node of nodes) if (isJavaScriptModuleUnit(node)) yield moduleEntry(node);
}
var javascriptModulePaths, moduleEntry, moduleIndexes, indexModuleImporters, buildModuleIndex, getModuleIndex, paginateModuleEntries, modulePage, exportNames, nodeHashes, sourceRanges, moduleItem, moduleReference, javascriptCoverageUnknowns, parentFields$1, findSingleNodeById, selectModule, selectBoundedRows, projectJavaScriptApplicationView;
function init_javascriptApplicationView() {
	return (init_javascriptApplicationView = __esmMin((() => {
		init_viewParentIdentity();
		init_addToMapSet();
		init_appendToMapList();
		init_immutableJson();
		init_javascriptModuleUnits();
		init_analysisViewErrors();
		init_jsonValue();
		init_result();
		init_javascriptModuleReferences();
		init_javascriptApplicationCoverage();
		init_byteBoundedViewRows();
		init_analysisViewPageBudget();
		init_javascriptFactsView();
		init_analysisViewCoverage();
		init_analysisViewShape();
		javascriptModulePaths = (node) => {
			if (node.identity.strategy === "canonical-path") return [node.identity.path];
			if (node.identity.strategy === "source-map-original") return [node.identity.original_source];
			const paths = new Set();
			for (const observation of node.observations) {
				const path = observation.properties.path;
				if (typeof path === "string") {
					paths.add(path);
					continue;
				}
				const location = observation.evidence.location;
				if (location.available && location.value.kind === "artifact-path") paths.add(location.value.path);
				if (location.available && location.value.kind === "source-range") paths.add(location.value.source);
			}
			return [...paths];
		};
		moduleEntry = (node) => {
			const paths = javascriptModulePaths(node);
			return {
				node,
				path: paths[0] ?? null,
				paths
			};
		};
		moduleIndexes = new WeakMap();
		indexModuleImporters = (edges, entries) => {
			const targetsBySource = new Map();
			for (const edge of edges) if (edge.relation === "imports") addToMapSet(targetsBySource, edge.source_node_id, edge.target_node_id);
			const importersByTarget = new Map();
			for (const entry of entries) {
				const targets = targetsBySource.get(entry.node.node_id);
				if (targets === undefined) continue;
				for (const target of targets) appendToMapList(importersByTarget, target, entry);
			}
			return importersByTarget;
		};
		buildModuleIndex = ({ nodes, edges }) => {
			const entries = [];
			const byNodeId = new Map();
			const nodesByPath = new Map();
			const nodesByKind = new Map();
			for (const entry of moduleEntries(nodes)) {
				entries.push(entry);
				byNodeId.set(entry.node.node_id, byNodeId.has(entry.node.node_id) ? null : entry);
				if (entry.paths.length === 0) {
					appendToMapList(nodesByPath, null, entry);
				} else {
					for (const path of entry.paths) {
						appendToMapList(nodesByPath, path, entry);
					}
				}
				appendToMapList(nodesByKind, entry.node.kind, entry);
			}
			let importersByTarget;
			return {
				moduleEntries: entries,
				byNodeId,
				nodesByPath,
				nodesByKind,
				importersOf(targetId) {
					importersByTarget ??= indexModuleImporters(edges, entries);
					return importersByTarget.get(targetId) ?? [];
				}
			};
		};
		getModuleIndex = (analysis) => {
			if (!isImmutableJsonSnapshot(analysis)) return undefined;
			let index = moduleIndexes.get(analysis);
			if (index === undefined) {
				index = buildModuleIndex(analysis.graph);
				moduleIndexes.set(analysis, index);
			}
			return index;
		};
		paginateModuleEntries = (iterable, view, sources) => {
			const entries = [];
			let total = 0;
			for (const entry of iterable) {
				if (sources !== undefined && !sources.has(entry.node.node_id)) continue;
				if (view.where?.kind !== undefined && entry.node.kind !== view.where.kind) continue;
				const selectedPath = view.where?.path;
				if (selectedPath !== undefined && (selectedPath === null ? entry.path !== null : !entry.paths.includes(selectedPath))) continue;
				if (total >= view.offset && entries.length < view.limit) entries.push(selectedPath !== undefined && selectedPath !== null ? {
					...entry,
					path: selectedPath
				} : entry);
				total += 1;
			}
			return {
				entries,
				total
			};
		};
		modulePage = (analysis, view) => {
			const index = getModuleIndex(analysis);
			const target = view.where?.imports_node_id;
			if (target !== undefined) {
				if (index !== undefined) return paginateModuleEntries(index.importersOf(target), view);
				const sources = new Set();
				for (const edge of analysis.graph.edges) if (edge.relation === "imports" && edge.target_node_id === target) sources.add(edge.source_node_id);
				return paginateModuleEntries(moduleEntries(analysis.graph.nodes), view, sources);
			}
			if (index === undefined) return paginateModuleEntries(moduleEntries(analysis.graph.nodes), view);
			const selectedKind = view.where?.kind;
			const selectedPath = view.where?.path;
			const candidates = selectedPath !== undefined ? index.nodesByPath.get(selectedPath) ?? [] : selectedKind === undefined ? index.moduleEntries : index.nodesByKind.get(selectedKind) ?? [];
			if (selectedPath !== undefined && selectedKind !== undefined) return paginateModuleEntries(candidates, view);
			const entries = candidates.slice(view.offset, view.offset + view.limit);
			return {
				entries: selectedPath == null ? entries : entries.map((entry) => ({
					...entry,
					path: selectedPath
				})),
				total: candidates.length
			};
		};
		exportNames = (node) => {
			const names = new Set();
			for (const observation of node.observations) {
				const value = observation.properties.export_names ?? observation.properties.exports;
				if (!Array.isArray(value)) continue;
				for (const entry of value) if (typeof entry === "string") names.add(entry);
			}
			return [...names];
		};
		nodeHashes = (node) => {
			const hashes = new Set();
			const { identity } = node;
			if (identity.strategy === "content-digest") hashes.add(identity.sha256);
			if (identity.strategy === "canonical-path") hashes.add(identity.artifact_sha256);
			if (identity.strategy === "source-map-original") {
				hashes.add(identity.source_map_sha256);
				if (identity.source_sha256 !== null) hashes.add(identity.source_sha256);
			}
			for (const observation of node.observations) {
				for (const key of [
					"sha256",
					"container_sha256",
					"entry_sha256",
					"source_sha256"
				]) {
					const value = observation.properties[key];
					if (typeof value === "string" && /^[a-f0-9]{64}$/u.test(value)) hashes.add(value);
				}
			}
			return [...hashes];
		};
		sourceRanges = (node) => node.observations.flatMap((observation) => {
			const location = observation.evidence.location;
			return location.available && location.value.kind === "source-range" ? [location.value] : [];
		});
		moduleItem = (node, path) => ({
			node_id: node.node_id,
			kind: node.kind,
			path,
			identity: node.identity,
			hashes: [...nodeHashes(node)],
			exports: [...exportNames(node)],
			source_ranges: [...sourceRanges(node)],
			observations: node.observations
		});
		moduleReference = ({ node, path }) => {
			let ranges = 0;
			for (const { evidence } of node.observations) if (evidence.location.available && evidence.location.value.kind === "source-range") ranges += 1;
			return {
				node_id: node.node_id,
				kind: node.kind,
				path,
				identity: node.identity,
				retained_source_range_count: ranges,
				basis: javascriptFactBasis(node.observations.map(({ evidence }) => evidence))
			};
		};
		javascriptCoverageUnknowns = (coverage) => {
			const unknowns = [];
			if (coverage.application.status !== "complete") unknowns.push(`graph.coverage.status is ${coverage.application.status}`);
			if (coverage.semantic.status !== "complete") unknowns.push(`semantic_graph.coverage.status is ${coverage.semantic.status}`);
			const applicationUnknowns = coverage.application_unknown_count;
			if (applicationUnknowns > 0) unknowns.push(`${String(applicationUnknowns)} application graph unknowns remain in the parent Evidence.`);
			if (coverage.semantic_unknown_count > 0) unknowns.push(`${String(coverage.semantic_unknown_count)} semantic graph unknowns remain in the parent Evidence.`);
			return unknowns;
		};
		parentFields$1 = (parent, analysis, sourceCoverage) => {
			const limitations = [
				...analysis.limitations,
				...analysis.graph.limitations,
				...analysis.semantic_graph.limitations
			];
			return {
				limitations,
				fields: {
					...viewParentIdentity(parent, "analyze_javascript_application"),
					artifact: {
						path: analysis.input_path,
						sha256: analysis.root_artifact_sha256
					},
					limitations: boundedViewLimitations(parent, limitations),
					unknowns: boundedViewMessages(limitations, parent.evidenceId, "unknowns", javascriptCoverageUnknowns(sourceCoverage))
				}
			};
		};
		findSingleNodeById = (nodes, nodeId) => {
			let matched;
			for (const node of nodes) {
				if (!isJavaScriptModuleUnit(node) || node.node_id !== nodeId) continue;
				if (matched !== undefined) return undefined;
				matched = node;
			}
			return matched === undefined ? undefined : moduleEntry(matched);
		};
		selectModule = (analysis, selector) => {
			const index = getModuleIndex(analysis);
			if ("node_id" in selector) {
				const selected = index !== undefined ? index.byNodeId.get(selector.node_id) : findSingleNodeById(analysis.graph.nodes, selector.node_id);
				if (selected !== undefined && selected !== null) return ok(selected);
				return invalidAnalysisView(`No module has node_id ${JSON.stringify(selector.node_id)}. Page the modules collection to inspect available identities.`, "selector", "node_id");
			}
			if ("path" in selector) {
				const matches = index !== undefined ? index.nodesByPath.get(selector.path) ?? [] : [...moduleEntries(analysis.graph.nodes)].filter((entry) => selector.path === null ? entry.path === null : entry.paths.includes(selector.path));
				if (matches.length === 1) {
					const selected = matches[0];
					if (selected !== undefined) return ok({
						...selected,
						path: selector.path
					});
				}
				if (matches.length === 0) return invalidAnalysisView(`No module has path ${JSON.stringify(selector.path)}. Page the modules collection to inspect exact paths and node_id values.`, "selector", "path");
				return err(analysisViewInputError([{
					path: [
						"view",
						"selector",
						"path"
					],
					reason: "invalid_value",
					message: `Multiple modules have path ${JSON.stringify(selector.path)}; select one by node_id.`,
					expected: matches.map((entry) => ({ node_id: entry.node.node_id }))
				}]));
			}
			return invalidAnalysisView("Module items are selected by exact path or node_id.");
		};
		selectBoundedRows = (entries, project, envelope) => {
			const budget = createRowByteBudget(envelope, "retain");
			const rows = [];
			for (const entry of entries) {
				if (!budget.canAdmitMore()) break;
				const row = project(entry);
				if (budget.admit(row)) rows.push(row);
			}
			return rows;
		};
		projectJavaScriptApplicationView = (parent, analysis, admitted) => {
			const view = ownedView(admitted, "summary", "item", "page", "javascript", "javascript-facts", "javascript-fact-groups");
			if (view === undefined) return invalidAnalysisView("JavaScript application Evidence supports summary, module item/page, typed module references, selected JavaScript facts or JavaScript fact groups.");
			const sourceCoverage = javascriptApplicationSourceCoverage(analysis);
			const { fields: shared, limitations } = parentFields$1(parent, analysis, sourceCoverage);
			const page = (view, { rows, total }) => ok({
				...shared,
				kind: view.kind,
				view,
				rows,
				source_coverage: sourceCoverage,
				coverage: pageViewCoverage(view.offset, rows.length, total)
			});
			if (view.kind === "javascript-fact-groups" || view.kind === "javascript-facts") {
				const cacheKey = isImmutableJsonSnapshot(analysis) ? analysis : undefined;
				const envelope = {
					...shared,
					kind: view.kind,
					view,
					rows: [],
					source_coverage: sourceCoverage,
					coverage: PLACEHOLDER_COVERAGE
				};
				return view.kind === "javascript-fact-groups" ? page(view, projectJavaScriptFactGroups(analysis.graph.nodes, view, cacheKey, envelope)) : page(view, projectJavaScriptFacts(analysis.graph.nodes, view, cacheKey, envelope));
			}
			if (view.kind === "javascript") {
				const { entries, total } = modulePage(analysis, view);
				const envelope = {
					...shared,
					kind: view.kind,
					view,
					rows: [],
					source_coverage: sourceCoverage,
					coverage: PLACEHOLDER_COVERAGE
				};
				return page(view, {
					rows: selectBoundedRows(entries, moduleReference, envelope),
					total
				});
			}
			if (view.kind === "summary") {
				const cachedIndex = isImmutableJsonSnapshot(analysis) ? moduleIndexes.get(analysis) : undefined;
				const moduleCount = cachedIndex !== undefined ? cachedIndex.moduleEntries.length : analysis.graph.nodes.reduce((count, node) => count + Number(isJavaScriptModuleUnit(node)), 0);
				return ok({
					kind: "summary",
					view,
					summary: {
						input_path: analysis.input_path,
						format: analysis.format,
						root_artifact_sha256: analysis.root_artifact_sha256,
						...analysis.source_selection === undefined ? {} : { source_selection: analysis.source_selection },
						statistics: jsonObjectSchema.parse(analysis.statistics),
						electron: jsonObjectSchema.parse(analysis.summary),
						coverage: jsonObjectSchema.parse({
							static_sources: javascriptStaticSourceCoverageSummary(analysis),
							application: analysis.graph.coverage,
							semantic: {
								...analysis.semantic_graph.coverage,
								families: analysis.semantic_graph.coverage.families.map(({ unknown_ids, ...family }) => ({
									...family,
									unknown_count: unknown_ids.length
								}))
							},
							application_unknowns: sourceCoverage.application_unknown_count,
							semantic_unknowns: sourceCoverage.semantic_unknown_count
						}),
						limitation_count: new Set([...parent.limitations, ...limitations]).size
					},
					coverage: completeWithinViewCoverage(moduleCount),
					...shared
				});
			}
			if (view.kind === "item") {
				if (view.collection !== "modules") return invalidAnalysisView("Section and symbol collections apply to inspect_binary_layout Evidence.");
				const selected = selectModule(analysis, view.selector);
				if (!selected.ok) return selected;
				return ok({
					kind: "item",
					view,
					item: moduleItem(selected.value.node, selected.value.path),
					coverage: completeWithinViewCoverage(1),
					...shared
				});
			}
			if (view.kind !== "page" || view.collection !== "modules") return invalidAnalysisView("Section and symbol collections apply to inspect_binary_layout Evidence.");
			const { entries, total } = modulePage(analysis, view);
			const envelope = {
				kind: "page",
				view,
				items: [],
				coverage: PLACEHOLDER_COVERAGE,
				...shared
			};
			const items = selectBoundedRows(entries, ({ node, path }) => ({
				node_id: node.node_id,
				kind: node.kind,
				path
			}), envelope);
			return ok({
				kind: "page",
				view,
				items,
				coverage: pageViewCoverage(view.offset, items.length, total),
				...shared
			});
		};
	})))();
}

// dist/domain/analysisView/WebNetworkApiSurfaceAccumulator.js
var HEADER_NAME_SURFACES, retainedNameBytes, UNREADABLE_HEADER_NAMES, sortedNames, WebNetworkApiSurfaceAccumulator;
function init_WebNetworkApiSurfaceAccumulator() {
	return (init_WebNetworkApiSurfaceAccumulator = __esmMin((() => {
		init_appendToMapList();
		init_recordedMediaType();
		init_unicodeCodePointOrder();
		init_result();
		init_webNetworkCapture();
		init_analysisViewCoverage();
		init_analysisViewPageBudget();
		init_apiSurfaceSchema();
		init_WebNetworkProjectionAccumulator();
		init_webNetworkRouteTemplates();
		HEADER_NAME_SURFACES = [
			"request",
			"cookie",
			"setCookie"
		];
		retainedNameBytes = (selected, existing) => {
			let bytes = 0;
			for (const name of selected) {
				bytes += 128;
				if (!existing?.has(name)) bytes += 128 + textBytes(name.length);
			}
			return bytes;
		};
		UNREADABLE_HEADER_NAMES = "Some retained header, cookie or set-cookie members have no string name, so the selected name lists are incomplete.";
		sortedNames = (names) => [...names].sort(([a], [b]) => compareUnicodeCodePoints(a, b)).map(([name, record_ordinals]) => ({
			name,
			record_ordinals: [...record_ordinals]
		}));
		WebNetworkApiSurfaceAccumulator = class extends WebNetworkProjectionAccumulator {
			includeQueryParameterNames;
			comparison;
			includeRequestHeaderNames;
			#buckets = new Map();
			#groups = [];
			#excluded = [];
			#unavailableResponse = false;
			#unreadableHeaderMember = false;
			constructor(maximumBytes = WEB_NETWORK_CAPTURE_LIMITS.outputBytes, includeQueryParameterNames = false, comparison, includeRequestHeaderNames = false) {
				super(maximumBytes, "API-surface", comparison?.operation);
				this.includeQueryParameterNames = includeQueryParameterNames;
				this.comparison = comparison;
				this.includeRequestHeaderNames = includeRequestHeaderNames;
			}
			#exclude(ordinal, reason) {
				if (!this.retain(128 + 512)) return this.overBudget();
				this.#excluded.push({
					ordinal,
					reason
				});
				return ok(undefined);
			}
			add(record) {
				const rollbackAdmission = this.retainedCheckpoint();
				const limitations = this.prepareLimitations(record.limitations);
				if (!limitations.ok) return limitations;
				let committed = false;
				try {
					const line = readRecordedRequestLine(record.reported, this.includeQueryParameterNames, this.scratch);
					if (line === null) return this.overBudget();
					let appended;
					if (line.kind === "excluded") appended = this.#exclude(record.ordinal, line.reason);
					else {
						const route = scanRouteTemplate(line.path, this.scratch);
						if (route === null) return this.overBudget();
						const queryNames = readQueryParameterNames(line.query, this.scratch);
						if (queryNames === null) return this.overBudget();
						const headers = this.includeRequestHeaderNames ? readRecordedHeaderNames(record.reported, this.scratch) : undefined;
						if (headers === null) return this.overBudget();
						appended = this.#append(record.ordinal, line, route, queryNames, headers);
					}
					if (appended.ok) {
						limitations.value();
						committed = true;
					}
					return appended;
				} finally {
					if (!committed) rollbackAdmission();
					this.releaseTemporary();
				}
			}
			#append(ordinal, line, route, queryNames, headers) {
				const { method, origin, path, status } = line;
				const mime = mediaTypeEssence(line.rawMime);
				let group = this.#buckets.get(method)?.get(origin)?.get(route.template)?.get(route.rules);
				let bytes = 128;
				if (this.comparison !== undefined && !group?.paths?.has(path)) bytes += 128 + textBytes(path.length);
				if (group === undefined) {
					bytes += GROUP_BYTES + textBytes(method.length) + textBytes(origin.length) + textBytes(route.template.length) + textBytes(route.rules.length);
					for (const segment of route.segments) bytes += SEGMENT_BYTES + 128 + textBytes(segment.value.length);
				} else {
					for (const [index, segment] of route.segments.entries()) {
						if (!group.segments[index].values.has(segment.value)) bytes += 128 + textBytes(segment.value.length);
					}
				}
				if (status !== null && !group?.statuses.has(status)) bytes += 128;
				if (mime !== null && !group?.contentTypes.has(mime)) bytes += 128 + textBytes(mime.length);
				if (queryNames !== undefined) {
					if (group === undefined) bytes += 512;
					bytes += retainedNameBytes(queryNames, group?.queryNames);
				}
				if (headers !== undefined) {
					if (group === undefined) bytes += 512 * HEADER_NAME_SURFACES.length;
					for (const surface of HEADER_NAME_SURFACES) bytes += retainedNameBytes(headers[surface], group?.headers?.[surface]);
				}
				if (!this.retain(bytes)) return this.overBudget();
				if (group === undefined) {
					group = {
						method,
						origin,
						path_template: route.template,
						rules: route.rules,
						...this.comparison === undefined ? {} : { paths: new Map() },
						segments: route.segments.map((segment) => ({
							segment_index: segment.segment_index,
							rule: segment.rule,
							values: new Set([segment.value])
						})),
						ordinals: [],
						statuses: new Set(),
						contentTypes: new Set(),
						...queryNames === undefined ? {} : { queryNames: new Map() },
						...headers === undefined ? {} : { headers: {
							request: new Map(),
							cookie: new Map(),
							setCookie: new Map()
						} }
					};
					const byOrigin = this.#buckets.get(method) ?? new Map();
					this.#buckets.set(method, byOrigin);
					const byTemplate = byOrigin.get(origin) ?? new Map();
					byOrigin.set(origin, byTemplate);
					const byRule = byTemplate.get(route.template) ?? new Map();
					byTemplate.set(route.template, byRule);
					byRule.set(route.rules, group);
					this.#groups.push(group);
				} else {
					for (const [index, segment] of route.segments.entries()) group.segments[index].values.add(segment.value);
				}
				group.ordinals.push(ordinal);
				if (group.paths !== undefined && !group.paths.has(path)) group.paths.set(path, ordinal);
				if (status === null || mime === null) this.#unavailableResponse = true;
				if (headers?.unreadableMember === true) this.#unreadableHeaderMember = true;
				if (status !== null) group.statuses.add(status);
				if (mime !== null) group.contentTypes.add(mime);
				if (queryNames !== undefined && group.queryNames !== undefined) {
					for (const name of queryNames) {
						appendToMapList(group.queryNames, name, ordinal);
					}
				}
				if (group.headers !== undefined && headers !== undefined) for (const surface of HEADER_NAME_SURFACES) for (const name of headers[surface]) appendToMapList(group.headers[surface], name, ordinal);
				return ok(undefined);
			}
			/** Comparison-only inventory, borrowing admitted ordinals without page serialization. */
			*comparisonGroups() {
				if (this.comparison === undefined) throw new Error("Exact paths must be retained when admitting comparison records");
				for (const group of this.#groups) yield {
					method: group.method,
					origin: group.origin,
					path_template: group.path_template,
					rules: group.rules,
					templated_segments: group.segments.map(({ segment_index, rule }) => ({
						segment_index,
						rule
					})),
					record_ordinals: group.ordinals,
					exactPathOrdinal: (path) => group.paths.get(path)
				};
			}
			/** Counts do not allocate the existing view's complete page or exclusion list. */
			comparisonCoverage() {
				return {
					groups: this.#groups.length,
					excluded_records: this.#excluded.length
				};
			}
			page(offset, limit, envelopeContext = {}) {
				this.#groups.sort((a, b) => compareUnicodeCodePoints(a.origin, b.origin) || compareUnicodeCodePoints(a.path_template, b.path_template) || compareUnicodeCodePoints(a.method, b.method));
				const templated_groups = this.#groups.reduce((count, group) => count + (group.segments.length > 0 ? 1 : 0), 0);
				const excluded_records = [...this.#excluded];
				const limitations = this.sortedLimitations();
				const unknowns = [...this.#unavailableResponse ? ["Some retained records have unavailable status or content type values."] : [], ...this.#unreadableHeaderMember ? [UNREADABLE_HEADER_NAMES] : []];
				const envelope = {
					...envelopeContext,
					coverage: WIDEST_VIEW_PAGE_COVERAGE,
					groups: [],
					templated_groups,
					excluded_records,
					limitations,
					unknowns
				};
				const budget = createRowByteBudget(envelope, "retain");
				const groups = [];
				const start = Math.min(offset, this.#groups.length);
				const end = Math.min(this.#groups.length, start + limit);
				for (let index = start; index < end && budget.canAdmitMore(); index += 1) {
					const group = this.#groups[index];
					const projected = {
						method: group.method,
						origin: group.origin,
						path_template: group.path_template,
						templated_segments: group.segments.map((segment) => ({
							segment_index: segment.segment_index,
							rule: segment.rule,
							basis: "inferred",
							observed_values: [...segment.values].sort(compareUnicodeCodePoints)
						})),
						record_ordinals: [...group.ordinals],
						statuses: [...group.statuses].sort((a, b) => a - b),
						content_types: [...group.contentTypes].sort(compareUnicodeCodePoints),
						...group.queryNames === undefined ? {} : { query_parameter_names: sortedNames(group.queryNames) },
						...group.headers === undefined ? {} : { request_header_names: {
							request_headers: sortedNames(group.headers.request),
							cookie_names: sortedNames(group.headers.cookie),
							set_cookie_names: sortedNames(group.headers.setCookie)
						} },
						flags: [
							...group.ordinals.length === 1 ? ["single-sample"] : [],
							...group.statuses.size > 1 ? ["mixed-statuses"] : [],
							...group.contentTypes.size > 1 ? ["mixed-content-types"] : []
						]
					};
					if (budget.admit(projected)) groups.push(projected);
				}
				return {
					coverage: pageViewCoverage(offset, groups.length, this.#groups.length),
					groups,
					templated_groups,
					excluded_records,
					limitations,
					unknowns
				};
			}
		};
	})))();
}

// dist/domain/analysisView/webNetworkApiSurfaceView.js
var createApiSurfaceAccumulator, projectWebNetworkApiSurfaceView;
function init_webNetworkApiSurfaceView() {
	return (init_webNetworkApiSurfaceView = __esmMin((() => {
		init_viewParentIdentity();
		init_analysisErrorCore();
		init_result();
		init_analysisViewShape();
		init_WebNetworkApiSurfaceAccumulator();
		init_WebNetworkProjectionAccumulator();
		init_apiSurfaceSchema();
		createApiSurfaceAccumulator = (view) => {
			const selected = ownedView(view, "api-surface");
			return new WebNetworkApiSurfaceAccumulator(undefined, selected?.include_query_parameter_names === true, undefined, selected?.include_request_header_names === true);
		};
		projectWebNetworkApiSurfaceView = (parent, view, accumulator = createApiSurfaceAccumulator(view)) => {
			if (view.kind !== "api-surface") return err(unsupportedTarget("inspect_analysis_view", parent.evidenceId, "evidence", `View ${view.kind} is unsupported for parent operation ${parent.operation}; api-surface requires inspect_web_network_capture.`));
			assertOwnedView(view, "api-surface");
			const admitted = admitHarCaptureParent(parent, "api-surface", accumulator);
			if (!admitted.ok) return admitted;
			const capture = admitted.value;
			const limitations = accumulator.addLimitations([
				...parent.limitations,
				...capture.limitations,
				"Grouping does not establish handler identity, URL-space schemas or causality.",
				...view.include_query_parameter_names === true ? ["Observed query parameter names do not establish required parameters, value types or a complete API schema."] : [],
				...view.include_request_header_names === true ? ["Observed header, cookie and set-cookie names do not establish authentication, session semantics or a complete header schema; no values are copied."] : [],
				...capture.records.length < capture.total_records ? ["Parent contains an ordinal subset; the surface covers only retained records."] : []
			]);
			if (!limitations.ok) return limitations;
			for (const record of capture.records) {
				const added = accumulator.add(record);
				if (!added.ok) return added;
			}
			const head = {
				kind: "api-surface",
				view,
				...viewParentIdentity(parent, "inspect_web_network_capture"),
				artifact: {
					path: capture.artifact.path,
					sha256: capture.artifact.sha256
				},
				records: {
					examined: capture.records.length,
					total: capture.total_records,
					excluded: accumulator.comparisonCoverage().excluded_records
				}
			};
			return ok({
				...head,
				...accumulator.page(view.offset, view.limit, head)
			});
		};
	})))();
}

// dist/domain/analysisView/procedurePseudocodeView.js
var unavailable, projectProcedurePseudocodeView;
function init_procedurePseudocodeView() {
	return (init_procedurePseudocodeView = __esmMin((() => {
		init_viewParentIdentity();
		init_inputIssueProjection();
		init_result();
		init_analysisViewParent();
		init_analysisViewShape();
		init_analysisViewErrors();
		init_analysisViewCoverage();
		init_analysisViewBase();
		init_analysisViewText();
		init_procedurePseudocodeSchemas();
		unavailable = {
			available: false,
			reason: "Provider returned null"
		};
		projectProcedurePseudocodeView = (parent, request) => {
			const view = ownedView(request, "summary", "native");
			if (view === undefined || view.kind === "native" && view.facet !== "pseudocode") return invalidAnalysisView("procedure_pseudo_code Evidence supports summary or native pseudocode views.");
			if (parent.artifact == null) return invalidAnalysisViewSubject("Pseudocode Evidence requires an artifact-bound subject.");
			const parsed = parseAnalysisViewResult(z.string().nullable(), parent);
			if (!parsed.ok) return parsed;
			const selection = procedurePseudocodeSelectionSchema.safeParse(parent.parameters);
			if (!selection.success) return err(analysisInputErrorFromIssues("inspect_analysis_view", selection.error.issues.map((issue) => ({
				...issue,
				path: [
					"source",
					"parameters",
					...issue.path
				]
			})), { source: { parameters: parent.parameters } }, { cause: selection.error }));
			const text = parsed.value;
			const common = {
				...viewParentIdentity(parent, "procedure_pseudo_code"),
				artifact: parent.artifact,
				limitations: [...parent.limitations],
				unknowns: text === null ? ["Provider returned null; this does not establish absence of a function."] : []
			};
			if (view.kind === "summary") return completeSummaryView(common, view, {
				selection: selection.data,
				pseudocode: text === null ? unavailable : {
					available: true,
					code_units: text.length,
					unit: "utf16-code-units"
				}
			});
			const base = {
				kind: "native",
				view,
				...common,
				procedure_address: null
			};
			if (text === null) return ok({
				...base,
				item: unavailable,
				coverage: completeWithinViewCoverage(1)
			});
			return byteBoundedTextItemView(text, base);
		};
	})))();
}

// dist/domain/analysisView/nativeFunctionView.js
var parentFields, nativeRows, facetAvailabilityKeys, facetAvailability, unavailableFacetUnknowns, optionalFacets, unrecordedFacetUnknowns, summarizeDossier, valueFlowStatus, nativeRowPage, projectNativeFunctionView;
function init_nativeFunctionView() {
	return (init_nativeFunctionView = __esmMin((() => {
		init_viewParentIdentity();
		init_analysisViewErrors();
		init_analysisViewText();
		init_analysisViewBase();
		init_canonicalOrdering();
		init_jsonValue();
		init_result();
		init_analysisViewPageBudget();
		init_analysisViewShape();
		init_analysisViewCoverage();
		parentFields = (parent, dossier, artifact) => {
			const flow = dossier.native_value_flow;
			const api = dossier.native_api;
			const unknowns = [];
			if (flow === null) unknowns.push("native_value_flow was not recorded");
			else if (!flow.available) unknowns.push("native_value_flow unavailable: " + flow.reason);
			else if (flow.truncated) unknowns.push("native_value_flow is truncated; omitted observations remain unknown");
			if (api === null) unknowns.push("native_api was not recorded");
			else if (!api.available) unknowns.push("native_api unavailable: " + api.reason, ...api.residual_unknowns);
			return {
				...viewParentIdentity(parent, "analyze_function"),
				procedure_address: dossier.procedure.address,
				artifact,
				limitations: uniqueSorted([
					...parent.limitations,
					...dossier.limitations,
					...flow?.limitations ?? [],
					...api?.available ? api.limitations : []
				]),
				unknowns: uniqueSorted(unknowns)
			};
		};
		nativeRows = (dossier, facet) => {
			const sourceFlow = dossier.native_value_flow;
			const flow = sourceFlow?.available ? sourceFlow : undefined;
			if (facet === "value_flow_operations") return flow?.operations;
			if (facet === "value_flow_def_use") return flow?.def_use;
			if (facet === "value_flow_effects") return flow?.effects;
			if (facet === "value_flow_parameters") return flow?.parameters;
			if (facet === "value_flow_parameter_uses") return flow?.parameter_uses;
			return dossier[facet];
		};
		facetAvailabilityKeys = {
			incoming_references: "references",
			outgoing_references: "references",
			referenced_strings: "strings_names",
			referenced_names: "strings_names",
			basic_blocks: "cfg"
		};
		facetAvailability = (dossier, facet) => dossier.facet_availability?.[facetAvailabilityKeys[facet] ?? facet];
		unavailableFacetUnknowns = (dossier) => {
			const availability = dossier.facet_availability;
			if (availability === undefined) return [];
			return Object.entries(availability).flatMap(([facet, status]) => status.available ? [] : [`${facet} unavailable: ${status.reason}`]);
		};
		optionalFacets = [
			"unresolved_calls",
			"swift_string_literals",
			"swift_string_literal_omissions"
		];
		unrecordedFacetUnknowns = (dossier) => optionalFacets.flatMap((facet) => dossier[facet] === undefined ? [`${facet} not recorded`] : []);
		summarizeDossier = (dossier) => {
			const sourceFlow = dossier.native_value_flow;
			const flow = sourceFlow?.available ? sourceFlow : undefined;
			const count = (facet) => facetAvailability(dossier, facet)?.available === false ? null : nativeRows(dossier, facet)?.length ?? null;
			return {
				procedure: {
					name: dossier.procedure.name,
					address: dossier.procedure.address
				},
				pseudocode: {
					available: dossier.facet_availability?.pseudocode?.available ?? dossier.pseudocode.length > 0,
					code_units: dossier.pseudocode.length
				},
				value_flow: {
					available: flow !== undefined,
					truncated: flow === undefined ? null : flow.truncated
				},
				facet_availability: dossier.facet_availability ?? null,
				counts: {
					assembly: count("assembly"),
					basic_blocks: count("basic_blocks"),
					comments: count("comments"),
					callers: count("callers"),
					callees: count("callees"),
					incoming_references: count("incoming_references"),
					outgoing_references: count("outgoing_references"),
					unresolved_calls: dossier.unresolved_calls?.length ?? null,
					referenced_strings: count("referenced_strings"),
					referenced_names: count("referenced_names"),
					swift_string_literals: dossier.swift_string_literals?.length ?? null,
					swift_string_literal_omissions: dossier.swift_string_literal_omissions?.length ?? null,
					prototype_conflicts: dossier.native_api?.available ? dossier.native_api.prototype_conflicts?.length ?? null : null,
					value_flow_operations: flow?.operations.length ?? null,
					value_flow_def_use: flow?.def_use.length ?? null,
					value_flow_effects: flow?.effects.length ?? null,
					value_flow_parameters: flow?.parameters.length ?? null,
					value_flow_parameter_uses: flow?.parameter_uses.length ?? null
				},
				limitation_count: dossier.limitations.length
			};
		};
		valueFlowStatus = (flow) => {
			if (flow === null) return {
				available: false,
				reason: "not recorded"
			};
			if (!flow.available) return {
				available: false,
				reason: flow.reason
			};
			return {
				available: true,
				provenance: flow.provenance,
				truncated: flow.truncated,
				omitted_operations_lower_bound: flow.omitted_operations_lower_bound,
				known_omitted_inputs: flow.known_omitted_inputs,
				known_omitted_edges: flow.known_omitted_edges,
				operations: flow.operations.length,
				def_use: flow.def_use.length,
				effects: flow.effects.length,
				parameters: flow.parameters.length,
				parameter_uses: flow.parameter_uses.length
			};
		};
		nativeRowPage = (view, rows, common) => {
			const envelope = {
				kind: "native",
				view,
				item: [],
				coverage: WIDEST_VIEW_PAGE_COVERAGE,
				...common
			};
			const budget = createRowByteBudget(envelope, "retain");
			const items = [];
			const start = Math.min(view.offset, rows.length);
			const end = Math.min(rows.length, start + view.limit);
			for (let index = start; index < end && budget.canAdmitMore(); index += 1) {
				const item = jsonValueSchema.parse(rows[index]);
				if (budget.admit(item)) items.push(item);
			}
			return ok({
				kind: "native",
				view,
				item: items,
				coverage: pageViewCoverage(view.offset, items.length, rows.length),
				...common
			});
		};
		projectNativeFunctionView = (parent, dossier, admitted) => {
			const view = ownedView(admitted, "summary", "native");
			if (view === undefined) return invalidAnalysisView("analyze_function Evidence requires a native or summary view.");
			const artifact = parent.artifact;
			if (!artifact) return invalidAnalysisViewSubject("Native function Evidence requires an artifact-bound subject.");
			const common = parentFields(parent, dossier, artifact);
			if (view.kind === "summary") {
				const summary = summarizeDossier(dossier);
				const unknowns = uniqueSorted([
					...common.unknowns,
					...unavailableFacetUnknowns(dossier),
					...unrecordedFacetUnknowns(dossier)
				]);
				return completeSummaryView({
					...common,
					unknowns
				}, view, summary);
			}
			const availability = facetAvailability(dossier, view.facet);
			if (availability?.available === false) common.unknowns = uniqueSorted([...common.unknowns, availability.reason]);
			const facetPage = (item, coverage = completeWithinViewCoverage(1)) => ok({
				kind: "native",
				view,
				item: jsonValueSchema.parse(item),
				coverage,
				...common
			});
			if (availability?.available === false) return facetPage(availability);
			const flow = dossier.native_value_flow;
			if (view.facet === "procedure" || view.facet === "native_api" || view.facet === "value_flow_summary") {
				if (view.offset !== 0) return invalidAnalysisView("Singleton native facets require offset 0.");
				if (view.facet === "procedure") return facetPage(dossier.procedure);
				if (view.facet === "native_api") return facetPage(dossier.native_api ?? {
					available: false,
					reason: "not recorded"
				});
				return facetPage(valueFlowStatus(flow));
			}
			if (view.facet === "pseudocode") return byteBoundedTextItemView(dossier.pseudocode, {
				kind: "native",
				view,
				...common
			});
			const rows = nativeRows(dossier, view.facet);
			if (rows === undefined) return facetPage({
				available: false,
				reason: view.facet.startsWith("value_flow_") && flow?.available === false ? flow.reason : "not recorded"
			});
			return nativeRowPage(view, rows, common);
		};
	})))();
}

// dist/domain/analysisView/managedMemberView.js
var MANAGED_MEMBER_SCOPE_GUIDANCE, managedViewIndexes, getCollectionFilterIndex, collectionPage, sliceMemberRows, selectRows, matchesField, summarizeMembers, projectManagedMemberView;
function init_managedMemberView() {
	return (init_managedMemberView = __esmMin((() => {
		init_analysisViewBase();
		init_byteBoundedViewRows();
		init_viewParentIdentity();
		init_selectViewRows();
		init_appendToMapList();
		init_analysisViewErrors();
		init_canonicalOrdering();
		init_immutableJson();
		init_managedArtifact();
		init_result();
		init_analysisViewCoverage();
		init_managedMemberViewSchemas();
		init_managedArtifactView();
		init_analysisViewParent();
		init_managedInspectionEvidence();
		MANAGED_MEMBER_SCOPE_GUIDANCE = {
			selectedNominalRows: "Named type rows, exported types, fields, methods, call edges, field accesses and user strings follow the declaring-type selection; member references cover only rows referenced by selected method bodies.",
			unresolvedTypeRows: "Unresolved TypeDef coordinates cover the assembly-wide name scan.",
			unresolvedMethodRows: "Unresolved MethodDef coordinates follow the recorded source method interval and any declaring-type selection.",
			unexaminedMethodRows: "MethodDef name coordinates are unavailable in this capacity recovery."
		};
		managedViewIndexes = new WeakMap();
		getCollectionFilterIndex = (cacheOwner, rows, key) => {
			if (!isImmutableJsonSnapshot(cacheOwner)) return undefined;
			let indexes = managedViewIndexes.get(rows);
			if (indexes === undefined) {
				indexes = new Map();
				managedViewIndexes.set(rows, indexes);
			}
			const cached = indexes.get(key);
			if (cached !== undefined) return cached;
			const byValue = new Map();
			let unresolved = 0;
			for (const [index, row] of rows.entries()) {
				const value = row[key];
				if (typeof value !== "string") unresolved += 1;
				else {
					appendToMapList(byValue, value, index);
				}
			}
			const built = {
				byValue,
				unresolved
			};
			indexes.set(key, built);
			return built;
		};
		collectionPage = (report, view) => {
			const { collection } = view;
			const select = (source) => selectRows(source, view, report);
			switch (collection) {
				case "types":
				case "exported_types": return select({
					collection,
					rows: report[collection],
					identity: ["token", "row_offset"],
					name: "name"
				});
				case "fields":
				case "methods": return select({
					collection,
					rows: report[collection],
					identity: [
						"token",
						"row_offset",
						"declaring_type_token"
					],
					name: "name",
					declaringType: "declaring_type"
				});
				case "member_refs": return select({
					collection,
					rows: report.member_refs,
					identity: [
						"token",
						"row_offset",
						"parent_token"
					],
					name: "name",
					declaringType: "parent_name"
				});
				case "call_edges": return select({
					collection,
					rows: report.call_edges,
					identity: [
						"caller_token",
						"il_offset",
						"target_token",
						"opcode"
					],
					name: "target_name",
					declaringType: "target_declaring_type"
				});
				case "field_accesses": return select({
					collection,
					rows: report.field_accesses,
					identity: [
						"method_token",
						"il_offset",
						"field_token",
						"opcode"
					],
					name: "field_name",
					declaringType: "field_declaring_type"
				});
				case "user_strings": return select({
					collection,
					rows: report.user_strings?.literals,
					identity: ["token", "offset"]
				});
				case "unresolved_definitions": return sliceMemberRows(collection, report.unresolved_definitions?.rows, view);
			}
		};
		sliceMemberRows = (collection, rows, view) => rows === undefined ? null : {
			page: {
				collection,
				rows: rows.slice(view.offset, view.offset + view.limit)
			},
			total: rows.length
		};
		selectRows = (source, view, cacheOwner) => {
			const rows = source.rows;
			if (rows == null) return null;
			const names = filterSet("names" in view ? view.names : undefined);
			const declaringTypes = filterSet("declaring_types" in view ? view.declaring_types : undefined);
			const fields = filterSet("fields" in view ? view.fields : undefined);
			const filtering = names !== undefined || declaringTypes !== undefined;
			if (!filtering && fields === undefined) return sliceMemberRows(source.collection, rows, view);
			if (fields !== undefined) for (const key of source.identity) fields.add(String(key));
			const project = (row, source_index) => Object.assign(pickSourceOrderedFields(row, fields), { source_index });
			const page = (selected, unresolved) => ({
				page: {
					collection: source.collection,
					rows: selected.rows,
					source_count: rows.length,
					unresolved_filter_rows: unresolved
				},
				total: selected.total
			});
			if (names?.size === 0 || declaringTypes?.size === 0) return page({
				rows: [],
				total: 0
			}, 0);
			const filterKey = declaringTypes === undefined ? source.name : names === undefined ? source.declaringType : undefined;
			const filter = names ?? declaringTypes;
			if (filterKey !== undefined && filter?.size === 1) {
				const index = getCollectionFilterIndex(cacheOwner, rows, filterKey);
				const value = filter.values().next().value;
				if (index !== undefined && value !== undefined) return page(selectViewRows(rows, view, undefined, project, index.byValue.get(value) ?? []), index.unresolved);
			}
			let unresolved = 0;
			const matches = filtering ? (row) => {
				const name = matchesField(row, source.name, names);
				const declaringType = matchesField(row, source.declaringType, declaringTypes);
				if (name === false || declaringType === false) return false;
				if (name !== null && declaringType !== null) return true;
				unresolved++;
				return false;
			} : undefined;
			return page(selectViewRows(rows, view, matches, project), unresolved);
		};
		matchesField = (row, key, selection) => {
			if (selection === undefined) return true;
			const value = key === undefined ? undefined : row[key];
			return typeof value === "string" ? selection.has(value) : null;
		};
		summarizeMembers = (report) => {
			const { types, exported_types, fields, methods, member_refs, call_edges, field_accesses, user_strings, unresolved_definitions, ...identity } = report;
			return {
				...identity,
				...unresolved_definitions === undefined ? {} : { unresolved_method_names_examined: unresolved_definitions.method_names_examined },
				user_strings: user_strings === null ? null : {
					state: user_strings.state,
					issues: user_strings.issues
				},
				reported_counts: {
					types: types.length,
					exported_types: exported_types?.length ?? null,
					fields: fields.length,
					methods: methods.length,
					member_refs: member_refs.length,
					call_edges: call_edges.length,
					field_accesses: field_accesses.length,
					user_strings: user_strings?.literals.length ?? null,
					...unresolved_definitions === undefined ? {} : { unresolved_definitions: unresolved_definitions.rows.length }
				}
			};
		};
		projectManagedMemberView = createReportProjector(managedMemberInspectionSchema, ["summary", "managed-members"], "Managed member inspection supports summary and managed-members views.", (parent, view, report) => {
			const identity = validateAnalysisViewSubject(parent.subject, report.artifact.sha256);
			if (!identity.ok) return identity;
			const scope = validateManagedTokenScope(report, parent.operation, parent.evidenceId);
			if (!scope.ok) return scope;
			const coordinates = report.unresolved_definitions;
			const shared = {
				...viewParentIdentity(parent, "inspect_managed_members"),
				artifact: {
					path: report.artifact.path,
					sha256: report.artifact.sha256
				},
				limitations: uniqueSorted([...parent.limitations, ...report.limitations]),
				unknowns: [
					"Collection counts and pages cover producer-returned rows; member completeness remains the original coverage, not an absence claim about unreturned rows.",
					...report.selection === null ? [] : [MANAGED_MEMBER_SCOPE_GUIDANCE.selectedNominalRows],
					...coordinates === undefined ? [] : [MANAGED_MEMBER_SCOPE_GUIDANCE.unresolvedTypeRows, coordinates.method_names_examined ? MANAGED_MEMBER_SCOPE_GUIDANCE.unresolvedMethodRows : MANAGED_MEMBER_SCOPE_GUIDANCE.unexaminedMethodRows],
					...managedViewIdentityUnknowns(parent, report.identity_scope.requires_mvid)
				]
			};
			if (view.kind === "summary") {
				const summary = summarizeMembers(report);
				const total = Object.values(summary.reported_counts).reduce((sum, count) => sum + (count ?? 0), 0);
				return completeSummaryView(shared, view, summary, total);
			}
			const selected = collectionPage(report, view);
			if (selected === null) return invalidAnalysisView(view.collection === "unresolved_definitions" ? "The parent Evidence did not record unresolved_definitions. Repeat inspect_managed_members to obtain checked coordinates." : `The parent Evidence did not examine ${view.collection}; repeat inspect_managed_members with the current runtime to record it.`, "collection");
			const { page, total } = selected;
			if ("unresolved_filter_rows" in page && page.unresolved_filter_rows !== undefined && page.unresolved_filter_rows > 0) shared.unknowns.push(`${page.unresolved_filter_rows} source rows have unknown requested names or declaring types and may match the filters; the matched total excludes them.`);
			const envelope = {
				kind: "managed-members",
				view,
				...shared,
				module: report.module,
				signature_resolution: report.signature_resolution,
				nesting_read: report.nesting_read,
				identity_scope: report.identity_scope,
				selection: report.selection,
				method_rows: report.method_rows,
				...view.collection === "unresolved_definitions" && coordinates !== undefined ? { unresolved_method_names_examined: coordinates.method_names_examined } : {},
				source_metadata_status: report.metadata.status,
				...report.metadata.unresolved_module_name === undefined ? {} : { unresolved_module_name: report.metadata.unresolved_module_name },
				source_coverage: view.collection === "user_strings" && report.user_strings !== null ? {
					state: report.user_strings.state,
					issues: report.user_strings.issues
				} : report.coverage
			};
			const bounded = selectByteBoundedViewRowsWithSingleRowFallback(page.rows, {
				offset: 0,
				limit: page.rows.length
			}, {
				matches: undefined,
				project: (row) => row
			}, {
				parentEvidenceId: parent.evidenceId,
				envelope: {
					...envelope,
					page: {
						...page,
						rows: []
					},
					coverage: PLACEHOLDER_COVERAGE
				},
				facet: `managed ${view.collection}`
			});
			page.rows.length = bounded.rows.length;
			return ok({
				...envelope,
				page,
				coverage: pageViewCoverage(view.offset, page.rows.length, total)
			});
		});
	})))();
}

// dist/domain/analysisView/analysisView.js
var sealAnalysisView, parentEvidenceIdSchema, safeParseJavaScriptParent, unsupportedParent, parsed, retainedViewProjectors, parentEvidencePredicates, prepareAnalysisViewProjection, projectAnalysisView, projectSelectedAnalysisView;
function init_analysisView() {
	return (init_analysisView = __esmMin((() => {
		init_nativeByteReadView();
		init_artifactFamilyClusteringView();
		init_evtxArchiveView();
		init_webSourceLocationView();
		init_nativeProcedureReferencesView();
		init_playwrightTraceView();
		init_webPageView();
		init_webExecutionView();
		init_apktoolResourcesView();
		init_androidReferencesView();
		init_artifactExtractionView();
		init_apiContractView();
		init_nativeOperations();
		init_retainedViewOperations();
		init_nativeObservationView();
		init_recordedArrayView();
		init_evidenceJsonView();
		init_nativeInstructionReferencesView();
		init_nativeValueTraceView();
		init_devicetreeView();
		init_espNvsView();
		init_firmwareMmioView();
		init_firmwareVectorTableView();
		init_labviewArtifactView();
		init_uefiExtractionView();
		init_uefiFirmwareView();
		init_apkSignatureView();
		init_byteEntropy();
		init_fileStrings();
		init_fileStringsView();
		init_erlangBeamView();
		init_pythonPycView();
		init_debPackageView();
		init_sqliteDatabaseView();
		init_nugetNupkgView();
		init_pythonWheelView();
		init_vsixPackageView();
		init_bamlDocumentView();
		init_uniffiLibraryView();
		init_protobufDescriptorsView();
		init_managedFeatureInventoryView();
		init_ociImageLayoutView();
		init_nativeExportsView();
		init_peImportsView();
		init_peResourcesView();
		init_elfDependenciesView();
		init_byteEntropyView();
		init_analysisViewParent();
		init_javascriptRoutesView();
		init_webBundleView();
		init_sourceToBundleView();
		init_endpointComparisonView();
		init_featureTraceView();
		init_nativeFeatureTraceView();
		init_batchDecompileView();
		init_gpuCodeObjectsView();
		init_modelArtifactView();
		init_commandObservationView();
		init_fridaSessionStatusView();
		init_goBinaryView();
		init_rustBinaryView();
		init_cyclonedxView();
		init_nativeFunctionMatchingView();
		init_nativeInventoryView();
		init_evidence();
		init_functionMatching();
		init_browserScenarioView();
		init_nativeLoadImageView();
		init_desktopApplicationView();
		init_analysisErrorCore();
		init_analysisViewErrors();
		init_canonicalDigest();
		init_digests();
		init_result();
		init_binaryLayout();
		init_functionDossier();
		init_javascriptApplicationAnalysis();
		init_binaryLayoutView();
		init_javascriptApplicationView();
		init_webNetworkApiSurfaceView();
		init_procedurePseudocodeView();
		init_nativeFunctionView();
		init_evmInterfaceView();
		init_artifactInventoryView();
		init_managedArtifactView();
		init_managedMemberView();
		init_wasmArtifactView();
		init_machoView();
		init_interfaceBuilderView();
		init_webNetworkCaptureView();
		init_analysisViewDataAdmission();
		init_environmentManifestView();
		init_environmentStateView();
		init_environmentCoverageView();
		init_pcapCaptureView();
		init_androidPackageView();
		init_androidSymbolView();
		init_androidClassView();
		init_androidJniView();
		init_dartAotView();
		init_il2cppMetadataView();
		init_analysisViewResult();
		sealAnalysisView = (projection) => analysisViewResultSchema.parse({
			...projection,
			view_digest: digestCanonicalValue(projection, "Analysis view")
		});
		parentEvidenceIdSchema = prefixedDigestSchema("ev");
		safeParseJavaScriptParent = (input) => {
			try {
				const steps = parseOwnedJavaScriptApplicationAnalysisSteps(input);
				let step = steps.next();
				while (!step.done) step = steps.next();
				return {
					success: true,
					data: step.value
				};
			} catch (cause) {
				if (!(cause instanceof z.ZodError)) throw cause;
				return {
					success: false,
					error: cause
				};
			}
		};
		unsupportedParent = (parent, view) => new AnalysisInputError(INSPECT_ANALYSIS_VIEW_OPERATION, {
			conformsToInputContract: true,
			userMessage: `Parent Evidence operation ${JSON.stringify(parent.operation)} does not support the ${JSON.stringify(view.kind)} analysis view.`,
			remediationAction: "To read this record, retry with view {\"kind\": \"evidence-json\"} and follow coverage.next_offset; the pages joined in offset order are the complete record. For a view record, use its normalized_result.parent_evidence_id."
		}, [{
			path: ["view", "kind"],
			reason: "invalid_value"
		}]);
		parsed = (parser, project) => {
			const read = createAnalysisViewResultReader(parser);
			return (parent, view) => {
				const result = read(parent);
				return result.ok ? project(parent, result.value, view) : result;
			};
		};
		retainedViewProjectors = {
			inspect_byte_entropy: parsed(byteEntropySchema, projectByteEntropyView),
			inspect_file_strings: parsed(fileStringsSchema, projectFileStringsView),
			inspect_binary_layout: parsed({ safeParse: safeParseOwnedBinaryLayout }, projectBinaryLayoutView),
			analyze_javascript_application: parsed({ safeParse: safeParseJavaScriptParent }, projectJavaScriptApplicationView),
			analyze_function: parsed(functionDossierSchema, projectNativeFunctionView),
			inspect_web_network_capture: projectWebNetworkCaptureView,
			inspect_pcap_capture: projectPcapCaptureView,
			inspect_evtx_archive: projectEvtxArchiveView,
			procedure_pseudo_code: projectProcedurePseudocodeView,
			read_bytes: projectNativeByteReadView,
			inspect_native_instruction: projectNativeInstructionReferencesView,
			trace_feature: projectNativeFeatureTraceView,
			...eachOf(NATIVE_OBSERVATION_OPERATIONS, projectNativeObservationView),
			procedure_references: projectNativeProcedureReferencesView,
			trace_native_values: projectNativeValueTraceView,
			inspect_erlang_beam: projectErlangBeamView,
			inspect_devicetree: projectDevicetreeView,
			inspect_esp_nvs: projectEspNvsView,
			inspect_firmware_mmio: projectFirmwareMmioView,
			inspect_firmware_vector_table: projectFirmwareVectorTableView,
			inspect_labview_artifact: projectLabviewArtifactView,
			inspect_uefi_firmware: projectUefiFirmwareView,
			extract_uefi_firmware: projectUefiExtractionView,
			inspect_native_exports: projectNativeExportsView,
			inspect_pe_imports: projectPeImportsView,
			inspect_pe_resources: projectPeResourcesView,
			inspect_elf_dependencies: projectElfDependenciesView,
			inspect_native_load_image: projectNativeLoadImageView,
			inspect_python_pyc: projectPythonPycView,
			inspect_deb_package: projectDebPackageView,
			inspect_sqlite_database: projectSqliteDatabaseView,
			inspect_nuget_nupkg: projectNugetNupkgView,
			inspect_python_wheel: projectPythonWheelView,
			inspect_vsix_package: projectVsixPackageView,
			inspect_baml: projectBamlDocumentView,
			inspect_uniffi_library: projectUniffiLibraryView,
			recover_protobuf_descriptors: projectProtobufDescriptorsView,
			inventory_managed_features: projectManagedFeatureInventoryView,
			inspect_oci_image_layout: projectOciImageLayoutView,
			frida_session_status: projectFridaSessionStatusView,
			gdb_console: projectCommandObservationView,
			inspect_with_objdump: projectCommandObservationView,
			inspect_go_binary: projectGoBinaryView,
			inspect_rust_binary: projectRustBinaryView,
			...eachOf(NATIVE_INVENTORY_OPERATIONS, projectNativeInventoryView),
			inspect_desktop_application: projectDesktopApplicationView,
			inspect_wasm_artifact: projectWasmArtifactView,
			inspect_macho: projectMachoView,
			decode_interface_builder: projectInterfaceBuilderView,
			inspect_evm_interface: projectEvmInterfaceView,
			inspect_managed_artifact: projectManagedArtifactView,
			inspect_managed_members: projectManagedMemberView,
			inspect_android_package: projectAndroidPackageView,
			inspect_android_class: projectAndroidClassView,
			inspect_android_method: projectAndroidSymbolSummary,
			inspect_android_jni_bindings: projectAndroidJniView,
			capture_browser_scenario: projectBrowserScenarioView,
			inspect_dart_aot: projectDartAotView,
			inspect_il2cpp_metadata: projectIl2cppMetadataView,
			inspect_apk_signature: projectApkSignatureView,
			inspect_model_artifact: projectModelArtifactView,
			inspect_gpu_code_objects: projectGpuCodeObjectsView,
			match_native_functions: projectNativeFunctionMatchingView,
			cluster_artifacts: projectArtifactFamilyClusteringView,
			compare_source_to_bundle: projectSourceToBundleView,
			inspect_api_contract: projectApiContractView,
			inspect_playwright_trace: projectPlaywrightTraceView,
			compare_static_and_observed_endpoints: projectEndpointComparisonView,
			trace_application_feature: projectFeatureTraceView,
			batch_decompile: projectBatchDecompileView,
			inspect_artifact: projectArtifactInventoryView,
			inventory_artifact: projectArtifactInventoryView,
			analyze_web_bundle: projectWebBundleView,
			inspect_web_page: projectWebPageView,
			observe_web_execution: projectWebExecutionView,
			decode_android_resources: projectApktoolResourcesView,
			trace_android_references: projectAndroidReferencesView,
			extract_artifact: projectArtifactExtractionView,
			trace_web_source_location: projectWebSourceLocationView
		};
		parentEvidencePredicates = {
			analysis: ANALYSIS_EVIDENCE_PREDICATE,
			"function-matching": NATIVE_FUNCTION_MATCHING_PREDICATE,
			any: undefined
		};
		prepareAnalysisViewProjection = (view) => {
			const accumulators = {
				apiSurface: view.kind === "api-surface" ? createApiSurfaceAccumulator(view) : undefined,
				manifest: view.kind === "environment-manifest" ? createEnvironmentManifestAccumulator(view) : undefined,
				state: view.kind === "environment-state" || view.kind === "environment-coverage" ? createEnvironmentStateAccumulator(view) : undefined
			};
			const accumulator = accumulators.apiSurface ?? accumulators.manifest ?? accumulators.state;
			return {
				admitInlineEvidence: (value) => accumulator === undefined ? admitAnalysisViewData(value, true) : accumulator.admitInlineEvidence(value),
				project: (parent, evidenceJsonPageBytes) => projectAnalysisView(parent, view, accumulators, evidenceJsonPageBytes)
			};
		};
		projectAnalysisView = (parent, view, accumulators = {}, evidenceJsonPageBytes = 1) => {
			if (!parentEvidenceIdSchema.safeParse(parent.evidenceId).success) return err(analysisViewInputError([{
				path: ["source"],
				reason: "invalid_format",
				message: "Parent Evidence ID is not a digest-backed identifier."
			}]));
			const expectedPredicate = isRetainedViewOperation(parent.operation) ? parentEvidencePredicates[RETAINED_VIEW_OPERATIONS[parent.operation].parentEvidence] : undefined;
			if (expectedPredicate !== undefined && parent.predicateType !== expectedPredicate) return err(analysisViewInputError([{
				path: ["source", "predicate_type"],
				reason: "invalid_value",
				expected: expectedPredicate,
				message: `${parent.operation} requires ${expectedPredicate} Evidence; received ${parent.predicateType}.`
			}]));
			const projected = projectSelectedAnalysisView(parent, view, accumulators, evidenceJsonPageBytes);
			return projected.ok ? ok(sealAnalysisView(projected.value)) : projected;
		};
		projectSelectedAnalysisView = (parent, view, accumulators, evidenceJsonPageBytes) => {
			if (view.kind === "cyclonedx") return projectCycloneDxView(parent, view);
			if (view.kind === "recorded-array") return projectRecordedArrayView(parent, view);
			if (view.kind === "evidence-json") return projectEvidenceJsonView(parent, view, evidenceJsonPageBytes);
			if (view.kind === "javascript-routes") return projectJavaScriptRoutesView(parent, view);
			if (view.kind === "web-bundle") return projectWebBundleView(parent, view);
			if (view.kind === "api-surface") return projectWebNetworkApiSurfaceView(parent, view, accumulators.apiSurface);
			if (view.kind === "environment-manifest") return projectEnvironmentManifestView(parent, view, accumulators.manifest);
			if (view.kind === "environment-coverage") return projectEnvironmentCoverageView(parent, view, accumulators.state);
			if (view.kind === "environment-state") return projectEnvironmentStateView(parent, view, accumulators.state);
			return isRetainedViewOperation(parent.operation) ? retainedViewProjectors[parent.operation](parent, view) : err(unsupportedParent(parent, view));
		};
	})))();
}

// dist/artifacts/formatRecordHeaderPage.js
var readFormatRecordHeaderPage;
function init_formatRecordHeaderPage() {
	return (init_formatRecordHeaderPage = __esmMin((() => {
		init_resources();
		init_SystemdJournalArtifactReader();
		readFormatRecordHeaderPage = async (request, observe) => {
			if (request.format !== "systemd-journal") throw new ArtifactReaderFailure("unavailable", `${request.format} declares no per-record header window to page`);
			const reader = new SystemdJournalArtifactReader(request.path, undefined, {
				objectHeaderStart: request.start,
				pageSha256: request.sha256
			});
			const resources = request.resources ?? new ArtifactResourceScope();
			return resources.run(async () => {
				const owner = {
					kind: "reader",
					resource: request.path,
					reader
				};
				let outcome;
				try {
					for await (const _entry of reader.entries(request.signal)) {}
					const metadata = reader.formatMetadata?.();
					outcome = {
						kind: "completed",
						value: metadata?.kind === "systemd-journal" ? metadata.object_headers.slice(0, Math.max(0, request.limit)) : []
					};
				} catch (cause) {
					outcome = {
						kind: "failed",
						cause
					};
				}
				const closed = await resources.release(owner);
				if (closed.kind === "failed") throw resources.cleanupFailure(outcome.kind === "completed" ? { kind: "completed" } : outcome, [closed], outcome.kind === "completed" ? observe?.(outcome.value) : undefined);
				if (outcome.kind === "failed") throw outcome.cause;
				return outcome.value;
			});
		};
	})))();
}

// dist/application/analysisView/AnalysisViewRetention.js
var requireAnalysisViewRetention;
function init_AnalysisViewRetention() {
	return (init_AnalysisViewRetention = __esmMin((() => {
		init_analysisErrorCore();
		init_investigationProviders();
		init_result();
		requireAnalysisViewRetention = (operation, retention) => {
			if (retention.recordEvidence === undefined || retention.evidenceById === undefined) return err(new AnalysisCapabilityUnavailableError(ANALYSIS_VIEW_PROVIDER.id, operation, "summary detail requires a server session that retains Evidence for later views", { userMessage: "This server does not retain Evidence. Select detail complete to receive the complete analysis inline." }));
			return ok({
				evidenceById: retention.evidenceById,
				recordEvidence: retention.recordEvidence
			});
		};
	})))();
}

// dist/application/analysisView/AnalysisViewService.js
var AnalysisViewService_exports = /* @__PURE__ */ __exportAll({
	inspectAnalysisView: () => inspectAnalysisView,
	inspectAnalysisViewValidated: () => inspectAnalysisViewValidated,
	projectRetainedAnalysis: () => projectRetainedAnalysis,
	summarizeRetainedAnalysis: () => summarizeRetainedAnalysis
});
var viewBudgetBytes, inspectAnalysisView, pagesFormatRecords, inspectFormatRecordPage, inspectFileView, inspectBundleView, cancelledFileViewResult, inspectAnalysisViewValidated, projectReadyAnalysisView, projectResolvedAnalysisView, evidenceJsonPageWithin, analysisViewParentOf, summarizeOverBudgetEvidence, summarizeRetainedAnalysis, executeRetainedSummaryOperation, projectRetainedAnalysis, resolveAnalysisViewSource, selectAnalysisViewSource, authenticateEvidence, createAnalysisViewEvidence, viewArtifact;
function init_AnalysisViewService() {
	return (init_AnalysisViewService = __esmMin((() => {
		init_targetIdentity();
		init_analysisErrorProjection();
		init_analysisErrorCleanup();
		init_AnalysisInput();
		init_nativeOperations();
		init_queuedInterrupts();
		init_EvidenceBundleFiles();
		init_analysisViewErrors();
		init_investigationProviders();
		init_EvidenceInputResolver();
		init_retainedViewOperations();
		init_analysisErrorCore();
		init_inputIssueProjection();
		init_analysisViewParent();
		init_evidenceValidation();
		init_evidenceFormat();
		init_evidence();
		init_analysisViewRequest();
		init_analysisView();
		init_artifactInventoryView();
		init_formatRecordHeaderPage();
		init_resources();
		init_immutableJson();
		init_result();
		init_agentResultBudget();
		init_analysisResourceLimits();
		init_jsonValueByteLength();
		init_jsonStringByteLength();
		init_evidenceFileSource();
		init_AnalysisViewRetention();
		viewBudgetBytes = (agentBudgetSeed) => currentAgentResultBudget(agentBudgetSeed)?.bytes ?? 32768;
		inspectAnalysisView = async (rawInput, lookup, options = {}) => {
			const parsed = parseAnalysisInput(INSPECT_ANALYSIS_VIEW_OPERATION, rawInput, inspectAnalysisViewInputSchema, options.signal);
			if (!parsed.ok) return parsed;
			const budgetBytes = viewBudgetBytes(options.agentBudgetSeed);
			if (options.evidenceBundlePath !== undefined) return inspectBundleView(parsed.value, options.evidenceBundlePath, budgetBytes, options);
			const source = parsed.value.source;
			if (source.kind === "evidence-file") return inspectFileView({
				...parsed.value,
				source
			}, lookup, budgetBytes, options);
			if (pagesFormatRecords(parsed.value.view)) return inspectFormatRecordPage({
				...parsed.value,
				source
			}, lookup, budgetBytes, options);
			return projectReadyAnalysisView({
				...parsed.value,
				source
			}, lookup, budgetBytes);
		};
		pagesFormatRecords = (view) => view.kind === "inventory" && view.collection === "format_record_headers";
		inspectFormatRecordPage = async (input, lookup, budgetBytes, { signal, resources }) => {
			const projection = prepareAnalysisViewProjection(input.view);
			const resolved = resolveAnalysisViewSource(input, lookup, projection);
			if (!resolved.ok) return resolved;
			const parent = resolved.value;
			const target = formatRecordPageSource(analysisViewParentOf(parent));
			if (!target.ok) return target;
			const view = input.view;
			if (view.kind !== "inventory" || view.collection !== "format_record_headers") return projectResolvedAnalysisView(input, projection, parent, budgetBytes);
			const project = (items) => projectResolvedAnalysisView(input, projection, parent, budgetBytes, { formatRecordPage: {
				items,
				total: target.value.total
			} });
			let projected;
			try {
				const items = await readFormatRecordHeaderPage({
					path: view.artifact_path,
					format: target.value.format,
					sha256: target.value.sha256,
					start: view.offset,
					limit: view.limit,
					signal,
					resources
				}, (completed) => {
					projected = project(completed);
					return projected.ok ? projected.value : undefined;
				});
				projected = project(items);
			} catch (cause) {
				return err(translateArtifactFailure(INSPECT_ANALYSIS_VIEW_OPERATION, view.artifact_path, cause));
			}
			if (!projected.ok || !signal?.aborted) return projected;
			return err(cancelledBy(INSPECT_ANALYSIS_VIEW_OPERATION, signal, { partialObservation: projected.value }));
		};
		inspectFileView = async (input, lookup, budgetBytes, options) => {
			const loaded = await readEvidenceFileSource(input.source.path, options, input.source.evidence_id, {
				operation: INSPECT_ANALYSIS_VIEW_OPERATION,
				path: ["source"],
				resolveSelected: (selected, records) => {
					if (input.view.kind === "evidence-json") return ok(selected);
					const parent = resolveSummaryParent(selected, isRetainedViewOperation, (evidenceId) => records(evidenceId) ?? lookup?.(evidenceId));
					if (!parent.ok) parent.error.retainDiagnostics({ input_path: ["source"] });
					return parent;
				}
			});
			await dispatchQueuedInterrupts();
			const admitted = cancelledFileViewResult(loaded, options.signal, loaded.ok ? loaded.value : undefined);
			if (!admitted.ok) return admitted;
			const id = admitted.value.evidence_id;
			const retained = {
				...input,
				source: {
					kind: "retained-evidence",
					evidence_id: id
				}
			};
			const fileLookup = (evidenceId) => evidenceId === id ? admitted.value : lookup?.(evidenceId);
			const projected = pagesFormatRecords(input.view) ? await inspectFormatRecordPage(retained, fileLookup, budgetBytes, options) : projectReadyAnalysisView(retained, fileLookup, budgetBytes);
			await dispatchQueuedInterrupts();
			if (!projected.ok) return projected;
			return cancelledFileViewResult(projected, options.signal, projected.value);
		};
		inspectBundleView = async (input, bundlePath, budgetBytes, { resources, signal }) => {
			if (input.source.kind !== "retained-evidence") return err(new AnalysisInputError("inspect_analysis_view", undefined, [{
				path: ["source", "kind"],
				reason: "invalid_value",
				message: "An Evidence bundle needs a retained-evidence source with the exact parent evidence_id; inline Evidence already supplies its source"
			}]));
			const loaded = await readImmutableEvidenceBundle(bundlePath, signal, resources, "inspect_analysis_view");
			await dispatchQueuedInterrupts();
			if (!loaded.ok) return loaded;
			const parentId = input.source.evidence_id;
			const admitted = cancelledFileViewResult(loaded, signal, signal?.aborted ? loaded.value.records.find((record) => record.evidence_id === parentId) : undefined);
			if (!admitted.ok) return admitted;
			const projected = projectReadyAnalysisView({
				source: input.source,
				view: input.view
			}, (id) => admitted.value.records.find((record) => record.evidence_id === id), budgetBytes);
			await dispatchQueuedInterrupts();
			if (!projected.ok) return projected;
			return cancelledFileViewResult(projected, signal, projected.value);
		};
		cancelledFileViewResult = (result, signal, completedEvidence) => {
			if (!signal?.aborted) return result;
			const cancellation = cancelledBy(INSPECT_ANALYSIS_VIEW_OPERATION, signal, completedEvidence !== undefined ? { partialObservation: completedEvidence } : {});
			if (!result.ok) cancellation.retainSecondaryFailure(result.error, { source_error: projectAnalysisErrorWithoutCapturedOutput(result.error) });
			return err(!result.ok && result.error.cleanupIncomplete ? analysisErrorWithCleanupDependencies(cancellation, result.error, INSPECT_ANALYSIS_VIEW_OPERATION) : cancellation);
		};
		inspectAnalysisViewValidated = (input, lookup, agentBudgetSeed) => projectReadyAnalysisView(input, lookup, viewBudgetBytes(agentBudgetSeed));
		projectReadyAnalysisView = (input, lookup, budgetBytes) => {
			const projection = prepareAnalysisViewProjection(input.view);
			const resolved = resolveAnalysisViewSource(input, lookup, projection);
			if (!resolved.ok) return resolved;
			return projectResolvedAnalysisView(input, projection, resolved.value, budgetBytes);
		};
		projectResolvedAnalysisView = (input, projection, parent, budgetBytes, { selectedTarget, formatRecordPage } = {}) => {
			const presentation = selectedTarget === undefined ? parent : rebindEvidenceToTargetPath(parent, selectedTarget);
			const viewParent = {
				...analysisViewParentOf(parent, presentation),
				...formatRecordPage === undefined ? {} : { formatRecordPage }
			};
			const project = (pageBytes) => {
				const projected = projection.project(viewParent, pageBytes);
				if (!projected.ok) return projected;
				const identity = validateAnalysisViewSubject(parent.subject, projected.value.artifact?.sha256);
				if (!identity.ok) return identity;
				return ok(createAnalysisViewEvidence(input, presentation, projected.value));
			};
			return input.view.kind === "evidence-json" && input.view.limit === undefined ? evidenceJsonPageWithin(budgetBytes, project) : project(budgetBytes);
		};
		evidenceJsonPageWithin = (budgetBytes, project) => {
			let pageBytes = budgetBytes;
			for (;;) {
				const page = project(pageBytes);
				if (!page.ok) return page;
				const excess = jsonValueByteLength(page.value) - budgetBytes;
				if (excess <= 0 || pageBytes === 1) return page;
				const { text } = page.value.normalized_result;
				const textBytes = jsonStringByteLength(text) - 2;
				pageBytes = Math.max(1, Math.min(pageBytes - 1, textBytes - excess));
			}
		};
		analysisViewParentOf = (parent, presentation = parent) => ({
			evidenceId: parent.evidence_id,
			operation: parent.operation,
			predicateType: parent.predicate_type,
			provider: parent.provider,
			analysisProfile: parent.analysis_profile,
			authority: parent.authority,
			environment: parent.environment,
			rawResult: parent.raw_result,
			normalizedResult: immutableJsonSnapshotMember(parent, "normalized_result") ?? parent.normalized_result,
			sealedResult: isImmutableJsonSnapshot(parent),
			subject: presentation.subject,
			limitations: parent.limitations,
			parameters: parent.parameters,
			artifact: viewArtifact(presentation),
			evidence: parent
		});
		summarizeOverBudgetEvidence = (evidence) => {
			const view = { kind: "summary" };
			const source = {
				kind: "retained-evidence",
				evidence_id: evidence.evidence_id
			};
			return projectResolvedAnalysisView({
				source,
				view
			}, prepareAnalysisViewProjection(view), evidence, viewBudgetBytes(undefined), { selectedTarget: evidenceSubjectTarget(evidence.subject) });
		};
		summarizeRetainedAnalysis = (evidence, retention) => projectRetainedAnalysis(evidence, retention, { kind: "summary" });
		executeRetainedSummaryOperation = async (service, operation, schema, rawInput, retention, options) => {
			const parsed = parseAnalysisInput(operation, rawInput, schema, options?.signal);
			if (!parsed.ok) return parsed;
			const { detail, view, ...providerInput } = parsed.value;
			if (detail === "summary") {
				const ready = requireAnalysisViewRetention(operation, retention);
				if (!ready.ok) return ready;
			}
			const executed = await service.execute(operation, providerInput, options);
			return !executed.ok || detail !== "summary" ? executed : projectRetainedAnalysis(executed.value, retention, view ?? { kind: "summary" });
		};
		projectRetainedAnalysis = (evidence, retention, view) => {
			const ready = requireAnalysisViewRetention(evidence.operation, retention);
			if (!ready.ok) return ready;
			const recorded = ready.value.recordEvidence(evidence);
			if (!recorded.ok) return recorded;
			const source = {
				kind: "retained-evidence",
				evidence_id: evidence.evidence_id
			};
			const retained = resolveEvidenceInput(source, ready.value.evidenceById);
			if (!retained.ok) return retained;
			const projected = projectResolvedAnalysisView({
				source,
				view
			}, prepareAnalysisViewProjection(view), retained.value, viewBudgetBytes(undefined), { selectedTarget: evidenceSubjectTarget(evidence.subject) });
			if (!projected.ok) projected.error.retainPartialObservation(source);
			return projected;
		};
		resolveAnalysisViewSource = ({ source, view }, lookup, projection) => {
			const selected = selectAnalysisViewSource(source, lookup, projection);
			if (!selected.ok || view.kind === "evidence-json") return selected;
			const parent = resolveSummaryParent(selected.value, isRetainedViewOperation, lookup);
			if (!parent.ok) parent.error.retainDiagnostics({ input_path: ["source"] });
			return parent;
		};
		selectAnalysisViewSource = (source, lookup, projection) => {
			if (source.kind === "retained-evidence") return resolveEvidenceInput(source, lookup);
			const admitted = projection.admitInlineEvidence(source.evidence);
			if (!admitted.ok) return admitted;
			return authenticateEvidence(source.evidence, ["source", "evidence"], { source });
		};
		authenticateEvidence = (value, path, input) => {
			const parsed = safeParseEvidence(value);
			if (parsed.ok) return parsed;
			const cause = parsed.error;
			if (isUnsupportedEvidenceFormat(cause)) return err(unsupportedEvidenceFormatError(cause));
			return err(analysisInputErrorFromIssues(INSPECT_ANALYSIS_VIEW_OPERATION, cause.issues.map((issue) => ({
				...issue,
				path: [...path, ...issue.path]
			})), input, { cause }));
		};
		createAnalysisViewEvidence = (input, parent, result) => {
			const subject = parent.subject.identity.kind === "unknown" ? unknownTarget("derived-from-linked-evidence") : evidenceSubjectInput(parent.subject);
			const nativeFunctionView = result.kind === "native" || result.kind === "summary" && result.parent_operation === "analyze_function" ? result : undefined;
			const nativeObservationView = result.kind === "native-observation" || result.kind === "native-context" || result.kind === "native-instruction-references" || result.kind === "summary" && isNativeObservationOperation(result.parent_operation);
			return createEvidence(subject, ANALYSIS_VIEW_PROVIDER, {
				predicateType: "rea.analysis-view",
				operation: INSPECT_ANALYSIS_VIEW_OPERATION,
				parameters: {
					parent_evidence_id: parent.evidence_id,
					view: input.view
				},
				result,
				rawResult: null,
				confidence: parent.confidence === "inferred" || result.kind === "environment-state" || result.kind === "environment-coverage" || (result.kind === "api-surface" || result.kind === "environment-manifest") && result.templated_groups > 0 ? "inferred" : "derived",
				authority: parent.authority,
				environment: parent.environment,
				limitations: result.limitations,
				...(nativeFunctionView !== undefined || nativeObservationView) && parent.relationship_coverage !== null ? { relationshipCoverage: parent.relationship_coverage } : {},
				locations: [
					...result.artifact != null && result.artifact.path.length > 0 ? [{
						kind: "artifact-path",
						path: result.artifact.path
					}] : [],
					...parent.operation === "procedure_pseudo_code" ? parent.locations.filter((location) => location.kind !== "artifact-path" || location.path !== result.artifact?.path) : [],
					...nativeFunctionView !== undefined && nativeFunctionView.procedure_address !== null && nativeFunctionView.procedure_address.length > 0 ? [{
						kind: "address",
						address: nativeFunctionView.procedure_address
					}] : []
				],
				evidenceLinks: [parent.evidence_id]
			}, { immutable: true });
		};
		viewArtifact = (evidence) => {
			const target = evidenceLocalTarget(evidence);
			const display = evidenceSubjectDisplay(evidence);
			return target === undefined || display === undefined ? null : {
				path: display.local_path,
				sha256: target.sha256
			};
		};
	})))();
}

export { inspectAnalysisViewValidated as a, summarizeRetainedAnalysis as c, WebNetworkApiSurfaceAccumulator as d, init_WebNetworkApiSurfaceAccumulator as f, inspectAnalysisView as i, init_AnalysisViewRetention as l, init_queuedInterrupts as m, executeRetainedSummaryOperation as n, projectRetainedAnalysis as o, dispatchQueuedInterrupts as p, init_AnalysisViewService as r, summarizeOverBudgetEvidence as s, AnalysisViewService_exports as t, requireAnalysisViewRetention as u };