import { X509Certificate } from "node:crypto";
import { ellipsisExcerpt } from "../../domain/excerpt.js";
import { MACOS_PKG_FORMAT, MACOS_PKG_MAX_TOC_FILES, MACOS_PKG_MAX_TOC_PATH_BYTES, MACOS_PKG_MAX_TOC_XML_NODES, macosPkgLimitFailure, } from "../../domain/macosPkgFormat.js";
import { decodePaddedBase64 } from "../../domain/paddedBase64.js";
import { malformedInput, ParseFailureError, truncatedInput, } from "../../domain/parseFailure.js";
import { err, ok } from "../../domain/result.js";
import { parseXmlDocumentWithinNodeLimit } from "../../domain/xmlDocument.js";
import { decodeStrictUtf8, decodeUtf8PreservingBomOrNull, } from "../../domain/strictUtf8.js";
import { childElement, childElements, childText } from "./xmlElements.js";
const UINT32_MAX = 0xffffffff;
const parseMode = (text) => {
    const trimmed = text?.trim();
    if (trimmed === undefined || !/^[0-7]+$/u.test(trimmed))
        return null;
    const value = Number.parseInt(trimmed, 8);
    return value <= UINT32_MAX ? value : null;
};
const nonNegativeInteger = (text, field) => {
    if (text === undefined)
        return err(malformedInput(MACOS_PKG_FORMAT, `XAR TOC omits <${field}>`, { field }));
    const trimmed = text.trim();
    if (!/^[0-9]+$/u.test(trimmed))
        return err(malformedInput(MACOS_PKG_FORMAT, `XAR TOC <${field}> is not a decimal integer`, { field }));
    const value = Number(trimmed);
    if (!Number.isSafeInteger(value))
        return err(malformedInput(MACOS_PKG_FORMAT, `XAR TOC <${field}> is not an exact nonnegative extent`, { field }));
    return ok(value);
};
const parseChecksum = (parent, tag) => {
    const element = childElement(parent, tag);
    if (element === undefined)
        return null;
    const algorithm = (element.getAttribute("style") ?? "").trim().toLowerCase();
    const value = (element.textContent ?? "").trim().toLowerCase();
    if (algorithm === "" && value === "")
        return null;
    return { algorithm: algorithm === "" ? "unknown" : algorithm, value };
};
const parseData = (file) => {
    const data = childElement(file, "data");
    if (data === undefined)
        return ok(null);
    const offset = nonNegativeInteger(childText(data, "offset"), "offset");
    if (!offset.ok)
        return offset;
    const length = nonNegativeInteger(childText(data, "length"), "length");
    if (!length.ok)
        return length;
    const size = nonNegativeInteger(childText(data, "size"), "size");
    if (!size.ok)
        return size;
    const encoding = childElement(data, "encoding")?.getAttribute("style")?.trim() ||
        "application/octet-stream";
    return ok({
        offset: offset.value,
        length: length.value,
        size: size.value,
        encoding,
        archivedChecksum: parseChecksum(data, "archived-checksum"),
        extractedChecksum: parseChecksum(data, "extracted-checksum"),
    });
};
const heapRange = (element, sizeField) => {
    const offset = nonNegativeInteger(childText(element, "offset"), "offset");
    const size = nonNegativeInteger(childText(element, sizeField), sizeField);
    return offset.ok && size.ok
        ? { offset: offset.value, size: size.value }
        : undefined;
};
const commonName = (distinguishedName) => {
    for (const line of distinguishedName.split(/\n/u)) {
        const trimmed = line.trim();
        if (trimmed.startsWith("CN="))
            return trimmed.slice(3) || null;
    }
    const match = /(?:^|,)\s*CN\s*=\s*([^,]+)/u.exec(distinguishedName);
    return match?.[1]?.trim() || null;
};
const parseCertificates = (parent) => {
    const certs = [];
    const walk = (node) => {
        if (node.tagName === "X509Certificate") {
            const text = (node.textContent ?? "").replace(/\s+/gu, "");
            try {
                const cert = new X509Certificate(Buffer.from(text, "base64"));
                certs.push({
                    subjectCn: commonName(cert.subject),
                    issuerCn: commonName(cert.issuer),
                });
            }
            catch {
                certs.push({ subjectCn: null, issuerCn: null });
            }
            return;
        }
        for (const child of childElements(node))
            walk(child);
    };
    for (const child of childElements(parent))
        walk(child);
    return certs;
};
const parseSignature = (element, tag) => {
    if (element === undefined)
        return null;
    const algorithm = element.getAttribute("style")?.trim() || null;
    return {
        kind: tag,
        algorithm,
        certificates: parseCertificates(element),
    };
};
const unsafeName = (name) => name.length === 0 ||
    name === "." ||
    name === ".." ||
    name.includes("\0") ||
    name.includes("/") ||
    name.includes("\\");
