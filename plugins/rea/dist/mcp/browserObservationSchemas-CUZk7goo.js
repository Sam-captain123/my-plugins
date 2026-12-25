import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { z } from "zod";
import { B as init_digests, E as compareUnicodeCodePoints, H as prefixedDigestSchema, O as init_unicodeCodePointOrder } from "./jsonSerialization-6957i1gK.js";
import { l as trimTrailing, n as init_jsonShape, r as jsonShapeSchema, s as init_trimEdges } from "./jsonShape-j3uZCwKZ.js";
import { a as init_cdpObservationSchemas, i as cdpScriptSourceSchema, n as cdpResourceColumnSchema, r as cdpScriptMetadataSchema, t as cdpDomSnapshotSchema } from "./cdpObservationSchemas-DtZF9QH3.js";

// dist/domain/offsetDateTime.js
var isZeroDigit, trimFraction, CALENDAR_DATE, CLOCK_TIME, UTC_OFFSET, offsetDateTimeSchema, utcDateTimeSchema, parseOffsetDateTimeInstant, inspectRecordedDateTime, readRecordedDateTime, readRecordedStart, offsetDateTimeInstantFromEpochMilliseconds, secondsFromMilliseconds, addOffsetDateTimeMilliseconds, compareOffsetDateTimeInstants;
function init_offsetDateTime() {
	return (init_offsetDateTime = __esmMin((() => {
		init_trimEdges();
		isZeroDigit = (character) => character === "0";
		trimFraction = (digits) => trimTrailing(digits, isZeroDigit);
		CALENDAR_DATE = String.raw`(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))`;
		CLOCK_TIME = String.raw`(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?`;
		UTC_OFFSET = String.raw`(?:Z|[+\x2d](?:[01]\d|2[0-3]):[0-5]\d)`;
		offsetDateTimeSchema = z.string().regex(new RegExp(`^${CALENDAR_DATE}T${CLOCK_TIME}${UTC_OFFSET}$`, "u"), "Use an ISO-8601 date-time with an explicit UTC offset");
		utcDateTimeSchema = z.string().regex(new RegExp(`^${CALENDAR_DATE}T${CLOCK_TIME}Z$`, "u"), "Use an ISO-8601 date-time in UTC");
		parseOffsetDateTimeInstant = (value) => {
			const match = /^(.*?)(?:\.(\d+))?(Z|[+\x2d]\d{2}:\d{2})$/u.exec(value);
			if (match === null) throw new TypeError("Expected a validated offset date-time.");
			const [, dateTime, fractionalDigits, offset] = match;
			if (dateTime === undefined || offset === undefined) throw new TypeError("Expected a validated offset date-time.");
			const wholeSecondMilliseconds = Date.parse(`${dateTime}${offset}`);
			if (!Number.isSafeInteger(wholeSecondMilliseconds) || wholeSecondMilliseconds % 1e3 !== 0) throw new TypeError("Offset date-time is outside the supported time range.");
			return {
				epochSecond: wholeSecondMilliseconds / 1e3,
				fraction: trimFraction(fractionalDigits ?? "")
			};
		};
		inspectRecordedDateTime = (value) => {
			const match = /^(\d{4}-\d{2}-\d{2})([T ])(\d{2}:\d{2})(?::(\d{2})(?:\.(\d+))?)?(Z|[+-]\d{2}:?\d{2})?$/u.exec(value);
			if (match === null) return { kind: "unrecognized" };
			const [, date, separator, time, seconds, fraction = "", zone = ""] = match;
			const offset = zone === "" ? "Z" : zone === "Z" || zone.includes(":") ? zone : `${zone.slice(0, 3)}:${zone.slice(3)}`;
			const normalized = offsetDateTimeSchema.safeParse(`${date}T${time}${seconds === undefined ? "" : `:${seconds}`}${fraction === "" ? "" : `.${fraction}`}${offset}`);
			if (!normalized.success) return { kind: "invalid" };
			return {
				kind: "valid",
				reading: {
					instant: parseOffsetDateTimeInstant(normalized.data),
					spelling: {
						separator,
						secondsPresent: seconds !== undefined,
						fractionDigits: fraction.length,
						zone
					}
				}
			};
		};
		readRecordedDateTime = (value) => {
			const inspected = inspectRecordedDateTime(value);
			return inspected.kind === "valid" ? inspected.reading : undefined;
		};
		readRecordedStart = (value) => {
			const inspected = inspectRecordedDateTime(value);
			if (inspected.kind === "valid") return {
				instant: inspected.reading.instant,
				interpretation: "recorded-iso"
			};
			if (inspected.kind === "invalid") return undefined;
			const milliseconds = Date.parse(value);
			return Number.isFinite(milliseconds) ? {
				instant: offsetDateTimeInstantFromEpochMilliseconds(milliseconds),
				interpretation: "native-date"
			} : undefined;
		};
		offsetDateTimeInstantFromEpochMilliseconds = (epochMilliseconds) => {
			if (!Number.isFinite(epochMilliseconds)) throw new TypeError("Expected finite epoch milliseconds.");
			if (Math.abs(epochMilliseconds) > Number.MAX_SAFE_INTEGER) return {
				epochSecond: epochMilliseconds / 1e3,
				fraction: ""
			};
			const epochSecond = Math.floor(epochMilliseconds / 1e3);
			const millisecondsWithinSecond = epochMilliseconds - epochSecond * 1e3;
			return {
				epochSecond,
				fraction: secondsFromMilliseconds(millisecondsWithinSecond).fraction
			};
		};
		secondsFromMilliseconds = (milliseconds) => {
			if (milliseconds === 0) return {
				seconds: 0,
				fraction: ""
			};
			const [coefficient = "", exponentText] = String(milliseconds).toLowerCase().split("e");
			const exponent = exponentText === undefined ? 0 : Number(exponentText);
			const point = coefficient.indexOf(".");
			const decimalPosition = (point < 0 ? coefficient.length : point) + exponent - 3;
			const digits = coefficient.replace(".", "");
			const fraction = decimalPosition <= 0 ? "0".repeat(-decimalPosition) + digits : digits.slice(decimalPosition);
			return {
				seconds: decimalPosition <= 0 ? 0 : Number(digits.slice(0, decimalPosition).padEnd(decimalPosition, "0")),
				fraction: trimFraction(fraction)
			};
		};
		addOffsetDateTimeMilliseconds = (start, milliseconds) => {
			if (!Number.isFinite(milliseconds) || milliseconds < 0) return undefined;
			if (milliseconds === 0) return start;
			const duration = secondsFromMilliseconds(milliseconds);
			const wholeSeconds = start.epochSecond + duration.seconds;
			if (!Number.isSafeInteger(wholeSeconds)) return undefined;
			const length = Math.max(start.fraction.length, duration.fraction.length);
			const digits = [];
			let carry = 0;
			for (let index = length - 1; index >= 0; index--) {
				const sum = (start.fraction.charCodeAt(index) || 48) - 48 + (duration.fraction.charCodeAt(index) || 48) - 48 + carry;
				digits.push(String(sum % 10));
				carry = Math.floor(sum / 10);
			}
			const epochSecond = wholeSeconds + carry;
			return Number.isSafeInteger(epochSecond) ? {
				epochSecond,
				fraction: trimFraction(digits.reverse().join(""))
			} : undefined;
		};
		compareOffsetDateTimeInstants = (left, right) => {
			if (left.epochSecond !== right.epochSecond) return left.epochSecond < right.epochSecond ? -1 : 1;
			const length = Math.max(left.fraction.length, right.fraction.length);
			for (let index = 0; index < length; index += 1) {
				const leftDigit = left.fraction.charCodeAt(index) || 48;
				const rightDigit = right.fraction.charCodeAt(index) || 48;
				if (leftDigit !== rightDigit) return leftDigit < rightDigit ? -1 : 1;
			}
			return 0;
		};
	})))();
}

