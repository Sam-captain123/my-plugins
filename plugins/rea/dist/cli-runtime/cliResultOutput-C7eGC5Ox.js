import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCancelledError, AnalysisInputError, AnalysisResourceConstraintError, ProviderCleanupError, bufferedJsonParts, cancelledBy, containsUnpairedSurrogate, containsUnrepresentableMarkdown, delimitedOutputInputError, fixedAllowanceOptions, formatCliOutput, formatDelimitedOutputParts, hasUnpairedSurrogate, hostRangeErrorKind, init_analysisErrorCore, init_analysisErrorProjection, init_cliOutput, init_cliOutputFormatter, init_fixedAllowanceRemediation, init_hasUnpairedSurrogate, init_isRecord, init_jsonLines, init_jsonOutput, init_jsonSerialization, init_parseFailure, init_providerCleanupError, isJsonOmittedValue, isRecord, isTerminalOutput, jsonLineParts, jsonLinesErrorRecord, jsonLinesParts, jsonLinesRecords, jsonOutputParts, jsonTextForTokenCount, prepareDelimitedOutput, prepareJsonLines, projectAnalysisError, renderCliDocument, writeJsonOutput, writeOutputParts, writeOutputText } from "./cliOutput-BEhRRYpR.js";
import { constants } from "node:buffer";
import { estimateTokenCount, sliceByTokens } from "tokenx";
import { analysisErrorWithCleanupDependencies, appendToMapList, init_analysisErrorCleanup, init_appendToMapList } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { FAILURE_DELIVERY, init_agentResultBudget } from "./agentResultBudget-DlCmNyum.js";
import { open } from "node:fs/promises";
import { join } from "node:path";
import { encodeLines } from "@toon-format/toon";
import { AnalysisCleanupLease, AnalysisCleanupLeaseGroup, ArtifactResourceScope, OwnedFileHandle, init_AnalysisCleanupLease, init_ArtifactResourceScope, init_OwnedFileHandle, init_resources } from "./resources-CK9M-Lve.js";
import { init_cliResources, registerCliScopeCleanup } from "./cliResources-IvSQBAVL.js";
import { cliEvidencePublicationReceipt, init_cliEvidencePublication, retainCliPublicationOnError } from "./cliEvidencePublication-BovFdWYX.js";
import { analysisErrorProjectionSchema, init_analysisErrorProjectionSchema } from "./analysisErrorProjectionSchema-QYRfmixR.js";
import { CliOutcome, init_cliLogging } from "./cliLogging-BfdiLLuo.js";
import { PrivateRuntimeRoot, init_PrivateRuntimeRoot } from "./PrivateRuntimeRoot-Dm5ZoI5F.js";
import { CommandCancellationScope, init_commandCancellation } from "./commandCancellation-Xm_skNpR.js";

// dist/cli/tokenWindow.js
var sliceTextByTokenWindow, formatTokenWindow;
function init_tokenWindow() {
	return (init_tokenWindow = __esmMin((() => {
		sliceTextByTokenWindow = (text, offset, limit) => {
			const total = estimateTokenCount(text);
			const end = limit === undefined ? total : offset + limit;
			if (offset === 0 && end >= total) return {
				text,
				total,
				start: 0,
				end: total,
				truncated: false
			};
			const actualEnd = Math.min(end, total);
			const empty = offset >= actualEnd;
			return {
				text: empty ? "" : sliceByTokens(text, offset, actualEnd === total ? undefined : actualEnd),
				total,
				start: empty ? actualEnd : offset,
				end: actualEnd,
				truncated: true
			};
		};
		formatTokenWindow = (text, { tokenLimit, tokenOffset }) => {
			if (tokenLimit === undefined && tokenOffset === undefined) return {
				truncated: false,
				text
			};
			const window = sliceTextByTokenWindow(text, tokenOffset ?? 0, tokenLimit);
			if (!window.truncated) return {
				truncated: false,
				text: window.text
			};
			return {
				truncated: true,
				text: `${window.text}\n[truncated: showing tokens ${window.start}–${window.end} of ${window.total}]`,
				nextOffset: window.end < window.total ? window.end : undefined
			};
		};
	})))();
}

