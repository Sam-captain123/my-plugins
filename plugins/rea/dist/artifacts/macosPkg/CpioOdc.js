import { appendToMapList } from "../../domain/appendToMapList.js";
import { gunzipSync } from "node:zlib";
import { BinaryReader } from "../../domain/binaryContainer.js";
import { withoutCurrentDirectoryPrefix } from "../../resources/index.js";
import { MACOS_PKG_FORMAT, MACOS_PKG_MAX_CPIO_ARCHIVE_BYTES, MACOS_PKG_MAX_CPIO_MEMBERS, MACOS_PKG_MAX_CPIO_NAME_BYTES, MACOS_PKG_MAX_SYMLINK_TARGET_BYTES, macosPkgLimitFailure, } from "../../domain/macosPkgFormat.js";
import { malformedInput, truncatedInput, unsupportedInput, } from "../../domain/parseFailure.js";
import { err, ok } from "../../domain/result.js";
import { decodeStrictUtf8 } from "../../domain/strictUtf8.js";
import { observedSymlinkTarget } from "../../domain/symlinkTarget.js";
import { isZlibOutputLimitError } from "./XarInflate.js";
export const CPIO_ODC_MAGIC = "070707";
export const CPIO_ODC_HEADER_BYTES = 76;
export const PBZX_MAGIC = Buffer.from("pbzx");
export const GZIP_MAGIC = Buffer.from([0x1f, 0x8b]);
const S_IFMT = 0o170000;
const S_IFDIR = 0o040000;
const S_IFREG = 0o100000;
const S_IFLNK = 0o120000;
const TRAILER = "TRAILER!!!";
export const detectPayloadCompression = (bytes) => {
    if (bytes.length >= 4 && bytes.subarray(0, 4).equals(PBZX_MAGIC))
        return "pbzx";
    if (bytes.length >= 2 && bytes.subarray(0, 2).equals(GZIP_MAGIC))
        return "gzip-cpio-odc";
    if (bytes.length >= CPIO_ODC_MAGIC.length &&
        bytes.subarray(0, CPIO_ODC_MAGIC.length).toString("ascii") ===
            CPIO_ODC_MAGIC)
        return "cpio-odc";
    return "unsupported";
};
const octalField = (header, start, width, field) => {
    const text = header.subarray(start, start + width).toString("ascii");
    if (!/^[0-7]+$/u.test(text))
        return err(malformedInput(MACOS_PKG_FORMAT, `cpio odc ${field} is not octal`, {
            field,
        }));
    const value = Number.parseInt(text, 8);
    if (!Number.isSafeInteger(value))
        return err(malformedInput(MACOS_PKG_FORMAT, `cpio odc ${field} is not an exact nonnegative extent`, { field }));
    return ok(value);
};
const memberKind = (mode) => {
    const type = mode & S_IFMT;
    if (type === S_IFDIR)
        return "directory";
    if (type === S_IFREG)
        return "file";
    if (type === S_IFLNK)
        return "symlink";
    return "other";
};
const basenameOf = (name) => {
    const parts = name.split("/").filter((part) => part !== "" && part !== ".");
    return parts.at(-1) ?? name;
};
export const isInstallScriptName = (name) => {
    const base = basenameOf(name);
    return base === "preinstall" || base === "postinstall";
};
const hasAppleDoubleHeader = (contents) => {
    if (contents === null || contents.length < 26)
        return false;
    const reader = new BinaryReader(contents, false, MACOS_PKG_FORMAT);
    if (reader.u32(0) !== 0x00051607 || reader.u32(4) !== 0x00020000)
        return false;
    // RFC 1740 Appendix B: descriptors are 12 bytes and omit the data fork.
    const tableEnd = 26 + 12 * reader.u16(24);
    if (tableEnd > contents.length)
        return false;
    for (let entry = 26; entry < tableEnd; entry += 12) {
        const id = reader.u32(entry);
        const start = reader.u32(entry + 4);
        const length = reader.u32(entry + 8);
        if (id <= 1 || start < tableEnd || start + length > contents.length)
            return false;
    }
    return true;
};
const withholdEmptyLinks = (members, records) => {
    for (const { index } of records) {
        const member = members[index];
        if (member.size === 0)
            members[index] = { ...member, contents: null };
    }
};
const resolveLinkGroup = (members, group) => {
    const bodies = group.map(({ index }) => members[index].contents);
    const body = bodies.find((contents) => contents.length > 0);
    if (body === undefined)
        return 0;
    const agrees = bodies.every((contents) => contents.length === 0 || contents.equals(body));
    let aliasBytes = 0;
    for (const { index } of group) {
        const member = members[index];
        if (member.size !== 0)
            continue;
        if (agrees) {
            members[index] = { ...member, size: body.length, contents: body };
            aliasBytes += body.length;
        }
        else {
            members[index] = { ...member, contents: null };
        }
    }
    return aliasBytes;
};
const resolveLinkRun = (members, run, metadataFor) => {
    const count = run[0].linkCount;
    const orphan = run.findIndex((record) => record.metadataHeader);
    const prefix = orphan < 0 ? run : run.slice(0, orphan);
    if (orphan >= 0)
        withholdEmptyLinks(members, run.slice(orphan + 1));
    let data = prefix;
    if (prefix.some(({ name }) => metadataFor.has(name))) {
        const possibleMetadata = prefix.filter(({ index, base }) => base !== null && members[index].size === 0);
        if (possibleMetadata.length > 0) {
            const sidecars = new Set(possibleMetadata);
            data = prefix.filter((record) => !sidecars.has(record));
            const names = new Set(data.map(({ name }) => name));
            if (data.length !== count ||
                names.size !== data.length ||
                new Set(possibleMetadata.map(({ base }) => base)).size !==
                    possibleMetadata.length ||
                possibleMetadata.some(({ base }) => !names.has(base) || metadataFor.has(base))) {
                const firstOptional = prefix.indexOf(possibleMetadata[0]);
                const boundary = firstOptional - (firstOptional % count);
                if (data.some(({ index }) => members[index].size > 0))
                    withholdEmptyLinks(members, prefix.slice(boundary));
                data = prefix.slice(0, boundary);
            }
        }
    }
    if (orphan >= 0 && data.length % count !== 0)
        withholdEmptyLinks(members, data.slice(data.length - (data.length % count)));
    let aliasBytes = 0;
    for (let start = 0; start + count <= data.length; start += count)
        aliasBytes += resolveLinkGroup(members, data.slice(start, start + count));
    return aliasBytes;
};
const resolveHardLinks = (members, records) => {
    const links = records.map(({ index, linkCount }) => {
        const member = members[index];
        const name = withoutCurrentDirectoryPrefix(member.name);
        const leaf = name.lastIndexOf("/") + 1;
        const base = name.startsWith("._", leaf)
            ? name.slice(0, leaf) + name.slice(leaf + 2)
            : null;
        const metadataHeader = base !== null && hasAppleDoubleHeader(member.contents);
        return { index, linkCount, name, base, metadataHeader };
    });
    const names = new Set(links.filter((record) => !record.metadataHeader).map(({ name }) => name));
    const metadataFor = new Set();
    const regular = links.filter((record) => {
        if (!record.metadataHeader ||
            record.base === null ||
            !names.has(record.base))
            return true;
        metadataFor.add(record.base);
        return false;
    });
    let aliasBytes = 0;
    for (let first = 0; first < regular.length;) {
        const record = regular[first];
        const member = members[record.index];
        let end = first + 1;
        while (end < regular.length) {
            const next = regular[end];
            const other = members[next.index];
            if (next.linkCount !== record.linkCount ||
                other.mode !== member.mode ||
                other.uid !== member.uid ||
                other.gid !== member.gid)
                break;
            end++;
        }
        aliasBytes += resolveLinkRun(members, regular.slice(first, end), metadataFor);
        first = end;
    }
    return aliasBytes;
};
export const parseCpioOdcPrefix = (bytes, remainingMembers = MACOS_PKG_MAX_CPIO_MEMBERS, packageMaxMembers = Math.max(MACOS_PKG_MAX_CPIO_MEMBERS, Math.floor(remainingMembers))) => {
    const members = [];
    const hardLinks = new Map();
    const finish = (failure) => {
        let aliasBytes = 0;
        for (const records of hardLinks.values())
            aliasBytes += resolveHardLinks(members, records);
        return { members, aliasBytes, failure };
    };
    const effectiveMax = Math.max(0, Math.floor(packageMaxMembers));
    const memberLimit = Math.max(0, Math.min(Math.floor(remainingMembers), effectiveMax));
    let cursor = 0;
    for (;;) {
        if (cursor + CPIO_ODC_HEADER_BYTES > bytes.length)
            return finish(truncatedInput(MACOS_PKG_FORMAT, "cpio odc header is truncated", {
                field: "cpio",
                offset: cursor,
            }));
        const header = bytes.subarray(cursor, cursor + CPIO_ODC_HEADER_BYTES);
        const magic = header.subarray(0, 6).toString("ascii");
        if (magic !== CPIO_ODC_MAGIC)
            return finish(malformedInput(MACOS_PKG_FORMAT, `cpio odc magic mismatch at offset ${String(cursor)}`, { field: "cpio", offset: cursor }));
        const mode = octalField(header, 18, 6, "mode");
        if (!mode.ok)
            return finish(mode.error);
        const uid = octalField(header, 24, 6, "uid");
        if (!uid.ok)
            return finish(uid.error);
        const gid = octalField(header, 30, 6, "gid");
        if (!gid.ok)
            return finish(gid.error);
        const namesize = octalField(header, 59, 6, "namesize");
        if (!namesize.ok)
            return finish(namesize.error);
        const filesize = octalField(header, 65, 11, "filesize");
        if (!filesize.ok)
            return finish(filesize.error);
        if (namesize.value < 1 || namesize.value > MACOS_PKG_MAX_CPIO_NAME_BYTES)
            return finish(macosPkgLimitFailure(`cpio odc namesize ${String(namesize.value)} is outside the ${String(MACOS_PKG_MAX_CPIO_NAME_BYTES)}-byte allowance`, {
                name: "macos_pkg_cpio_name_bytes",
                maximum: MACOS_PKG_MAX_CPIO_NAME_BYTES,
                required: namesize.value,
            }, "namesize"));
        cursor += CPIO_ODC_HEADER_BYTES;
        const nameOffset = cursor;
        if (cursor + namesize.value > bytes.length)
            return finish(truncatedInput(MACOS_PKG_FORMAT, "cpio odc name is truncated", {
                field: "name",
                offset: cursor,
            }));
        const nameBytes = bytes.subarray(cursor, cursor + namesize.value);
        cursor += namesize.value;
        const nul = nameBytes.indexOf(0);
        const rawNameBytes = nameBytes.subarray(0, nul === -1 ? nameBytes.length : nul);
        let name;
        try {
            name = decodeStrictUtf8(rawNameBytes, "preserve");
        }
        catch (cause) {
            return finish(malformedInput(MACOS_PKG_FORMAT, `cpio odc member name at offset ${String(nameOffset)} is not valid UTF-8`, { field: "name", offset: nameOffset, cause }));
        }
        if (name === TRAILER) {
            if (nul !== nameBytes.length - 1)
                return finish(malformedInput(MACOS_PKG_FORMAT, "cpio odc trailer name is not exactly NUL-terminated", { field: "name", offset: nameOffset }));
            if (filesize.value !== 0)
                return finish(malformedInput(MACOS_PKG_FORMAT, "cpio odc trailer declares a non-zero size", {
                    field: "cpio",
                    offset: cursor,
                }));
            let offset = cursor;
            while (offset < bytes.length && bytes[offset] === 0)
                offset++;
            if (offset < bytes.length)
                return finish(malformedInput(MACOS_PKG_FORMAT, `cpio odc has non-zero data at offset ${String(offset)} after its trailer; remaining bytes were not inventoried`, { field: "cpio", offset }));
            return finish(null);
        }
        if (cursor + filesize.value > bytes.length)
            return finish(truncatedInput(MACOS_PKG_FORMAT, `cpio odc member ${name} is truncated`, { field: "filesize", offset: cursor }));
        if (members.length >= memberLimit)
            return finish(macosPkgLimitFailure(memberLimit < effectiveMax
                ? `cpio odc archives exceed the ${String(effectiveMax)}-member package allowance; raise artifact_limits.expanded_bytes to admit more cpio members`
                : `cpio odc archive declares more than ${String(effectiveMax)} members; raise artifact_limits.expanded_bytes to admit more cpio members`, { name: "macos_pkg_cpio_members", maximum: effectiveMax }, "cpio"));
        const kind = memberKind(mode.value);
        const body = bytes.subarray(cursor, cursor + filesize.value);
        cursor += filesize.value;
        let symlinkTarget = null;
        let contents = null;
        if (kind === "symlink") {
            if (body.length > MACOS_PKG_MAX_SYMLINK_TARGET_BYTES)
                return finish(macosPkgLimitFailure(`cpio odc symlink target for ${name} exceeds ${String(MACOS_PKG_MAX_SYMLINK_TARGET_BYTES)} bytes`, {
                    name: "macos_pkg_symlink_target_bytes",
                    maximum: MACOS_PKG_MAX_SYMLINK_TARGET_BYTES,
                    required: body.length,
                }, "link"));
            contents = Buffer.from(body);
            symlinkTarget = observedSymlinkTarget(contents).text;
        }
        else if (kind === "file")
            contents = Buffer.from(body);
        if (kind === "file" && contents !== null) {
            const links = octalField(header, 36, 6, "nlink");
            if (!links.ok)
                return finish(links.error);
            const device = octalField(header, 6, 6, "dev");
            if (!device.ok)
                return finish(device.error);
            const inode = octalField(header, 12, 6, "ino");
            if (!inode.ok)
                return finish(inode.error);
            if (links.value > 1) {
                const key = `${String(device.value)}:${String(inode.value)}`;
                appendToMapList(hardLinks, key, {
                    index: members.length,
                    linkCount: links.value,
                });
            }
        }
        members.push({
            name,
            kind,
            mode: mode.value,
            uid: uid.value,
            gid: gid.value,
            size: filesize.value,
            symlinkTarget,
            contents,
        });
    }
};
const cpioArchiveLimit = (maximum) => macosPkgLimitFailure(`cpio archive exceeds the ${String(maximum)}-byte decode allowance; raise artifact_limits.expanded_bytes to admit larger Scripts/Payload archives`, { name: "macos_pkg_cpio_archive_bytes", maximum }, "cpio");
const gunzipBounded = (bytes, maximum = MACOS_PKG_MAX_CPIO_ARCHIVE_BYTES) => {
    const limit = Math.max(0, Math.floor(maximum));
    try {
        return ok(gunzipSync(bytes, { maxOutputLength: limit }));
    }
    catch (cause) {
        if (isZlibOutputLimitError(cause))
            return err(macosPkgLimitFailure(`gzip payload exceeds the ${String(limit)}-byte decode allowance; raise artifact_limits.expanded_bytes to admit larger Scripts/Payload archives`, {
                name: "macos_pkg_cpio_archive_bytes",
                maximum: limit,
            }, "gzip"));
        return err(malformedInput(MACOS_PKG_FORMAT, `gzip payload is not valid gzip data`, {
            field: "gzip",
            cause,
        }));
    }
};
const inventoryParsedArchive = (compression, parsed, decodedBytes) => {
    if (parsed.failure !== null && parsed.members.length === 0)
        return err(parsed.failure);
    return ok({
        compression,
        members: parsed.members,
        decodedBytes,
        aliasBytes: parsed.aliasBytes,
        partialFailure: parsed.failure,
    });
};
export const inventoryCompressedArchive = (bytes, maximum = MACOS_PKG_MAX_CPIO_ARCHIVE_BYTES, remainingMembers = MACOS_PKG_MAX_CPIO_MEMBERS, packageMaxMembers = Math.max(MACOS_PKG_MAX_CPIO_MEMBERS, Math.floor(remainingMembers))) => {
    const compression = detectPayloadCompression(bytes);
    if (compression === "pbzx")
        return err(unsupportedInput(MACOS_PKG_FORMAT, "Payload uses pbzx (xz-chunked) compression, which is unsupported", { field: "payload", undecodedContent: true }));
    if (compression === "unsupported")
        return err(unsupportedInput(MACOS_PKG_FORMAT, "Archive compression is unsupported", {
            field: "payload",
            undecodedContent: true,
        }));
    const archiveLimit = Math.max(0, Math.floor(maximum));
    let decoded = bytes;
    if (compression === "gzip-cpio-odc") {
        const inflated = gunzipBounded(bytes, archiveLimit);
        if (!inflated.ok)
            return inflated;
        decoded = inflated.value;
    }
    else if (bytes.length > archiveLimit)
        return err(cpioArchiveLimit(archiveLimit));
    return inventoryParsedArchive(compression, parseCpioOdcPrefix(decoded, remainingMembers, packageMaxMembers), decoded.length);
};
