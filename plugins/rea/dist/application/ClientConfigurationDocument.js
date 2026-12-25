import { CordisDocumentError } from "./DshCordisYaml.js";
import { parseClientToml, serializeCodexConfiguration, serializeGrokConfiguration, } from "./ClientConfigurationToml.js";
import { serializeVibeConfiguration, VibeConfigurationEditError, } from "./VibeConfigurationToml.js";
import { GooseConfigurationYamlError, parseGooseConfigurationYaml, stringifyGooseConfigurationYaml, editGooseConfigurationYaml, } from "./GooseConfigurationYaml.js";
import { parseDshCordisDocument, serializeDshDocument, editDshDocument, dshClientRegistrationEntry, } from "./DshCordisPatch.js";
import { editHermesConfigurationYaml, HermesConfigurationEditError, parseHermesConfigurationYaml, stringifyHermesConfigurationYaml, } from "./HermesConfigurationYaml.js";
import { applyEdits, createScanner, format as formatJson, getNodeValue, parseTree, printParseErrorCode, } from "jsonc-parser";
import { z } from "zod";
import { err, ok } from "../domain/result.js";
import { errorMessage } from "../kernel/errorMessage.js";
import { PRODUCT_IDENTITY } from "../identity.js";
import { clientConfigurationRecordSchema, isEmptyClientConfigurationText, } from "./ClientConfigurationValues.js";
/** The supported Muse settings format, shared by its reader and writer. */
export const MUSE_SETTINGS_SCHEMA_VERSION = 1;
export const clientConfigurationEnvironmentKey = (dialect) => dialect === "opencode" ||
    dialect === "opencode_v2" ||
    dialect === "fx" ||
    dialect === "kilo"
    ? "environment"
    : dialect === "goose"
        ? "envs"
        : "env";
export const clientServerRowsReplace = (dialect) => dialect === "opencode_v2" || dialect === "mastracode";
/** Required document version metadata is separate from registration ownership. */
export const clientConfigurationHasRequiredVersion = ({ dialect, document, }) => dialect !== "muse" ||
    document.schema_version === MUSE_SETTINGS_SCHEMA_VERSION;
