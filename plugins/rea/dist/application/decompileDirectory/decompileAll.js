import { reportedSystemCode } from "../../kernel/reportedSystemCode.js";
import { ExportPublishedCleanupFailure, } from "./exportResources.js";
import { join } from "node:path";
import { z } from "zod";
import { ArtifactReaderFailure } from "../../resources/index.js";
import { DECOMPILE_DIRECTORY_INDEX_NAME, DECOMPILE_DIRECTORY_INLINE_FAILURE_LIMIT, DECOMPILE_DIRECTORY_INLINE_FAILURE_BYTES, decompileDirectoryManifestSchema, } from "../../contracts/decompileDirectory.js";
import { jsonValueByteLength } from "../../domain/jsonValueByteLength.js";
import { digestSchema } from "../../domain/digests.js";
import { UPCOMING_DECOMPILES_WINDOW, } from "../../ports/AnalysisProvider.js";
import { AnalysisCancelledError, AnalysisCapabilityUnavailableError, AnalysisOutputError, AnalysisTimeoutError, isAborted, cancelledBy, } from "../../domain/analysisErrorCore.js";
import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { analysisErrorWithCleanupDependencies } from "../../domain/analysisErrorCleanup.js";
import { projectAnalysisError } from "../../domain/analysisErrorProjection.js";
import { functionBodyEntryAgrees } from "../../domain/native/functionBody.js";
import { procedureInfoSchema } from "../../domain/native/procedureInfo.js";
import { decompileExportInventoryFact } from "../../domain/native/nativeOperationFacts.js";
import { executeFact } from "../AnalysisOperationFacts.js";
import { addressCoordinate } from "../../domain/native/addressCoordinate.js";
import { err, ok } from "../../domain/result.js";
import { inlineLinkedSessionLimitations } from "../binary/SessionLimitationContext.js";
import { classifyOutputPath, DecompileExport, exportOutputFailure, } from "./exportTree.js";
import { bodyRecord, encodeFunctionFile, } from "./functionFile.js";
import { selectProcedures, validateDecompileBounds, } from "./selection.js";
const DWARF_LAYOUT_UNAVAILABLE = "Debug compilation-unit layout is unavailable. Files are named by canonical address.";
const BODY_UNAVAILABLE = "procedure_info is unavailable, so function body ranges are unknown.";
const TARGET_DIGEST_UNAVAILABLE = "Target SHA-256 was not observed, so this export cannot be resumed.";
const PROFILE_UNAVAILABLE = "The provider did not commit an analysis profile, so this export cannot be resumed.";
const DUPLICATE_ADDRESSES = "Duplicate procedure addresses were coalesced to the first matching inventory row.";
export const FUNCTION_WAIT_REPORT_INTERVAL_MS = 5_000;
export const OUTPUT_IO_STREAK_LIMIT = 5;
const unaddressedRows = (count) => `${count.toString()} inventory row(s) had no address and were not exported.`;
const unknownBodyRecords = (unknown) => `${unknown.count.toString()} exported function record(s) report an unavailable body${unknown.sharedReason === undefined
    ? ` for differing reasons; see each record's body.reason in ${DECOMPILE_DIRECTORY_INDEX_NAME}.`
    : `: ${unknown.sharedReason}`}`;
const withInlineSessionLimitations = (session) => ({
    ...(session.resourceScope === undefined
        ? {}
        : { resourceScope: session.resourceScope }),
    execute: async (operation, parameters, options) => {
        const executed = await session.execute(operation, parameters, options);
        return executed.ok
            ? ok(inlineLinkedSessionLimitations(executed.value))
            : executed;
    },
    ...(session.recordItemLimitations === undefined
        ? {}
        : {
            recordItemLimitations: (operation, execution) => session.recordItemLimitations?.(operation, execution),
        }),
});
export const decompileAll = async (sessionAnalysis, input, signal, progress) => {
    const analysis = withInlineSessionLimitations(sessionAnalysis);
    const bounds = validateDecompileBounds(input);
    if (!bounds.ok)
        return bounds;
    const placement = await classifyOutputPath(input.output_directory, input.resume);
    if (!placement.ok)
        return placement;
    if (isAborted(signal))
        return err(cancelledBy("decompile_all", signal));
    const loaded = await loadProcedures(analysis, input, signal);
    if (!loaded.ok)
        return loaded;
    if (isAborted(signal))
        return err(cancelledBy("decompile_all", signal));
    const selection = selectProcedures(loaded.value.procedures, input, bounds.value);
    const inventoryLimitations = loaded.value.limitations;
    const opened = await DecompileExport.open({
        placement: placement.value,
        identity: loaded.value.identity,
        resourceScope: analysis.resourceScope,
    });
    if (!opened.ok)
        return opened;
    const session = opened.value;
    const state = {
        attempted: 0,
        written: 0,
        failed: 0,
        external: 0,
        skipped: 0,
        failures: [],
        inlineFailureBytes: 2,
        recentFailures: [],
        readAhead: undefined,
        outputIoStreak: 0,
    };
    let published;
    let indexed;
    let limitations = [];
    let closed;
    try {
        published = await publishSelected({
            analysis,
            session,
            procedures: attemptOrder(session, selection.procedures),
            identity: loaded.value.identity,
            signal,
            progress,
            limit: input.limit,
            retryFailed: input.retry_failed,
            resume: input.resume,
            state,
        });
        limitations = exportLimitations(input.layout, loaded.value.identity, selection.collapsedDuplicates, session.unknownBodies(), loaded.value.unaddressed);
        indexed = await session.writeIndex({
            layoutStatus: layoutStatus(input.layout),
            limitations,
            latestRun: {
                resume: input.resume,
                selected: selection.procedures.length,
                excluded: selection.excluded,
                selection: {
                    name: input.name ?? null,
                    namespace: input.namespace ?? null,
                    address_start: input.address_start ?? null,
                    address_end: input.address_end ?? null,
                    limit: input.limit ?? null,
                },
                inventoryLimitations,
            },
        });
    }
    finally {
        closed = await session.close();
    }
    const callerStoppedPublish = !published.ok &&
        published.error instanceof AnalysisCancelledError &&
        !published.error.cleanupIncomplete &&
        isAborted(signal);
    const failures = [
        ...(!published.ok && !callerStoppedPublish ? [published.error] : []),
        ...(indexed.ok ? [] : [indexed.error]),
        ...(closed.ok ? [] : [closed.error]),
    ];
    const primary = failures[0];
    const publishedIndex = indexed.ok
        ? join(session.root, DECOMPILE_DIRECTORY_INDEX_NAME)
        : indexed.error.cause instanceof ExportPublishedCleanupFailure
            ? indexed.error.cause.publishedPath
            : undefined;
    const publishedOutput = publishedIndex === undefined
        ? undefined
        : { output_directory: session.root, index_path: publishedIndex };
    if (primary !== undefined) {
        if (isAborted(signal) &&
            !(primary instanceof AnalysisCancelledError &&
                primary.cause === signal?.reason))
            primary.retainSecondaryFailure(cancelledBy("decompile_all", signal));
        const failure = composeFailures(primary, failures.slice(1));
        if (publishedOutput !== undefined)
            failure.retainPrimaryDiagnostics({ published_output: publishedOutput });
        return err(failure);
    }
    if (isAborted(signal)) {
        const failure = cancelledBy("decompile_all", signal);
        if (publishedOutput !== undefined)
            failure.retainPrimaryDiagnostics({ published_output: publishedOutput });
        return err(failure);
    }
    const manifest = decompileDirectoryManifestSchema.safeParse(manifestOf({
        root: session.root,
        input,
        identity: loaded.value.identity,
        selected: selection.procedures.length,
        excluded: selection.excluded,
        state,
        limitations,
        inventoryLimitations,
    }));
    return manifest.success
        ? ok(manifest.data)
        : err(new AnalysisOutputError("decompile_all", "decompile manifest could not be built"));
};
const attemptOrder = (session, procedures) => {
    const failedBefore = (procedure) => session.record(procedure.address)?.status === "failed";
    return [
        ...procedures.filter((procedure) => !failedBefore(procedure)),
        ...procedures.filter(failedBefore),
    ];
};
const loadProcedures = async (analysis, input, signal) => {
    const options = executionOptions(signal);
    const enrich = !input.resume &&
        input.limit === undefined &&
        input.name === undefined &&
        input.namespace === undefined &&
        input.address_start === undefined &&
        input.address_end === undefined;
    const inventory = await executeFact(analysis, decompileExportInventoryFact, {}, enrich ? { ...options, includeExportBodyMetadata: true } : options);
    if (!inventory.ok)
        return inventory;
    const identity = identityFrom(inventory.value.execution, input.layout);
    if (!identity.ok)
        return identity;
    const addressed = inventory.value.fact.filter((row) => row.address.length > 0);
    return ok({
        procedures: addressed.map((row) => ({
            address: row.address,
            name: row.value.length === 0 ? null : row.value,
            ...(row.export_body_metadata !== undefined &&
                row.procedure !== undefined &&
                functionBodyEntryAgrees(row.export_body_metadata.body, row.address)
                ? {
                    exportBodyMetadata: {
                        ...row.export_body_metadata,
                        external: row.procedure.external,
                    },
                }
                : {}),
        })),
        identity: identity.value,
        unaddressed: inventory.value.fact.length - addressed.length,
        limitations: inventory.value.execution.limitations,
    });
};
const identityFrom = (execution, layout) => {
    const sha = execution.subject?.sha256 ?? null;
    if (sha !== null && !digestSchema.safeParse(sha).success)
        return err(new AnalysisOutputError("list_procedures", "provider returned a target digest that is not a SHA-256"));
    const profile = execution.analysisProfile?.digest ?? null;
    if (profile !== null && !digestSchema.safeParse(profile).success)
        return err(new AnalysisOutputError("list_procedures", "provider returned an analysis profile digest that is not a SHA-256"));
    const provider = execution.provider;
    if (provider.id.length === 0 || provider.name.length === 0)
        return err(new AnalysisOutputError("list_procedures", "provider identity is incomplete"));
    if (provider.version !== null && provider.version.length === 0)
        return err(new AnalysisOutputError("list_procedures", "provider identity is incomplete"));
    return ok({
        targetSha256: sha,
        provider: {
            id: provider.id,
            name: provider.name,
            version: provider.version,
        },
        analysisProfileDigest: profile,
        layout,
    });
};
export const COMMIT_GROUP_SIZE = 8;
export const COMMIT_GROUP_MAX_OPEN_MS = 1_000;
const publishSelected = async (input) => {
    const group = [];
    try {
        return await publishGroups(input, group);
    }
    catch (cause) {
        const committed = await commitGroup(input, group);
        if (committed.ok)
            throw cause;
        return err(cause instanceof AnalysisError
            ? composeFailures(committed.error, [cause])
            : committed.error.retainDiagnostics({
                later_unexpected_throw: cause instanceof Error
                    ? `${cause.name}: ${cause.message}`
                    : String(cause),
            }));
    }
};
const publishGroups = async (input, group) => {
    let bodySupport = "unknown";
    let admitted = 0;
    let committedAt = performance.now();
    let preparedUntil = 0;
    const decided = new Map();
    const stop = (error) => {
        group.push({ kind: "stopped", error });
        return commitGroup(input, group);
    };
    for (const [index, procedure] of input.procedures.entries()) {
        if (isAborted(input.signal))
            return stop(cancelledBy("decompile_all", input.signal));
        const decision = decided.get(index) ??
            (await decideProcedure(input.session, procedure.address, input.signal));
        decided.delete(index);
        if (decision.kind === "error")
            return stop(decision.error);
        if (isAborted(input.signal))
            return stop(cancelledBy("decompile_all", input.signal));
        if (decision.kind === "skip") {
            const written = input.session.lastWritten(procedure.address);
            group.push({
                kind: "verified",
                reappend: written !== undefined &&
                    input.session.record(procedure.address) !== written
                    ? written
                    : undefined,
            });
        }
        else if (decision.kind === "external") {
            group.push({ kind: "retained_external" });
        }
        else {
            if (input.limit !== undefined && admitted >= input.limit)
                continue;
            if (decision.existing === "write" && index >= preparedUntil) {
                const window = await decompileReadAhead(input, index, admitted, decided);
                preparedUntil = window.until;
                input.state.readAhead =
                    window.procedures.length > 1 ? window.procedures : undefined;
            }
            admitted += 1;
            const attempt = await attemptOne(input, procedure, decision.existing, bodySupport, (record) => group.push({ kind: "superseded", record }), (operation, pending) => reportingProviderWait(input, procedure, index, operation, pending));
            bodySupport = attempt.bodySupport;
            group.push({ kind: "attempt", procedure, attempt });
            if (attempt.outcome.kind === "stopped")
                return commitGroup(input, group);
        }
        if (group.length >= COMMIT_GROUP_SIZE ||
            performance.now() - committedAt >= COMMIT_GROUP_MAX_OPEN_MS) {
            const committed = await commitGroup(input, group);
            committedAt = performance.now();
            if (!committed.ok)
                return committed;
        }
    }
    return commitGroup(input, group);
};
const commitGroup = async (input, group) => {
    const records = [];
    const stops = [];
    for (const pending of group.splice(0)) {
        if (stops.length === 0) {
            const stopped = await settle(input, pending, records);
            if (stopped !== undefined)
                stops.push(stopped);
        }
        else
            await abandon(input, pending, stops);
    }
    const appended = await input.session.append(records);
    const failures = appended.ok ? stops : [appended.error, ...stops];
    const [primary, ...later] = failures;
    return primary === undefined
        ? ok(undefined)
        : err(composeFailures(primary, later));
};
const abandon = async (input, pending, stops) => {
    if (pending.kind === "stopped")
        stops.push(pending.error);
    if (pending.kind !== "attempt")
        return;
    const { outcome } = pending.attempt;
    if (outcome.kind === "file")
        await input.session.discardStaged(await outcome.staged);
    else if (outcome.kind === "stopped")
        stops.push(outcome.error);
};
const composeFailures = (primary, later) => {
    let failure = primary;
    for (const next of later) {
        primary.retainSecondaryFailure(next);
        if (next.cleanupIncomplete)
            failure = analysisErrorWithCleanupDependencies(failure, next, "decompile_all");
    }
    return failure;
};
const settle = async (input, pending, records) => {
    const { state } = input;
    if (pending.kind === "stopped")
        return pending.error;
    if (pending.kind === "retained_external") {
        state.skipped += 1;
        return undefined;
    }
    if (pending.kind === "superseded") {
        records.push(pending.record);
        return undefined;
    }
    if (pending.kind === "verified") {
        state.skipped += 1;
        state.outputIoStreak = 0;
        if (pending.reappend !== undefined)
            records.push(pending.reappend);
        return undefined;
    }
    const { procedure, attempt } = pending;
    const { outcome } = attempt;
    state.attempted += 1;
    if (outcome.kind === "stopped")
        return outcome.error;
    if (outcome.kind === "external") {
        state.external += 1;
        records.push(outcome.record);
        return undefined;
    }
    let failureCode;
    if (outcome.kind === "failed") {
        recordFailure(state, procedure, outcome.reason, outcome.pseudocodeAbsence);
        records.push(outcome.record);
        failureCode = outcome.reason.code;
    }
    else {
        const committed = await input.session.commitFunctionFile(outcome.relativePath, outcome.bytes, await outcome.staged, input.resume ? outcome.legacyDigest : undefined);
        if (committed.status === "error")
            return committed.error;
        if (committed.status === "conflict" || committed.status === "io") {
            const reason = committed.status === "conflict"
                ? {
                    code: "output_exists",
                    message: "The function file already exists and does not match this export.",
                }
                : {
                    code: "output_io",
                    message: "The function file could not be written.",
                };
            recordFailure(state, procedure, reason);
            records.push(failureRecord(procedure, outcome.body, reason, {
                relativePath: outcome.relativePath,
                limitations: outcome.caveats,
                providerSource: outcome.providerSource,
                ...(outcome.pseudocodeRepresentation === undefined
                    ? {}
                    : { pseudocodeRepresentation: outcome.pseudocodeRepresentation }),
            }));
            failureCode = reason.code;
        }
        else {
            records.push({
                address: procedure.address,
                name: procedure.name,
                status: "written",
                relative_path: outcome.relativePath,
                sha256: committed.sha256,
                provider_source: committed.status === "matched"
                    ? { status: "unknown", reason: "existing_file_origin_unknown" }
                    : outcome.providerSource,
                ...(committed.status === "matched" && committed.format === "legacy"
                    ? {}
                    : pseudocodeRepresentationFields(outcome.pseudocodeRepresentation)),
                body: bodyRecord(outcome.body),
                ...(outcome.caveats.length === 0
                    ? {}
                    : { limitations: [...outcome.caveats] }),
            });
            state.written += committed.status === "written" ? 1 : 0;
            state.skipped += committed.status === "matched" ? 1 : 0;
        }
    }
    state.outputIoStreak =
        failureCode === "output_io" ? state.outputIoStreak + 1 : 0;
    return state.outputIoStreak >= OUTPUT_IO_STREAK_LIMIT
        ? outputStoppedAccepting(state)
        : undefined;
};
const decideProcedure = async (session, address, signal) => {
    const existing = await existingFile(session, address, signal);
    if (typeof existing === "object")
        return { kind: "error", error: existing.error };
    if (existing === "skip")
        return { kind: "skip" };
    if (existing === "write" && session.record(address)?.status === "external")
        return { kind: "external" };
    return { kind: "attempt", existing };
};
const decompileReadAhead = async (input, from, admitted, decided) => {
    const attemptsLeft = input.limit === undefined
        ? Number.POSITIVE_INFINITY
        : input.limit - admitted;
    const procedures = [input.procedures[from].address];
    let attempts = 1;
    let index = from + 1;
    for (; index < input.procedures.length; index++) {
        if (procedures.length >= UPCOMING_DECOMPILES_WINDOW ||
            attempts >= attemptsLeft)
            break;
        if (isAborted(input.signal))
            break;
        const address = input.procedures[index].address;
        let decision = decided.get(index);
        if (decision === undefined) {
            decision = await decideProcedure(input.session, address, input.signal);
            decided.set(index, decision);
        }
        if (decision.kind === "error")
            break;
        if (decision.kind !== "attempt")
            continue;
        attempts += 1;
        if (decision.existing === "write")
            procedures.push(address);
    }
    return { procedures, until: index };
};
const takeReadAhead = (state, address) => {
    const window = state.readAhead;
    state.readAhead = undefined;
    const from = window?.indexOf(address) ?? -1;
    const carried = from < 0 ? [] : window.slice(from);
    return carried.length > 1 ? carried : undefined;
};
const WAITING_FOR = {
    procedure_info: "read the body of",
    procedure_pseudo_code: "decompile",
};
const reportingProviderWait = async (input, procedure, index, operation, pending) => {
    const { progress } = input;
    if (progress === undefined)
        return pending;
    const startedAt = performance.now();
    const subject = procedure.name === null
        ? procedure.address
        : `${procedure.name} at ${procedure.address}`;
    const timer = setInterval(() => {
        if (isAborted(input.signal))
            return;
        const elapsedSeconds = Math.floor((performance.now() - startedAt) / 1000);
        void Promise.resolve()
            .then(() => progress.report({
            phase: "decompile_all",
            completed: index,
            total: input.procedures.length,
            message: `Waiting for the provider to ${WAITING_FOR[operation]} ${subject} (${String(elapsedSeconds)}s elapsed); function ${String(index + 1)} of ${String(input.procedures.length)} selected.`,
        }))
            .catch(() => undefined);
    }, FUNCTION_WAIT_REPORT_INTERVAL_MS);
    try {
        return await pending;
    }
    finally {
        clearInterval(timer);
    }
};
const attemptOne = async (input, procedure, existing, bodySupport, retainSuperseded, providerWait) => {
    if (existing === "write")
        return observeOne({
            ...input,
            procedure,
            bodySupport,
            retainSuperseded,
            providerWait,
        });
    const reason = existing === "conflict"
        ? {
            code: "output_exists",
            message: "The function file already exists and does not match this export.",
        }
        : {
            code: "output_io",
            message: "The existing function file could not be read.",
        };
    const retained = retainedObservation(input.session, procedure.address);
    return {
        outcome: {
            kind: "failed",
            reason,
            record: failureRecord(procedure, retained.body, reason, {
                relativePath: input.session.pathFor(procedure.address),
                ...retained.options,
            }),
        },
        bodySupport,
    };
};
const observeOne = async (input) => {
    const metadata = input.procedure.exportBodyMetadata;
    if (metadata !== undefined)
        input.analysis.recordItemLimitations?.("procedure_info", {
            provider: input.identity.provider,
            limitations: metadata.limitations,
        });
    const body = metadata === undefined
        ? await readBody(input.analysis, input.procedure.address, input.identity, input.signal, input.bodySupport, input.providerWait)
        : {
            kind: "body",
            fact: metadata.body,
            support: input.bodySupport,
            limitations: metadata.limitations,
            ...(metadata.external ? { external: true } : {}),
        };
    if (body.kind === "error")
        return {
            outcome: { kind: "stopped", error: body.error },
            bodySupport: input.bodySupport,
        };
    let superseded = false;
    const attempt = (outcome) => ({
        outcome,
        bodySupport: body.support,
    });
    const failed = (reason, options, pseudocodeAbsence) => attempt({
        kind: "failed",
        reason,
        record: failureRecord(input.procedure, body.fact, reason, options),
        pseudocodeAbsence,
    });
    const infoCaveats = body.kind === "body" ? (body.limitations ?? []) : [];
    if (body.kind === "body" && body.external === true)
        return attempt({
            kind: "external",
            record: externalRecord(input.procedure, body.fact, infoCaveats),
        });
    const readAhead = takeReadAhead(input.state, input.procedure.address);
    let decompiled = await input.providerWait("procedure_pseudo_code", input.analysis.execute("procedure_pseudo_code", { procedure: input.procedure.address }, {
        ...executionOptions(input.signal),
        ...(readAhead === undefined ? {} : { upcomingDecompiles: readAhead }),
    }));
    if (!decompiled.ok && decompiled.error.cleanupIncomplete)
        return attempt({ kind: "stopped", error: decompiled.error });
    if (!isAborted(input.signal) &&
        decompiled.ok &&
        input.retryFailed === "independent_fresh" &&
        decompiled.value.result === null &&
        decompiled.value.pseudocodeAbsence?.kind === "provider-failure" &&
        observationMismatch(input.identity, decompiled.value) === undefined) {
        const original = decompiled.value;
        input.analysis.recordItemLimitations?.("procedure_pseudo_code", original);
        const originalSource = original.sourceDescriptor === undefined
            ? { status: "unknown", reason: "source_not_available" }
            : { status: "reported", source: original.sourceDescriptor };
        input.retainSuperseded(failureRecord(input.procedure, body.fact, pseudocodeFailure(null), {
            limitations: [...new Set([...infoCaveats, ...original.limitations])],
            providerSource: originalSource,
            pseudocodeAbsence: original.pseudocodeAbsence,
            ...(original.pseudocodeRepresentation === undefined
                ? {}
                : { pseudocodeRepresentation: original.pseudocodeRepresentation }),
        }));
        superseded = true;
        if (isAborted(input.signal))
            return attempt({
                kind: "stopped",
                error: cancelledBy("decompile_all", input.signal),
            });
        decompiled = await input.providerWait("procedure_pseudo_code", input.analysis.execute("procedure_pseudo_code", { procedure: input.procedure.address, analysis: "independent_fresh" }, executionOptions(input.signal)));
        if (!decompiled.ok && decompiled.error.cleanupIncomplete)
            return attempt({ kind: "stopped", error: decompiled.error });
    }
    if (!decompiled.ok) {
        if (decompiled.error instanceof AnalysisCancelledError)
            return attempt({ kind: "stopped", error: decompiled.error });
        return failed(failureReason(decompiled.error), {
            limitations: infoCaveats,
        });
    }
    const mismatch = observationMismatch(input.identity, decompiled.value);
    if (mismatch !== undefined)
        return failed(mismatch, { limitations: infoCaveats });
    input.analysis.recordItemLimitations?.("procedure_pseudo_code", decompiled.value);
    const caveats = [
        ...new Set([
            ...infoCaveats,
            ...decompiled.value.limitations,
            ...(input.retryFailed === "independent_fresh" &&
                !superseded &&
                decompiled.value.result === null &&
                decompiled.value.pseudocodeAbsence?.kind !== "provider-failure"
                ? [
                    "Independent retry was not attempted because the provider did not report a function failure for this observation.",
                ]
                : []),
        ]),
    ];
    const observationSource = decompiled.value.sourceDescriptor === undefined
        ? { status: "unknown", reason: "source_not_available" }
        : { status: "reported", source: decompiled.value.sourceDescriptor };
    const pseudocode = decompiled.value.result;
    if (typeof pseudocode !== "string" || pseudocode.length === 0) {
        const reason = input.retryFailed === undefined &&
            pseudocode === null &&
            decompiled.value.pseudocodeAbsence?.kind === "provider-failure"
            ? {
                code: "no_pseudocode",
                message: "The provider reported a function decompilation failure. If it supports independent decompilation, resume this export with retry_failed: independent_fresh. The retry may use different analysis context.",
            }
            : pseudocodeFailure(pseudocode);
        return failed(reason, {
            limitations: caveats,
            providerSource: observationSource,
            ...(decompiled.value.pseudocodeAbsence === undefined
                ? {}
                : { pseudocodeAbsence: decompiled.value.pseudocodeAbsence }),
            ...(decompiled.value.pseudocodeRepresentation === undefined
                ? {}
                : {
                    pseudocodeRepresentation: decompiled.value.pseudocodeRepresentation,
                }),
        }, decompiled.value.pseudocodeAbsence);
    }
    if (isAborted(input.signal))
        return attempt({
            kind: "stopped",
            error: cancelledBy("decompile_all", input.signal),
        });
    const file = encodeFunctionFile({
        procedure: input.procedure,
        body: body.fact,
        identity: input.identity,
        providerSource: observationSource,
        pseudocodeRepresentation: decompiled.value.pseudocodeRepresentation,
        limitations: caveats,
        pseudocode,
    });
    return attempt({
        kind: "file",
        relativePath: input.session.pathFor(input.procedure.address),
        ...file,
        staged: input.session.stageFunctionFile(file.bytes),
        body: body.fact,
        caveats,
        providerSource: observationSource,
        pseudocodeRepresentation: decompiled.value.pseudocodeRepresentation,
    });
};
const readBody = async (analysis, address, identity, signal, support, providerWait) => {
    if (support === "unavailable")
        return {
            kind: "unavailable",
            fact: unavailableBody(BODY_UNAVAILABLE),
            support,
        };
    const observed = await providerWait("procedure_info", analysis.execute("procedure_info", { procedure: address }, executionOptions(signal)));
    if (!observed.ok) {
        if (observed.error.cleanupIncomplete ||
            observed.error instanceof AnalysisCancelledError)
            return { kind: "error", error: observed.error };
        if (observed.error instanceof AnalysisCapabilityUnavailableError)
            return {
                kind: "unavailable",
                fact: unavailableBody(BODY_UNAVAILABLE),
                support: "unavailable",
            };
        return {
            kind: "body",
            fact: unavailableBody(failureReason(observed.error).message),
            support,
        };
    }
    const mismatch = observationMismatch(identity, observed.value);
    if (mismatch !== undefined)
        return {
            kind: "body",
            fact: unavailableBody(`procedure_info: ${mismatch.message}`),
            support,
        };
    const parsed = procedureInfoSchema.safeParse(observed.value.result);
    if (parsed.success && !sameAddress(parsed.data.entrypoint, address))
        return {
            kind: "body",
            fact: unavailableBody("procedure_info described a different entry point than this function."),
            support,
        };
    analysis.recordItemLimitations?.("procedure_info", observed.value);
    if (!parsed.success)
        return {
            kind: "body",
            fact: unavailableBody("procedure_info returned an invalid body."),
            support,
            limitations: observed.value.limitations,
        };
    const external = parsed.data.classification?.external === true
        ? { external: true }
        : {};
    if (!parsed.data.body.available)
        return {
            kind: "body",
            fact: unavailableBody(parsed.data.body.reason),
            support,
            limitations: observed.value.limitations,
            ...external,
        };
    return {
        kind: "body",
        fact: {
            available: true,
            ranges: parsed.data.body.ranges,
            non_contiguous: parsed.data.body.non_contiguous,
        },
        support,
        limitations: observed.value.limitations,
        ...external,
    };
};
const existingFile = async (session, address, signal) => {
    const record = session.lastWritten(address);
    if (record === undefined ||
        record.sha256 === undefined ||
        record.relative_path === undefined)
        return "write";
    const digest = await session
        .hashFile(record.relative_path, signal)
        .catch((cause) => cause);
    if (digest instanceof ArtifactReaderFailure && digest.cleanup !== undefined)
        return {
            error: exportOutputFailure("decompile file verification cleanup failed", digest),
        };
    if (typeof digest === "string")
        return digest === record.sha256 ? "skip" : "conflict";
    return reportedSystemCode(digest) === "ENOENT" ? "write" : "io";
};
const PROFILE_CHANGED = {
    code: "profile_changed",
    message: "The decompiler observation does not match this export's provider or analysis profile.",
};
const TARGET_CHANGED = {
    code: "target_changed",
    message: "The decompiler observation names a different target than this export.",
};
const observationMismatch = (identity, execution) => {
    const provider = execution.provider;
    if (provider.id !== identity.provider.id ||
        provider.name !== identity.provider.name ||
        provider.version !== identity.provider.version)
        return PROFILE_CHANGED;
    if ((execution.analysisProfile?.digest ?? null) !==
        identity.analysisProfileDigest)
        return PROFILE_CHANGED;
    const target = execution.subject?.sha256;
    return target === undefined || target === identity.targetSha256
        ? undefined
        : TARGET_CHANGED;
};
const sameAddress = (left, right) => {
    const a = addressCoordinate(left);
    const b = addressCoordinate(right);
    return a === null || b === null
        ? left === right
        : a.space === b.space && a.offset === b.offset;
};
const failureReason = (error) => {
    if (error instanceof AnalysisTimeoutError)
        return { code: "deadline", message: "The decompiler deadline elapsed." };
    const projected = projectAnalysisError(error);
    const message = projected.message.replace(/\s+/gu, " ").trim().slice(0, 300);
    return {
        code: projected.code.slice(0, 80),
        message: message.length === 0 ? projected.code : message,
    };
};
const outputStoppedAccepting = (state) => new AnalysisOutputError("decompile_all", "output directory stopped accepting function files", {
    userMessage: `Stopped after ${OUTPUT_IO_STREAK_LIMIT.toString()} function files in a row could not be written or read, for example because the disk is full or permissions changed. Files already written are kept and recorded in ${DECOMPILE_DIRECTORY_INDEX_NAME}. Fix the output directory, then resume.`,
    remediationAction: "Free space or restore write access in the output directory, then rerun with resume.",
    diagnostics: {
        attempted: state.attempted,
        written: state.written,
        failed: state.failed,
        external: state.external,
        skipped: state.skipped,
        consecutive_output_io: state.outputIoStreak,
        last_failures: state.recentFailures.map((failure) => ({ ...failure })),
        last_failures_omitted: Math.min(state.failed, OUTPUT_IO_STREAK_LIMIT) -
            state.recentFailures.length,
    },
});
const recordFailure = (state, procedure, reason, pseudocodeAbsence) => {
    state.failed += 1;
    const failure = {
        address: procedure.address,
        name: procedure.name,
        code: reason.code,
        message: reason.message,
        ...(pseudocodeAbsence === undefined
            ? {}
            : { pseudocode_absence: pseudocodeAbsence }),
    };
    if (state.failures.length < DECOMPILE_DIRECTORY_INLINE_FAILURE_LIMIT) {
        const comma = state.failures.length === 0 ? 0 : 1;
        const fitted = fitInlineFailure(failure, DECOMPILE_DIRECTORY_INLINE_FAILURE_BYTES -
            state.inlineFailureBytes -
            comma);
        if (fitted !== undefined) {
            state.failures.push(fitted.row);
            state.inlineFailureBytes += comma + fitted.bytes;
        }
    }
    const recent = fitInlineFailure(failure, DECOMPILE_DIRECTORY_INLINE_FAILURE_BYTES - 2);
    if (recent === undefined)
        state.recentFailures.length = 0;
    else
        state.recentFailures.push(recent.row);
    while (state.recentFailures.length > OUTPUT_IO_STREAK_LIMIT ||
        jsonValueByteLength(state.recentFailures, DECOMPILE_DIRECTORY_INLINE_FAILURE_BYTES) > DECOMPILE_DIRECTORY_INLINE_FAILURE_BYTES)
        state.recentFailures.shift();
};
const fitInlineFailure = (failure, budget) => {
    const bytes = jsonValueByteLength(failure, budget);
    if (bytes <= budget)
        return { row: failure, bytes };
    const { name: _name, ...withoutName } = failure;
    const compactBytes = jsonValueByteLength(withoutName, budget);
    if (compactBytes <= budget)
        return { row: withoutName, bytes: compactBytes };
    const { pseudocode_absence: _absence, ...minimal } = withoutName;
    const minimalBytes = jsonValueByteLength(minimal, budget);
    return minimalBytes <= budget
        ? { row: minimal, bytes: minimalBytes }
        : undefined;
};
const pseudocodeRepresentationFields = (representation) => ({
    ...(representation?.language === undefined
        ? {}
        : { pseudocode_language: representation.language }),
    ...(representation?.representation === undefined
        ? {}
        : { pseudocode_representation: representation.representation }),
});
const failureRecord = (procedure, body, reason, options = {}) => ({
    address: procedure.address,
    name: procedure.name,
    status: "failed",
    body: bodyRecord(body),
    failure: reason,
    ...(options.providerSource === undefined
        ? {}
        : { provider_source: options.providerSource }),
    ...pseudocodeRepresentationFields(options.pseudocodeRepresentation),
    ...(options.pseudocodeAbsence === undefined
        ? {}
        : { pseudocode_absence: options.pseudocodeAbsence }),
    ...(options.relativePath === undefined
        ? {}
        : { relative_path: options.relativePath }),
    ...(options.limitations === undefined || options.limitations.length === 0
        ? {}
        : { limitations: [...options.limitations] }),
});
const pseudocodeFailure = (pseudocode) => {
    if (pseudocode === null)
        return {
            code: "no_pseudocode",
            message: "The provider returned null pseudocode for this function.",
        };
    return typeof pseudocode === "string"
        ? {
            code: "empty_pseudocode",
            message: "The provider returned no pseudocode.",
        }
        : {
            code: "invalid_pseudocode",
            message: "The provider returned pseudocode that is not text.",
        };
};
const externalRecord = (procedure, body, limitations) => ({
    address: procedure.address,
    name: procedure.name,
    status: "external",
    body: bodyRecord(body),
    ...(limitations.length === 0 ? {} : { limitations: [...limitations] }),
});
const unavailableBody = (reason) => ({
    available: false,
    reason: reason.length === 0 ? "unavailable" : reason,
});
const retainedObservation = (session, address) => {
    const record = session.record(address);
    return {
        body: record?.body ?? unavailableBody("not rewritten"),
        options: record?.limitations === undefined
            ? {}
            : { limitations: record.limitations },
    };
};
const exportLimitations = (layout, identity, collapsedDuplicates, unknownBodies, unaddressed) => [
    ...(layout === "dwarf" ? [DWARF_LAYOUT_UNAVAILABLE] : []),
    ...(identity.targetSha256 === null ? [TARGET_DIGEST_UNAVAILABLE] : []),
    ...(identity.analysisProfileDigest === null ? [PROFILE_UNAVAILABLE] : []),
    ...(collapsedDuplicates ? [DUPLICATE_ADDRESSES] : []),
    ...(unaddressed > 0 ? [unaddressedRows(unaddressed)] : []),
    ...(unknownBodies.count > 0 ? [unknownBodyRecords(unknownBodies)] : []),
];
const layoutStatus = (layout) => layout === "dwarf" ? "debug_layout_unavailable" : "address";
const manifestOf = (input) => {
    const requested = input.state.written + input.state.failed + input.state.external;
    const shown = input.state.failures.slice(0, DECOMPILE_DIRECTORY_INLINE_FAILURE_LIMIT);
    return {
        output_directory: input.root,
        index_path: join(input.root, DECOMPILE_DIRECTORY_INDEX_NAME),
        layout: input.input.layout,
        layout_status: layoutStatus(input.input.layout),
        counts: {
            selected: input.selected,
            excluded: input.excluded,
            requested,
            written: input.state.written,
            failed: input.state.failed,
            external: input.state.external,
            skipped: input.state.skipped,
            remaining: input.selected - input.state.skipped - requested,
        },
        failures: shown,
        failures_omitted: input.state.failed - shown.length,
        provider: input.identity.provider,
        analysis_profile_digest: input.identity.analysisProfileDigest,
        target_sha256: input.identity.targetSha256,
        inventory_limitations: [...input.inventoryLimitations],
        limitations: [...input.limitations],
        resume: input.input.resume,
    };
};
const executionOptions = (signal) => ({
    ...(signal === undefined ? {} : { signal }),
    selectorOrigin: "provider",
});
