import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisProtocolError, AnalysisResourceConstraintError, fixedAllowanceOptions, init_analysisErrorCore, init_fixedAllowanceRemediation, init_jsonValue, init_safeJson, init_strictUtf8, ownedJsonValueSchema, safeParseJson, strictUtf8Decoder } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { OwnedMcpClient, init_OwnedMcpClient } from "./OwnedMcpClient-Gzz2Ywlf.js";
import { z } from "zod";

// dist/providers/StructuredContentMcpClient.js
var isSchema, StructuredContentMcpClient;
function init_StructuredContentMcpClient() {
	return (init_StructuredContentMcpClient = __esmMin((() => {
		init_OwnedMcpClient();
		isSchema = (value) => typeof value === "object" && value !== null && "~standard" in value;
		StructuredContentMcpClient = class extends OwnedMcpClient {
			#toolResult = { "~standard": {
				version: 1,
				vendor: "rea-mcp-structured-content",
				validate: (input) => {
					const parsed = this._wireCodec().validateResult("tools/call", input);
					if (!parsed.ok) return { issues: [{ message: parsed.reason === "invalid" ? parsed.message : "not-in-era: tools/call" }] };
					if (typeof input === "object" && input !== null && Object.hasOwn(input, "structuredContent")) return { value: {
						...parsed.value,
						structuredContent: input.structuredContent
					} };
					return { value: parsed.value };
				}
			} };
			request(request, schemaOrOptions, options) {
				if (isSchema(schemaOrOptions)) return super.request(request, schemaOrOptions, options);
				if (request.method === "tools/call") return super.request(request, this.#toolResult, schemaOrOptions);
				return super.request(request, schemaOrOptions);
			}
		};
	})))();
}

// dist/providers/Utf8McpResponse.js
var McpHttpUtf8Error, McpHttpMessageLimitError, MCP_HTTP_MAX_MESSAGE_BYTES, messageByteCounter, validateMcpHttpResponse;
function init_Utf8McpResponse() {
	return (init_Utf8McpResponse = __esmMin((() => {
		init_strictUtf8();
		init_analysisErrorCore();
		init_fixedAllowanceRemediation();
		McpHttpUtf8Error = class extends AnalysisProtocolError {
			constructor(cause) {
				super("MCP HTTP response body omitted: not valid UTF-8.", { cause });
			}
		};
		McpHttpMessageLimitError = class extends AnalysisResourceConstraintError {
			ceiling;
			constructor(label, limit) {
				const options = fixedAllowanceOptions(`The ${label} message allowance of ${String(limit)} bytes`, "bytes", {
					limit,
					unit: "bytes"
				});
				super("mcp_http_response", "transport", `Upstream ${label} reply exceeded the ${String(limit)}-byte message limit; no partial Evidence was returned.`, { max_response_bytes: limit }, options);
				this.ceiling = {
					...options.fixedAllowance,
					limit
				};
			}
		};
		MCP_HTTP_MAX_MESSAGE_BYTES = 64 * 1024 * 1024;
		messageByteCounter = (eventStream) => {
			let current = 0;
			let lineLength = 0;
			let afterCr = false;
			let resetPending = false;
			return (bytes) => {
				if (!eventStream) return current += bytes.byteLength;
				let largest = current;
				for (const byte of bytes) {
					const crlf = afterCr && byte === 10;
					if (resetPending && !crlf) {
						current = 0;
						resetPending = false;
					}
					current += 1;
					if (current > largest) largest = current;
					if (crlf) {
						afterCr = false;
						if (resetPending) {
							current = 0;
							resetPending = false;
						}
						continue;
					}
					afterCr = byte === 13;
					if (byte === 10 || byte === 13) {
						if (lineLength === 0) {
							if (afterCr) resetPending = true;
							else current = 0;
						}
						lineLength = 0;
					} else lineLength += 1;
				}
				return largest;
			};
		};
		validateMcpHttpResponse = (response, rejectTransport, limit) => {
			if (!response.ok || response.body === null) return response;
			const decoder = strictUtf8Decoder("preserve");
			const mediaType = response.headers.get("content-type") ?? "";
			const count = messageByteCounter(/^\s*text\/event-stream\s*(?:;|$)/iu.test(mediaType));
			const reject = (failure) => {
				rejectTransport(failure);
				throw failure;
			};
			const validate = (bytes) => {
				try {
					decoder.decode(bytes, { stream: bytes !== undefined });
				} catch (cause) {
					reject(new McpHttpUtf8Error(cause));
				}
			};
			const body = response.body.pipeThrough(new TransformStream({
				transform(bytes, controller) {
					if (count(bytes) > limit.maxMessageBytes) reject(new McpHttpMessageLimitError(limit.label, limit.maxMessageBytes));
					validate(bytes);
					controller.enqueue(bytes);
				},
				flush() {
					validate();
				}
			}));
			const validated = new Response(body, {
				status: response.status,
				statusText: response.statusText,
				headers: response.headers
			});
			Object.defineProperties(validated, {
				url: { value: response.url },
				redirected: { value: response.redirected },
				type: { value: response.type }
			});
			return validated;
		};
	})))();
}

// dist/providers/McpToolResult.js
var structuredContentSchema, mcpToolResultSchema, mcpTextBlocks, decodeMcpJsonText;
function init_McpToolResult() {
	return (init_McpToolResult = __esmMin((() => {
		init_jsonValue();
		init_result();
		init_safeJson();
		structuredContentSchema = z.custom((value) => {
			if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
			const prototype = Object.getPrototypeOf(value);
			return prototype === Object.prototype || prototype === null;
		});
		mcpToolResultSchema = z.object({
			isError: z.boolean().optional(),
			structuredContent: structuredContentSchema.optional(),
			content: z.array(z.object({
				type: z.string(),
				text: z.string().optional()
			}).passthrough())
		});
		mcpTextBlocks = (content) => content.flatMap((block) => block.type === "text" && block.text !== undefined ? [block.text] : []);
		decodeMcpJsonText = (text) => {
			const parsed = safeParseJson(text);
			if (!parsed.ok) return err({
				reason: "malformed_json",
				cause: parsed.cause
			});
			return ok(ownedJsonValueSchema.parse(parsed.value));
		};
	})))();
}

export { MCP_HTTP_MAX_MESSAGE_BYTES, McpHttpMessageLimitError, McpHttpUtf8Error, StructuredContentMcpClient, decodeMcpJsonText, init_McpToolResult, init_StructuredContentMcpClient, init_Utf8McpResponse, mcpTextBlocks, mcpToolResultSchema, validateMcpHttpResponse };