export const clientConfigurationServersKey = (format) => {
    switch (format) {
        case "toml":
        case "grok":
        case "vibe":
        case "hermes":
            return "mcp_servers";
        case "opencode":
        case "zcode":
        case "kilo":
            return "mcp";
        case "amp":
            return "amp.mcpServers";
        case "zed":
            return "context_servers";
        case "goose":
            return "extensions";
        case "vscode":
            return "servers";
        default:
            return "mcpServers";
    }
};
const JSONC_READER = {
    syntax: "json",
    native: "jsonc",
    bom: "accept",
    emptyFile: "no-settings",
};
const STRICT_JSON_REPAIRED_READER = {
    syntax: "json",
    native: "json",
    repairsJsonc: true,
    bom: "accept",
    emptyFile: "no-settings",
};
const STRICT_JSON_READER = {
    syntax: "json",
    native: "json",
    bom: "reject",
    emptyFile: "no-settings",
};
const CLIENT_CONFIGURATION_READERS = {
    json: JSONC_READER,
    vscode: JSONC_READER,
    opencode: JSONC_READER,
    commandcode: JSONC_READER,
    omp: JSONC_READER,
    amp: JSONC_READER,
    zed: JSONC_READER,
    kilo: JSONC_READER,
    copilot_cli: STRICT_JSON_REPAIRED_READER,
    copilot_cli_project: STRICT_JSON_REPAIRED_READER,
    fx: STRICT_JSON_REPAIRED_READER,
    // Claude Code loads `.claude.json` with strict JSON.parse after a UTF-8 BOM,
    // so comments and trailing commas it rejects must not be admitted as JSONC.
    claude_code: { ...STRICT_JSON_READER, bom: "accept" },
    // Muse Code reads `settings.json` with a required numeric `schema_version`.
    muse: STRICT_JSON_READER,
    kimi: STRICT_JSON_READER,
    lm_studio: STRICT_JSON_READER,
    mastracode: STRICT_JSON_READER,
    zcode: STRICT_JSON_READER,
    pi: { ...STRICT_JSON_READER, emptyFile: "reject" },
    zcode_fallback: { ...STRICT_JSON_READER, emptyFile: "reject" },
    toml: { syntax: "toml" },
    grok: { syntax: "toml" },
    vibe: { syntax: "toml" },
    goose: { syntax: "yaml", parse: parseGooseConfigurationYaml },
    hermes: { syntax: "yaml", parse: parseHermesConfigurationYaml },
    dsh: { syntax: "yaml" },
};
const clientConfigurationReader = (format) => CLIENT_CONFIGURATION_READERS[format];
export const clientConfigurationSyntaxName = (format) => {
    const reader = clientConfigurationReader(format);
    if (reader.syntax === "toml")
        return "TOML";
    if (reader.syntax === "yaml")
        return "YAML";
    return reader.native === "json" && reader.repairsJsonc !== true
        ? "JSON"
        : "JSONC";
};
const parseDocument = (text, format, root = "The configuration root") => {
    const reader = clientConfigurationReader(format);
    if (reader.syntax === "toml")
        return { document: requireObject(parseClientToml(text), root) };
    const repair = reader.syntax === "json" && reader.repairsJsonc === true;
    if ((reader.syntax === "yaml" || reader.emptyFile === "no-settings") &&
        isEmptyClientConfigurationText(text))
        return repair ? { document: {}, requiresRewrite: true } : { document: {} };
    if (reader.syntax === "yaml") {
        if (reader.parse === undefined)
            throw new TypeError(`${format} configuration has a dedicated parser`);
        return { document: requireObject(reader.parse(text), root) };
    }
    if (reader.native === "json") {
        const input = !repair && reader.bom === "accept" ? text.replace(/^\uFEFF/, "") : text;
        try {
            return { document: requireObject(JSON.parse(input), root) };
        }
        catch (cause) {
            if (!repair || !(cause instanceof SyntaxError))
                throw cause;
        }
    }
    const errors = [];
    const jsonText = text.startsWith("\uFEFF") ? ` ${text.slice(1)}` : text;
    const tree = parseTree(jsonText, errors, { allowTrailingComma: true });
    const firstError = errors[0];
    if (firstError !== undefined)
        throw new SyntaxError(`Invalid JSON/JSONC at offset ${firstError.offset}: ${printParseErrorCode(firstError.error)}`);
    return {
        document: requireObject(tree === undefined ? undefined : getNodeValue(tree), root),
        ...(repair ? { requiresRewrite: true } : {}),
    };
};
class ClientConfigurationShapeError extends TypeError {
}
const requireObject = (value, description) => {
    const parsed = clientConfigurationRecordSchema.safeParse(value);
    if (parsed.success)
        return parsed.data;
    throw new ClientConfigurationShapeError(`${description} must be an object`, {
        cause: parsed.error,
    });
};
const parseZcodeFallbackConfiguration = (text) => {
    const { document } = parseDocument(text, "zcode_fallback", "ZCode fallback root");
    return {
        document,
        servers: document.mcpServers === undefined
            ? {}
            : requireObject(document.mcpServers, "ZCode fallback mcpServers"),
        serversPath: ["mcpServers"],
        dialect: "zcode_fallback",
        environmentKey: "env",
        legacyServers: {},
    };
};
const OPENCODE_V2_MCP_SETTINGS = new Set(["servers", "timeout"]);
const fxConfigurationServersKey = (document) => {
    const legacy = Object.hasOwn(document, "mcp");
    if (legacy && Object.hasOwn(document, "mcpServers"))
        throw new ClientConfigurationShapeError('Fx profile contains both "mcp" and "mcpServers". Consolidate these into one server table before registering so existing servers remain visible.');
    return legacy ? "mcp" : "mcpServers";
};
const readClientDocument = (text, format, ambiguity = "refuse") => {
    if (format === "zcode_fallback")
        return parseZcodeFallbackConfiguration(text);
    if (format === "dsh")
        return parseDshCordisDocument(text);
    const { document, requiresRewrite } = parseDocument(text, format);
    if (format === "vibe")
        return parseVibeConfigurationDocument(document);
    if (format === "copilot_cli_project" &&
        !Object.hasOwn(document, "mcpServers")) {
        const serverLike = (value) => {
            const entry = clientConfigurationRecordSchema.safeParse(value);
            return (entry.success &&
                ["command", "url", "type"].some((key) => typeof entry.data[key] === "string"));
        };
        const wrapper = clientConfigurationRecordSchema.safeParse(document.servers);
        if (wrapper.success &&
            !serverLike(wrapper.data) &&
            Object.values(wrapper.data).some(serverLike))
            throw new ClientConfigurationShapeError('Copilot CLI reads mcpServers or a bare server map, not the VS Code "servers" wrapper. Select --agent vscode for that document.');
        const entries = Object.values(document);
        if (entries.length > 0 && entries.every(serverLike))
            return {
                document,
                ...(requiresRewrite === undefined ? {} : { requiresRewrite }),
                servers: document,
                serversPath: [],
                dialect: format,
                environmentKey: "env",
                legacyServers: {},
            };
    }
    const environmentKey = clientConfigurationEnvironmentKey(format);
    const serversKey = format === "fx"
        ? fxConfigurationServersKey(document)
        : // A Muse document that already uses the legacy table keeps it: writing the
            // canonical table beside it would leave both present, which is the state that
            // disables MCP for the session.
            format === "muse" &&
                document.mcpServers === undefined &&
                document.mcp_servers !== undefined
                ? "mcp_servers"
                : clientConfigurationServersKey(format);
    // Muse Code disables MCP for the whole session when both the canonical
    // `mcpServers` table and the legacy `mcp_servers` table are present, so a
    // registration written into either one would be ignored without an error the
    // user could see. Refuse instead of picking a table.
    // A removal establishes ownership from either table, so it reads the
    // ambiguous document instead of refusing it; only a write must choose one.
    if (format === "muse" &&
        ambiguity === "refuse" &&
        document.mcpServers !== undefined &&
        document.mcp_servers !== undefined)
        throw new ClientConfigurationShapeError(`Muse Code holds both "mcpServers" and the legacy "mcp_servers"; it disables MCP for the session when both exist, so REA will not choose one. Keep a single table (preferably "mcpServers") and run setup again.`);
    // Only version 1 is supported. The writer supplies missing versions;
    // ownership-only removal still reads unsupported settings without changing them.
    if (format === "muse" &&
        ambiguity === "refuse" &&
        Object.hasOwn(document, "schema_version") &&
        document.schema_version !== MUSE_SETTINGS_SCHEMA_VERSION)
        throw new ClientConfigurationShapeError(`Muse Code requires "schema_version": 1, and this settings file stores ${JSON.stringify(document.schema_version)}. Set it to 1 and run setup again.`);
    const value = document[serversKey];
    const servers = value === undefined ? {} : requireObject(value, `"${serversKey}"`);
    if (format === "zcode") {
        const nested = servers.servers;
        return {
            document,
            servers: nested === undefined
                ? {}
                : requireObject(nested, `"${serversKey}.servers"`),
            serversPath: [serversKey, "servers"],
            dialect: format,
            environmentKey,
            legacyServers: {},
        };
    }
    const native = servers.servers;
    if (format !== "opencode" ||
        native === undefined ||
        (typeof native === "object" &&
            native !== null &&
            "type" in native &&
            typeof native.type === "string")) {
        // A removal must see a row that lives only in the other table, so a preserved
        // Muse document exposes the legacy rows too.
        const legacyRows = format === "muse" &&
            ambiguity === "preserve" &&
            serversKey !== "mcp_servers"
            ? document.mcp_servers
            : undefined;
        return {
            document,
            ...(requiresRewrite === undefined ? {} : { requiresRewrite }),
            servers,
            serversPath: [serversKey],
            dialect: format,
            environmentKey,
            legacyServers: legacyRows === undefined
                ? {}
                : requireObject(legacyRows, '"mcp_servers"'),
            ...(legacyRows === undefined ? {} : { legacyServersKey: "mcp_servers" }),
        };
    }
    return {
        document,
        servers: requireObject(native, `"${serversKey}.servers"`),
        serversPath: [serversKey, "servers"],
        dialect: "opencode_v2",
        environmentKey,
        legacyServersKey: serversKey,
        legacyServers: Object.fromEntries(Object.entries(servers).filter(([name]) => !OPENCODE_V2_MCP_SETTINGS.has(name))),
    };
};
const isNativeDocumentError = (cause) => cause instanceof CordisDocumentError ||
    cause instanceof GooseConfigurationYamlError ||
    cause instanceof HermesConfigurationEditError ||
    cause instanceof VibeConfigurationEditError;
