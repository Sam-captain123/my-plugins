import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { coverageStatusSchema, init_coverage, init_immutableJson, init_isRecord, init_sha256Hex, isImmutableJsonSnapshot, isRecord, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { z } from "zod";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { evidenceFileTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { completeWithinViewCoverage, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, pageViewCoverage, producerSummarySchema, viewParentIdentity } from "./analysisViewBase-BjftrRzU.js";
import { analysisViewPageTooLarge, init_analysisViewErrors, invalidAnalysisView, invalidAnalysisViewSubject } from "./analysisViewErrors-CSxe6oNc.js";
import { createRowByteBudget, init_analysisViewPageBudget } from "./analysisViewPageBudget-B6So8M6N.js";
import { PLACEHOLDER_COVERAGE, createByteBoundedFacetSelector, filterSet, init_byteBoundedViewRows, init_selectViewRows, itemsPageOwner, selectByteBoundedViewRowsWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { init_analysisViewParent, parseAnalysisViewResult } from "./analysisViewParent-Bxor3Mwo.js";
import { analysisViewPageFields, facetPage, init_analysisViewPageFields } from "./analysisViewPageFields-BRsJC2t8.js";
import { WEB_NETWORK_CAPTURE_FORMATS, init_protobufWire, init_qlogCapture, init_webNetworkCapture, protobufCaptureCoverageSchema, protobufDecodingObjectSchema, protobufDecodingSchema, protobufFieldSchema, protobufFrameSchema, qlogCaptureFactsSchema, safeParseOwnedWebNetworkCapture, webNetworkCaptureArtifactSchema, webNetworkCaptureBinaryDescriptorSchema, webNetworkCaptureDecoderSchema, webNetworkCaptureRecordSchema } from "./webNetworkCapture-BJfV4Py3.js";
import { init_slashPrefixes, slashPrefixes } from "./slashPrefixes-9WYjMV40.js";

// dist/domain/analysisView/protobufCaptureView.js
var body, bodyRow, frameRow, fieldRow, page, protobufViewRequestSchema, embeddedRowFields, optInRowFields, requiredBodyFields, mandatoryFields, protobufViewItemsSchema, protobufViewContextSchema, checkedBodies, fieldQueries, fieldSelection, selectFields, projectProtobufCapturePage;
function init_protobufCaptureView() {
	return (init_protobufCaptureView = __esmMin((() => {
		init_coverage();
		init_immutableJson();
		init_protobufWire();
		init_selectViewRows();
		init_result();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_byteBoundedViewRows();
		init_analysisViewCoverage();
		body = {
			record_ordinal: z.number().int().nonnegative(),
			body_pointer: z.string(),
			body_sha256: z.string(),
			body_status: protobufDecodingSchema.shape.status,
			offset_basis: protobufDecodingSchema.shape.offset_basis
		};
		bodyRow = protobufDecodingObjectSchema.omit({
			pointer: true,
			body_sha256: true,
			offset_basis: true,
			frames: true,
			fields: true
		}).extend({
			...body,
			frame_count: z.number().int().nonnegative(),
			field_count: z.number().int().nonnegative()
		});
		frameRow = protobufFrameSchema.extend(body);
		fieldRow = protobufFieldSchema.extend(body);
		page = {
			kind: z.literal("protobuf"),
			record_ordinals: z.array(z.number().int().nonnegative()).optional(),
			body_pointers: z.array(z.string()).optional(),
			offset: z.number().int().nonnegative().default(0),
			limit: z.number().int().positive().default(64)
		};
		protobufViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...page,
				collection: z.literal("bodies"),
				fields: z.array(bodyRow.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("frames"),
				frame_indices: z.array(z.number().int().nonnegative()).optional(),
				fields: z.array(frameRow.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("fields"),
				frame_indices: z.array(z.number().int().nonnegative()).optional(),
				field_ids: z.array(z.string()).optional(),
				field_numbers: z.array(z.number().int().positive()).optional(),
				schema_names: z.array(z.string()).optional(),
				fields: z.array(fieldRow.keyof()).optional()
			})
		]);
		embeddedRowFields = new Set([
			"frames",
			"fields",
			"pointer"
		]);
		optInRowFields = new Set([
			"text",
			"schema_value",
			"schema_enum_values"
		]);
		requiredBodyFields = {
			record_ordinal: true,
			body_pointer: true,
			body_sha256: true,
			body_status: true,
			offset_basis: true
		};
		mandatoryFields = {
			bodies: requiredBodyFields,
			frames: {
				...requiredBodyFields,
				index: true,
				offset: true
			},
			fields: {
				...requiredBodyFields,
				index: true,
				frame_index: true,
				field_id: true,
				parent_field_id: true,
				offset: true,
				payload_offset: true,
				payload_bytes: true
			}
		};
		protobufViewItemsSchema = z.union([
			z.array(bodyRow.partial().required(mandatoryFields.bodies)),
			z.array(frameRow.partial().required(mandatoryFields.frames)),
			z.array(fieldRow.partial().required(mandatoryFields.fields))
		]);
		protobufViewContextSchema = z.strictObject({
			source_status: coverageStatusSchema,
			retained_decoded_bodies: z.number().int().nonnegative()
		});
		checkedBodies = new WeakMap();
		fieldQueries = new WeakMap();
		fieldSelection = (report, bodies, view, reusable) => {
			const selectors = [
				view.frame_indices,
				view.field_ids,
				view.field_numbers,
				view.schema_names
			];
			if (selectors.every((value) => value === undefined)) return undefined;
			const key = JSON.stringify(selectors);
			const cached = reusable ? fieldQueries.get(report) : undefined;
			if (cached?.key === key) return cached;
			const referenceBytes = bodies.reduce((sum, body) => sum + body.decoding.fields.length * 8, 0);
			const cache = reusable && key.length * 2 <= referenceBytes;
			const selection = {
				key,
				frames: filterSet(view.frame_indices),
				ids: filterSet(view.field_ids),
				numbers: filterSet(view.field_numbers),
				names: filterSet(view.schema_names),
				rows: cache ? new WeakMap() : undefined
			};
			if (cache) fieldQueries.set(report, selection);
			return selection;
		};
		selectFields = (decoding, selection) => {
			if (selection === undefined) return decoding.fields;
			const cached = selection.rows?.get(decoding);
			if (cached !== undefined) return cached;
			const { frames, ids, numbers, names } = selection;
			const rows = decoding.fields.filter((field) => (frames === undefined || frames.has(field.frame_index)) && (ids === undefined || ids.has(field.field_id)) && (numbers === undefined || numbers.has(field.number)) && (names === undefined || field.schema_name !== undefined && names.has(field.schema_name)));
			selection.rows?.set(decoding, rows);
			return rows;
		};
		projectProtobufCapturePage = (report, view, shared) => {
			const reusable = isImmutableJsonSnapshot(report);
			let bodies = reusable ? checkedBodies.get(report) : undefined;
			if (bodies === undefined) {
				bodies = report.records.flatMap((record) => (record.protobuf ?? []).map((decoding) => ({
					recordOrdinal: record.ordinal,
					decoding
				})));
				if (reusable) checkedBodies.set(report, bodies);
			}
			const selection = view.collection === "fields" ? fieldSelection(report, bodies, view, reusable) : undefined;
			const ordinals = filterSet(view.record_ordinals);
			const pointers = filterSet(view.body_pointers);
			const frames = view.collection === "frames" ? filterSet(view.frame_indices) : undefined;
			const mandatory = Object.keys(mandatoryFields[view.collection]);
			const fields = view.fields;
			let total = 0;
			const items = [];
			const envelope = {
				...shared,
				kind: "protobuf",
				view,
				retained_decoded_bodies: bodies.length
			};
			const tooLarge = () => analysisViewPageTooLarge(shared.parent_evidence_id, "The selected Protobuf projection cannot fit in one analysis-view page.", { collection: view.collection });
			const budget = createRowByteBudget({
				...envelope,
				items: [],
				source_status: "complete",
				coverage: PLACEHOLDER_COVERAGE
			}, "reject");
			if (!budget.envelopeFits) return tooLarge();
			let sourceStatus = report.protobuf_coverage?.status === "partial" ? "partial" : bodies.length === 0 ? "unknown" : "complete";
			for (const entry of bodies) {
				const { recordOrdinal, decoding } = entry;
				if (ordinals !== undefined && !ordinals.has(recordOrdinal) || pointers !== undefined && !pointers.has(decoding.pointer)) continue;
				if (decoding.status !== "complete") sourceStatus = "partial";
				const rows = view.collection === "bodies" ? [decoding] : view.collection === "frames" ? frames === undefined ? decoding.frames : decoding.frames.filter((frame) => frames.has(frame.index)) : selectFields(decoding, selection);
				const from = Math.max(0, view.offset - total);
				const to = Math.min(rows.length, view.offset + view.limit - total);
				for (let index = from; index < to && budget.canAdmitMore(); index++) {
					const source = rows[index];
					const row = view.collection === "bodies" ? {
						...decoding,
						frame_count: decoding.frames.length,
						field_count: decoding.fields.length
					} : source;
					const projected = {
						record_ordinal: recordOrdinal,
						body_pointer: decoding.pointer,
						body_sha256: decoding.body_sha256,
						body_status: decoding.status,
						offset_basis: decoding.offset_basis
					};
					for (const key of fields ?? Object.keys(row)) if (!embeddedRowFields.has(key) && (fields != null || !optInRowFields.has(key)) && Object.hasOwn(row, key)) projected[key] = row[key];
					for (const key of mandatory) if (Object.hasOwn(row, key)) projected[key] = row[key];
					if (!budget.admit(projected)) {
						if (items.length === 0) return tooLarge();
						break;
					}
					items.push(projected);
				}
				total += rows.length;
			}
			return ok({
				...envelope,
				items: protobufViewItemsSchema.parse(items),
				source_status: sourceStatus,
				coverage: pageViewCoverage(view.offset, items.length, total)
			});
		};
	})))();
}

// dist/domain/analysisView/qlogCaptureView.js
var traceSchema, streamSchema, qlogViewContextSchema, qlogSummarySchema, pageRequestShape, traceRequestShape, streamRequestShape, requestFacet, qlogViewRequestSchema, traceSummarySchema, streamSummarySchema, qlogViewPageSchema, summarizeQlogCapture, summarizeTrace, summarizeStream, projectQlogCapturePage;
function init_qlogCaptureView() {
	return (init_qlogCaptureView = __esmMin((() => {
		init_analysisViewPageFields();
		init_qlogCapture();
		init_analysisViewErrors();
		init_byteBoundedViewRows();
		init_analysisViewCoverage();
		traceSchema = qlogCaptureFactsSchema.shape.traces.element;
		streamSchema = traceSchema.shape.streams.element;
		qlogViewContextSchema = qlogCaptureFactsSchema.omit({ traces: true });
		qlogSummarySchema = qlogViewContextSchema.extend({
			trace_count: z.int().nonnegative(),
			retained_stream_count: z.int().nonnegative(),
			loss_declaration_count: z.int().nonnegative(),
			incomplete_fact_record_count: z.int().nonnegative()
		});
		pageRequestShape = analysisViewPageFields("qlog");
		traceRequestShape = {
			...pageRequestShape,
			trace_index: z.int().nonnegative()
		};
		streamRequestShape = {
			...traceRequestShape,
			stream_id: streamSchema.shape.stream_id,
			direction: streamSchema.shape.direction
		};
		requestFacet = (shape, facet) => z.strictObject({
			...shape,
			facet: z.literal(facet)
		});
		qlogViewRequestSchema = z.discriminatedUnion("facet", [
			requestFacet(pageRequestShape, "traces"),
			requestFacet(traceRequestShape, "streams"),
			requestFacet(traceRequestShape, "loss-declarations"),
			requestFacet(traceRequestShape, "incomplete-records"),
			requestFacet(streamRequestShape, "contributions"),
			requestFacet(streamRequestShape, "ranges"),
			requestFacet(streamRequestShape, "final-sizes")
		]);
		traceSummarySchema = traceSchema.omit({
			streams: true,
			loss_declarations: true,
			incomplete_fact_records: true
		}).extend({
			stream_count: z.int().nonnegative(),
			loss_declaration_count: z.int().nonnegative(),
			incomplete_fact_record_count: z.int().nonnegative()
		});
		streamSummarySchema = streamSchema.omit({
			contributions: true,
			covered_ranges: true,
			reported_final_sizes: true
		}).extend({
			contribution_count: z.int().nonnegative(),
			covered_range_count: z.int().nonnegative(),
			reported_final_size_count: z.int().nonnegative()
		});
		qlogViewPageSchema = z.discriminatedUnion("facet", [
			facetPage("traces", z.array(traceSummarySchema)),
			facetPage("streams", z.array(streamSummarySchema)),
			facetPage("loss-declarations", traceSchema.shape.loss_declarations),
			facetPage("incomplete-records", traceSchema.shape.incomplete_fact_records),
			facetPage("contributions", streamSchema.shape.contributions),
			facetPage("ranges", streamSchema.shape.covered_ranges),
			facetPage("final-sizes", streamSchema.shape.reported_final_sizes)
		]);
		summarizeQlogCapture = (qlog) => {
			const { traces, ...context } = qlog;
			const summary = {
				...context,
				trace_count: traces.length,
				retained_stream_count: 0,
				loss_declaration_count: 0,
				incomplete_fact_record_count: 0
			};
			for (const trace of traces) {
				summary.retained_stream_count += trace.streams.length;
				summary.loss_declaration_count += trace.loss_declarations.length;
				summary.incomplete_fact_record_count += trace.incomplete_fact_records.length;
			}
			return summary;
		};
		summarizeTrace = ({ streams, loss_declarations, incomplete_fact_records, ...trace }) => ({
			...trace,
			stream_count: streams.length,
			loss_declaration_count: loss_declarations.length,
			incomplete_fact_record_count: incomplete_fact_records.length
		});
		summarizeStream = ({ contributions, covered_ranges, reported_final_sizes, ...stream }) => ({
			...stream,
			contribution_count: contributions.length,
			covered_range_count: covered_ranges.length,
			reported_final_size_count: reported_final_sizes.length
		});
		projectQlogCapturePage = (qlog, view, shared) => {
			const { traces, ...context } = qlog;
			const envelope = {
				...shared,
				kind: "qlog",
				view,
				context
			};
			const select = createByteBoundedFacetSelector(view, envelope, "qlog");
			if (view.facet === "traces") return select(view.facet, traces, summarizeTrace);
			const tracesByIndex = traces.filter((trace) => trace.trace_index === view.trace_index);
			if (tracesByIndex.length !== 1) return invalidAnalysisView("Select one unambiguous retained trace index.", "trace_index");
			const trace = tracesByIndex[0];
			const identity = (row) => row;
			if (view.facet === "streams") return select(view.facet, trace.streams, summarizeStream);
			if (view.facet === "loss-declarations") return select(view.facet, trace.loss_declarations, identity);
			if (view.facet === "incomplete-records") return select(view.facet, trace.incomplete_fact_records, identity);
			const streams = trace.streams.filter((stream) => stream.stream_id === view.stream_id && stream.direction === view.direction);
			if (streams.length !== 1) return invalidAnalysisView("Select one unambiguous retained stream ID and direction within the trace.", "stream_id");
			const stream = streams[0];
			if (view.facet === "contributions") return select(view.facet, stream.contributions, identity);
			if (view.facet === "ranges") return select(view.facet, stream.covered_ranges, identity);
			return select(view.facet, stream.reported_final_sizes, identity);
		};
	})))();
}

// dist/domain/analysisView/webNetworkCaptureView.js
var captureViewRequestSchema, protobufSummarySchema, summarizeProtobuf, previewSchema, captureViewItemsSchema, captureSummarySchema, object, RECORD_HEADLINES, HTTP_HEADLINES, scalar, MITMPROXY_HEADLINE_FIELDS, MITMPROXY_PATH_MAX_LENGTH, integerIn, hasControl, LONE_SURROGATE, hostLike, MITMPROXY_INTEGER_FIELDS, describesText, representationMatches, headlineShape, HEADLINE_POINTERS, HEADLINE_CHILD_PREFIXES, INDEXED_POINTERS, markContainers, keep, indexFacets, usableScalar, textualFlowType, mitmproxyHeadline, selectHeadlines, preview, parseCaptureParent, projectWebNetworkCaptureView;
function init_webNetworkCaptureView() {
	return (init_webNetworkCaptureView = __esmMin((() => {
		init_viewParentIdentity();
		init_byteBoundedViewRows();
		init_isRecord();
		init_slashPrefixes();
		init_protobufCaptureView();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_result();
		init_webNetworkCapture();
		init_analysisViewShape();
		init_analysisViewCoverage();
		init_qlogCaptureView();
		init_evidence();
		init_sha256Hex();
		captureViewRequestSchema = z.strictObject({
			kind: z.literal("capture"),
			detail: z.enum(["preview", "complete"]).default("preview"),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		});
		protobufSummarySchema = z.strictObject({
			bodies: z.number().int().nonnegative(),
			frames: z.number().int().nonnegative(),
			fields: z.number().int().nonnegative(),
			incomplete_bodies: z.number().int().nonnegative()
		});
		summarizeProtobuf = (records) => {
			const counts = {
				bodies: 0,
				frames: 0,
				fields: 0,
				incomplete_bodies: 0
			};
			for (const record of records) for (const body of record.protobuf ?? []) {
				counts.bodies++;
				counts.frames += body.frames.length;
				counts.fields += body.fields.length;
				counts.incomplete_bodies += Number(body.status !== "complete");
			}
			return counts.bodies === 0 ? undefined : counts;
		};
		previewSchema = webNetworkCaptureRecordSchema.omit({ protobuf: true }).extend({
			binary_fields: z.array(webNetworkCaptureBinaryDescriptorSchema),
			protobuf_summary: protobufSummarySchema.exactOptional()
		});
		captureViewItemsSchema = z.array(z.union([webNetworkCaptureRecordSchema, previewSchema]));
		captureSummarySchema = z.strictObject({
			protobuf_coverage: protobufCaptureCoverageSchema.exactOptional(),
			artifact: webNetworkCaptureArtifactSchema,
			decoder: webNetworkCaptureDecoderSchema,
			format: z.enum(WEB_NETWORK_CAPTURE_FORMATS),
			total_records: z.int().nonnegative(),
			retained_records: z.int().nonnegative(),
			runtime_attribution: z.literal("unknown"),
			protobuf: protobufSummarySchema.exactOptional(),
			qlog: qlogSummarySchema.optional()
		});
		object = (value) => isRecord(value) ? value : null;
		RECORD_HEADLINES = {
			har: ["time", "startedDateTime"],
			qlog: ["name", "time"],
			saz: ["session_id", "time"],
			mitmproxy: ["type"]
		};
		HTTP_HEADLINES = {
			har: {
				request: [
					"method",
					"url",
					"httpVersion"
				],
				response: [
					"httpVersion",
					"status",
					"statusText"
				]
			},
			saz: {
				request: [
					"method",
					"url",
					"http_version"
				],
				response: [
					"http_version",
					"status",
					"reason"
				]
			},
			mitmproxy: {
				request: ["method", "http_version"],
				response: ["http_version", "reason"]
			}
		};
		scalar = (value) => value === null || typeof value !== "object";
		MITMPROXY_HEADLINE_FIELDS = {
			request: [
				"scheme",
				"host",
				"port",
				"authority",
				"path"
			],
			response: ["status_code"]
		};
		MITMPROXY_PATH_MAX_LENGTH = 2 * 1024;
		integerIn = (value, min, max) => typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
		hasControl = (value, includeSpace) => {
			for (let index = 0; index < value.length; index += 1) {
				const code = value.charCodeAt(index);
				if (code < 32 || code === 127 || includeSpace && code === 32) return true;
			}
			return false;
		};
		LONE_SURROGATE = /\p{Cs}/u;
		hostLike = (value, maxLength) => typeof value === "string" && value.length <= maxLength && !hasControl(value, true) && !/[@/\\]/u.test(value) && !LONE_SURROGATE.test(value);
		MITMPROXY_INTEGER_FIELDS = new Set(["port", "status_code"]);
		describesText = (descriptor, text) => {
			if (descriptor.representation !== "producer-bytes" || descriptor.state !== "retained") return false;
			const utf8 = Buffer.from(text, "utf8");
			return utf8.toString("utf8") === text && descriptor.bytes === utf8.length && descriptor.content_base64 === utf8.toString("base64") && descriptor.sha256 === sha256Hex(utf8);
		};
		representationMatches = (field, value, sidecars, bytes) => {
			if (MITMPROXY_INTEGER_FIELDS.has(field)) return bytes.length === 0 && typeof value === "number" && sidecars.length === 1 && sidecars[0]?.producer_type === "integer" && sidecars[0].literal === String(value);
			if (sidecars.length !== 0 || bytes.length > 1) return false;
			const [descriptor] = bytes;
			return descriptor === undefined || typeof value === "string" && describesText(descriptor, value);
		};
		headlineShape = (field, value) => {
			switch (field) {
				case "scheme": return typeof value === "string" && /^[A-Za-z][A-Za-z0-9+.-]{0,31}$/u.test(value);
				case "host": return hostLike(value, 255);
				case "authority": return hostLike(value, 262);
				case "port": return integerIn(value, 0, 65535);
				case "status_code": return integerIn(value, 100, 999);
				case "path": return typeof value === "string" && value.length <= MITMPROXY_PATH_MAX_LENGTH && !hasControl(value, false) && !value.includes("@") && !LONE_SURROGATE.test(value) && (value === "*" || value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\"));
				default: return false;
			}
		};
		HEADLINE_POINTERS = new Set(["/type", ...Object.entries(MITMPROXY_HEADLINE_FIELDS).flatMap(([side, fields]) => fields.map((field) => `/${side}/${field}`))]);
		HEADLINE_CHILD_PREFIXES = [...HEADLINE_POINTERS].map((pointer) => [pointer, `${pointer}/`]);
		INDEXED_POINTERS = new Set([...HEADLINE_POINTERS].flatMap((pointer) => [pointer, ...slashPrefixes(pointer)]));
		markContainers = (pointer, into) => {
			for (const [coordinate, prefix] of HEADLINE_CHILD_PREFIXES) if (pointer.startsWith(prefix)) into.add(coordinate);
		};
		keep = (groups, pointer, facet) => {
			const group = groups.get(pointer);
			if (group === undefined) groups.set(pointer, [facet]);
			else if (group.length < 2) group.push(facet);
		};
		indexFacets = (record) => {
			const sidecars = new Map();
			const bytes = new Map();
			const containers = new Set();
			const withheld = new Set();
			const omittedNames = new Set();
			const indexed = (pointer) => {
				markContainers(pointer, containers);
				return INDEXED_POINTERS.has(pointer);
			};
			for (const sidecar of record.numeric_literals) if (indexed(sidecar.pointer)) keep(sidecars, sidecar.pointer, sidecar);
			for (const field of record.binary_fields) if (indexed(field.pointer)) {
				keep(bytes, field.pointer, field);
				if (field.state === "redacted") withheld.add(field.pointer);
			}
			for (const redaction of record.redactions) if (indexed(redaction.pointer)) ("scope" in redaction ? omittedNames : withheld).add(redaction.pointer);
			return {
				sidecars,
				bytes,
				scalars: new Set([...sidecars.keys(), ...bytes.keys()]),
				containers,
				withheld,
				omittedNames
			};
		};
		usableScalar = (index, pointer) => {
			const ancestors = slashPrefixes(pointer);
			return !index.omittedNames.has(pointer) && !index.containers.has(pointer) && !index.withheld.has(pointer) && !ancestors.some((ancestor) => index.withheld.has(ancestor) || index.scalars.has(ancestor));
		};
		textualFlowType = (index) => usableScalar(index, "/type") && !index.scalars.has("/type");
		mitmproxyHeadline = (index, pointer, field, value) => usableScalar(index, pointer) && headlineShape(field, value) && representationMatches(field, value, index.sidecars.get(pointer) ?? [], index.bytes.get(pointer) ?? []);
		selectHeadlines = (fields, key, format, facets, selectedPointers) => {
			const selected = {};
			const candidates = [...(HTTP_HEADLINES[format]?.[key] ?? []).map((field) => [field, null]), ...(facets === null ? [] : MITMPROXY_HEADLINE_FIELDS[key] ?? []).map((field) => [field, facets])];
			for (const [field, index] of candidates) {
				const value = fields[field];
				if (!Object.hasOwn(fields, field) || value === undefined || !scalar(value) || index !== null && !mitmproxyHeadline(index, `/${key}/${field}`, field, value)) continue;
				selected[field] = value;
				selectedPointers.add(`/${key}/${field}`);
			}
			return selected;
		};
		preview = (record, format) => {
			const source = object(record.reported);
			const reported = {};
			const selectedPointers = new Set();
			if (source !== null) {
				const index = format === "mitmproxy" && source.type === "http" ? indexFacets(record) : null;
				const mitmproxyFacets = index !== null && textualFlowType(index) ? index : null;
				for (const key of RECORD_HEADLINES[format] ?? []) if (Object.hasOwn(source, key) && source[key] !== undefined && scalar(source[key])) {
					reported[key] = source[key];
					selectedPointers.add(`/${key}`);
				}
				for (const key of Object.keys(HTTP_HEADLINES[format] ?? {})) {
					const value = source[key];
					if (!Object.hasOwn(source, key) || value === undefined) continue;
					const fields = object(value);
					if (fields === null) {
						reported[key] = value;
						continue;
					}
					reported[key] = selectHeadlines(fields, key, format, mitmproxyFacets, selectedPointers);
				}
			}
			const { protobuf: _protobuf, ...sourceRecord } = record;
			const protobufSummary = summarizeProtobuf([record]);
			return {
				...sourceRecord,
				...protobufSummary === undefined ? {} : { protobuf_summary: protobufSummary },
				reported: source === null ? record.reported : reported,
				binary_fields: record.binary_fields.map(({ content_base64: _content, ...field }) => field),
				numeric_literals: source === null ? record.numeric_literals : record.numeric_literals.filter(({ pointer }) => selectedPointers.has(pointer))
			};
		};
		parseCaptureParent = (parent) => {
			const parsed = parseAnalysisViewResult({ safeParse: safeParseOwnedWebNetworkCapture }, parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const subject = evidenceFileTarget(parent);
			if (report.artifact.sha256 !== null && (subject == null || subject.sha256 !== report.artifact.sha256)) return invalidAnalysisViewSubject("Capture parent subject must identify the report's SHA-256.");
			return ok(report);
		};
		projectWebNetworkCaptureView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "capture", "protobuf", "qlog");
			if (view === undefined) return invalidAnalysisView("Historical captures support summary, capture record pages, qlog fact pages and admitted api-surface, environment-manifest, environment-state or environment-coverage views.");
			const parsed = parseCaptureParent(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const shared = {
				...viewParentIdentity(parent, "inspect_web_network_capture"),
				artifact: {
					path: report.artifact.path,
					sha256: report.artifact.sha256
				},
				limitations: [...new Set([
					...parent.limitations,
					...report.limitations,
					"Capture record pages cover the records selected into the parent Evidence, in that selected order; total_records counts the original decoded capture."
				])],
				unknowns: ["Historical records do not establish live runtime attribution or deployment authenticity.", ...report.artifact.sha256 === null ? ["The explicitly excluded artifact digest remains unknown."] : []]
			};
			if (view.kind === "protobuf") return projectProtobufCapturePage(report, view, {
				...shared,
				unknowns: [...shared.unknowns, "Decoding covers selected retained bodies only. Exhausting wire fields does not establish schema completeness or business meaning; compressed bodies and unsupported schema facets remain unknown."]
			});
			if (view.kind === "summary") {
				const protobufSummary = summarizeProtobuf(report.records);
				return ok({
					kind: "summary",
					view,
					...shared,
					summary: {
						artifact: report.artifact,
						decoder: report.decoder,
						format: report.format,
						total_records: report.total_records,
						retained_records: report.records.length,
						runtime_attribution: report.runtime_attribution,
						...report.protobuf_coverage === undefined ? {} : { protobuf_coverage: report.protobuf_coverage },
						...protobufSummary === undefined ? {} : { protobuf: protobufSummary },
						...report.format === "qlog" ? { qlog: summarizeQlogCapture(report.qlog) } : {}
					},
					coverage: completeWithinViewCoverage(report.records.length)
				});
			}
			if (view.kind === "qlog") {
				if (report.format !== "qlog") return invalidAnalysisView("Qlog fact views require retained qlog Evidence.", "kind");
				return projectQlogCapturePage(report.qlog, view, {
					...shared,
					limitations: [...shared.limitations, "Qlog fact pages retain all-recorded-events-before-selection scope. Exhausting a page does not establish network completeness, body recovery, retransmission or actual loss."]
				});
			}
			const envelope = {
				kind: "capture",
				view,
				...shared,
				limitations: [...shared.limitations, ...view.detail === "preview" ? ["Preview selects recorded headline fields and byte descriptors; headers, XML, bodies, message data and other fields remain in complete record pages. Missing preview fields do not establish their absence from the producer record."] : []]
			};
			const selected = selectByteBoundedViewRowsWithSingleRowFallback(report.records, view, {
				matches: undefined,
				project: (record) => view.detail === "complete" ? record : preview(record, report.format)
			}, itemsPageOwner(parent.evidenceId, "capture record", envelope));
			const { rows, total } = selected;
			return ok({
				...envelope,
				items: captureViewItemsSchema.parse(rows),
				coverage: pageViewCoverage(view.offset, rows.length, total)
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/webNetworkCaptureSummarySchema.js
var webNetworkCaptureSummaryViewResultSchema;
function init_webNetworkCaptureSummarySchema() {
	return (init_webNetworkCaptureSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_webNetworkCaptureView();
		webNetworkCaptureSummaryViewResultSchema = producerSummarySchema("inspect_web_network_capture", captureSummarySchema);
	})))();
}

export { captureViewItemsSchema, captureViewRequestSchema, init_protobufCaptureView, init_qlogCaptureView, init_webNetworkCaptureSummarySchema, init_webNetworkCaptureView, projectWebNetworkCaptureView, protobufViewContextSchema, protobufViewItemsSchema, protobufViewRequestSchema, qlogViewContextSchema, qlogViewPageSchema, qlogViewRequestSchema, webNetworkCaptureSummaryViewResultSchema };