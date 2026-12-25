import { sha256Hex } from "../kernel/sha256Hex.js";
/**
 * Digest a `tshark -G plugins` report into one stable value. Lines are
 * sorted before hashing so plugin load order never invalidates the snapshot;
 * any installed, removed, upgraded, or relocated plugin changes the digest.
 * A plugin file replaced in place without a version change is not detected —
 * the session boundary (provider close) is the refresh point for that case.
 */
export const pluginListDigest = (pluginsReport) => sha256Hex(pluginsReport
    .split("\n")
    .map((line) => (line.endsWith("\r") ? line.slice(0, -1) : line))
    .filter((line) => line.length > 0)
    .sort()
    .join("\n"), "utf8");
/**
 * Upper bound on the retained glossary source bytes for one cached identity.
 * Retained heap is a small constant multiple of source bytes (one small
 * detached record object per line), so this also bounds memory; a larger
 * installation simply skips caching and keeps per-request behavior.
 */
export const FIELD_GLOSSARY_CACHE_BUDGET = 64 * 1024 * 1024;
/** Maximum retained records for one cached identity. */
export const FIELD_GLOSSARY_CACHE_MAX_RECORDS = 1_000_000;
/**
 * Single-entry, session-scoped cache for one parsed TShark field glossary.
 * A new tool identity replaces the previous entry; there is no cross-session
 * or cross-tool sharing.
 */
export const createFieldGlossaryCache = () => {
    let entry;
    return {
        lookup(identity) {
            if (entry === undefined)
                return undefined;
            const current = entry.identity;
            return current.path === identity.path &&
                current.sha256 === identity.sha256 &&
                current.versionBanner === identity.versionBanner &&
                current.pluginsDigest === identity.pluginsDigest
                ? entry.records
                : undefined;
        },
        store(identity, records) {
            let sourceBytes = 0;
            for (const record of records)
                sourceBytes += record.sourceByteLength;
            if (sourceBytes > FIELD_GLOSSARY_CACHE_BUDGET ||
                records.length > FIELD_GLOSSARY_CACHE_MAX_RECORDS)
                return false;
            entry = { identity, records: [...records] };
            return true;
        },
        clear() {
            entry = undefined;
        },
    };
};
