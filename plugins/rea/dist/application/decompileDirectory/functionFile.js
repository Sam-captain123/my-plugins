import { createHash } from "node:crypto";
export const encodeFunctionFile = (input) => {
    const commonHeader = [
        "// rea decompile_all",
        `// name: ${headerValue(input.procedure.name ?? "")}`,
        `// address: ${headerValue(input.procedure.address)}`,
        ...bodyLines(input.body),
        `// provider: ${headerValue(providerLine(input.identity))}`,
        `// analysis_profile: ${input.identity.analysisProfileDigest ?? "unavailable"}`,
    ].join("\n");
    const representationHeader = [
        `// pseudocode_language: ${headerValue(input.pseudocodeRepresentation?.language ?? "unavailable")}`,
        `// pseudocode_representation: ${headerValue(input.pseudocodeRepresentation?.representation ?? "unavailable")}`,
        `// pseudocode_source: ${headerValue(pseudocodeSourceLine(input.providerSource))}`,
    ].join("\n");
    const limitations = limitationLines(input.limitations).join("\n");
    const disclosure = "// pseudocode: provider-specific; not original source";
    const header = `${commonHeader}\n${representationHeader}\n${limitations}\n${disclosure}` +
        "; .c extension is resume-stable path naming only and does not establish C syntax";
    const bodyOffset = Buffer.byteLength(header) + 2;
    const bytes = Buffer.from(`${header}\n\n${input.pseudocode}`, "utf8");
    return {
        bytes,
        legacyDigest: () => createHash("sha256")
            .update(`${commonHeader}\n${limitations}\n${disclosure}\n\n`)
            .update(bytes.subarray(bodyOffset))
            .digest("hex"),
    };
};
export const bodyRecord = (body) => body.available
    ? {
        available: true,
        ranges: body.ranges.map((range) => ({
            start: range.start,
            end: range.end,
        })),
        non_contiguous: body.non_contiguous,
    }
    : { available: false, reason: body.reason };
const bodyLines = (body) => body.available
    ? [
        "// body: available",
        ...body.ranges.map((range) => `// range: ${headerValue(range.start)}-${headerValue(range.end)} inclusive`),
        `// non_contiguous: ${body.non_contiguous ? "true" : "false"}`,
    ]
    : ["// body: unavailable", `// body_reason: ${headerValue(body.reason)}`];
const limitationLines = (limitations) => {
    const joined = limitations
        .map((limitation) => headerValue(limitation))
        .filter((limitation) => limitation.length > 0)
        .join("; ");
    if (joined.length <= 4_000)
        return [`// limitations: ${joined.length === 0 ? "none" : joined}`];
    return [
        `// limitations: ${joined.slice(0, 4_000)}`,
        "// limitations_truncated: true; decompile-index.json keeps the complete list",
    ];
};
const providerLine = (identity) => `${identity.provider.name} ${identity.provider.version ?? "unknown"} (${identity.provider.id})`;
const pseudocodeSourceLine = (source) => source?.status === "reported" ? source.source.kind : "unavailable";
const headerValue = (value) => value.replace(/[\u0000-\u001f\u007f]/gu, " ").slice(0, 2_000);
