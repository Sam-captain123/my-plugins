import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisError, AnalysisInputError, analysisInputErrorFromIssues, init_analysisErrorBase, init_analysisErrorCore, init_inputIssueProjection, init_localPath, localPathStringSchema } from "./cliOutput-BEhRRYpR.js";
import { z } from "zod";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_resources } from "./resources-CK9M-Lve.js";
import { CLI_COMMANDS, init_cliCommandNames } from "./cliCommandNames-DTMX8z0L.js";
import { init_commandRegistry, registerCliCommand } from "./commandRegistry-BSJSbCM5.js";
import { init_cliLogging, logCliResult } from "./cliLogging-BfdiLLuo.js";
import { init_commandCancellation, withCommandCancellation } from "./commandCancellation-Xm_skNpR.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { admitArtifactFamilyMembers, clusterArtifactFamilies, init_artifactFamilyClustering, init_artifactFamilyClusteringLimits, selectedArtifactFamilyBudgets } from "./artifactExtractionSummarySchemas-CE4JzwkE.js";
import { init_evidenceValidation, readEvidence } from "./evidenceValidation-CLDEAv3k.js";
import { ARTIFACT_COMPARISON_PROVIDER, init_comparisonEvidenceIdentity } from "./comparisonEvidenceIdentity-BCyhpGYT.js";
import { init_cliJsonInput, parseCliJsonInput } from "./cliJsonInput-CtEB-bZF.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-BHYrUJ3h.js";
import { init_analysisEvidenceDelivery, publishCliAnalysisEvidence } from "./analysisEvidenceDelivery-B501E6yU.js";
import { bundleComparisonInputSchema, init_bundleComparison } from "./bundleComparison-DDiZp5gD.js";
import { callerAnalysisParameters, init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { init_JsonFiles, readJsonFile } from "./JsonFiles-Yw_Hh_k3.js";
import { SESSION_TOOL_CONTRACTS, artifactFamilyClusteringInputSchema, init_artifactFamilyClusteringContracts, init_sessionToolContracts } from "./sessionToolContracts-DjgCDOP2.js";
import { collectArtifactInventorySourceEvidence, init_ArtifactInventorySources, resolveArtifactInventoryEvidence } from "./ArtifactInventorySources-bBRizLoF.js";
import { compareEvidenceBundlesCommand, exportEvidenceBundleCommand, importEvidenceBundleCommand, init_EvidenceBundleCommands } from "./EvidenceBundleCommands-DMYlf9qM.js";

// dist/application/artifacts/ArtifactFamilyClusteringEvidence.js
var resolveArtifactFamilyClusteringEvidence, resolveArtifactFamilyClusteringSources, artifactFamilyClusteringExecution;
function init_ArtifactFamilyClusteringEvidence() {
	return (init_ArtifactFamilyClusteringEvidence = __esmMin((() => {
		init_AnalysisInput();
		init_artifactFamilyClusteringContracts();
		init_artifactFamilyClustering();
		init_artifactFamilyClusteringLimits();
		init_comparisonEvidenceIdentity();
		init_targetIdentity();
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_evidence();
		init_result();
		init_ArtifactInventorySources();
		resolveArtifactFamilyClusteringEvidence = async (input, lookup, memberIndex) => {
			const path = [
				"members",
				memberIndex,
				"evidence"
			];
			const resolved = await resolveArtifactInventoryEvidence(input, lookup, {
				operation: "cluster_artifacts",
				path
			});
			if (!resolved.ok) return resolved;
			const evidence = resolved.value;
			if (evidence.operation !== "inspect_artifact" && evidence.operation !== "inventory_artifact") return err(new AnalysisInputError("cluster_artifacts", undefined, [{
				path,
				reason: "invalid_value",
				message: "Clustering requires artifact inventory Evidence or its summary."
			}]).retainDiagnostics({ input_path: path }));
			return resolved;
		};
		resolveArtifactFamilyClusteringSources = async (input, lookup, signal) => {
			const request = parseAnalysisInput("cluster_artifacts", input, artifactFamilyClusteringInputSchema, signal);
			if (!request.ok) return request;
			const budgets = selectedArtifactFamilyBudgets(request.value);
			try {
				admitArtifactFamilyMembers(request.value.members.length, budgets);
				const members = [];
				for (const [index, member] of request.value.members.entries()) {
					const resolved = await resolveArtifactFamilyClusteringEvidence(member.evidence, lookup, index);
					if (!resolved.ok) return resolved;
					members.push({
						label: member.label,
						evidence: resolved.value
					});
				}
				const selected = callerAnalysisParameters(input)(request.value);
				const parameters = {};
				for (const key of [
					"shared_member_minimum",
					"offset",
					"limit",
					"max_members",
					"max_index_nodes",
					"max_working_bytes"
				]) {
					const value = selected[key];
					if (value !== undefined) parameters[key] = value;
				}
				return ok({
					members,
					sourceEvidence: collectArtifactInventorySourceEvidence(members.map((member) => member.evidence), lookup),
					options: {
						budgets,
						offset: request.value.offset,
						limit: request.value.limit,
						...request.value.shared_member_minimum === undefined ? {} : { sharedMemberMinimum: request.value.shared_member_minimum }
					},
					parameters
				});
			} catch (cause) {
				if (cause instanceof AnalysisError) return err(cause);
				throw cause;
			}
		};
		artifactFamilyClusteringExecution = (sources) => {
			try {
				const result = clusterArtifactFamilies(sources.members, sources.options);
				const roster = sources.members.map(({ label, evidence }) => ({
					label,
					evidence_id: evidence.evidence_id
				}));
				return ok({
					evidence: createEvidence(unknownTarget("derived-from-linked-evidence"), ARTIFACT_COMPARISON_PROVIDER, {
						predicateType: "rea.artifact-family-clustering",
						operation: "cluster_artifacts",
						parameters: {
							...sources.parameters,
							members: roster
						},
						result,
						confidence: "derived",
						authority: "analyst-inference",
						limitations: result.limitations,
						evidenceLinks: roster.map((member) => member.evidence_id)
					}),
					sources: sources.sourceEvidence,
					unknown: undefined
				});
			} catch (cause) {
				if (cause instanceof AnalysisError) return err(cause);
				throw cause;
			}
		};
	})))();
}

// dist/application/artifacts/ArtifactFamilyClusteringCommand.js
var clusterArtifactEvidenceCommand;
function init_ArtifactFamilyClusteringCommand() {
	return (init_ArtifactFamilyClusteringCommand = __esmMin((() => {
		init_analysisErrorBase();
		init_evidenceValidation();
		init_result();
		init_artifactFamilyClusteringLimits();
		init_JsonFiles();
		init_ArtifactFamilyClusteringEvidence();
		clusterArtifactEvidenceCommand = async (input) => {
			try {
				admitArtifactFamilyMembers(input.memberPaths.length, selectedArtifactFamilyBudgets(input.budgets));
				const members = [];
				for (const [index, path] of input.memberPaths.entries()) {
					const document = await readJsonFile(path, input.signal, input.resources, "cluster_artifacts");
					if (!document.ok) return document;
					const evidence = readEvidence(document.value);
					if (!evidence.ok) return err(evidence.error.retainDiagnostics({
						input_path: [
							"members",
							index,
							"evidence"
						],
						member_path: path
					}));
					members.push({
						label: path,
						evidence: evidence.value
					});
				}
				const sources = await resolveArtifactFamilyClusteringSources({
					members,
					...input.budgets,
					...input.sharedMemberMinimum === undefined ? {} : { shared_member_minimum: input.sharedMemberMinimum },
					...input.offset === undefined ? {} : { offset: input.offset },
					...input.limit === undefined ? {} : { limit: input.limit }
				}, undefined, input.signal);
				return sources.ok ? artifactFamilyClusteringExecution(sources.value) : sources;
			} catch (cause) {
				if (cause instanceof AnalysisError) return err(cause);
				throw cause;
			}
		};
	})))();
}

// dist/cli/evidenceCommands.js
var evidenceCommands_exports = /* @__PURE__ */ __exportAll({ registerEvidenceCommands: () => registerEvidenceCommands });
var registerEvidenceCommands;
function init_evidenceCommands() {
	return (init_evidenceCommands = __esmMin((() => {
		init_resources();
		init_finishAnalysisCommand();
		init_comparisonEvidenceIdentity();
		init_commandCancellation();
		init_cliJsonInput();
		init_inputIssueProjection();
		init_bundleComparison();
		init_commandRegistry();
		init_EvidenceBundleCommands();
		init_ArtifactFamilyClusteringCommand();
		init_sessionToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_analysisEvidenceDelivery();
		init_result();
		init_cliLogging();
		init_cliCommandNames();
		init_localPath();
		registerEvidenceCommands = (cli, logger) => {
			registerCliCommand(cli, CLI_COMMANDS.evidenceImport, {
				description: "Validate a standalone Evidence bundle and count records and Unknown revisions; does not retain them in an MCP session",
				args: z.object({ path: localPathStringSchema.describe("Evidence bundle JSON path") }),
				run: ({ args }) => withCommandCancellation((signal) => logCliResult(logger, "evidence-import", "Analysis failed", () => importEvidenceBundleCommand(args.path, signal)))
			});
			registerCliCommand(cli, CLI_COMMANDS.evidenceExport, {
				description: "Validate and atomically export canonical Evidence JSON",
				args: z.object({
					source: localPathStringSchema.describe("Existing evidence bundle JSON path"),
					output: localPathStringSchema.describe("Canonical output JSON path")
				}),
				options: z.object({ overwrite: z.boolean().default(false).describe("Replace output file") }),
				run: ({ args, options }) => withCommandCancellation((signal) => logCliResult(logger, "evidence-export", "Analysis failed", () => exportEvidenceBundleCommand(args.source, args.output, options.overwrite, signal)))
			}, { operations: [{
				name: "export_evidence_bundle",
				flags: { overwrite: "--overwrite" }
			}] });
			registerContractCommand(cli, logger, contractNamed(SESSION_TOOL_CONTRACTS, "cluster_artifacts"), {
				description: "Cluster artifact inventory Evidence files and retain complete results",
				handlerFields: ["members"],
				evidenceDelivery: true,
				cliOptions: { member: z.array(localPathStringSchema).min(2).describe("Evidence JSON file; repeat for each member") }
			}, async (input, { signal, operation, cliOptions, delivery }) => {
				const resources = new ArtifactResourceScope();
				let sourceEvidence = [];
				const clustered = await finishAnalysisCommand(async () => {
					const execution = await clusterArtifactEvidenceCommand({
						memberPaths: cliOptions.member,
						...input.shared_member_minimum === undefined ? {} : { sharedMemberMinimum: input.shared_member_minimum },
						...input.offset === undefined ? {} : { offset: input.offset },
						...input.limit === undefined ? {} : { limit: input.limit },
						budgets: {
							...input.max_members === undefined ? {} : { max_members: input.max_members },
							...input.max_index_nodes === undefined ? {} : { max_index_nodes: input.max_index_nodes },
							...input.max_working_bytes === undefined ? {} : { max_working_bytes: input.max_working_bytes }
						},
						signal,
						resources
					});
					if (!execution.ok) return execution;
					sourceEvidence = execution.value.sources;
					return ok(execution.value.evidence);
				}, resources, ARTIFACT_COMPARISON_PROVIDER.id, operation, signal);
				return publishCliAnalysisEvidence(clustered, {
					operation,
					signal,
					detail: delivery?.detail,
					evidenceOutput: delivery?.evidenceOutput,
					sourceEvidence
				});
			});
			registerCliCommand(cli, CLI_COMMANDS.compare, {
				description: "Compare two canonical Evidence bundles by record identity; use compare-artifacts for artifact inventory contents",
				args: z.object({
					left: localPathStringSchema.describe("Left Evidence bundle JSON path"),
					right: localPathStringSchema.describe("Right Evidence bundle JSON path")
				}),
				options: z.object({ record_pairs: z.string().optional().describe("Inline JSON array or local JSON file of left_evidence_id/right_evidence_id pairs") }),
				run: ({ args, options }) => withCommandCancellation((signal) => logCliResult(logger, "compare", "Analysis failed", async () => {
					const decoded = options.record_pairs === undefined ? {
						ok: true,
						value: []
					} : await parseCliJsonInput(options.record_pairs, "compare_bundles", signal);
					if (!decoded.ok) return decoded;
					const input = { record_pairs: decoded.value };
					const selected = bundleComparisonInputSchema.pick({ record_pairs: true }).safeParse(input);
					if (!selected.success) return err(analysisInputErrorFromIssues("compare_bundles", selected.error.issues, input));
					return compareEvidenceBundlesCommand({
						leftPath: args.left,
						rightPath: args.right,
						recordPairs: selected.data.record_pairs,
						signal
					});
				}))
			}, { operations: [{
				name: "compare_bundles",
				flags: { record_pairs: "--record-pairs" }
			}] });
		};
	})))();
}

export { evidenceCommands_exports, init_evidenceCommands };