import { DESKTOP_VIEW_DEFAULTS, } from "../../domain/desktop/desktopViewPolicy.js";
import { Reader, Uint8ArrayWriter, ZipReader, } from "@zip.js/zip.js";
import { assertArtifactReadActive, decodeZipEntryText, ZIP_READER_OPTIONS, Zip64TailReader, zipEntryPath, zipListingCoverage, } from "../../resources/index.js";
import { DAMAGED_ZIP_ENTRY, UNREADABLE_ZIP, unreadZipEntry, zipEntry, zipEntryRefusal, zipView, } from "../../domain/desktop/zipView.js";
import { boundedDirectoryTail, scanZipDirectory, } from "../../domain/desktop/zipDirectory.js";
import { accountZipMemberRegion } from "../../domain/zip/zipMemberRegion.js";
import { err, ok } from "../../domain/result.js";
class BoundedArchiveReader extends Reader {
    #entries;
    #tail;
    constructor(entries, tail) {
        super(entries);
        this.#entries = entries;
        this.#tail = tail;
        this.size = entries.length + tail.length;
    }
    readUint8Array(index, length) {
        const end = Math.min(index + length, this.size);
        const split = this.#entries.length;
        const read = new Uint8Array(Math.max(0, end - index));
        if (index < split)
            read.set(this.#entries.subarray(index, Math.min(end, split)));
        if (end > split)
            read.set(this.#tail.subarray(Math.max(0, index - split), end - split), Math.max(0, split - index));
        return Promise.resolve(read);
    }
}
const entryHeader = (entry) => ({
    name: zipEntryPath(entry),
    size: entry.uncompressedSize,
    compressedSize: entry.compressedSize,
    method: entry.compressionMethod,
    encrypted: entry.encrypted,
});
const readEntry = async (entry, header, signal, policy) => {
    let bytes;
    try {
        bytes = await entry.getData(new Uint8ArrayWriter(), {
            checkSignature: true,
            ...(signal === undefined ? {} : { signal }),
        });
    }
    catch {
        assertArtifactReadActive(signal);
        return unreadZipEntry(header, DAMAGED_ZIP_ENTRY);
    }
    return zipEntry(header, bytes, policy);
};
const openListedZip = (bytes, policy, payloadDirectories = false) => {
    const directory = scanZipDirectory(bytes, policy.zip_entries, payloadDirectories ? { payloadDirectories: true } : undefined);
    if (directory === undefined)
        return undefined;
    return {
        directory,
        reader: new ZipReader(new Zip64TailReader(new BoundedArchiveReader(bytes.subarray(0, directory.start), boundedDirectoryTail(directory))), ZIP_READER_OPTIONS),
    };
};
const carriesMemberData = (entry) => "getData" in entry;
const readMember = async (entry, spent, policy, signal) => {
    const header = entryHeader(entry);
    const refusal = zipEntryRefusal(header, spent, policy);
    if (refusal !== undefined)
        return err(`${header.name}: ${refusal}`);
    try {
        const data = await entry.getData(new Uint8ArrayWriter(), {
            checkSignature: true,
            ...(signal === undefined ? {} : { signal }),
        });
        if (data.byteLength !== header.size)
            return err(`${header.name}: ${DAMAGED_ZIP_ENTRY}`);
        return ok({ name: header.name, bytes: data });
    }
    catch {
        assertArtifactReadActive(signal);
        return err(`${header.name}: ${DAMAGED_ZIP_ENTRY}`);
    }
};
export const readZipView = async (bytes, signal, policy = DESKTOP_VIEW_DEFAULTS) => {
    const opened = openListedZip(bytes, policy);
    if (opened === undefined)
        return err(UNREADABLE_ZIP);
    const { directory, reader } = opened;
    const entries = [];
    let spent = 0;
    try {
        for await (const entry of reader.getEntriesGenerator({
            decodeText: decodeZipEntryText,
        })) {
            assertArtifactReadActive(signal);
            if (entry.directory)
                continue;
            const header = entryHeader(entry);
            const refusal = zipEntryRefusal(header, spent, policy);
            if (refusal === undefined)
                spent += header.size;
            entries.push(refusal === undefined
                ? await readEntry(entry, header, signal, policy)
                : unreadZipEntry(header, refusal));
        }
    }
    catch {
        assertArtifactReadActive(signal);
        return err(UNREADABLE_ZIP);
    }
    finally {
        await reader.close();
    }
    return ok(zipView(entries, directory.count));
};
export const readZipMemberBytes = async (bytes, options) => {
    const policy = options?.policy ?? DESKTOP_VIEW_DEFAULTS;
    const signal = options?.signal;
    const opened = openListedZip(bytes, policy, true);
    if (opened === undefined)
        return err(UNREADABLE_ZIP);
    const members = [];
    let spent = 0;
    try {
        const { directory } = opened;
        if (directory.count > directory.records.length)
            return err(`lists ${String(directory.count)} files, and the scan reads ${String(policy.zip_entries)}`);
        const coverage = directory.memberCoverage;
        if (coverage === undefined)
            return err(`lists ${String(directory.centralRecordCount)} central directory records, and the scan reads ${String(policy.zip_entries)}`);
        if (coverage.zip64)
            return err(UNREADABLE_ZIP);
        const account = await accountZipMemberRegion(coverage.locals, opened.directory.start, (offset, length) => Promise.resolve(bytes.subarray(offset, Math.min(bytes.length, offset + length))));
        if (zipListingCoverage(account).status !== "complete")
            return err(UNREADABLE_ZIP);
        for await (const entry of opened.reader.getEntriesGenerator({
            decodeText: decodeZipEntryText,
        })) {
            assertArtifactReadActive(signal);
            if (!carriesMemberData(entry))
                return err(UNREADABLE_ZIP);
            const read = await readMember(entry, spent, policy, signal);
            if (!read.ok)
                return err(read.error);
            spent += read.value.bytes.byteLength;
            members.push(read.value);
        }
    }
    catch {
        assertArtifactReadActive(signal);
        return err(UNREADABLE_ZIP);
    }
    finally {
        await opened.reader.close();
    }
    return ok(members);
};
