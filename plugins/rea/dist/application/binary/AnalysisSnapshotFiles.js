import { setImmediate } from "node:timers/promises";
import { z } from "zod";
import { prepareSnapshotEntry, parsePreparedAnalysisSnapshot, serializeAnalysisSnapshot, } from "../../domain/analysisSnapshot.js";
import { EvidenceFileError, EvidenceIntegrityError, } from "../../domain/evidenceErrors.js";
import { err, ok } from "../../domain/result.js";
import { describeValidationFailure } from "../../domain/validationFailure.js";
import { validationIssueOptions } from "../../domain/evidenceValidation.js";
import { isUnsupportedEvidenceFormat } from "../../domain/evidenceFormat.js";
import { AnalysisCancelledError, cancelledBy, } from "../../domain/analysisErrorCore.js";
import { readJsonObjectMembersFile } from "../JsonFiles.js";
import { writeTextFile, } from "../../resources/index.js";
const READ_OPERATION = "open_binary";
export const readAnalysisSnapshot = async (path, signal, resources) => {
    const entries = snapshotEntryReader("provider");
    const workflows = snapshotEntryReader("workflow");
    const header = {};
    const metadata = new Map(["target", "binding", "evidence_bundle"].map((name) => [
        name,
        {
            mode: "value",
            begin: () => {
                delete header[name];
            },
            accept: (value) => {
                header[name] = value;
            },
            reject: (cause) => {
                throw cause;
            },
        },
    ]));
    try {
        const loaded = await readJsonObjectMembersFile(path, [
            new Map([
                ["entries", entries.reader],
                ["workflow_entries", workflows.reader],
            ]),
            metadata,
        ], signal, resources, READ_OPERATION);
        if (!loaded.ok)
            return loaded;
        signal?.throwIfAborted();
        const snapshot = parsePreparedAnalysisSnapshot(header, entries.finish(), workflows.finish());
        await setImmediate();
        signal?.throwIfAborted();
        return ok(snapshot);
    }
    catch (cause) {
        if (signal?.aborted === true)
            return err(cancelledBy(READ_OPERATION, signal));
        return err(snapshotValidationError(cause));
    }
};
const locateEntryFailure = (cause, collection, index) => cause instanceof z.ZodError
    ? new z.ZodError(cause.issues.map((issue) => ({
        ...issue,
        path: [collection, index, ...issue.path],
    })))
    : cause;
const snapshotEntryReader = (kind) => {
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
            if (failure !== undefined)
                return;
            try {
                entries.push(prepareSnapshotEntry(value, kind));
            }
            catch (cause) {
                throw locateEntryFailure(cause, collection, entries.length);
            }
        },
        reject: (cause) => {
            failure ??= { cause };
        },
    };
    return {
        reader,
        finish: () => {
            if (!seen)
                throw new TypeError(`Analysis snapshot ${collection} is missing`);
            if (failure !== undefined)
                throw failure.cause;
            return entries;
        },
    };
};
export const writeAnalysisSnapshot = async (snapshot, path, overwrite, resources, recovery) => {
    let encoded;
    try {
        encoded = serializeAnalysisSnapshot(snapshot);
    }
    catch (cause) {
        return err(snapshotValidationError(cause));
    }
    return writeTextFile(encoded, path, overwrite, resources, recovery);
};
const snapshotValidationError = (cause) => {
    const message = cause instanceof z.ZodError
        ? `Analysis snapshot validation failed ${describeValidationFailure(cause)}`
        : cause instanceof TypeError || isUnsupportedEvidenceFormat(cause)
            ? cause.message
            : "Analysis snapshot validation failed";
    return new EvidenceIntegrityError(message, {
        cause,
        ...validationIssueOptions(cause, []),
    });
};
