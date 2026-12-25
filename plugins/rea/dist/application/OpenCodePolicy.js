import { appendAll } from "../domain/appendAll.js";
import { PRODUCT_IDENTITY } from "../identity.js";
import { ok } from "../domain/result.js";
import { isRecord } from "../kernel/isRecord.js";
import { currentUpperLayers, inlineCaution, readConfigurationFile, } from "./ClientConfigurationFiles.js";
const mcpStatements = (document, file) => {
    const experimental = isRecord(document.experimental)
        ? document.experimental.policies
        : undefined;
    return [experimental, document.policies].flatMap((list) => (Array.isArray(list) ? list : []).flatMap((statement) => {
        if (!isRecord(statement))
            return [];
        const { action, resource, effect } = statement;
        if (typeof resource !== "string")
            return [];
        if (effect !== "allow" && effect !== "deny")
            return [];
        const named = action === "mcp.use"
            ? resource
            : action === "integration.use" && resource.startsWith("mcp:")
                ? resource.slice("mcp:".length)
                : undefined;
        return named === undefined ? [] : [{ resource: named, effect, file }];
    }));
};
const matches = (pattern, name, platform) => {
    if (platform === "win32") {
        pattern = pattern.toLowerCase();
        name = name.toLowerCase();
    }
    const positions = new Uint8Array(name.length + 1);
    positions[0] = 1;
    for (let offset = 0; offset < pattern.length; offset++) {
        const character = pattern[offset] === "\\" ? "/" : pattern[offset];
        if (character === "*") {
            for (let index = 1; index < positions.length; index++)
                if (positions[index - 1] === 1)
                    positions[index] = 1;
            continue;
        }
        for (let index = name.length; index > 0; index--)
            positions[index] =
                positions[index - 1] === 1 &&
                    (character === "?" || character === name[index - 1])
                    ? 1
                    : 0;
        positions[0] = 0;
    }
    return positions[name.length] === 1;
};
export const readOpenCodePolicyBlock = async (client, platform, resources) => {
    const statements = [];
    for (const path of (client.configPaths ?? [client.configPath]).toReversed()) {
        const read = await readConfigurationFile(path, "opencode", resources);
        if (!read.ok)
            return read;
        if (read.value !== undefined)
            appendAll(statements, mcpStatements(read.value.document, path));
    }
    const current = await currentUpperLayers(client, resources);
    if (!current.ok)
        return current;
    for (const { document, readOnlyPath } of current.value.inlineConfiguration
        ?.documents ?? [])
        if (readOnlyPath !== undefined)
            appendAll(statements, mcpStatements(document, readOnlyPath));
    const name = PRODUCT_IDENTITY.mcpServerKey;
    const decisive = statements.findLast(({ resource }) => matches(resource, name, platform));
    const fromUpper = current.value.inlineConfiguration?.documents.some(({ readOnlyPath }) => readOnlyPath === decisive?.file);
    return ok(decisive?.effect === "deny"
        ? `OpenCode policy in ${decisive.file} denies mcp.use for the ${name} server, so OpenCode does not load it; REA does not edit policies. Change that statement, then rerun ${PRODUCT_IDENTITY.cliBinary} doctor.${fromUpper === true ? inlineCaution(current.value) : ""}`
        : undefined);
};