export const parseClientConfiguration = (text, format, 
/** Removal paths keep both tables so an owned row stays removable. */
ambiguity = "refuse") => {
    if (format === undefined || format === "unsupported")
        return err({
            kind: "unsupported",
            detail: "client does not have a supported MCP config format",
        });
    try {
        return ok(readClientDocument(text, format, ambiguity));
    }
    catch (cause) {
        if (isNativeDocumentError(cause))
            return err({ kind: "document", detail: cause.message, cause });
        return err({
            kind: cause instanceof ClientConfigurationShapeError ? "shape" : "syntax",
            detail: errorMessage(cause),
            cause,
        });
    }
};
export const openCodeDisabled = ({ enabled, disabled }, dialect) => dialect === "opencode" && enabled !== undefined
    ? typeof enabled === "boolean"
        ? !enabled
        : enabled
    : disabled;
export const effectiveClientServer = (parsed, name) => {
    const native = Object.hasOwn(parsed.servers, name);
    const value = native
        ? parsed.servers[name]
        : Object.hasOwn(parsed.legacyServers, name)
            ? parsed.legacyServers[name]
            : undefined;
    if ((parsed.dialect !== "opencode" && parsed.dialect !== "opencode_v2") ||
        typeof value !== "object" ||
        value === null ||
        Array.isArray(value))
        return value;
    const entry = value;
    const disabled = openCodeDisabled(entry, parsed.dialect === "opencode_v2" && native ? "opencode_v2" : "opencode");
    const { enabled: _enabled, disabled: _disabled, ...registration } = entry;
    return disabled === undefined ? registration : { ...registration, disabled };
};
export const clientServerForEdit = (parsed, name) => Object.hasOwn(parsed.servers, name)
    ? parsed.servers[name]
    : parsed.dialect === "opencode_v2"
        ? effectiveClientServer(parsed, name)
        : undefined;
