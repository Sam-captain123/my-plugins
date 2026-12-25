import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { MAXIMUM_BROWSER_TIMELINE_RETAINED_BYTES, digestSchema, init_analysisResourceLimits, init_digests, init_jsonValue, jsonValueSchema, prefixedDigestSchema } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, digestCanonicalValue, init_appendToMapList, init_canonicalDigest } from "./peSectionHeader-DEa34S86.js";
import { init_canonicalOrdering, uniqueSortedBy } from "./canonicalOrdering-CSAABkw8.js";
import { init_offsetDateTime, utcDateTimeSchema } from "./offsetDateTime-DUoHIwGE.js";
import { browserCompletenessSchema, browserVersionSchema, init_browserCompleteness, init_browserObservationSchemas } from "./browserObservationSchemas-Cm0jo8KF.js";
import { cdpResourceColumnSchema, init_cdpObservationSchemas } from "./cdpObservationSchemas-l125TaJ3.js";
import { browserDiscoveryTimeoutSchema, init_browserDeadline, webRuntimeCommandTimeoutSchema } from "./browserDeadline-BsrFy90d.js";
import { browserAllowedOriginsSchema, browserObservationEndpointSchema, init_browserObservation } from "./browserObservation-p9g0eDoR.js";
import { z } from "zod";

