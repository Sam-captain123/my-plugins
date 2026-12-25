import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { _ as init_analysisErrorCore, m as cancelledBy } from "./analysisErrorCore-b9O9_YS5.js";
import { c as err, i as init_budget, l as init_result, r as Budget, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { r as init_appendToMapList, t as appendToMapList } from "./appendToMapList-C1fxnYcs.js";
import { c as init_browserCompleteness, s as classifyBrowserCompleteness } from "./browserObservationSchemas-CUZk7goo.js";
import { f as init_browserDeadline, g as selectedCdpCommandTimeoutMs, p as noRuntimeOverrideSentence } from "./browserDeadline-CdWQtiaE.js";
import { n as init_webRuntime, t as WEB_RUNTIME_LIMITS } from "./webRuntime-CW_RXrll.js";
import { $t as init_CdpCommandRejection, Gn as init_CdpCaptureValues, Jn as recordValue, Qn as sourceResult, Qt as CdpCommandRejection, Un as cdpStringValue, Ut as init_CdpConnection, Zn as sourceExcluded, fn as init_CdpCommands, lc as ProviderStartupDeadline, ln as CdpMalformedReply, uc as init_ProviderDeadline } from "./createServer-CEVdzjRf.js";

// dist/browser/CdpCaptureCompleteness.js
var EVENT_SECTIONS, POLICY_REASONS, CdpCaptureCompleteness, emptyDropped;
function init_CdpCaptureCompleteness() {
	return (init_CdpCaptureCompleteness = __esmMin((() => {
		init_browserCompleteness();
		EVENT_SECTIONS = {
			scripts: "scripts",
			network_requests: "network_requests",
			console_events: "console_events",
			websocket_connections: "websocket_connections",
			websocket_frames: "websocket_frames",
			webmcp_tools: "webmcp_tools",
			timeline_events: "timeline"
		};
		POLICY_REASONS = new Set([
			"disallowed_origin",
			"unsupported_url",
			"unattributed_origin",
			"not_approved",
			"out_of_target_scope"
		]);
		CdpCaptureCompleteness = class {
			#initialAttachLimited;
			#policyFiltered = new Set();
			#attachLimited = new Set();
			#truncated = new Set();
			#unavailable = new Set();
			#excluded = new Map();
			#dropped = emptyDropped();
			constructor(initialAttachLimited = []) {
				this.#initialAttachLimited = [...initialAttachLimited];
				this.reset();
			}
			reset() {
				this.#policyFiltered.clear();
				this.#attachLimited.clear();
				this.#truncated.clear();
				this.#unavailable.clear();
				this.#excluded.clear();
				Object.assign(this.#dropped, emptyDropped());
				for (const section of this.#initialAttachLimited) this.#attachLimited.add(section);
			}
			exclude(section, reason, count = 1) {
				if (POLICY_REASONS.has(reason)) this.#policyFiltered.add(section);
				if (reason === "provider_unavailable" || reason === "unattributed_target" || reason === "invalid_protocol_value" || reason === "unknown_target_relationship") this.#unavailable.add(section);
				if (reason === "resource_budget_exhausted") this.#truncated.add(section);
				const key = `${section}\0${reason}`;
				const existing = this.#excluded.get(key);
				const combined = count === null || existing?.count === null ? null : (existing?.count ?? 0) + count;
				this.#excluded.set(key, {
					section,
					reason,
					count: combined
				});
			}
			attachLimited(section) {
				this.#attachLimited.add(section);
			}
			unavailable(section) {
				this.#unavailable.add(section);
				this.exclude(section, "provider_unavailable", null);
			}
			truncate(section) {
				this.#truncated.add(section);
			}
			drop(kind, count = 1) {
				this.#dropped[kind] += count;
				this.#truncated.add(EVENT_SECTIONS[kind]);
			}
			get droppedTotal() {
				return Object.values(this.#dropped).reduce((sum, count) => sum + count, 0);
			}
			snapshot() {
				return classifyBrowserCompleteness({
					policyFilteredSections: this.#policyFiltered,
					attachLimitedSections: this.#attachLimited,
					truncatedSections: this.#truncated,
					unavailableSections: this.#unavailable,
					excluded: [...this.#excluded.values()],
					droppedEvents: this.#dropped
				});
			}
		};
		emptyDropped = () => ({
			scripts: 0,
			network_requests: 0,
			console_events: 0,
			websocket_connections: 0,
			websocket_frames: 0,
			webmcp_tools: 0,
			timeline_events: 0
		});
	})))();
}

// dist/browser/CdpCaptureEventTypes.js
var CDP_CAPTURE_SCRIPT_METADATA_LIMITS;
function init_CdpCaptureEventTypes() {
	return (init_CdpCaptureEventTypes = __esmMin((() => {
		CDP_CAPTURE_SCRIPT_METADATA_LIMITS = {
			retainedBytes: 8 * 1024 * 1024,
			scripts: 5e4
		};
	})))();
}

// dist/browser/CdpOptionalCommand.js
var optionalCdpCommand;
function init_CdpOptionalCommand() {
	return (init_CdpOptionalCommand = __esmMin((() => {
		init_result();
		init_CdpCommands();
		init_CdpCommandRejection();
		init_CdpConnection();
		optionalCdpCommand = async (context, method, parameters, limitations) => {
			try {
				return ok(await context.connection.send(method, parameters, context.sessionId, context.signal));
			} catch (cause) {
				if (cause instanceof CdpMalformedReply) {
					const limitation = `${method} returned a malformed result; the section that reads it is incomplete.`;
					if (!limitations.includes(limitation)) limitations.push(limitation);
					return err({
						_tag: "CdpMalformedReply",
						reply: cause
					});
				}
				if (!(cause instanceof CdpCommandRejection) || cause.code !== -32601) throw cause;
				limitations.push(`${method} was unavailable from this browser target.`);
				return err({ _tag: "CdpCommandUnavailable" });
			}
		};
	})))();
}

// dist/browser/CdpScriptSourceBudget.js
var MIB, CDP_SCRIPT_SOURCE_BYTES_OMISSION_REASON, cdpScriptSourceDeadlineOmissionReason, CdpScriptSourceBudget;
function init_CdpScriptSourceBudget() {
	return (init_CdpScriptSourceBudget = __esmMin((() => {
		init_budget();
		init_browserDeadline();
		init_webRuntime();
		init_ProviderDeadline();
		MIB = 1024 * 1024;
		CDP_SCRIPT_SOURCE_BYTES_OMISSION_REASON = `script source was omitted because the aggregate ${String(WEB_RUNTIME_LIMITS.sourceBytes)}-byte (${String(WEB_RUNTIME_LIMITS.sourceBytes / MIB)} MiB) source budget was exhausted. ${noRuntimeOverrideSentence("That source budget stays fixed.", "command_timeout_ms")}`;
		cdpScriptSourceDeadlineOmissionReason = (timeoutMs) => `script source was omitted because the ${String(timeoutMs)} ms command_timeout_ms source collection deadline elapsed (deadlineExpired). This is not the caller observation window. ${noRuntimeOverrideSentence(`The ${String(WEB_RUNTIME_LIMITS.sourceBytes)}-byte source budget stays fixed.`, "command_timeout_ms")}`;
		CdpScriptSourceBudget = class {
			#deadline;
			commandTimeoutMs;
			#retained = new Budget(WEB_RUNTIME_LIMITS.sourceBytes);
			constructor(signal, commandTimeoutMs = selectedCdpCommandTimeoutMs(undefined)) {
				this.commandTimeoutMs = commandTimeoutMs;
				this.#deadline = new ProviderStartupDeadline(commandTimeoutMs, signal);
			}
			get signal() {
				return this.#deadline.signal;
			}
			get timedOut() {
				return this.#deadline.interruption === "timeout";
			}
			admit(text) {
				return this.#retained.tryCharge(Buffer.byteLength(text, "utf8"));
			}
			dispose() {
				this.#deadline.dispose();
			}
		};
	})))();
}

// dist/browser/CdpScriptSourceCapture.js
var capturePassiveCdpScriptSource;
function init_CdpScriptSourceCapture() {
	return (init_CdpScriptSourceCapture = __esmMin((() => {
		init_analysisErrorCore();
		init_CdpCaptureValues();
		init_CdpScriptSourceBudget();
		capturePassiveCdpScriptSource = async (input) => {
			const omitForBudget = () => {
				input.completeness.exclude("script_sources", "resource_budget_exhausted");
				return sourceExcluded(input.sourceBudget.timedOut ? cdpScriptSourceDeadlineOmissionReason(input.sourceBudget.commandTimeoutMs) : CDP_SCRIPT_SOURCE_BYTES_OMISSION_REASON);
			};
			const throwIfCancelled = () => {
				if (input.signal?.aborted === true) throw cancelledBy(input.operation, input.signal);
			};
			throwIfCancelled();
			if (input.sourceBudget.timedOut) return omitForBudget();
			try {
				const { scriptSource: text } = await input.connection.send("Debugger.getScriptSource", { scriptId: input.scriptId }, input.sessionId, input.sourceBudget.signal);
				throwIfCancelled();
				if (input.sourceBudget.timedOut || !input.sourceBudget.admit(text)) return omitForBudget();
				return sourceResult(text);
			} catch (cause) {
				throwIfCancelled();
				if (input.sourceBudget.timedOut) return omitForBudget();
				throw cause;
			}
		};
	})))();
}

// dist/browser/CdpFrameTargetCoverage.js
var descendantFrameTargets, recordCdpFrameTargetCoverage, observeCdpFrameTargetCoverage;
function init_CdpFrameTargetCoverage() {
	return (init_CdpFrameTargetCoverage = __esmMin((() => {
		init_CdpOptionalCommand();
		init_appendToMapList();
		init_CdpCaptureValues();
		descendantFrameTargets = (children, roots) => {
			const reachable = new Set(roots);
			const descendants = new Set();
			for (const parent of reachable) {
				for (const child of children.get(parent) ?? []) {
					descendants.add(child);
					reachable.add(child);
				}
			}
			return descendants;
		};
		recordCdpFrameTargetCoverage = (targets, selectedTargetId, frameIds, completeness, limitations, sections) => {
			const note = (text) => {
				if (!limitations.includes(text)) limitations.push(text);
			};
			if (targets === undefined) {
				for (const section of sections) completeness.attachLimited(section);
				note("The browser target inventory was unavailable; this page-session capture cannot establish whether separate child-frame targets were omitted.");
				return;
			}
			const children = new Map();
			const iframeIds = new Set();
			const otherPageIds = [];
			let unattributed = false;
			for (const value of targets) {
				const target = recordValue(value);
				const type = cdpStringValue(target?.type);
				if (target === undefined || type === undefined || type === "") {
					unattributed = true;
					continue;
				}
				const id = cdpStringValue(target.targetId);
				if (type === "page" && id && id !== selectedTargetId && !frameIds.has(id)) otherPageIds.push(id);
				if (type !== "iframe") continue;
				const parentTargetId = cdpStringValue(target.parentId);
				const parentFrameId = cdpStringValue(target.parentFrameId);
				const parents = [parentTargetId, parentFrameId].filter((parent) => parent !== undefined && parent !== "");
				if (id === undefined || id === "" || parents.length === 0) {
					unattributed = true;
					continue;
				}
				iframeIds.add(id);
				for (const parent of parents) appendToMapList(children, parent, id);
			}
			const omitted = descendantFrameTargets(children, [selectedTargetId, ...frameIds]);
			const foreign = descendantFrameTargets(children, otherPageIds);
			for (const id of iframeIds) if (!omitted.has(id) && !foreign.has(id)) unattributed = true;
			if (omitted.size === 0 && !unattributed) return;
			for (const section of sections) completeness.attachLimited(section);
			if (omitted.size > 0) note(`${String(omitted.size)} out-of-process child-frame target(s) belong to this page. This capture observes only the selected page session; those child documents and their dependent observations were not captured.`);
			if (unattributed) note("The browser target inventory contains an invalid target or an iframe whose page ownership could not be established; this page-session capture cannot establish whether its child-frame coverage is complete.");
		};
		observeCdpFrameTargetCoverage = async (context, targetId, frameIds, completeness, limitations, sections) => {
			const result = await optionalCdpCommand({
				connection: context.connection,
				sessionId: undefined,
				...context.signal === undefined ? {} : { signal: context.signal }
			}, "Target.getTargets", {}, limitations);
			recordCdpFrameTargetCoverage(result.ok ? result.value.targetInfos : undefined, targetId, frameIds, completeness, limitations, sections);
			return result;
		};
	})))();
}

// dist/browser/CdpWorkerTarget.js
var parseCdpWorkerTarget, workerTargetOwnership, observedWorkerTarget;
function init_CdpWorkerTarget() {
	return (init_CdpWorkerTarget = __esmMin((() => {
		init_result();
		init_CdpCaptureValues();
		parseCdpWorkerTarget = (input) => {
			const target = recordValue(input);
			const type = cdpStringValue(target?.type);
			if (target === undefined || type === undefined || type === "") return err({ _tag: "InvalidWorkerTarget" });
			if (!type.includes("worker")) return ok({ kind: "non_worker" });
			const targetId = cdpStringValue(target.targetId);
			const url = cdpStringValue(target.url);
			const openerTargetId = cdpStringValue(target.openerId);
			const parentFrameId = cdpStringValue(target.parentFrameId);
			if (targetId === undefined || targetId === "" || url === undefined || typeof target.attached !== "boolean" || target.openerId !== undefined && (openerTargetId === undefined || openerTargetId === "") || target.parentFrameId !== undefined && (parentFrameId === undefined || parentFrameId === "")) return err({ _tag: "InvalidWorkerTarget" });
			return ok({
				kind: "worker",
				targetId,
				type,
				url,
				attached: target.attached,
				openerTargetId: openerTargetId ?? null,
				parentFrameId: parentFrameId ?? null
			});
		};
		workerTargetOwnership = (relationships, selectedTargetId, frameIds) => {
			const { openerTargetId, parentFrameId } = relationships;
			if (openerTargetId === selectedTargetId || parentFrameId !== null && frameIds.has(parentFrameId)) return "selected";
			return openerTargetId === null && parentFrameId === null ? "unknown" : "foreign";
		};
		observedWorkerTarget = (entry, targetId, frameIds) => {
			const parsed = parseCdpWorkerTarget(entry);
			if (!parsed.ok) return "invalid_protocol_value";
			const target = parsed.value;
			if (target.kind === "non_worker") return undefined;
			const ownership = workerTargetOwnership(target, targetId, frameIds);
			if (ownership === "selected") return target;
			return ownership === "unknown" ? "unattributed_target" : "out_of_target_scope";
		};
	})))();
}

export { recordCdpFrameTargetCoverage as a, CdpScriptSourceBudget as c, optionalCdpCommand as d, CDP_CAPTURE_SCRIPT_METADATA_LIMITS as f, init_CdpCaptureCompleteness as h, observeCdpFrameTargetCoverage as i, init_CdpScriptSourceBudget as l, CdpCaptureCompleteness as m, observedWorkerTarget as n, capturePassiveCdpScriptSource as o, init_CdpCaptureEventTypes as p, init_CdpFrameTargetCoverage as r, init_CdpScriptSourceCapture as s, init_CdpWorkerTarget as t, init_CdpOptionalCommand as u };