// dist/domain/browserCompleteness.js
var browserSectionSchema, browserExclusionReasonSchema, browserExclusionSchema, browserDroppedEventsSchema, browserCompletenessConditionSchema, browserCompletenessSchema, classifyBrowserCompleteness, sortedSections, canonicalExclusions;
function init_browserCompleteness() {
	return (init_browserCompleteness = __esmMin((() => {
		init_unicodeCodePointOrder();
		browserSectionSchema = z.enum([
			"frames",
			"dom",
			"accessibility",
			"scripts",
			"script_sources",
			"resources",
			"network_requests",
			"network_initiators",
			"console_events",
			"console_text",
			"websocket_connections",
			"websocket_frames",
			"websocket_shapes",
			"json_body_shapes",
			"workers",
			"storage",
			"storage_keys",
			"metadata",
			"webmcp_tools",
			"screenshot",
			"source_maps",
			"timeline"
		]);
		browserExclusionReasonSchema = z.enum([
			"disallowed_origin",
			"unsupported_url",
			"unattributed_origin",
			"not_approved",
			"out_of_target_scope",
			"unattributed_target",
			"unknown_target_relationship",
			"provider_unavailable",
			"invalid_protocol_value",
			"resource_budget_exhausted"
		]);
		browserExclusionSchema = z.object({
			section: browserSectionSchema,
			reason: browserExclusionReasonSchema,
			count: z.int().min(0).nullable()
		});
		browserDroppedEventsSchema = z.object({
			scripts: z.int().min(0),
			network_requests: z.int().min(0),
			console_events: z.int().min(0),
			websocket_connections: z.int().min(0),
			websocket_frames: z.int().min(0),
			webmcp_tools: z.int().min(0),
			timeline_events: z.int().min(0),
			total: z.int().min(0)
		});
		browserCompletenessConditionSchema = z.enum([
			"complete_within_window",
			"policy_filtered",
			"attach_limited",
			"truncated"
		]);
		browserCompletenessSchema = z.object({
			status: browserCompletenessConditionSchema,
			conditions: z.array(browserCompletenessConditionSchema).min(1).max(3),
			policy_filtered_sections: z.array(browserSectionSchema),
			attach_limited_sections: z.array(browserSectionSchema),
			truncated_sections: z.array(browserSectionSchema),
			unavailable_sections: z.array(browserSectionSchema),
			excluded: z.array(browserExclusionSchema),
			dropped_events: browserDroppedEventsSchema
		});
		classifyBrowserCompleteness = (input) => {
			const policyFiltered = input.policyFilteredSections.size > 0;
			const truncated = input.truncatedSections.size > 0 || Object.values(input.droppedEvents).some((count) => count > 0);
			const attachLimited = input.attachLimitedSections.size > 0 || input.unavailableSections.size > 0;
			const status = truncated ? "truncated" : policyFiltered ? "policy_filtered" : attachLimited ? "attach_limited" : "complete_within_window";
			const conditions = [
				...attachLimited ? ["attach_limited"] : [],
				...policyFiltered ? ["policy_filtered"] : [],
				...truncated ? ["truncated"] : []
			];
			const droppedTotal = Object.values(input.droppedEvents).reduce((sum, count) => sum + count, 0);
			return browserCompletenessSchema.parse({
				status,
				conditions: conditions.length === 0 ? ["complete_within_window"] : conditions,
				policy_filtered_sections: sortedSections(input.policyFilteredSections),
				attach_limited_sections: sortedSections(input.attachLimitedSections),
				truncated_sections: sortedSections(input.truncatedSections),
				unavailable_sections: sortedSections(input.unavailableSections),
				excluded: canonicalExclusions(input.excluded),
				dropped_events: {
					...input.droppedEvents,
					total: droppedTotal
				}
			});
		};
		sortedSections = (sections) => [...sections].sort();
		canonicalExclusions = (exclusions) => [...exclusions].sort((left, right) => compareUnicodeCodePoints(left.section, right.section) || compareUnicodeCodePoints(left.reason, right.reason));
	})))();
}

