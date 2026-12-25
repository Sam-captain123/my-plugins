import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { isAbsolute, normalize } from "node:path";
import { z } from "zod";
import { declaredCheckedPattern, init_schemaConstraints } from "./cliOutput-BEhRRYpR.js";
import { init_urlComponents, urlDeclaresQueryOrFragment } from "./urlComponents-v4qdTU6r.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { browserDiscoveryTimeoutSchema, init_browserDeadline, webRuntimeCommandTimeoutSchema } from "./browserDeadline-BsrFy90d.js";
import { init_recordedTransportUrl, parseRecordedTransportUrl, parseUrlQueryParameterNames } from "./recordedTransportUrl-BO7KZMBJ.js";

// dist/domain/browserObservation.js
var browserResponseStatusSchema, parseExactOrigin, browserOriginSchema, recordedBrowserOriginSchema, isLiteralLoopbackHostname, HTTP_ENDPOINT_MESSAGE, INSPECTOR_ENDPOINT_MESSAGE, BROWSER_SOCKET_PATH, BROWSER_OBSERVATION_ENDPOINT_MESSAGE, REDACTED_BROWSER_SOCKET_PATH, EXPLICIT_PORT_ENDPOINT_PATTERN, explicitEndpointAuthority, httpDiscoveryOrigin, browserSocketAuthority, httpLoopbackEndpointSchema, browserEndpointSchema, inspectorEndpointSchema, browserObservationEndpointSchema, recordedBrowserObservationEndpointSchema, browserAllowedOriginsSchema, FILE_PAGE_ORIGIN, browserAllowedFilePathsSchema, browserInput, listBrowserTargetsInputSchema, inspectWebPageInputFacts, inspectWebPageShapeSchema, inspectWebPageWithSourceShapeSchema, refineInspectWebPageInput, inspectWebPageWithSourceInputSchema, inspectWebPageInputSchema, sanitizedBrowserUrlSchema, observeBrowserUrl, sanitizeBrowserUrl, removeUrlUserInfo, credentialFreeHref, browserUrlTargetIdentity, REDACTED_ENDPOINT_VALUE, sanitizeEndpointCandidate, removeTransportCredentials;
function init_browserObservation() {
	return (init_browserObservation = __esmMin((() => {
		init_schemaConstraints();
		init_browserDeadline();
		init_urlComponents();
		init_recordedTransportUrl();
		init_targetIdentity();
		browserResponseStatusSchema = z.int().min(100).max(999);
		parseExactOrigin = (value) => {
			let url;
			try {
				url = new URL(value);
			} catch (cause) {
				void cause;
				return undefined;
			}
			if (url.protocol !== "http:" && url.protocol !== "https:" || url.hostname.includes("*") || url.username !== "" || url.password !== "" || url.pathname !== "/" || urlDeclaresQueryOrFragment(url)) return undefined;
			return url.origin;
		};
		browserOriginSchema = z.string().min(1).transform((value, context) => {
			const origin = parseExactOrigin(value);
			if (origin === undefined) {
				context.addIssue({
					code: "custom",
					message: "Expected one exact HTTP(S) origin without a path or wildcard"
				});
				return z.NEVER;
			}
			return origin;
		});
		recordedBrowserOriginSchema = z.string().superRefine((value, context) => {
			const parsed = browserOriginSchema.safeParse(value);
			if (parsed.success && parsed.data === value) return;
			context.addIssue({
				code: "custom",
				message: "Expected one canonical HTTP(S) origin"
			});
		});
		isLiteralLoopbackHostname = (hostname) => hostname === "127.0.0.1" || hostname === "[::1]" || hostname === "::1";
		HTTP_ENDPOINT_MESSAGE = "CDP endpoint must be an explicit-port HTTP URL on 127.0.0.1 or ::1; ws://127.0.0.1:PORT/devtools/browser/ID is accepted by inspect_web_page, Electron and other observation tools, not by capture_browser_scenario connect mode";
		INSPECTOR_ENDPOINT_MESSAGE = "Inspector endpoint must be an explicit-port HTTP URL on 127.0.0.1 or ::1";
		BROWSER_SOCKET_PATH = "/devtools/browser/";
		BROWSER_OBSERVATION_ENDPOINT_MESSAGE = "CDP endpoint must be a literal loopback URL: http://127.0.0.1:PORT, or ws://127.0.0.1:PORT/devtools/browser/ID";
		REDACTED_BROWSER_SOCKET_PATH = `${BROWSER_SOCKET_PATH}[REDACTED]`;
		EXPLICIT_PORT_ENDPOINT_PATTERN = /^[A-Za-z][A-Za-z0-9+.\x2d]*:\x2f\x2f[^\x2f?#\x5c]*:([0-9]+)(?:[\x2f?#\x5c]|$)/u;
		explicitEndpointAuthority = (value, url) => {
			const port = EXPLICIT_PORT_ENDPOINT_PATTERN.exec(value)?.[1];
			return port === undefined ? undefined : `${url.protocol}//${url.hostname}:${String(Number(port))}`;
		};
		httpDiscoveryOrigin = (value, url) => url.protocol === "http:" && isLiteralLoopbackHostname(url.hostname) && url.username === "" && url.password === "" && url.pathname === "/" && !urlDeclaresQueryOrFragment(url) ? explicitEndpointAuthority(value, url) : undefined;
		browserSocketAuthority = (value, url) => {
			const id = url.pathname.slice(BROWSER_SOCKET_PATH.length);
			return url.protocol === "ws:" && isLiteralLoopbackHostname(url.hostname) && url.username === "" && url.password === "" && !urlDeclaresQueryOrFragment(url) && url.pathname.startsWith(BROWSER_SOCKET_PATH) && id.length > 0 && !id.includes("/") ? explicitEndpointAuthority(value, url) : undefined;
		};
		httpLoopbackEndpointSchema = (message) => declaredCheckedPattern(z.string().min(1), EXPLICIT_PORT_ENDPOINT_PATTERN).transform((value, context) => {
			const url = URL.parse(value);
			const origin = url === null ? undefined : httpDiscoveryOrigin(value, url);
			if (origin !== undefined) return origin;
			context.addIssue({
				code: "custom",
				message
			});
			return z.NEVER;
		});
		browserEndpointSchema = httpLoopbackEndpointSchema(HTTP_ENDPOINT_MESSAGE);
		inspectorEndpointSchema = httpLoopbackEndpointSchema(INSPECTOR_ENDPOINT_MESSAGE);
		browserObservationEndpointSchema = declaredCheckedPattern(z.string().min(1), EXPLICIT_PORT_ENDPOINT_PATTERN).describe("Literal loopback CDP endpoint: http://127.0.0.1:PORT, or ws://127.0.0.1:PORT/devtools/browser/ID.").transform((value, context) => {
			const url = URL.parse(value);
			if (url === null) {
				context.addIssue({
					code: "custom",
					message: BROWSER_OBSERVATION_ENDPOINT_MESSAGE
				});
				return z.NEVER;
			}
			const origin = httpDiscoveryOrigin(value, url);
			if (origin !== undefined) return {
				transport: "http_discovery",
				url: origin,
				recorded: origin
			};
			const authority = browserSocketAuthority(value, url);
			if (authority !== undefined) return {
				transport: "browser_websocket",
				url: `${authority}${url.pathname}`,
				recorded: `${authority}${REDACTED_BROWSER_SOCKET_PATH}`
			};
			context.addIssue({
				code: "custom",
				message: url.protocol === "ws:" ? "CDP browser WebSocket must be ws://127.0.0.1:PORT/devtools/browser/ID or ws://[::1]:PORT/devtools/browser/ID" : BROWSER_OBSERVATION_ENDPOINT_MESSAGE
			});
			return z.NEVER;
		});
		recordedBrowserObservationEndpointSchema = z.string().min(1).refine((value) => {
			const url = URL.parse(value);
			return url !== null && (httpDiscoveryOrigin(value, url) !== undefined || browserSocketAuthority(value, url) !== undefined && url.pathname === REDACTED_BROWSER_SOCKET_PATH);
		}, { message: "Recorded CDP endpoint must be a loopback HTTP origin or a redacted browser WebSocket URL" });
		browserAllowedOriginsSchema = z.array(browserOriginSchema).transform((origins) => Array.from(new Set(origins)).sort()).default([]);
		FILE_PAGE_ORIGIN = "file://";
		browserAllowedFilePathsSchema = z.array(z.string().min(1).refine((path) => isAbsolute(path) && normalize(path) === path, { message: "Expected an absolute, normalized local file path" })).transform((paths) => Array.from(new Set(paths)).sort()).default([]).describe("Exact local file paths whose file: pages may be listed and captured. Off when empty.");
		browserInput = {
			cdp_endpoint: browserObservationEndpointSchema,
			allowed_origins: browserAllowedOriginsSchema,
			discovery_timeout_ms: browserDiscoveryTimeoutSchema
		};
		listBrowserTargetsInputSchema = z.strictObject({
			...browserInput,
			allowed_file_paths: browserAllowedFilePathsSchema
		});
		inspectWebPageInputFacts = {
			...browserInput,
			target_id: z.string().min(1),
			command_timeout_ms: webRuntimeCommandTimeoutSchema,
			observation_ms: z.int().min(0).default(500),
			include_accessibility_text: z.boolean().default(false),
			include_console_text: z.boolean().default(false),
			include_json_body_shapes: z.boolean().default(false),
			include_websocket_shapes: z.boolean().default(false),
			include_storage_keys: z.boolean().default(false),
			include_storage_fingerprints: z.boolean().default(false)
		};
		inspectWebPageShapeSchema = z.strictObject({
			...inspectWebPageInputFacts,
			include_script_sources: z.boolean().default(false)
		});
		inspectWebPageWithSourceShapeSchema = z.strictObject({
			...inspectWebPageInputFacts,
			include_script_sources: z.literal(true).default(true)
		});
		refineInspectWebPageInput = (input, context) => {
			if (input.include_storage_fingerprints && !input.include_storage_keys) context.addIssue({
				code: "custom",
				path: ["include_storage_fingerprints"],
				message: "Storage fingerprints require storage key capture"
			});
		};
		inspectWebPageWithSourceInputSchema = inspectWebPageWithSourceShapeSchema.superRefine(refineInspectWebPageInput);
		inspectWebPageInputSchema = inspectWebPageShapeSchema.superRefine(refineInspectWebPageInput);
		sanitizedBrowserUrlSchema = z.object({
			url: z.string(),
			origin: z.string().nullable(),
			query_parameter_names: z.array(z.string()),
			redacted: z.boolean()
		});
		observeBrowserUrl = (value) => {
			let parsed;
			try {
				parsed = new URL(value);
			} catch (cause) {
				void cause;
				return {
					kind: "malformed",
					source: value
				};
			}
			const hadCredentials = parsed.username !== "" || parsed.password !== "";
			return {
				kind: "parsed",
				source: value,
				protocol: parsed.protocol,
				sanitized: {
					url: hadCredentials ? removeUrlUserInfo(value, parsed) : value,
					origin: parsed.origin === "null" ? null : parsed.origin,
					query_parameter_names: [...parseUrlQueryParameterNames(parsed.search)],
					redacted: hadCredentials
				}
			};
		};
		sanitizeBrowserUrl = (value) => {
			const observation = observeBrowserUrl(value);
			return observation.kind === "parsed" ? observation.sanitized : {
				url: observation.source,
				origin: null,
				query_parameter_names: [],
				redacted: false
			};
		};
		removeUrlUserInfo = (value, parsed) => {
			const { credentials } = parseRecordedTransportUrl(value);
			return credentials === null || credentials === "ambiguous" ? credentialFreeHref(parsed) : `${value.slice(0, credentials.start)}${value.slice(credentials.end)}`;
		};
		credentialFreeHref = (parsed) => {
			parsed.username = "";
			parsed.password = "";
			return parsed.href;
		};
		browserUrlTargetIdentity = (value) => {
			const observation = observeBrowserUrl(value);
			return observation.kind === "parsed" ? {
				kind: "url",
				url: observation.sanitized.url,
				origin: observation.sanitized.origin
			} : unknownTarget("not-observed");
		};
		REDACTED_ENDPOINT_VALUE = "[redacted endpoint]";
		sanitizeEndpointCandidate = (value) => {
			if (!value.includes("@")) return value;
			const { credentials } = parseRecordedTransportUrl(value);
			if (credentials === null) return value;
			if (credentials !== "ambiguous") return value.slice(0, credentials.start) + value.slice(credentials.end);
			const absolute = URL.parse(value);
			return absolute === null ? null : credentialFreeHref(absolute);
		};
		removeTransportCredentials = (text) => sanitizeEndpointCandidate(text) ?? "[redacted endpoint]";
	})))();
}

export { FILE_PAGE_ORIGIN, REDACTED_ENDPOINT_VALUE, browserAllowedFilePathsSchema, browserAllowedOriginsSchema, browserEndpointSchema, browserObservationEndpointSchema, browserOriginSchema, browserResponseStatusSchema, browserUrlTargetIdentity, init_browserObservation, inspectWebPageInputSchema, inspectWebPageShapeSchema, inspectWebPageWithSourceInputSchema, inspectorEndpointSchema, isLiteralLoopbackHostname, listBrowserTargetsInputSchema, observeBrowserUrl, recordedBrowserObservationEndpointSchema, recordedBrowserOriginSchema, refineInspectWebPageInput, removeTransportCredentials, sanitizeBrowserUrl, sanitizeEndpointCandidate, sanitizedBrowserUrlSchema };