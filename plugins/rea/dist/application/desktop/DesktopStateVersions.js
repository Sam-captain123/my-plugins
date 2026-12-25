import { appendToMapList } from "../../domain/appendToMapList.js";
import { partitionPoint } from "../../kernel/partitionPoint.js";
import { invalidAnalysisInputValue } from "../../domain/inputIssueProjection.js";
import { isWithinAny } from "../../domain/desktop/desktopStateDiff.js";
import { SQLITE_SIDECARS } from "../../domain/desktop/stateFormats.js";
export const selectStateEnds = (checkpoints, selection, operation) => {
    const refuse = (field, userMessage) => invalidAnalysisInputValue(operation, [field], userMessage, {
        remediationAction: "Name a checkpoint inspect-desktop-application-state lists, with the end at or after the seed.",
        conformsToInputContract: true,
    });
    const position = (field, name, fallback) => {
        if (name === undefined)
            return fallback;
        const found = checkpoints.flatMap((candidate, index) => candidate === name ? [index] : []);
        if (found.length === 1)
            return found[0] ?? fallback;
        const count = found.length === 0
            ? "no checkpoint"
            : `${String(found.length)} checkpoints`;
        throw refuse(field, `The capture has ${count} named ${JSON.stringify(name)}; its checkpoints are ${checkpoints.join(", ")}.`);
    };
    const seed = position("seed_checkpoint", selection.seed, 0);
    const end = position("end_checkpoint", selection.end, checkpoints.length - 1);
    if (end < seed)
        throw refuse("end_checkpoint", `The end checkpoint ${checkpoints[end] ?? ""} was taken before the seed checkpoint ${checkpoints[seed] ?? ""}.`);
    return { seed, end };
};
export const indexState = (capture) => {
    const changes = new Map();
    const incompleteThrough = [];
    let lastIncomplete = -1;
    capture.state.checkpoints.forEach((checkpoint, position) => {
        for (const change of checkpoint.changes)
            appendToMapList(changes, change.path, { index: position, change });
        if (checkpoint.truncated ||
            checkpoint.unreadable_directories > 0 ||
            checkpoint.unchecked_paths !== 0 ||
            checkpoint.unconfirmed_changes > 0)
            lastIncomplete = position;
        incompleteThrough.push(lastIncomplete);
    });
    const first = capture.state.checkpoints[0];
    const complete = first !== undefined &&
        !first.truncated &&
        first.unreadable_directories === 0 &&
        first.unchecked_paths === 0 &&
        capture.state.excluded !== undefined;
    return {
        changes,
        baseline: new Map((first?.retained ?? []).map((file) => [file.path, file.sha256])),
        baselineNonFiles: new Map(capture.state.baseline_non_files.map(({ path, type }) => [path, type])),
        omitted: new Set(capture.state.omitted_content.map((entry) => entry.path)),
        contentRoots: complete ? capture.state.content_roots : [],
        excluded: capture.state.excluded ?? [],
        checkpoints: capture.state.checkpoints.length,
        incompleteThrough,
    };
};
const baselinePresence = (path, first, index) => {
    if (index.baseline.has(path))
        return true;
    if (first !== undefined)
        return first.before?.type === "file";
    if (index.omitted.has(path))
        return true;
    return isWithinAny(path, index.contentRoots) &&
        !isWithinAny(path, index.excluded)
        ? false
        : null;
};
export const observedFileAt = (path, position, index) => {
    const changes = index.changes.get(path) ?? [];
    const latest = changes[partitionPoint(changes.length, (middle) => changes[middle].index <= position) - 1];
    const changedAt = latest?.index ?? 0;
    const incompleteAt = index.incompleteThrough[Math.min(Math.floor(position), index.checkpoints - 1)] ?? -1;
    if (incompleteAt > changedAt)
        return { present: null, sha256: null };
    if (latest !== undefined && changedAt > 0) {
        const { after } = latest.change;
        const present = after === null ? false : after.type === "file" ? true : null;
        return { present, sha256: present ? (after?.sha256 ?? null) : null };
    }
    const first = changes[0];
    const baselineChange = first !== undefined && (index.incompleteThrough[first.index - 1] ?? -1) < 0
        ? first.change
        : undefined;
    const hasNonFile = (candidate) => {
        let current = candidate;
        while (true) {
            const type = index.baselineNonFiles.get(current);
            if (type !== undefined && (current === candidate || type !== "directory"))
                return true;
            const parent = current.slice(0, Math.max(1, current.lastIndexOf("/")));
            if (parent === current)
                return false;
            current = parent;
        }
    };
    const present = hasNonFile(path)
        ? null
        : baselineChange?.before !== undefined &&
            baselineChange.before !== null &&
            baselineChange.before.type !== "file"
            ? null
            : baselinePresence(path, baselineChange, index);
    return { present, sha256: index.baseline.get(path) ?? null };
};
export const pathVersions = (capture, path, index) => {
    const checkpoints = capture.state.checkpoints;
    const own = index.changes.get(path) ?? [];
    const byIndex = new Map(own.map((entry) => [entry.index, entry.change]));
    let presence = baselinePresence(path, own[0]?.change, index);
    let sha256 = index.baseline.get(path) ?? null;
    const positions = [
        ...new Set([
            path,
            ...SQLITE_SIDECARS.map(({ suffix }) => `${path}${suffix}`),
        ].flatMap((name) => (index.changes.get(name) ?? []).map((entry) => entry.index))),
    ]
        .filter((position) => position > 0)
        .sort((left, right) => left - right);
    const versions = [];
    for (const position of [0, ...positions]) {
        const change = position === 0 ? undefined : byIndex.get(position);
        if (change !== undefined) {
            const file = change.after?.type === "file" ? change.after : undefined;
            presence = file !== undefined;
            sha256 = file?.sha256 ?? null;
        }
        const present = presence === true && (position === 0 || position < index.checkpoints);
        if (!present && versions.at(-1)?.present === false)
            continue;
        versions.push({
            checkpoint_index: position,
            checkpoint: checkpoints[position]?.name ??
                (position === 0 ? "baseline" : String(position)),
            present,
            sha256: present ? sha256 : null,
            format: null,
            view: null,
            view_error: null,
        });
    }
    return versions;
};
export const statePaths = (index) => {
    const paths = new Set(index.baseline.keys());
    for (const [path, entries] of index.changes)
        if (entries.some(({ change }) => change.before?.type === "file" || change.after?.type === "file"))
            paths.add(path);
    return [...paths].sort();
};