// dist/domain/browserObservationSchemas.js
var browserVersionSchema, browserTargetSchema, browserTargetListSchema, browserFrameSchema, browserAxNodeSchema, browserResourceReconciliationSchema, browserScriptSchema, browserResourceSchema, browserNetworkRequestSchema, browserConsoleEventSchema, browserWebSocketFrameSchema, browserWebSocketConnectionSchema, browserWorkerSchema, browserCspSourceSchema, browserLinkMetadataSchema, browserAgentHintSchema, browserSafeMetadataSchema, storageFingerprintShape, webPageInspectionSchema;
function init_browserObservationSchemas() {
	return (init_browserObservationSchemas = __esmMin((() => {
		init_offsetDateTime();
		init_browserCompleteness();
		init_cdpObservationSchemas();
		init_jsonShape();
		init_digests();
		browserVersionSchema = z.object({
			product: z.string(),
			protocol_version: z.string(),
			revision: z.string(),
			user_agent: z.string(),
			js_version: z.string()
		});
		browserTargetSchema = z.object({
			target_id: z.string(),
			type: z.string(),
			title: z.string(),
			url: z.string(),
			origin: z.string(),
			attached: z.boolean().nullable().describe("Discovery-reported debugger attachment state; null means unknown")
		});
		browserTargetListSchema = z.object({
			browser: browserVersionSchema,
			targets: z.array(browserTargetSchema),
			excluded: z.object({
				disallowed_origin: z.int().min(0),
				unsupported_url: z.int().min(0),
				non_page: z.int().min(0)
			}),
			limitations: z.array(z.string())
		});
		browserFrameSchema = z.object({
			frame_id: z.string(),
			parent_frame_id: z.string().nullable(),
			url: z.string(),
			origin: z.string().nullable()
		});
		browserAxNodeSchema = z.object({
			node_id: z.string(),
			parent_id: z.string().nullable(),
			role: z.string().nullable(),
			name: z.string().nullable(),
			description: z.string().nullable(),
			ignored: z.boolean(),
			states: z.array(z.object({
				name: z.string(),
				value: z.union([
					z.boolean(),
					z.number(),
					z.string()
				])
			}))
		});
		browserResourceReconciliationSchema = z.discriminatedUnion("status", [
			z.object({
				status: z.literal("exact"),
				resource_key: z.string()
			}),
			z.object({
				status: z.literal("ambiguous"),
				candidate_resource_keys: z.array(z.string())
			}),
			z.object({
				status: z.literal("unmatched"),
				reason: z.literal("no_exact_sanitized_url")
			})
		]);
		browserScriptSchema = z.object({
			script_key: z.string().regex(/^scr_[a-f0-9]{64}(?:_[0-9]+)?$/u),
			frame_id: z.string().nullable(),
			url: z.string(),
			origin: z.string().nullable(),
			...cdpScriptMetadataSchema.shape,
			source_map_url: z.string().nullable(),
			resource_reconciliation: browserResourceReconciliationSchema,
			source: cdpScriptSourceSchema
		});
		browserResourceSchema = z.object({
			resource_key: prefixedDigestSchema("res"),
			url: z.string(),
			origin: z.string().nullable(),
			type: z.string(),
			mime_type: z.string(),
			content_size: z.number().min(0).nullable()
		});
		browserNetworkRequestSchema = z.object({
			request_id: z.string(),
			url: z.string(),
			origin: z.string().nullable(),
			method: z.string(),
			resource_type: z.string().nullable(),
			status: z.number().nullable(),
			mime_type: z.string().nullable(),
			encoded_data_length: z.number().min(0).nullable(),
			redirects: z.array(z.object({
				url: z.string(),
				response_url: z.string(),
				method: z.string(),
				resource_type: z.string().nullable(),
				status: z.number().nullable(),
				mime_type: z.string().nullable(),
				encoded_data_length: z.number().min(0).nullable(),
				request_timestamp: z.number().nullable(),
				redirect_event_timestamp: z.number().nullable()
			})),
			initiator: z.object({
				type: z.string(),
				url: z.string().nullable(),
				line: z.int().min(0).nullable(),
				column: cdpResourceColumnSchema.nullable()
			}),
			body_shapes: z.object({
				status: z.enum([
					"not_approved",
					"included",
					"partial",
					"unavailable"
				]),
				request: jsonShapeSchema.nullable(),
				response: jsonShapeSchema.nullable()
			})
		});
		browserConsoleEventSchema = z.object({
			type: z.string(),
			timestamp: z.number().nullable().describe("CDP Runtime.Timestamp in milliseconds since Unix epoch; null when the producer value is absent or invalid."),
			argument_types: z.array(z.string()).nullable().describe("CDP argument types by argument position; null when the producer argument inventory is absent or not an array."),
			url: z.string().nullable(),
			line: z.int().min(0).nullable(),
			column: cdpResourceColumnSchema.nullable(),
			text_capture: z.object({
				status: z.enum([
					"not_approved",
					"included",
					"unavailable"
				]),
				values: z.array(z.object({
					argument_index: z.int().min(0),
					type: z.string(),
					text: z.string()
				})),
				retained_bytes: z.int().min(0)
			})
		});
		browserWebSocketFrameSchema = z.object({
			direction: z.enum(["sent", "received"]),
			opcode: z.int().min(0).max(15).nullable(),
			payload_bytes: z.int().min(0).nullable(),
			payload_shape: z.object({
				format: z.enum([
					"json",
					"text",
					"binary"
				]),
				json_shape: jsonShapeSchema.nullable()
			}).nullable()
		});
		browserWebSocketConnectionSchema = z.object({
			request_id: z.string(),
			url: z.string(),
			events: z.array(browserWebSocketFrameSchema)
		});
		browserWorkerSchema = z.object({
			target_id: z.string(),
			type: z.string(),
			url: z.string(),
			origin: z.string().nullable(),
			attached: z.boolean(),
			opener_target_id: z.string().nullable(),
			parent_frame_id: z.string().nullable()
		});
		browserCspSourceSchema = z.object({
			kind: z.enum([
				"keyword",
				"scheme",
				"approved_origin",
				"external_origin",
				"other"
			]),
			value: z.string().nullable()
		});
		browserLinkMetadataSchema = z.object({
			href: z.string().nullable(),
			destination_scope: z.enum([
				"approved",
				"outside_policy",
				"unsupported"
			]),
			context_url: z.string().nullable(),
			context_scope: z.enum([
				"approved",
				"outside_policy",
				"unsupported"
			]),
			rel: z.array(z.string()),
			as: z.string().nullable(),
			type: z.string().nullable(),
			crossorigin: z.string().nullable()
		});
		browserAgentHintSchema = z.object({
			mechanism: z.enum([
				"link_rel",
				"dom_link_rel",
				"well_known_resource",
				"response_header"
			]),
			declaration: z.string(),
			url: z.string().nullable(),
			trust: z.literal("page-declared-untrusted")
		});
		browserSafeMetadataSchema = z.object({
			responses: z.array(z.object({
				request_id: z.string(),
				url: z.string(),
				mime_type: z.string().nullable(),
				content_length: z.int().min(0).nullable(),
				content_encoding: z.string().nullable(),
				csp: z.object({
					directives: z.array(z.object({
						name: z.string(),
						sources: z.array(browserCspSourceSchema)
					})),
					nonce_count: z.int().min(0),
					hash_count: z.int().min(0)
				}),
				links: z.array(browserLinkMetadataSchema),
				policies: z.object({
					coop: z.string().nullable(),
					coep: z.string().nullable(),
					corp: z.string().nullable(),
					referrer_policy: z.string().nullable(),
					x_content_type_options: z.string().nullable(),
					permissions_policy_features: z.array(z.string())
				})
			})),
			dom_urls: z.array(z.object({
				node_index: z.int().min(0),
				attribute: z.enum([
					"href",
					"src",
					"action",
					"formaction",
					"poster"
				]),
				url: z.string().nullable(),
				destination_scope: z.enum([
					"approved",
					"outside_policy",
					"unsupported"
				])
			})),
			agent_hints: z.array(browserAgentHintSchema),
			excluded_dom_urls: z.int().min(0),
			headers_allowlisted: z.literal(true)
		});
		storageFingerprintShape = {
			identity_sha256: z.string().regex(/^[a-f0-9]{64}$/u),
			value_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			complete: z.boolean()
		};
		webPageInspectionSchema = z.object({
			browser: browserVersionSchema,
			target: browserTargetSchema,
			capture_window: z.object({
				started_at: utcDateTimeSchema,
				ended_at: utcDateTimeSchema,
				observation_ms: z.int().min(0)
			}),
			completeness: browserCompletenessSchema,
			frames: z.array(browserFrameSchema),
			dom: cdpDomSnapshotSchema,
			accessibility: z.object({
				total_nodes: z.int().min(0),
				text_capture: z.object({
					status: z.enum([
						"not_approved",
						"included",
						"unavailable"
					]),
					retained_bytes: z.int().min(0),
					excluded_fields: z.int().min(0)
				}),
				nodes: z.array(browserAxNodeSchema)
			}),
			scripts: z.object({
				total: z.int().min(0),
				items: z.array(browserScriptSchema)
			}),
			resources: z.array(browserResourceSchema),
			network: z.object({
				requests: z.array(browserNetworkRequestSchema),
				websocket_connections: z.array(browserWebSocketConnectionSchema),
				coverage_started_at: utcDateTimeSchema,
				prior_activity_available: z.literal(false)
			}),
			console: z.object({
				events: z.array(browserConsoleEventSchema),
				coverage_started_at: utcDateTimeSchema,
				prior_activity_available: z.literal(false)
			}),
			workers: z.array(browserWorkerSchema),
			metadata: browserSafeMetadataSchema,
			storage: z.object({
				origin: z.string(),
				usage_bytes: z.number().min(0).nullable(),
				quota_bytes: z.number().min(0).nullable(),
				local_storage_keys: z.array(z.string()),
				session_storage_keys: z.array(z.string()),
				indexed_db_names: z.array(z.string()),
				cache_names: z.array(z.string()),
				content_fingerprints: z.array(z.discriminatedUnion("scope", [z.object({
					...storageFingerprintShape,
					scope: z.enum([
						"cookie",
						"local_storage",
						"session_storage",
						"indexed_db_record",
						"cache_entry"
					])
				}), z.object({
					...storageFingerprintShape,
					scope: z.literal("indexed_db_schema"),
					projection_version: z.literal(2).describe("IndexedDB schema projection including database version.")
				})])),
				fingerprint_algorithm: z.literal("sha256"),
				fingerprints_complete: z.boolean(),
				values_redacted: z.literal(true)
			}),
			limitations: z.array(z.string())
		});
	})))();
}

export { utcDateTimeSchema as _, browserCompletenessSchema as a, init_browserCompleteness as c, init_offsetDateTime as d, offsetDateTimeInstantFromEpochMilliseconds as f, readRecordedStart as g, readRecordedDateTime as h, webPageInspectionSchema as i, addOffsetDateTimeMilliseconds as l, parseOffsetDateTimeInstant as m, browserVersionSchema as n, browserExclusionSchema as o, offsetDateTimeSchema as p, init_browserObservationSchemas as r, classifyBrowserCompleteness as s, browserTargetListSchema as t, compareOffsetDateTimeInstants as u };