const decodeName = (element) => {
    const text = element.textContent ?? "";
    if (element.getAttribute("enctype") !== "base64")
        return text;
    const bytes = decodePaddedBase64(text.replace(/[ \t\r\n]+/gu, ""));
    return bytes === undefined ? null : decodeUtf8PreservingBomOrNull(bytes);
};
const walkFiles = (parent, prefix, prefixBytes, state) => {
    for (const file of childElements(parent, "file")) {
        if (state.visitedFiles >= MACOS_PKG_MAX_TOC_FILES)
            return err(macosPkgLimitFailure(`XAR TOC declares more than ${String(MACOS_PKG_MAX_TOC_FILES)} files`, { name: "macos_pkg_toc_files", maximum: MACOS_PKG_MAX_TOC_FILES }, "file"));
        state.visitedFiles += 1;
        for (const ea of childElements(file, "ea")) {
            const range = heapRange(ea, "length");
            if (range !== undefined)
                state.metadataRanges.push(range);
        }
        const names = childElements(file, "name").map(decodeName);
        const name = names[0] ?? "";
        let refusal;
        if (names.length === 0)
            refusal = "XAR TOC <file> omits <name>";
        else if (names.includes(null))
            refusal = "XAR TOC <name> is not valid base64-encoded UTF-8";
        else if (names.some((value) => value !== name))
            refusal = "XAR TOC <file> has conflicting <name> declarations";
        else if (unsafeName(name))
            refusal = `XAR TOC file name is not a single relative path component: ${ellipsisExcerpt(name, 128)}`;
        if (refusal !== undefined) {
            state.refusals.push({
                path: prefix === "" ? null : prefix,
                error: malformedInput(MACOS_PKG_FORMAT, refusal, { field: "name" }),
            });
            continue;
        }
        const nameBytes = Buffer.byteLength(name, "utf8");
        const pathBytes = prefixBytes === 0 ? nameBytes : prefixBytes + 1 + nameBytes;
        if (state.totalPathBytes + pathBytes > MACOS_PKG_MAX_TOC_PATH_BYTES)
            return err(macosPkgLimitFailure(`XAR TOC expanded paths exceed ${String(MACOS_PKG_MAX_TOC_PATH_BYTES)} bytes`, {
                name: "macos_pkg_toc_path_bytes",
                maximum: MACOS_PKG_MAX_TOC_PATH_BYTES,
                required: state.totalPathBytes + pathBytes,
            }, "name"));
        state.totalPathBytes += pathBytes;
        const path = prefix === "" ? name : `${prefix}/${name}`;
        const typeElement = childElement(file, "type");
        const type = (typeElement?.textContent ?? "file").trim() || "file";
        const data = parseData(file);
        if (!data.ok) {
            state.refusals.push({ path, error: data.error });
        }
        else {
            state.files.push({
                id: file.getAttribute("id") || null,
                path,
                type,
                typeLink: typeElement?.getAttribute("link")?.trim() || null,
                mode: parseMode(childText(file, "mode")),
                data: data.value,
                link: childText(file, "link") ?? null,
            });
        }
        const nested = walkFiles(file, path, pathBytes, state);
        if (!nested.ok)
            return nested;
    }
    return ok(undefined);
};
export const parseXarTocXml = (xmlBytes) => {
    let text;
    try {
        text = decodeStrictUtf8(xmlBytes, "strip-signature");
    }
    catch (cause) {
        return err(malformedInput(MACOS_PKG_FORMAT, "XAR TOC XML is not UTF-8", {
            field: "toc",
            cause,
        }));
    }
    const document = parseXmlDocumentWithinNodeLimit(text, {
        maximumNodes: MACOS_PKG_MAX_TOC_XML_NODES,
        lineEndings: "preserve",
    });
    if (!document.ok) {
        const failure = document.error;
        if (failure instanceof ParseFailureError && failure.kind === "limit")
            return err(failure);
        return err(failure instanceof ParseFailureError
            ? malformedInput(MACOS_PKG_FORMAT, failure.failure.detail, {
                field: "toc",
                cause: failure,
            })
            : macosPkgLimitFailure(`XAR TOC XML exceeds ${String(MACOS_PKG_MAX_TOC_XML_NODES)} nodes`, {
                name: "macos_pkg_toc_xml_nodes",
                maximum: failure.maximum,
                required: failure.required,
            }, "toc"));
    }
    return parseXarTocDocument(document.value);
};
const parseXarTocDocument = (document) => {
    const root = document.documentElement;
    if (root === null || root.tagName !== "xar")
        return err(malformedInput(MACOS_PKG_FORMAT, "XAR TOC root is not <xar>", {
            field: "toc",
        }));
    const toc = childElement(root, "toc");
    if (toc === undefined)
        return err(malformedInput(MACOS_PKG_FORMAT, "XAR TOC omits <toc>", { field: "toc" }));
    const state = {
        files: [],
        metadataRanges: [],
        refusals: [],
        visitedFiles: 0,
        totalPathBytes: 0,
    };
    const walked = walkFiles(toc, "", 0, state);
    if (!walked.ok)
        return walked;
    const signature = childElement(toc, "signature");
    const xSignature = childElement(toc, "x-signature");
    const signatures = [
        parseSignature(signature, "signature"),
        parseSignature(xSignature, "x-signature"),
    ].filter((record) => record !== null);
    for (const element of [
        childElement(toc, "checksum"),
        signature,
        xSignature,
    ]) {
        const range = element === undefined ? undefined : heapRange(element, "size");
        if (range !== undefined)
            state.metadataRanges.push(range);
    }
    return ok({
        files: state.files,
        signatures,
        metadataRanges: state.metadataRanges,
        refusals: state.refusals,
    });
};
export const xarRecordCarriesData = (file) => file.type === "file" ||
    (file.type === "hardlink" && file.typeLink === "original");
export const heapRangeRefusal = (file, heapLength) => {
    const data = file.data;
    if (data === null)
        return undefined;
    if (!Number.isSafeInteger(data.offset) ||
        !Number.isSafeInteger(data.length) ||
        data.offset < 0 ||
        data.length < 0 ||
        data.offset + data.length > heapLength)
        return truncatedInput(MACOS_PKG_FORMAT, `XAR file ${file.path} heap range ${String(data.offset)}+${String(data.length)} exceeds the ${String(heapLength)}-byte heap`, { field: "data" });
    return undefined;
};
