import { ArtifactReaderFailure, ArtifactResourceScope, } from "../resources/index.js";
import { SystemdJournalArtifactReader } from "./SystemdJournalArtifactReader.js";
export const readFormatRecordHeaderPage = async (request, observe) => {
    if (request.format !== "systemd-journal")
        throw new ArtifactReaderFailure("unavailable", `${request.format} declares no per-record header window to page`);
    const reader = new SystemdJournalArtifactReader(request.path, undefined, {
        objectHeaderStart: request.start,
        pageSha256: request.sha256,
    });
    const resources = request.resources ?? new ArtifactResourceScope();
    return resources.run(async () => {
        const owner = {
            kind: "reader",
            resource: request.path,
            reader,
        };
        let outcome;
        try {
            for await (const _entry of reader.entries(request.signal)) {
                // Windowed formats declare no members; traversal builds the window.
            }
            const metadata = reader.formatMetadata?.();
            outcome = {
                kind: "completed",
                value: metadata?.kind === "systemd-journal"
                    ? metadata.object_headers.slice(0, Math.max(0, request.limit))
                    : [],
            };
        }
        catch (cause) {
            outcome = { kind: "failed", cause };
        }
        const closed = await resources.release(owner);
        if (closed.kind === "failed")
            throw resources.cleanupFailure(outcome.kind === "completed" ? { kind: "completed" } : outcome, [closed], outcome.kind === "completed" ? observe?.(outcome.value) : undefined);
        if (outcome.kind === "failed")
            throw outcome.cause;
        return outcome.value;
    });
};
