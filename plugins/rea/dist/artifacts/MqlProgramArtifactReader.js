import { readerCoverageFromLimitations } from "./ArtifactTraversalObservation.js";
import { artifactExpansionBudgetBytes } from "../domain/artifactExpansionBudget.js";
import { admitArtifactExpansion } from "./artifactExpansionAdmission.js";
import { MQL_PROGRAM_HEADER_BYTES, MQL_PROGRAM_RESOURCES_LIMIT, mqlProgramResourceTableRange, parseMqlProgramHeader, parseMqlProgramLayout, } from "../domain/mqlProgram.js";
import { ParseFailureError } from "../domain/parseFailure.js";
import { artifactFixedLimitFailure, artifactParseFailure, } from "../resources/index.js";
import { createExactArtifactRead } from "./ArtifactFileRange.js";
import { PositionalArtifactReader, positionalRegionEntry, } from "./PositionalArtifactReader.js";
/** Stored bytes of the body or a resource, whose encoding REA does not decode. */
const OPAQUE_ENTRY = "Stored bytes as found in the file. REA does not decode, decompress or decrypt them, and their encoding is unknown.";
/**
 * MetaTrader 4 (`.ex4`) or MetaTrader 5 (`.ex5`) compiled program: header
 * facts, `#property` slots, and the opaque body and resource payloads as
 * stored byte ranges. Nothing is decrypted, decompressed or executed.
 */
export class MqlProgramArtifactReader extends PositionalArtifactReader {
    format = "mql-program";
    malformedEntryLabel = "MQL program region";
    #expandedBytes;
    /** `expandedBytes` is `artifact_limits.expanded_bytes`. */
    constructor(path, admitted, expandedBytes) {
        super(path, "MQL program", admitted);
        this.#expandedBytes = expandedBytes;
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const fileSize = initial.size;
        const read = createExactArtifactRead(this.format, handle, fileSize, signal);
        let layout;
        try {
            const header = parseMqlProgramHeader(await read(0, Math.min(MQL_PROGRAM_HEADER_BYTES, fileSize)), fileSize);
            const range = mqlProgramResourceTableRange(header, fileSize);
            const table = range === undefined
                ? undefined
                : await read(range.offset, range.length);
            this.assertOpen(signal);
            layout = parseMqlProgramLayout(header, table, fileSize);
        }
        catch (cause) {
            if (cause instanceof ParseFailureError &&
                cause.failure.kind === "limit" &&
                cause.failure.limit.name === MQL_PROGRAM_RESOURCES_LIMIT)
                throw artifactFixedLimitFailure({
                    name: "The MQL program resource record allowance",
                    kind: "parser",
                    limit: cause.failure.limit.maximum,
                    unit: "records",
                }, cause.message, "capacity", { cause });
            throw artifactParseFailure(cause, signal);
        }
        // Resource records may share one payload range, but every entry is hashed
        // and can be extracted separately, so charge each occurrence.
        const expansionBudget = this.#expandedBytes ?? artifactExpansionBudgetBytes(fileSize);
        const declaredBytes = layout.regions.reduce((total, region) => total + region.length, 0);
        admitArtifactExpansion(declaredBytes, expansionBudget);
        return {
            entries: layout.regions.map((region) => positionalRegionEntry(region, "mql-program", region.metadata, [
                OPAQUE_ENTRY,
            ])),
            coverage: readerCoverageFromLimitations([...layout.limitations]),
            formatMetadata: layout.metadata,
        };
    }
}