const parseVibeConfigurationDocument = (document) => {
    if (document.enable_mcp !== undefined &&
        typeof document.enable_mcp !== "boolean")
        throw new ClientConfigurationShapeError('Mistral Vibe CLI setting "enable_mcp" must be a boolean');
    const raw = document.mcp_servers;
    const servers = Object.create(null);
    const duplicates = Object.create(null);
    if (raw !== undefined) {
        if (!Array.isArray(raw))
            throw new ClientConfigurationShapeError('"mcp_servers" must be an array of tables');
        for (const entry of raw) {
            const table = requireObject(entry, 'Each "mcp_servers" entry');
            if (typeof table.name !== "string" || table.name.trim().length === 0)
                throw new ClientConfigurationShapeError('Each "mcp_servers" entry must define a non-empty string "name"');
            if (Object.hasOwn(servers, table.name))
                (duplicates[table.name] ??= []).push(servers[table.name]);
            servers[table.name] = table;
        }
    }
    return {
        document,
        servers,
        serversPath: ["mcp_servers"],
        dialect: "vibe",
        environmentKey: "env",
        legacyServers: {},
        ...(Object.keys(duplicates).length === 0
            ? {}
            : { duplicateServers: duplicates }),
    };
};
/**
 * Return `parsed.document` with `servers` at its server table. A separately parsed
 * legacy member named in `removeLegacy` is removed from its own table. The
 * platform names the environment identity a Cordis entry is written with.
 */
export const withClientServers = (parsed, servers, platform, removeLegacy) => {
    if (parsed.dialect === "dsh")
        return Object.hasOwn(servers, PRODUCT_IDENTITY.mcpServerKey)
            ? editDshDocument(parsed, {
                desired: clientConfigurationRecordSchema.parse(servers[PRODUCT_IDENTITY.mcpServerKey]),
                platform,
            })
            : editDshDocument(parsed);
    if (parsed.dialect === "vibe")
        return withVibeServers(parsed.document, servers);
    if (parsed.serversPath.length === 0)
        return { ...servers };
    const [key = "", nested] = parsed.serversPath;
    const outerValue = parsed.document[key];
    const outer = outerValue === undefined
        ? {}
        : clientConfigurationRecordSchema.parse(outerValue);
    const document = {
        ...parsed.document,
        [key]: nested === undefined ? servers : { ...outer, [nested]: servers },
    };
    const legacyKey = parsed.legacyServersKey;
    if (removeLegacy !== undefined &&
        legacyKey !== undefined &&
        Object.hasOwn(parsed.legacyServers, removeLegacy)) {
        const legacy = clientConfigurationRecordSchema.parse(document[legacyKey]);
        delete legacy[removeLegacy];
        document[legacyKey] = legacy;
    }
    return document;
};
const withVibeServers = (document, servers) => {
    const key = PRODUCT_IDENTITY.mcpServerKey;
    const existing = Array.isArray(document.mcp_servers)
        ? document.mcp_servers
        : [];
    const next = [];
    let inserted = false;
    const desired = Object.hasOwn(servers, key) ? servers[key] : undefined;
    for (const item of existing) {
        const table = clientConfigurationRecordSchema.safeParse(item);
        if (table.success && table.data.name === key) {
            if (desired !== undefined && !inserted) {
                next.push(desired);
                inserted = true;
            }
            continue;
        }
        next.push(item);
    }
    if (desired !== undefined && !inserted)
        next.push(desired);
    if (next.length === 0) {
        const { mcp_servers: removed, ...rest } = document;
        void removed;
        return rest;
    }
    return { ...document, mcp_servers: next };
};
const valueAt = (document, path) => {
    let current = document;
    for (const key of path) {
        const object = clientConfigurationRecordSchema.safeParse(current);
        if (!object.success || !Object.hasOwn(object.data, key))
            return undefined;
        current = object.data[key];
    }
    return current;
};
const grokServerListedDisabled = (document, serverKey) => Array.isArray(document.disabled_mcp_servers) &&
    document.disabled_mcp_servers.includes(serverKey);