// dist/cli/outputEnvelope.js
var cliFailurePresentation, humanError, formatCliCallToAction, line, renderFailure;
function init_outputEnvelope() {
	return (init_outputEnvelope = __esmMin((() => {
		init_cliOutput();
		init_jsonLines();
		init_tokenWindow();
		cliFailurePresentation = (controls, human, format = controls.format) => ({
			format: format === "csv" || format === "tsv" ? "json" : format,
			human,
			fullOutput: controls.fullOutput,
			tokenCount: controls.tokenCount,
			tokenLimit: controls.tokenLimit,
			tokenOffset: controls.tokenOffset
		});
		humanError = ({ code, message }) => `${code === "UNKNOWN" || code === "COMMAND_NOT_FOUND" ? "Error" : `Error (${code})`}: ${message}`;
		formatCliCallToAction = ({ description, commands }) => {
			const width = Math.max(...commands.map(({ command }) => command.length));
			return [
				"",
				description,
				...commands.map(({ command, description: comment }) => `  ${command}${comment === undefined ? "" : `  ${"".padEnd(width - command.length)}# ${comment}`}`)
			].join("\n");
		};
		line = (text) => text.endsWith("\n") ? text : `${text}\n`;
		renderFailure = (failure, { command, duration }, cta, presentation, stdoutIsTerminal) => {
			const { format } = presentation;
			const encode = (value) => renderCliDocument(value, format, stdoutIsTerminal).replace(/\n$/u, "");
			const meta = {
				command,
				...cta === undefined ? {} : { cta },
				duration
			};
			const envelope = (error, nextOffset) => ({
				ok: false,
				error,
				meta: nextOffset === undefined ? meta : {
					...meta,
					nextOffset
				}
			});
			const bare = cta === undefined ? failure : {
				...failure,
				cta
			};
			const document = presentation.fullOutput ? envelope(failure) : bare;
			if (format === "jsonl") return renderCliDocument(jsonLinesErrorRecord(document), "jsonl", false);
			if (presentation.tokenCount) return line(String(estimateTokenCount(line(encode(document)))));
			if (presentation.human && !presentation.fullOutput && presentation.tokenLimit === undefined && presentation.tokenOffset === undefined) return line(humanError(failure)) + (cta === undefined ? "" : line(formatCliCallToAction(cta)));
			if (presentation.fullOutput) {
				const window = formatTokenWindow(encode(failure), presentation);
				return line(encode(window.truncated ? envelope(window.text, window.nextOffset) : document));
			}
			return line(formatTokenWindow(encode(bare), presentation).text);
		};
	})))();
}

// dist/cli/jsonLinesOutput.js
var writeCliJsonLines;
function init_jsonLinesOutput() {
	return (init_jsonLinesOutput = __esmMin((() => {
		init_analysisErrorCore();
		init_fixedAllowanceRemediation();
		init_analysisErrorProjection();
		init_jsonLines();
		init_jsonOutput();
		init_cliEvidencePublication();
		writeCliJsonLines = async (options, destination) => {
			const { source, selected, operationFailure } = options;
			const meta = {
				command: options.command,
				duration: options.duration,
				...options.cliControls === undefined ? {} : { cli_controls: { ...options.cliControls } }
			};
			const envelope = (data) => options.fullOutput ? {
				ok: true,
				data,
				meta
			} : data;
			const writeFailure = (error) => writeJsonOutput(jsonLinesErrorRecord(options.fullOutput ? {
				ok: false,
				error,
				meta
			} : error), destination, "jsonl");
			if (operationFailure !== undefined) {
				await writeFailure(operationFailure);
				return undefined;
			}
			const plan = prepareJsonLines(envelope(selected), {
				command: options.command,
				source: envelope(source),
				...options.filterOutput === undefined ? {} : { filter: options.filterOutput },
				...options.filterPaths === undefined ? {} : { filterPaths: options.filterPaths },
				fullOutput: options.fullOutput
			});
			if (!plan.ok) {
				const error = projectAnalysisError(retainCliPublicationOnError(plan.error));
				await writeFailure(error);
				return error;
			}
			if (!options.tokenCount) {
				await writeOutputParts(destination, jsonLinesParts(plan.value));
				return undefined;
			}
			let count = 0;
			for (const record of jsonLinesRecords(plan.value)) {
				const formatted = jsonTextForTokenCount(() => jsonLineParts(record));
				if (!formatted.ok) {
					const error = projectAnalysisError(retainCliPublicationOnError(new AnalysisResourceConstraintError(options.command, "memory", "A JSON Lines record exceeds the token estimator's runtime string limit.", {
						formatted_characters: formatted.error,
						max_string_characters: constants.MAX_STRING_LENGTH
					}, fixedAllowanceOptions("The JavaScript runtime single-string length limit", "output", {
						limit: constants.MAX_STRING_LENGTH,
						unit: "code_units",
						narrowing: "Remove --token-count to stream the records, or select smaller fields with --filter-output."
					}))));
					await writeFailure(error);
					return error;
				}
				count += estimateTokenCount(formatted.value);
			}
			await writeOutputText(destination, `${count}\n`);
			return undefined;
		};
	})))();
}

// dist/cli/toonOutput.js
function* toonParts(value) {
	for (const line of encodeLines(value)) {
		yield line;
		yield "\n";
	}
}
var retainStage, ToonOutputCleanupFailure, cancellationStatuses, toonOutputCancellationStatus, writeToonOutput;
function init_toonOutput() {
	return (init_toonOutput = __esmMin((() => {
		init_analysisErrorCore();
		init_PrivateRuntimeRoot();
		init_commandCancellation();
		init_jsonSerialization();
		init_OwnedFileHandle();
		init_providerCleanupError();
		init_resources();
		init_cliResources();
		init_cliOutputFormatter();
		init_jsonOutput();
		retainStage = registerCliScopeCleanup("toon-output", "TOON staging cleanup failed");
		ToonOutputCleanupFailure = class extends ProviderCleanupError {
			outputFailure;
			constructor(outputFailure, operation, resources, cleanupCause) {
				super("cli-toon-output", resources, { reason: cleanupCause instanceof Error ? cleanupCause.message : "Stage cleanup failed" }, {
					operation,
					cause: new AggregateError([...outputFailure === undefined ? [] : [outputFailure.cause], cleanupCause], "TOON output and cleanup failures")
				});
				this.outputFailure = outputFailure;
			}
		};
		cancellationStatuses = new WeakMap();
		toonOutputCancellationStatus = (cause) => {
			const failure = cause instanceof ToonOutputCleanupFailure ? cause.outputFailure?.cause : cause;
			return failure instanceof AnalysisCancelledError ? cancellationStatuses.get(failure) : undefined;
		};
		writeToonOutput = async (value, destination, beginOutput, operation) => {
			if (typeof value !== "object" || value === null) {
				const text = `${formatCliOutput(value, "toon")}\n`;
				beginOutput();
				await writeOutputText(destination, text);
				return;
			}
			const parts = bufferedJsonParts(toonParts(value));
			try {
				const buffered = [];
				let characters = 0;
				let next = parts.next();
				while (!next.done && characters + next.value.length <= 1024 * 1024) {
					buffered.push(next.value);
					characters += next.value.length;
					next = parts.next();
				}
				if (next.done) {
					beginOutput();
					await writeOutputParts(destination, buffered.length === 0 ? ["\n"] : buffered);
					return;
				}
				const firstStagedPart = next.value;
				const cancellation = new CommandCancellationScope();
				let retained = false;
				const cancelled = () => {
					const status = cancellation.exitStatus;
					if (status === undefined) return undefined;
					const failure = cancelledBy(operation, cancellation.signal);
					cancellationStatuses.set(failure, status);
					return failure;
				};
				const checkCancellation = () => {
					const failure = cancelled();
					if (failure !== undefined) throw failure;
				};
				try {
					const root = await PrivateRuntimeRoot.create({ prefix: "rea-toon-" });
					const directory = root.path;
					const path = join(directory, "output");
					const resources = new ArtifactResourceScope();
					let owner;
					const lease = new AnalysisCleanupLease(async () => {
						await owner?.close();
						owner = undefined;
						await root.close();
						cancellation.close();
					}, { get cleanupResources() {
						return owner === undefined ? [directory] : [path, directory];
					} });
					let failure;
					try {
						checkCancellation();
						owner = new OwnedFileHandle(await open(path, "wx+", 384));
						const file = owner.handle;
						const stage = async (part) => {
							checkCancellation();
							await file.writeFile(part);
							checkCancellation();
						};
						for (const part of buffered) await stage(part);
						await stage(firstStagedPart);
						for (const part of parts) await stage(part);
						checkCancellation();
						beginOutput();
						const chunks = file.createReadStream({
							start: 0,
							autoClose: false,
							encoding: "utf8"
						}).iterator({ destroyOnReturn: false });
						for await (const chunk of chunks) {
							checkCancellation();
							await writeOutputText(destination, chunk);
							checkCancellation();
						}
					} catch (cause) {
						failure = { cause };
					}
					const cleanup = await resources.release({
						kind: "lease",
						resource: directory,
						lease
					});
					const lateCancellation = cancelled();
					if (failure === undefined && lateCancellation !== undefined) failure = { cause: lateCancellation };
					if (cleanup.kind === "failed") {
						retainStage(resources);
						retained = true;
						const error = new ToonOutputCleanupFailure(failure, operation, lease.cleanupResources ?? [directory], cleanup.cause);
						new AnalysisCleanupLeaseGroup(error, [lease]);
						throw error;
					}
					if (failure !== undefined) throw failure.cause;
				} finally {
					cancellation.finish();
					if (!retained) cancellation.close();
				}
			} finally {
				parts.return(undefined);
			}
		};
	})))();
}

// dist/cli/cliResultOutput.js
var resultMeta, CLI_ISSUE_REPORT_URL, ISSUE_HINT_ERROR_CODES, shouldAppendIssueReportHint, isHumanTerminalFailurePresentation, renderHumanAnalysisError, hasPreservedFailureEvidence, resolveHumanFailureProjection, createCliResultOutput, tokenWindowMeta, fullFailureEnvelope, resolveDelimitedRows, delimitedMetadata, applyCliOutputFilter, expandImplicitArrayPath, projectObjectPaths, projectChildPaths, projectArraySlices, normalizeSliceIndex, normalizeJsonArrayValues;
function init_cliResultOutput() {
	return (init_cliResultOutput = __esmMin((() => {
		init_hasUnpairedSurrogate();
		init_analysisErrorProjectionSchema();
		init_agentResultBudget();
		init_isRecord();
		init_cliLogging();
		init_analysisErrorCore();
		init_jsonSerialization();
		init_parseFailure();
		init_fixedAllowanceRemediation();
		init_result();
		init_appendToMapList();
		init_tokenWindow();
		init_analysisErrorProjection();
		init_cliOutputFormatter();
		init_cliEvidencePublication();
		init_outputEnvelope();
		init_jsonLines();
		init_jsonLinesOutput();
		init_toonOutput();
		init_analysisErrorCleanup();
		init_jsonOutput();
		resultMeta = (metadata) => ({
			command: metadata.command,
			duration: metadata.duration,
			...metadata.cta === undefined ? {} : { cta: metadata.cta },
			...metadata.cliControls === undefined ? {} : { cli_controls: { ...metadata.cliControls } }
		});
		CLI_ISSUE_REPORT_URL = "https://github.com/morluto/rea/issues";
		ISSUE_HINT_ERROR_CODES = new Set([
			"unsupported_target",
			"target_unavailable",
			"execution_failure"
		]);
		shouldAppendIssueReportHint = (projection) => ISSUE_HINT_ERROR_CODES.has(projection.code) || projection.details?.reason === "file_format_rejected" || projection.details?.constraint === "file_format_rejected";
		isHumanTerminalFailurePresentation = (options, destination) => isTerminalOutput(destination) && !options.formatExplicit && !options.fullOutput && !options.tokenCount && !options.tokenWindow && options.filterOutput === undefined;
		renderHumanAnalysisError = (projection) => {
			const lines = [`Error (${projection.code}): ${projection.message}`];
			const action = projection.remediation.action.trim();
			if (action.length > 0 && action !== projection.message.trim()) lines.push(`Next step: ${action}`);
			if (shouldAppendIssueReportHint(projection)) lines.push(`If this refusal is unexpected, please report it at ${CLI_ISSUE_REPORT_URL}`);
			return `${lines.join("\n")}\n`;
		};
		hasPreservedFailureEvidence = (projection) => {
			if (projection.code === "cleanup_incomplete") return true;
			const details = projection.details;
			if (details === undefined) return false;
			if (details.partial_observation !== undefined || details.completed_observation !== undefined || details.argument_observations !== undefined || details.captured_output !== undefined || details["failure_delivery"] !== undefined || details.cleanup === "incomplete") return true;
			const diagnostics = details.diagnostics;
			if (isRecord(diagnostics) && (diagnostics.evidence_bundle !== undefined || diagnostics.evidence_bundle_error !== undefined)) return true;
			const secondary = details.secondary_failures;
			if (Array.isArray(secondary)) {
				for (const item of secondary) {
					const parsed = analysisErrorProjectionSchema.safeParse(item);
					if (parsed.success && hasPreservedFailureEvidence(parsed.data)) return true;
				}
			}
			return false;
		};
		resolveHumanFailureProjection = (outcome, options, destination) => {
			if (!isHumanTerminalFailurePresentation(options, destination) || outcome.failure?.kind !== "analysis") return undefined;
			const { projection } = outcome.failure;
			return hasPreservedFailureEvidence(projection) ? undefined : projection;
		};
		createCliResultOutput = (initialOptions, destination, finishRawOutput = () => writeOutputText(destination, "")) => {
			let options = initialOptions;
			if (!options.validation.ok) return undefined;
			let format = options.format;
			const pendingPresentations = new Set();
			const track = (presentation) => {
				pendingPresentations.add(presentation);
				return presentation.finally(() => {
					pendingPresentations.delete(presentation);
				});
			};
			let handled = false;
			let failed = false;
			let interrupted = false;
			let error;
			let completed;
			const writeOwnedOutput = async (send) => {
				handled = true;
				try {
					await send();
				} catch (cause) {
					failed = true;
					throw cause;
				}
				return true;
			};
			const presentationFailureDocument = (failure, metadata) => options.fullOutput ? {
				ok: false,
				error: failure,
				meta: {
					command: metadata.command,
					duration: metadata.duration
				}
			} : failure;
			const recoverFormattingFailure = async (cause) => {
				const formattingCause = cause instanceof ToonOutputCleanupFailure ? cause.outputFailure?.cause : cause;
				if (completed === undefined || handled || !(formattingCause instanceof Error)) return false;
				const stringCapacity = hostRangeErrorKind(formattingCause) === "host-capacity" && formattingCause.message === "Invalid string length";
				const systemCode = "code" in formattingCause ? formattingCause.code : undefined;
				const stagingCapacity = format === "toon" && (systemCode === "ENOSPC" || systemCode === "EDQUOT" || systemCode === "EFBIG") ? systemCode : undefined;
				if (!stringCapacity && stagingCapacity === undefined) return false;
				const { originalFailure } = completed;
				const refusal = retainCliPublicationOnError(new AnalysisResourceConstraintError(completed.metadata.command, stagingCapacity === undefined ? "memory" : "capacity", stagingCapacity === undefined ? `The ${format} result could not fit in a runtime string. The original result was not written.` : "The temporary storage could not stage the TOON result. The original result was not written.", {
					format,
					...stagingCapacity === undefined ? {
						formatted_characters: null,
						max_string_characters: constants.MAX_STRING_LENGTH
					} : { system_code: stagingCapacity },
					...originalFailure === undefined ? {} : { original_failure: originalFailure }
				}, {
					cause: formattingCause,
					...stagingCapacity === undefined ? fixedAllowanceOptions("The JavaScript runtime single-string length limit", "output", {
						limit: constants.MAX_STRING_LENGTH,
						unit: "code_units",
						narrowing: "Use --format json to stream the complete result, or narrow it with --filter-output; token limits are applied after formatting and cannot avoid this constraint."
					}) : {
						measuredExhaustion: true,
						...stagingCapacity === "EFBIG" ? { retryable: false } : {},
						remediationAction: "Free space in the system temporary directory, use --format json, or narrow the result with --filter-output."
					}
				}), completed.receipt);
				error = projectAnalysisError(cause instanceof ToonOutputCleanupFailure ? analysisErrorWithCleanupDependencies(refusal, cause, completed.metadata.command) : refusal);
				const document = presentationFailureDocument(error, completed.metadata);
				const recoveryFormat = format === "csv" || format === "tsv" ? "json" : format;
				const text = formatCliOutput(format === "jsonl" ? jsonLinesErrorRecord(document) : document, recoveryFormat);
				return writeOwnedOutput(() => writeOutputText(destination, `${text}\n`));
			};
			const write = async (input, metadata) => {
				completed = undefined;
				const outcome = input instanceof CliOutcome ? input : new CliOutcome(input);
				const { value } = outcome;
				const cliControls = options.fullOutput ? metadata.collectCliControls?.() : undefined;
				const selectedMetadata = cliControls === undefined ? metadata : {
					...metadata,
					cliControls
				};
				const filterPaths = options.filterPaths?.ok ? options.filterPaths.value : undefined;
				const operationFailure = metadata.failure ? value : format === "jsonl" || options.fullOutput || filterPaths !== undefined ? outcome.failurePayload : undefined;
				const ownsDocument = operationFailure !== undefined || filterPaths !== undefined && filterPaths.length > 0 || options.tokenWindow && !options.tokenCount || options.fullOutput && (options.tokenCount || selectedMetadata.cliControls !== undefined);
				const presentedMetadata = ownsDocument && selectedMetadata.cta !== undefined ? {
					...selectedMetadata,
					cta: undefined
				} : selectedMetadata;
				let renderedHumanFailure = false;
				try {
					const written = await writeResult(outcome, presentedMetadata, operationFailure, () => {
						renderedHumanFailure = true;
					});
					if (metadata.cta !== undefined && (!written || !ownsDocument && !renderedHumanFailure) && error === undefined && !options.fullOutput && !options.tokenCount) {
						handled = true;
						await writeOutputText(destination, `${formatCliCallToAction(metadata.cta)}\n`);
						return true;
					}
					return written;
				} catch (cause) {
					if (toonOutputCancellationStatus(cause) !== undefined) {
						interrupted = true;
						handled = true;
						failed = true;
						throw cause;
					}
					if (await recoverFormattingFailure(cause)) return true;
					if (handled) failed = true;
					throw cause;
				}
			};
			return {
				get isTerminal() {
					return isTerminalOutput(destination);
				},
				get handled() {
					return handled;
				},
				get failed() {
					return failed;
				},
				get error() {
					return error;
				},
				begin(nextOptions) {
					options = nextOptions;
					format = options.format;
					handled = false;
					failed = false;
					interrupted = false;
					error = undefined;
					completed = undefined;
				},
				async finish() {
					if (!interrupted && pendingPresentations.size > 0) await Promise.allSettled(pendingPresentations);
					if (!interrupted) await finishRawOutput();
				},
				write: (value, metadata) => track(write(value, metadata)),
				recoverFormattingFailure: (cause) => track(recoverFormattingFailure(cause))
			};
			async function writeResult(outcome, metadata, reportedFailure, onHumanFailure) {
				const { value, failure } = outcome;
				completed = {
					metadata,
					receipt: cliEvidencePublicationReceipt(),
					originalFailure: failure?.kind === "analysis" ? failure.identity : undefined
				};
				const humanFailure = resolveHumanFailureProjection(outcome, options, destination);
				if (humanFailure !== undefined) {
					onHumanFailure();
					return writeOwnedOutput(() => writeOutputText(destination, renderHumanAnalysisError(humanFailure)));
				}
				const filterPaths = options.filterPaths?.ok ? options.filterPaths.value : undefined;
				const reportSelection = reportedFailure !== undefined && filterPaths !== undefined && format !== "csv" && format !== "tsv" && format !== "jsonl" && failure?.kind === "completedReport" ? applyCliOutputFilter(value, filterPaths) : undefined;
				const failureReported = reportedFailure !== undefined && reportSelection?.ok !== false;
				const operationFailure = reportSelection?.ok === true ? reportSelection.value : reportedFailure;
				const envelopeFailed = options.fullOutput && failureReported;
				const ownsFilteredOutput = !failureReported && filterPaths !== undefined && filterPaths.length > 0;
				if ((format === "toon" || format === "yaml") && value == null && !options.fullOutput && !options.tokenCount && !options.tokenWindow && !ownsFilteredOutput) return false;
				if (!failureReported && metadata.renderOutput === false && format !== "jsonl" && !options.fullOutput && !options.tokenCount) return false;
				if (format === "csv" || format === "tsv") {
					const meta = resultMeta(metadata);
					if (failureReported) {
						error = failure?.kind === "analysis" ? failure.projection : projectAnalysisError(delimitedOutputInputError(["--format"], "CSV/TSV output was not produced because the command did not return a successful row collection.", metadata.command));
						return writeOwnedOutput(() => writeJsonOutput(options.fullOutput ? {
							ok: false,
							error: operationFailure,
							meta
						} : operationFailure, destination));
					}
					const selection = resolveDelimitedRows(value, filterPaths, metadata.command);
					const prepared = selection.ok ? prepareDelimitedOutput(selection.value.rows, format, {
						fields: options.columns ?? [],
						metadata: delimitedMetadata(selection.value, format, metadata)
					}) : selection;
					if (!prepared.ok) {
						error = projectAnalysisError(retainCliPublicationOnError(prepared.error));
						await writeOwnedOutput(() => writeJsonOutput(options.fullOutput ? {
							ok: false,
							error,
							meta
						} : error, destination));
					} else {
						await writeOwnedOutput(() => writeOutputParts(destination, formatDelimitedOutputParts(prepared.value)));
					}
					return true;
				}
				const selection = failureReported ? ok(operationFailure) : filterPaths === undefined ? ok(value) : applyCliOutputFilter(value, filterPaths);
				if (!selection.ok) {
					error = projectAnalysisError(retainCliPublicationOnError(new AnalysisInputError(metadata.command, {
						userMessage: selection.error,
						remediationAction: "Select array indices with slices, or request array properties in a separate --filter-output invocation."
					}, [{
						path: ["filter-output"],
						reason: "invalid_value",
						message: selection.error
					}])));
					const document = presentationFailureDocument(error, metadata);
					handled = true;
					await writeOutputText(destination, `${formatCliOutput(format === "jsonl" ? jsonLinesErrorRecord(document) : document, format)}\n`);
					return true;
				}
				const selected = selection.value;
				const refuseUnrepresentableText = async () => {
					error = projectAnalysisError(retainCliPublicationOnError(new AnalysisInputError(metadata.command, {
						userMessage: format === "md" ? "Markdown cannot preserve NUL or unpaired UTF-16 surrogates in rendered output." : "TOON cannot preserve unpaired UTF-16 surrogates in UTF-8 output.",
						remediationAction: "Use --format json or --format yaml to retain the exact code units.",
						...completed?.originalFailure === undefined ? {} : { diagnostics: { original_failure: completed.originalFailure } }
					}, [{
						path: ["--format"],
						reason: "invalid_value",
						message: "The selected format cannot preserve this value."
					}])));
					const document = presentationFailureDocument(error, metadata);
					return writeOwnedOutput(() => writeOutputText(destination, `${formatCliOutput(document, format)}\n`));
				};
				if (format === "md" && !options.tokenCount && containsUnrepresentableMarkdown(selected)) return refuseUnrepresentableText();
				if (format === "toon") {
					const usesRawString = typeof selected === "string" && !failureReported && (options.tokenCount ? !options.fullOutput : options.tokenWindow);
					if (!usesRawString && containsUnpairedSurrogate(selected)) return refuseUnrepresentableText();
				}
				const filtered = (format === "json" || format === "jsonl") && ownsFilteredOutput && Array.isArray(selected) ? normalizeJsonArrayValues(selected) : selected;
				const ownsSuccessfulTokenWindow = !failureReported && options.tokenWindow && !options.tokenCount && format !== "json" && format !== "jsonl";
				if (format === "jsonl") return writeOwnedOutput(async () => {
					error = await writeCliJsonLines({
						...options,
						source: value,
						selected: filtered,
						filterPaths,
						operationFailure: failureReported ? operationFailure : undefined,
						command: metadata.command,
						duration: metadata.duration,
						...metadata.cliControls === undefined ? {} : { cliControls: metadata.cliControls }
					}, destination);
				});
				const meta = resultMeta(metadata);
				const errorDocument = envelopeFailed ? fullFailureEnvelope(operationFailure, meta, format, options.tokenLimit, options.tokenOffset) : undefined;
				const document = options.fullOutput ? envelopeFailed ? errorDocument : filtered === undefined ? {
					ok: true,
					meta
				} : {
					ok: true,
					data: filtered,
					meta
				} : isJsonOmittedValue(filtered) ? {} : filtered;
				if (options.tokenCount) {
					const formatted = format === "json" ? jsonTextForTokenCount(() => jsonOutputParts(document, "json", isTerminalOutput(destination))) : ok(`${formatCliOutput(document, format)}\n`);
					if (formatted.ok) {
						const count = estimateTokenCount(formatted.value);
						return writeOwnedOutput(() => writeOutputText(destination, `${count}\n`));
					}
					error = projectAnalysisError(retainCliPublicationOnError(new AnalysisResourceConstraintError(metadata.command, "memory", "Token counting requires a formatted string larger than the runtime permits.", {
						formatted_characters: formatted.error,
						max_string_characters: constants.MAX_STRING_LENGTH
					}, fixedAllowanceOptions("The JavaScript runtime single-string length limit", "output", {
						limit: constants.MAX_STRING_LENGTH,
						unit: "code_units",
						narrowing: "Remove --token-count to stream the complete JSON result, or narrow it with --filter-output."
					}))));
				}
				if (ownsSuccessfulTokenWindow) {
					const formatted = formatCliOutput(format === "md" && !options.fullOutput ? document : filtered, format);
					const window = formatTokenWindow(formatted, options);
					if (!window.truncated && !options.fullOutput && formatted === "") return false;
					if (format === "toon" && hasUnpairedSurrogate(window.text)) return refuseUnrepresentableText();
					const outputDocument = options.fullOutput ? formatCliOutput({
						ok: true,
						data: window.truncated ? window.text : filtered,
						meta: window.truncated ? tokenWindowMeta(resultMeta(metadata), window.nextOffset) : meta
					}, format) : window.text;
					return writeOwnedOutput(() => writeOutputText(destination, outputDocument.endsWith("\n") ? outputDocument : `${outputDocument}\n`));
				}
				if (format === "toon") {
					await writeToonOutput(document, destination, () => {
						handled = true;
					}, metadata.command);
					return true;
				}
				const formattedText = format === "json" ? undefined : formatCliOutput(document, format);
				if (format === "md" && formattedText === "" && !options.fullOutput && !ownsFilteredOutput && operationFailure === undefined) return false;
				return writeOwnedOutput(() => formattedText !== undefined ? writeOutputText(destination, `${formattedText}\n`) : writeJsonOutput(error === undefined ? document : options.fullOutput ? {
					ok: false,
					error,
					meta
				} : error, destination, format));
			}
		};
		tokenWindowMeta = (meta, nextOffset) => ({
			...meta,
			...nextOffset === undefined ? {} : { nextOffset }
		});
		fullFailureEnvelope = (failure, meta, format, tokenLimit, tokenOffset) => {
			if (tokenLimit === undefined && tokenOffset === undefined) return {
				ok: false,
				error: failure,
				meta
			};
			const formatted = formatCliOutput(failure, format);
			const window = formatTokenWindow(formatted, {
				tokenOffset,
				tokenLimit
			});
			if (!window.truncated) return {
				ok: false,
				error: failure,
				meta
			};
			return {
				ok: false,
				error: window.text,
				meta: tokenWindowMeta(meta, window.nextOffset)
			};
		};
		resolveDelimitedRows = (source, paths, operation) => {
			const invalidSelection = () => err(delimitedOutputInputError(["--filter-output"], "--filter-output must select exactly one row-array path using object-field segments only.", operation));
			if (paths === undefined || paths.length !== 1) return invalidSelection();
			const path = [];
			for (const segment of paths[0] ?? []) {
				if (!("key" in segment)) return invalidSelection();
				path.push(segment.key);
			}
			if (path.length === 0) return invalidSelection();
			let current = source;
			const ancestors = [];
			for (const key of path) {
				if (typeof current !== "object" || current === null || Array.isArray(current) || !Object.hasOwn(current, key)) return invalidSelection();
				const owner = current;
				ancestors.push(owner);
				current = owner[key];
			}
			return Array.isArray(current) ? ok({
				rows: current,
				path,
				ancestors
			}) : invalidSelection();
		};
		delimitedMetadata = (selection, format, metadata) => {
			const ownerOf = (key) => selection.ancestors.findLast((owner) => Object.hasOwn(owner, key));
			const projectOwnFields = (keys) => Object.fromEntries(keys.flatMap((key) => {
				const owner = ownerOf(key);
				return owner === undefined ? [] : [[key, owner[key]]];
			}));
			const metadataValue = (key) => ownerOf(key)?.[key] ?? null;
			return {
				version: 1,
				format,
				command: metadata.command,
				duration: metadata.duration,
				selected_path: selection.path,
				coverage: metadataValue("coverage"),
				source_coverage: metadataValue("source_coverage"),
				source_complete: metadataValue("source_complete"),
				view: metadataValue("view"),
				limitations: metadataValue("limitations"),
				unknowns: metadataValue("unknowns"),
				provenance: projectOwnFields([
					"parent_evidence_id",
					"parent_operation",
					"parent_digest",
					"inventory_evidence_ids"
				]),
				pagination: projectOwnFields([
					"offset",
					"limit",
					"total",
					"next_offset",
					"truncated",
					"pagination"
				])
			};
		};
		applyCliOutputFilter = (value, paths) => {
			if (paths.length === 0) return ok(value);
			if (Array.isArray(value)) {
				if (paths.some((path) => path[0] !== undefined && !("key" in path[0]))) return projectArraySlices(value, paths.flatMap((path) => {
					const first = path[0];
					if (first === undefined || !("key" in first)) return [path];
					return expandImplicitArrayPath(value, path);
				}));
				const selected = [];
				for (const item of value) {
					const projection = applyCliOutputFilter(item, paths);
					if (!projection.ok) return projection;
					selected.push(projection.value);
				}
				return ok(selected);
			}
			if (paths.length === 1 && paths[0]?.length === 1 && paths[0][0] !== undefined && "key" in paths[0][0]) {
				const key = paths[0][0].key;
				if (typeof value !== "object" || value === null || !Object.hasOwn(value, key)) return ok(undefined);
				const selected = value[key];
				return ok(typeof selected !== "object" || selected === null ? selected : { [key]: selected });
			}
			return projectObjectPaths(value, paths);
		};
		expandImplicitArrayPath = (value, path) => {
			if (Array.isArray(value)) return value.flatMap((item, index) => expandImplicitArrayPath(item, path).map((tail) => [{
				start: index,
				end: index + 1
			}, ...tail]));
			const first = path[0];
			return typeof value === "object" && value !== null && first !== undefined && "key" in first && Object.hasOwn(value, first.key) ? [path] : [];
		};
		projectObjectPaths = (value, paths) => {
			if (typeof value !== "object" || value === null) return ok({});
			const byKey = new Map();
			for (const path of paths) {
				const [segment, ...tail] = path;
				if (segment === undefined || !("key" in segment)) continue;
				appendToMapList(byKey, segment.key, tail);
			}
			const result = new Map();
			for (const key of [...byKey.keys()].sort()) {
				const siblings = byKey.get(key);
				if (!Object.hasOwn(value, key)) continue;
				const child = value[key];
				if (child === undefined) continue;
				if (siblings.some((path) => path.length === 0)) {
					result.set(key, child);
					continue;
				}
				const projection = projectChildPaths(child, siblings);
				if (!projection.ok) return projection;
				if (projection.value !== undefined) result.set(key, projection.value);
			}
			return ok(Object.fromEntries(result));
		};
		projectChildPaths = (value, paths) => {
			if (typeof value !== "object" || value === null) return ok(undefined);
			return Array.isArray(value) && paths.some((path) => path[0] !== undefined && !("key" in path[0])) ? projectArraySlices(value, paths) : projectObjectPaths(value, paths);
		};
		projectArraySlices = (source, paths) => {
			const selected = new Map();
			let slice;
			for (const path of paths) {
				const [segment, ...tail] = path;
				if (segment === undefined) continue;
				if ("key" in segment) {
					if (!Object.hasOwn(source, segment.key)) continue;
					const index = Number(segment.key);
					if (!Number.isInteger(index) || index < 0 || index >= 0xffffffff || String(index) !== segment.key) return err(`The --filter-output selection mixes array slices with the non-index property ${JSON.stringify(segment.key)}. These selections cannot share an array result.`);
					appendToMapList(selected, index, tail);
					continue;
				}
				if ("index" in segment) {
					const { index } = segment;
					const position = index < 0 ? source.length + index : index;
					if (position >= 0 && position < source.length) appendToMapList(selected, position, tail);
					continue;
				}
				const start = normalizeSliceIndex(segment.start, source.length);
				const end = normalizeSliceIndex(segment.end, source.length);
				if (paths.length === 1) {
					slice = {
						start,
						end,
						siblings: [tail]
					};
					break;
				}
				for (let index = start; index < end; index += 1) appendToMapList(selected, index, tail);
			}
			const result = [];
			const indices = [...selected.keys()].sort((left, right) => left - right);
			const end = slice?.end ?? indices.length;
			for (let at = slice?.start ?? 0; at < end; at += 1) {
				const index = slice === undefined ? indices[at] : at;
				const siblings = slice?.siblings ?? selected.get(index);
				const item = source[index];
				if (siblings.some((path) => path.length === 0)) {
					result.push(item === undefined ? null : item);
					continue;
				}
				const projection = projectChildPaths(item, siblings);
				if (!projection.ok) return projection;
				result.push(projection.value ?? {});
			}
			return ok(result);
		};
		normalizeSliceIndex = (index, length) => {
			const integer = Number.isNaN(index) ? 0 : Math.trunc(index);
			return integer < 0 ? Math.max(length + integer, 0) : Math.min(integer, length);
		};
		normalizeJsonArrayValues = (source) => {
			let result;
			for (let index = 0; index < source.length; index += 1) {
				const value = source[index];
				const normalized = isJsonOmittedValue(value) ? null : Array.isArray(value) ? normalizeJsonArrayValues(value) : value;
				if (normalized !== value) {
					result ??= source.slice();
					result[index] = normalized;
				}
			}
			return result ?? source;
		};
	})))();
}

export { cliFailurePresentation, createCliResultOutput, formatTokenWindow, init_cliResultOutput, init_outputEnvelope, init_tokenWindow, init_toonOutput, renderFailure, toonOutputCancellationStatus };