// dist/domain/browserSession.js
var observeWebSessionInputSchema, destinationScopeSchema, timelineEventSchema, webObservationSessionSchema;
function init_browserSession() {
	return (init_browserSession = __esmMin((() => {
		init_offsetDateTime();
		init_browserDeadline();
		init_analysisResourceLimits();
		init_browserObservation();
		init_browserCompleteness();
		init_browserObservationSchemas();
		observeWebSessionInputSchema = z.strictObject({
			cdp_endpoint: browserObservationEndpointSchema,
			allowed_origins: browserAllowedOriginsSchema,
			discovery_timeout_ms: browserDiscoveryTimeoutSchema,
			target_id: z.string().min(1),
			observation_ms: z.int().min(1).default(1e4),
			command_timeout_ms: webRuntimeCommandTimeoutSchema,
			timeline_retained_bytes: z.int().min(1).max(MAXIMUM_BROWSER_TIMELINE_RETAINED_BYTES).optional().describe("Byte allowance for armed timeline rows on this call. Omitted uses browser.timeline_retained_bytes, whose default is 8 MiB. Request identities use a separate counter.")
		});
		destinationScopeSchema = z.enum([
			"approved",
			"outside_policy",
			"unsupported"
		]);
		timelineEventSchema = z.object({
			sequence: z.int().min(1),
			type: z.enum([
				"navigation_requested",
				"navigation_committed",
				"same_origin_reload",
				"same_document_navigation",
				"redirect",
				"load_failed",
				"lifecycle",
				"target_terminated",
				"session_detached",
				"transport_disconnected"
			]),
			timestamp: z.number().min(0).nullable().describe("CDP monotonic seconds when supplied; null when the event has no valid comparable producer timestamp."),
			frame_id: z.string().nullable(),
			loader_id: z.string().nullable(),
			request_id: z.string().nullable(),
			url: z.string().nullable(),
			destination_scope: destinationScopeSchema.nullable(),
			detail: z.string().nullable(),
			redirect_response: z.object({
				url: z.string().nullable(),
				status: z.number().nullable(),
				scope: destinationScopeSchema.nullable()
			}).optional().describe("Prior-hop response metadata, present exactly on redirect events. URL and status require an approved response origin; null scope is unknown.")
		}).refine((event) => event.type === "redirect" === (event.redirect_response !== undefined), {
			path: ["redirect_response"],
			message: "redirect_response is present exactly on redirect events."
		});
		webObservationSessionSchema = z.object({
			browser: browserVersionSchema,
			target: z.object({
				target_id: z.string(),
				initial_url: z.string(),
				final_url: z.string().nullable()
			}),
			window: z.object({
				armed_at: utcDateTimeSchema,
				ended_at: utcDateTimeSchema,
				requested_ms: z.int().min(1),
				end_reason: z.enum([
					"window_elapsed",
					"target_left_scope",
					"target_terminated",
					"session_detached",
					"transport_disconnected"
				])
			}),
			timeline: z.array(timelineEventSchema),
			completeness: browserCompletenessSchema,
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/webMcpDiscovery.js
var discoverWebMcpToolsInputSchema, webMcpToolSchema, webMcpDiscoverySchema;
function init_webMcpDiscovery() {
	return (init_webMcpDiscovery = __esmMin((() => {
		init_browserDeadline();
		init_browserCompleteness();
		init_browserObservation();
		init_browserObservationSchemas();
		init_cdpObservationSchemas();
		init_jsonValue();
		init_digests();
		discoverWebMcpToolsInputSchema = z.strictObject({
			cdp_endpoint: browserObservationEndpointSchema,
			allowed_origins: browserAllowedOriginsSchema,
			discovery_timeout_ms: browserDiscoveryTimeoutSchema,
			target_id: z.string().min(1),
			observation_ms: z.int().min(0).default(100),
			command_timeout_ms: webRuntimeCommandTimeoutSchema
		});
		webMcpToolSchema = z.object({
			tool_key: prefixedDigestSchema("webmcp"),
			name: z.string(),
			description: z.string(),
			frame_id: z.string(),
			frame_url: z.string(),
			owner_origin: z.string(),
			declaration_kind: z.enum(["declarative", "imperative"]),
			input_schema: jsonValueSchema.nullable(),
			input_schema_sha256: digestSchema.nullable(),
			annotations: z.object({
				read_only: z.boolean().nullable(),
				untrusted_content: z.boolean().nullable(),
				consequential: z.boolean().nullable().optional(),
				autosubmit: z.boolean().nullable()
			}),
			registration_source: z.object({
				url: z.string(),
				line: z.int().min(0).nullable(),
				column: cdpResourceColumnSchema.nullable()
			}).nullable(),
			trust: z.literal("page-declared-untrusted")
		});
		webMcpDiscoverySchema = z.object({
			browser: browserVersionSchema,
			target: z.object({
				target_id: z.string(),
				url: z.string(),
				origin: z.string()
			}),
			status: z.enum(["available", "unavailable"]),
			tools: z.object({
				total: z.int().min(0),
				items: z.array(webMcpToolSchema)
			}),
			completeness: browserCompletenessSchema,
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/webInventory.js
var webResourceComparisonIdentity, resourceKey, stableWebResources, createCapturedWebScriptReconciler, stableWebScriptKey;
function init_webInventory() {
	return (init_webInventory = __esmMin((() => {
		init_appendToMapList();
		init_canonicalDigest();
		init_canonicalOrdering();
		webResourceComparisonIdentity = (resource) => `resg_${digestCanonicalValue({
			url: resource.url,
			origin: resource.origin,
			type: resource.type,
			mime_type: resource.mime_type
		}, "Web resource comparison identity")}`;
		resourceKey = (resource) => `res_${digestCanonicalValue(resource, "Web inventory")}`;
		stableWebResources = (resources) => {
			const keyed = resources.map((resource) => ({
				...resource,
				resource_key: resourceKey(resource)
			}));
			return uniqueSortedBy(keyed, ({ resource_key }) => resource_key);
		};
		createCapturedWebScriptReconciler = (rawResources, resources) => {
			const rawByUrl = new Map();
			for (const resource of rawResources) rawByUrl.set(resource.rawUrl, rawByUrl.has(resource.rawUrl) ? null : resource);
			const keysByUrl = new Map();
			for (const resource of resources) {
				appendToMapList(keysByUrl, resource.url, resource.resource_key);
			}
			for (const [url, keys] of keysByUrl) if (keys.length > 1) keysByUrl.set(url, [...new Set(keys)].sort());
			return (script) => {
				const resource = rawByUrl.get(script.rawUrl);
				if (resource !== undefined && resource !== null) {
					const { rawUrl: _rawUrl, ...publicResource } = resource;
					return {
						status: "exact",
						resource_key: resourceKey(publicResource)
					};
				}
				const candidates = keysByUrl.get(script.url);
				if (candidates !== undefined) return {
					status: "ambiguous",
					candidate_resource_keys: [...candidates]
				};
				return {
					status: "unmatched",
					reason: "no_exact_sanitized_url"
				};
			};
		};
		stableWebScriptKey = (script) => `scr_${digestCanonicalValue({
			url: script.url,
			cdp_hash: script.cdp_hash,
			length: script.length,
			is_module: script.is_module,
			language: script.language,
			source_map_url: script.source_map_url
		}, "Web inventory")}`;
	})))();
}

export { createCapturedWebScriptReconciler, discoverWebMcpToolsInputSchema, init_browserSession, init_webInventory, init_webMcpDiscovery, observeWebSessionInputSchema, stableWebResources, stableWebScriptKey, webMcpDiscoverySchema, webObservationSessionSchema, webResourceComparisonIdentity };