export const OMP_DISABLED_SERVERS_KEY = "disabledServers";
const ompServerListedDisabled = (document, serverKey) => {
    const listed = document[OMP_DISABLED_SERVERS_KEY];
    return Array.isArray(listed) && listed.includes(serverKey);
};
const OMP_ENABLED_SERVERS_KEY = "enabledServers";
export const clientServerForcedEnabled = (parsed, serverKey) => {
    if (parsed.dialect !== "omp")
        return false;
    const listed = parsed.document[OMP_ENABLED_SERVERS_KEY];
    return Array.isArray(listed) && listed.includes(serverKey);
};
export const clientServerListedDisabled = (parsed, serverKey) => (parsed.dialect === "grok" &&
    grokServerListedDisabled(parsed.document, serverKey)) ||
    (parsed.dialect === "omp" &&
        ompServerListedDisabled(parsed.document, serverKey));
const JSON_COMMA = 5;
const nextJsoncToken = (text, offset) => {
    const scanner = createScanner(text, true);
    scanner.setPosition(offset);
    const kind = scanner.scan();
    return { kind, offset: scanner.getTokenOffset() };
};
const isJsonMember = (property, key) => property.children?.length === 2 && property.children[0]?.value === key;
const effectiveJsonProperty = (object, key) => object.children?.findLast((property) => isJsonMember(property, key));
const effectiveJsonObject = (root, path) => {
    let node = root;
    for (const key of path) {
        if (node?.type !== "object")
            return undefined;
        node = effectiveJsonProperty(node, key)?.children?.[1];
    }
    return node?.type === "object" ? node : undefined;
};
const NO_SHADOWED_SERVERS = Object.freeze({
    servers: [],
    legacyServers: [],
});
const JSON_STRING = 10;
const JSON_EOF = 17;
const hasRepeatedJsonString = (text, name) => {
    const scanner = createScanner(text, true);
    let matches = 0;
    for (let token = scanner.scan(); token !== JSON_EOF; token = scanner.scan()) {
        if (token === JSON_STRING && scanner.getTokenValue() === name) {
            matches += 1;
            if (matches === 2)
                return true;
        }
    }
    return false;
};
const shadowedJsonMembers = (object, name) => (object?.children ?? [])
    .filter((property) => isJsonMember(property, name))
    .slice(0, -1)
    .map((property) => {
    const value = property.children?.[1];
    return value === undefined ? undefined : getNodeValue(value);
});
export const shadowedClientServers = (text, parsed, name) => {
    if (parsed.dialect === "vibe")
        return {
            servers: parsed.duplicateServers?.[name] ?? [],
            legacyServers: [],
        };
    if (parsed.dialect === "toml" ||
        parsed.dialect === "grok" ||
        parsed.dialect === "hermes" ||
        parsed.dialect === "dsh" ||
        !hasRepeatedJsonString(text, name))
        return NO_SHADOWED_SERVERS;
    const root = parseTree(text, [], { allowTrailingComma: true });
    return {
        servers: shadowedJsonMembers(effectiveJsonObject(root, parsed.serversPath), name),
        legacyServers: parsed.legacyServersKey !== undefined &&
            Object.hasOwn(parsed.legacyServers, name)
            ? shadowedJsonMembers(effectiveJsonObject(root, [parsed.legacyServersKey]), name)
            : [],
    };
};
const applyFormattedJsonEdit = (text, edit) => {
    const edited = applyEdits(text, [edit]);
    let begin = edit.offset;
    let end = edit.offset + edit.content.length;
    if (edit.length === 0) {
        while (begin > 0 && !"\r\n".includes(edited.charAt(begin - 1)))
            begin -= 1;
        while (end < edited.length && !"\r\n".includes(edited.charAt(end)))
            end += 1;
    }
    return applyEdits(edited, formatJson(edited, { offset: begin, length: end - begin }, { insertSpaces: true, tabSize: 2, eol: "\n", keepLines: false }));
};
const jsonChildRemovalEdits = (text, object, properties) => {
    const siblings = object.children ?? [];
    const removed = new Set(properties);
    const anyKept = siblings.some((member) => !removed.has(member));
    const separators = siblings.map((member) => nextJsoncToken(text, member.offset + member.length));
    const whitespaceOnly = (from, to) => /^[\t\n\r ]*$/u.test(text.slice(from, to));
    const edits = [];
    let earlierKept = false;
    for (const [index, member] of siblings.entries()) {
        const separator = separators[index];
        const next = siblings[index + 1];
        if (separator.kind !== JSON_COMMA && next !== undefined)
            throw new TypeError("JSON property separator was not found");
        if (removed.has(member)) {
            const gapStart = index === 0 ? object.offset + 1 : separators[index - 1].offset + 1;
            const memberEnd = member.offset + member.length;
            const start = whitespaceOnly(gapStart, member.offset)
                ? gapStart
                : member.offset;
            const closing = separator.kind === JSON_COMMA && next === undefined
                ? nextJsoncToken(text, separator.offset + 1).offset
                : separator.offset;
            const end = !anyKept &&
                next === undefined &&
                whitespaceOnly(memberEnd, separator.offset) &&
                whitespaceOnly(separator.kind === JSON_COMMA ? separator.offset + 1 : closing, closing)
                ? closing
                : memberEnd;
            edits.push({ offset: start, length: end - start, content: "" });
            if (end > separator.offset)
                continue;
        }
        else
            earlierKept = true;
        const keepSeparator = next === undefined ? anyKept : earlierKept && !removed.has(next);
        if (separator.kind === JSON_COMMA && !keepSeparator)
            edits.push({ offset: separator.offset, length: 1, content: "" });
    }
    return edits;
};
const deleteJsonMembers = (text, object, properties) => applyEdits(text, jsonChildRemovalEdits(text, object, properties));
const jsonValueEdits = (text, node, value) => {
    if (node.type === "object") {
        const record = clientConfigurationRecordSchema.safeParse(value);
        if (record.success) {
            const members = node.children ?? [];
            const effective = new Map();
            const removed = [];
            for (const member of members) {
                const key = member.children?.[0]?.value;
                if (typeof key !== "string")
                    continue;
                if (!Object.hasOwn(record.data, key) ||
                    record.data[key] === undefined) {
                    removed.push(member);
                    continue;
                }
                const child = member.children?.[1];
                if (child !== undefined)
                    effective.set(key, child);
            }
            const edits = jsonChildRemovalEdits(text, node, removed);
            const added = [];
            for (const [key, next] of Object.entries(record.data)) {
                if (next === undefined)
                    continue;
                const child = effective.get(key);
                if (child === undefined)
                    added.push(`${JSON.stringify(key)}:${JSON.stringify(next)}`);
                else
                    edits.push(...jsonValueEdits(text, child, next));
            }
            if (added.length > 0)
                edits.push({
                    offset: node.offset + 1,
                    length: 0,
                    content: added.join(",") +
                        (members.some((member) => !removed.includes(member)) ? "," : ""),
                });
            return edits;
        }
    }
    if (node.type === "array" && Array.isArray(value)) {
        const children = node.children ?? [];
        const edits = jsonChildRemovalEdits(text, node, children.slice(value.length));
        for (const [index, child] of children.slice(0, value.length).entries())
            edits.push(...jsonValueEdits(text, child, value[index] ?? null));
        if (value.length > children.length) {
            const previous = children.at(-1);
            edits.push({
                offset: previous === undefined
                    ? node.offset + 1
                    : previous.offset + previous.length,
                length: 0,
                content: (previous === undefined ? "" : ",") +
                    value
                        .slice(children.length)
                        .map((entry) => JSON.stringify(entry ?? null))
                        .join(","),
            });
        }
        return edits;
    }
    return Object.is(node.value, value)
        ? []
        : [
            {
                offset: node.offset,
                length: node.length,
                content: JSON.stringify(value),
            },
        ];
};
const JSON_CLOSE_BRACE = 2;
const JSON_CLOSE_BRACKET = 4;
const JSON_LINE_COMMENT = 12;
const JSON_BLOCK_COMMENT = 13;
const strictJsonSyntax = (source) => {
    const text = source.startsWith("\uFEFF") ? source.slice(1) : source;
    const scanner = createScanner(text, false);
    const edits = [];
    for (let token = scanner.scan(); token !== JSON_EOF; token = scanner.scan()) {
        const offset = scanner.getTokenOffset();
        if (token === JSON_LINE_COMMENT || token === JSON_BLOCK_COMMENT)
            edits.push({ offset, length: scanner.getTokenLength(), content: " " });
        else if (token === JSON_COMMA) {
            const next = nextJsoncToken(text, offset + 1);
            if (next.kind === JSON_CLOSE_BRACE || next.kind === JSON_CLOSE_BRACKET)
                edits.push({ offset, length: 1, content: "" });
        }
    }
    return applyEdits(text, edits);
};
const editJsonMember = (text, path, value, removeShadowedMembers) => {
    let object = parseTree(text, [], { allowTrailingComma: true });
    for (const [index, key] of path.entries()) {
        if (object?.type !== "object")
            throw new TypeError("JSON edit parent is not an object");
        const property = effectiveJsonProperty(object, key);
        const member = property?.children?.[1];
        if (property === undefined || member === undefined) {
            if (value === undefined)
                return ok(text);
            const content = `${JSON.stringify(key)}: ${JSON.stringify(path
                .slice(index + 1)
                .reduceRight((nested, name) => ({ [name]: nested }), value))}`;
            const previous = object.children?.at(-1);
            return ok(applyFormattedJsonEdit(text, previous === undefined
                ? { offset: object.offset + 1, length: 0, content }
                : {
                    offset: previous.offset + previous.length,
                    length: 0,
                    content: `,${content}`,
                }));
        }
        if (index < path.length - 1) {
            object = member;
            continue;
        }
        if (value !== undefined)
            return ok(applyEdits(text, jsonValueEdits(text, member, value)));
        if (object.children?.some((sibling) => sibling !== property && isJsonMember(sibling, key)))
            return removeShadowedMembers
                ? ok(deleteJsonMembers(text, object, (object.children ?? []).filter((sibling) => isJsonMember(sibling, key))))
                : err({ kind: "shadowed_member", path });
        return ok(deleteJsonMembers(text, object, [property]));
    }
    throw new TypeError("JSON edit path is empty");
};
const editClientDocument = (document, format, originalText, editedPaths, options = {}) => {
    if (format === undefined || format === "unsupported")
        throw new TypeError("client does not have a supported MCP config format");
    if (format === "toml")
        return ok(serializeCodexConfiguration(document, originalText));
    if (format === "grok")
        return ok(serializeGrokConfiguration(document, originalText));
    if (format === "vibe")
        return ok(serializeVibeConfiguration(document, originalText));
    if (format === "hermes")
        return ok(serializeHermesConfiguration(document, originalText));
    if (format === "goose") {
        if (originalText === undefined || editedPaths === undefined)
            return ok(stringifyGooseConfigurationYaml(document));
        let text = originalText;
        for (const path of editedPaths)
            text = editGooseConfigurationYaml(text, path, valueAt(document, path));
        return ok(text);
    }
    if (format === "dsh")
        return ok(serializeDshDocument(document));
    if (originalText === undefined ||
        isEmptyClientConfigurationText(originalText))
        return ok(`${JSON.stringify(document, null, 2)}\n`);
    let text = originalText;
    if (editedPaths === undefined) {
        const root = parseTree(text, [], { allowTrailingComma: true });
        if (root === undefined)
            throw new TypeError("JSON document is missing");
        text = applyEdits(text, jsonValueEdits(text, root, document));
    }
    for (const path of editedPaths ?? []) {
        const edited = editJsonMember(text, path, valueAt(document, path), options.removeShadowedMembersAt?.some((allowed) => allowed.length === path.length &&
            allowed.every((key, index) => key === path[index])) ?? false);
        if (!edited.ok)
            return edited;
        text = edited.value;
    }
    const reader = clientConfigurationReader(format);
    return ok(reader.syntax === "json" && reader.repairsJsonc === true
        ? strictJsonSyntax(text)
        : text);
};
export const serializeClientConfiguration = (...args) => {
    try {
        return editClientDocument(...args);
    }
    catch (cause) {
        return isNativeDocumentError(cause)
            ? err({ kind: "document", detail: cause.message, cause })
            : err({ kind: "serialize", cause });
    }
};
export const clientServerPath = (parsed, name) => [...parsed.serversPath, name];
/** Key path of a present row in the separately parsed legacy table. */
export const legacyClientServerPath = (parsed, name) => parsed.legacyServersKey !== undefined &&
    Object.hasOwn(parsed.legacyServers, name)
    ? [parsed.legacyServersKey, name]
    : undefined;
