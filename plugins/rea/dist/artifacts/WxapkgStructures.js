import { BinaryReader } from "../domain/binaryContainer.js";
import { Budget } from "../domain/budget.js";
import { ArtifactReaderFailure, malformedArtifact, malformedArtifactFor, truncatedArtifact, artifactReaderLimitFailure, assertArtifactReadActive, } from "../resources/index.js";
import { readArtifactFileBytes } from "./ArtifactFileRange.js";
import { setImmediate } from "node:timers/promises";
import { admitWxapkgMemberExtents, hasWxapkgEncryptedMagic, readWxapkgHeaderFacts, resolveWxapkgIndexLayouts, WXAPKG_MIN_ROW_BYTES, } from "../domain/wxapkgFormat.js";
import { decodeStrictUtf8 } from "../domain/strictUtf8.js";
const MAX_MEMBER_NAME_BYTES = 64 * 1024;
const HEADER_PREFIX_BYTES = 64;
export const wxapkgFormatFailure = malformedArtifactFor("wxapkg", "wxapkg");
const wxapkgTruncatedFailure = (detail) => truncatedArtifact("wxapkg", `wxapkg is truncated: ${detail}`);
const directoryLimit = (limits) => () => artifactReaderLimitFailure("artifact_limits.wxapkg.directory_bytes", limits.directory_bytes, "bytes");
export const readWxapkgHeader = async (handle, size, signal) => {
    const prefix = await readArtifactFileBytes("wxapkg", handle, 0, Math.min(size, HEADER_PREFIX_BYTES), size, signal);
    if (hasWxapkgEncryptedMagic(prefix))
        return {
            info: 0,
            indexLength: 0,
            dataLength: 0,
            fileCount: 0,
            layout: { status: "encrypted" },
        };
    const facts = readWxapkgHeaderFacts(prefix);
    if (facts === undefined)
        return undefined;
    const indexes = resolveWxapkgIndexLayouts(facts, size);
    if (!indexes.ok)
        throw wxapkgIndexLayoutFailure(indexes.error);
    return {
        ...facts,
        layout: { status: "available", indexLayouts: indexes.value },
    };
};
const wxapkgIndexLayoutFailure = (failure) => wxapkgTruncatedFailure(failure._tag === "DataRegionExceedsFile"
    ? "declared data region exceeds the file"
    : "declared member table exceeds the file");
export const readWxapkgFileTable = async (handle, header, size, limits, signal) => {
    const layout = header.layout;
    if (layout.status !== "available")
        throw new ArtifactReaderFailure("unavailable", "wxapkg directory is encrypted");
    const indexLayouts = layout.indexLayouts;
    let readBytes = 0;
    let tableStart;
    for (const indexLayout of indexLayouts) {
        if (tableStart === undefined)
            tableStart = indexLayout.tableStart;
        if (indexLayout.tableBytes > readBytes)
            readBytes = indexLayout.tableBytes;
    }
    if (tableStart === undefined)
        throw wxapkgTruncatedFailure("declared member table exceeds the file");
    if (readBytes > limits.table_bytes)
        throw artifactReaderLimitFailure("artifact_limits.wxapkg.table_bytes", limits.table_bytes, "bytes", readBytes);
    const budget = new Budget(limits.directory_bytes);
    const exhausted = directoryLimit(limits);
    budget.charge(readBytes, exhausted);
    const table = await readArtifactFileBytes("wxapkg", handle, tableStart, readBytes, size, signal);
    if (table.length < header.fileCount * WXAPKG_MIN_ROW_BYTES)
        throw wxapkgTruncatedFailure("member table is truncated");
    const reader = new BinaryReader(table, false, "wxapkg");
    const members = [];
    let cursor = 0;
    for (let index = 0; index < header.fileCount; index++) {
        if (index % 256 === 0)
            await setImmediate();
        assertArtifactReadActive(signal);
        if (cursor + 4 > table.length)
            throw wxapkgTruncatedFailure("member row is truncated");
        const nameLength = reader.u32(cursor);
        cursor += 4;
        if (nameLength === 0 ||
            nameLength > MAX_MEMBER_NAME_BYTES ||
            cursor + nameLength + 8 > table.length)
            throw wxapkgFormatFailure("member row exceeds the table");
        budget.charge(512 + nameLength * 24, exhausted);
        let declaredPath;
        try {
            declaredPath = decodeStrictUtf8(table.subarray(cursor, cursor + nameLength), "preserve");
        }
        catch (cause) {
            throw malformedArtifact("wxapkg", "wxapkg member path is not valid UTF-8", {
                cause,
                field: "member-path",
            });
        }
        cursor += nameLength;
        const offset = reader.u32(cursor);
        const sizeMember = reader.u32(cursor + 4);
        cursor += 8;
        const path = declaredPath.startsWith("/")
            ? declaredPath.slice(1)
            : declaredPath;
        if (path.length === 0)
            throw wxapkgFormatFailure("member name has no package-relative path");
        members.push({ offset, size: sizeMember, path, declaredPath });
    }
    const admitted = admitWxapkgMemberExtents(indexLayouts, cursor, members);
    if (!admitted.ok) {
        switch (admitted.error._tag) {
            case "TruncatedRows":
                throw wxapkgTruncatedFailure("member table is truncated");
            case "MemberOutsideDataRegion":
                throw wxapkgFormatFailure(`member exceeds the data region: ${admitted.error.member.path}`);
            case "ConflictingMemberExtents":
                throw wxapkgFormatFailure("no single declared data region contains all member extents");
        }
    }
    return { members, rowsEnd: tableStart + cursor };
};