const serializeHermesConfiguration = (document, originalText) => {
    if (originalText === undefined ||
        isEmptyClientConfigurationText(originalText))
        return stringifyHermesConfigurationYaml(document);
    const serversKey = clientConfigurationServersKey("hermes");
    const servers = document[serversKey];
    const entry = typeof servers === "object" && servers !== null
        ? servers[PRODUCT_IDENTITY.mcpServerKey]
        : undefined;
    return editHermesConfigurationYaml(originalText, [serversKey, PRODUCT_IDENTITY.mcpServerKey], entry);
};
export const clientRegistrationLauncherEntry = (format, command) => {
    const [executable = "rea", ...args] = command;
    switch (format) {
        case "opencode":
        case "opencode_v2":
        case "fx":
        case "kilo":
            return { type: "local", command: [...command] };
        case "goose":
            return { type: "stdio", cmd: executable, args };
        // Write the canonical selector even though Muse can infer it from command.
        case "muse":
            return { type: "stdio", command: executable, args };
        case "vscode":
        case "omp":
        case "pi":
        case "copilot_cli":
        case "copilot_cli_project":
            return { type: "stdio", command: executable, args };
        case "commandcode":
            return { transport: "stdio", command: executable, args };
        case "vibe":
            return {
                name: PRODUCT_IDENTITY.mcpServerKey,
                transport: "stdio",
                command: executable,
                args,
            };
        default:
            return { command: executable, args };
    }
};
export const clientRegistrationEntry = (format, command, environment) => {
    if (format === "dsh")
        return dshClientRegistrationEntry(command, environment);
    const defaults = format === "opencode_v2"
        ? { disabled: false }
        : format === "copilot_cli"
            ? { tools: ["*"] }
            : format === "goose"
                ? {
                    name: PRODUCT_IDENTITY.mcpServerKey,
                    description: "",
                    envs: {},
                    enabled: true,
                }
                : ["opencode", "commandcode", "hermes", "fx", "kilo"].includes(format)
                    ? { enabled: true }
                    : {};
    const environmentKey = clientConfigurationEnvironmentKey(format);
    return {
        ...clientRegistrationLauncherEntry(format, command),
        ...defaults,
        ...(Object.keys(environment).length === 0
            ? {}
            : { [environmentKey]: { ...environment } }),
    };
};
export const parseGeminiMcpPolicy = (parsed) => z
    .object({
    allowed: z.array(z.string()).optional(),
    excluded: z.array(z.string()).optional(),
})
    .passthrough()
    .parse(parsed.document.mcp ?? {});
const normalizeGeminiServerName = (name) => name.toLowerCase().trim();
export const geminiServerPolicyBlock = (policies, serverKey) => {
    const key = normalizeGeminiServerName(serverKey);
    if (policies.some(({ excluded }) => excluded?.some((name) => normalizeGeminiServerName(name) === key)))
        return `Gemini mcp.excluded blocks ${serverKey}. Review the selected settings policies before rerunning setup.`;
    const allowlists = policies.flatMap(({ allowed }) => allowed === undefined ? [] : [allowed]);
    const allowed = allowlists.reduce((previous, current) => {
        if (previous === undefined)
            return current;
        const normalized = new Set(current.map(normalizeGeminiServerName));
        return previous.filter((name) => normalized.has(normalizeGeminiServerName(name)));
    }, undefined);
    if (allowed !== undefined &&
        allowed.length > 0 &&
        !allowed.some((name) => normalizeGeminiServerName(name) === key))
        return `Gemini mcp.allowed does not include ${serverKey}. Review the selected settings policies before rerunning setup.`;
    return undefined;
};
