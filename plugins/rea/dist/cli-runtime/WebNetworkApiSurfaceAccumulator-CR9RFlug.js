import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { compareUnicodeCodePoints, init_unicodeCodePointOrder } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, init_appendToMapList } from "./peSectionHeader-DEa34S86.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_analysisViewCoverage, pageViewCoverage } from "./analysisViewBase-BjftrRzU.js";
import { WIDEST_VIEW_PAGE_COVERAGE, createRowByteBudget, init_analysisViewPageBudget } from "./analysisViewPageBudget-B6So8M6N.js";
import { init_recordedMediaType, mediaTypeEssence } from "./recordedMediaType-BbsZmJby.js";
import { WEB_NETWORK_CAPTURE_LIMITS, init_webNetworkCapture } from "./webNetworkCapture-BJfV4Py3.js";
import "zod";
import { GROUP_BYTES, SEGMENT_BYTES, init_webNetworkRouteTemplates, readQueryParameterNames, readRecordedHeaderNames, readRecordedRequestLine, scanRouteTemplate, textBytes } from "./webNetworkRouteTemplates-UhzhxYVz.js";
import { WebNetworkProjectionAccumulator, init_WebNetworkProjectionAccumulator, init_apiSurfaceSchema } from "./WebNetworkProjectionAccumulator-DvGtEscj.js";

// dist/domain/analysisView/WebNetworkApiSurfaceAccumulator.js
var HEADER_NAME_SURFACES, retainedNameBytes, UNREADABLE_HEADER_NAMES, sortedNames, WebNetworkApiSurfaceAccumulator;
function init_WebNetworkApiSurfaceAccumulator() {
	return (init_WebNetworkApiSurfaceAccumulator = __esmMin((() => {
		init_appendToMapList();
		init_recordedMediaType();
		init_unicodeCodePointOrder();
		init_result();
		init_webNetworkCapture();
		init_analysisViewCoverage();
		init_analysisViewPageBudget();
		init_apiSurfaceSchema();
		init_WebNetworkProjectionAccumulator();
		init_webNetworkRouteTemplates();
		HEADER_NAME_SURFACES = [
			"request",
			"cookie",
			"setCookie"
		];
		retainedNameBytes = (selected, existing) => {
			let bytes = 0;
			for (const name of selected) {
				bytes += 128;
				if (!existing?.has(name)) bytes += 128 + textBytes(name.length);
			}
			return bytes;
		};
		UNREADABLE_HEADER_NAMES = "Some retained header, cookie or set-cookie members have no string name, so the selected name lists are incomplete.";
		sortedNames = (names) => [...names].sort(([a], [b]) => compareUnicodeCodePoints(a, b)).map(([name, record_ordinals]) => ({
			name,
			record_ordinals: [...record_ordinals]
		}));
		WebNetworkApiSurfaceAccumulator = class extends WebNetworkProjectionAccumulator {
			includeQueryParameterNames;
			comparison;
			includeRequestHeaderNames;
			#buckets = new Map();
			#groups = [];
			#excluded = [];
			#unavailableResponse = false;
			#unreadableHeaderMember = false;
			constructor(maximumBytes = WEB_NETWORK_CAPTURE_LIMITS.outputBytes, includeQueryParameterNames = false, comparison, includeRequestHeaderNames = false) {
				super(maximumBytes, "API-surface", comparison?.operation);
				this.includeQueryParameterNames = includeQueryParameterNames;
				this.comparison = comparison;
				this.includeRequestHeaderNames = includeRequestHeaderNames;
			}
			#exclude(ordinal, reason) {
				if (!this.retain(128 + 512)) return this.overBudget();
				this.#excluded.push({
					ordinal,
					reason
				});
				return ok(undefined);
			}
			add(record) {
				const rollbackAdmission = this.retainedCheckpoint();
				const limitations = this.prepareLimitations(record.limitations);
				if (!limitations.ok) return limitations;
				let committed = false;
				try {
					const line = readRecordedRequestLine(record.reported, this.includeQueryParameterNames, this.scratch);
					if (line === null) return this.overBudget();
					let appended;
					if (line.kind === "excluded") appended = this.#exclude(record.ordinal, line.reason);
					else {
						const route = scanRouteTemplate(line.path, this.scratch);
						if (route === null) return this.overBudget();
						const queryNames = readQueryParameterNames(line.query, this.scratch);
						if (queryNames === null) return this.overBudget();
						const headers = this.includeRequestHeaderNames ? readRecordedHeaderNames(record.reported, this.scratch) : undefined;
						if (headers === null) return this.overBudget();
						appended = this.#append(record.ordinal, line, route, queryNames, headers);
					}
					if (appended.ok) {
						limitations.value();
						committed = true;
					}
					return appended;
				} finally {
					if (!committed) rollbackAdmission();
					this.releaseTemporary();
				}
			}
			#append(ordinal, line, route, queryNames, headers) {
				const { method, origin, path, status } = line;
				const mime = mediaTypeEssence(line.rawMime);
				let group = this.#buckets.get(method)?.get(origin)?.get(route.template)?.get(route.rules);
				let bytes = 128;
				if (this.comparison !== undefined && !group?.paths?.has(path)) bytes += 128 + textBytes(path.length);
				if (group === undefined) {
					bytes += GROUP_BYTES + textBytes(method.length) + textBytes(origin.length) + textBytes(route.template.length) + textBytes(route.rules.length);
					for (const segment of route.segments) bytes += SEGMENT_BYTES + 128 + textBytes(segment.value.length);
				} else {
					for (const [index, segment] of route.segments.entries()) {
						if (!group.segments[index].values.has(segment.value)) bytes += 128 + textBytes(segment.value.length);
					}
				}
				if (status !== null && !group?.statuses.has(status)) bytes += 128;
				if (mime !== null && !group?.contentTypes.has(mime)) bytes += 128 + textBytes(mime.length);
				if (queryNames !== undefined) {
					if (group === undefined) bytes += 512;
					bytes += retainedNameBytes(queryNames, group?.queryNames);
				}
				if (headers !== undefined) {
					if (group === undefined) bytes += 512 * HEADER_NAME_SURFACES.length;
					for (const surface of HEADER_NAME_SURFACES) bytes += retainedNameBytes(headers[surface], group?.headers?.[surface]);
				}
				if (!this.retain(bytes)) return this.overBudget();
				if (group === undefined) {
					group = {
						method,
						origin,
						path_template: route.template,
						rules: route.rules,
						...this.comparison === undefined ? {} : { paths: new Map() },
						segments: route.segments.map((segment) => ({
							segment_index: segment.segment_index,
							rule: segment.rule,
							values: new Set([segment.value])
						})),
						ordinals: [],
						statuses: new Set(),
						contentTypes: new Set(),
						...queryNames === undefined ? {} : { queryNames: new Map() },
						...headers === undefined ? {} : { headers: {
							request: new Map(),
							cookie: new Map(),
							setCookie: new Map()
						} }
					};
					const byOrigin = this.#buckets.get(method) ?? new Map();
					this.#buckets.set(method, byOrigin);
					const byTemplate = byOrigin.get(origin) ?? new Map();
					byOrigin.set(origin, byTemplate);
					const byRule = byTemplate.get(route.template) ?? new Map();
					byTemplate.set(route.template, byRule);
					byRule.set(route.rules, group);
					this.#groups.push(group);
				} else {
					for (const [index, segment] of route.segments.entries()) group.segments[index].values.add(segment.value);
				}
				group.ordinals.push(ordinal);
				if (group.paths !== undefined && !group.paths.has(path)) group.paths.set(path, ordinal);
				if (status === null || mime === null) this.#unavailableResponse = true;
				if (headers?.unreadableMember === true) this.#unreadableHeaderMember = true;
				if (status !== null) group.statuses.add(status);
				if (mime !== null) group.contentTypes.add(mime);
				if (queryNames !== undefined && group.queryNames !== undefined) {
					for (const name of queryNames) {
						appendToMapList(group.queryNames, name, ordinal);
					}
				}
				if (group.headers !== undefined && headers !== undefined) for (const surface of HEADER_NAME_SURFACES) for (const name of headers[surface]) appendToMapList(group.headers[surface], name, ordinal);
				return ok(undefined);
			}
			/** Comparison-only inventory, borrowing admitted ordinals without page serialization. */
			*comparisonGroups() {
				if (this.comparison === undefined) throw new Error("Exact paths must be retained when admitting comparison records");
				for (const group of this.#groups) yield {
					method: group.method,
					origin: group.origin,
					path_template: group.path_template,
					rules: group.rules,
					templated_segments: group.segments.map(({ segment_index, rule }) => ({
						segment_index,
						rule
					})),
					record_ordinals: group.ordinals,
					exactPathOrdinal: (path) => group.paths.get(path)
				};
			}
			/** Counts do not allocate the existing view's complete page or exclusion list. */
			comparisonCoverage() {
				return {
					groups: this.#groups.length,
					excluded_records: this.#excluded.length
				};
			}
			page(offset, limit, envelopeContext = {}) {
				this.#groups.sort((a, b) => compareUnicodeCodePoints(a.origin, b.origin) || compareUnicodeCodePoints(a.path_template, b.path_template) || compareUnicodeCodePoints(a.method, b.method));
				const templated_groups = this.#groups.reduce((count, group) => count + (group.segments.length > 0 ? 1 : 0), 0);
				const excluded_records = [...this.#excluded];
				const limitations = this.sortedLimitations();
				const unknowns = [...this.#unavailableResponse ? ["Some retained records have unavailable status or content type values."] : [], ...this.#unreadableHeaderMember ? [UNREADABLE_HEADER_NAMES] : []];
				const envelope = {
					...envelopeContext,
					coverage: WIDEST_VIEW_PAGE_COVERAGE,
					groups: [],
					templated_groups,
					excluded_records,
					limitations,
					unknowns
				};
				const budget = createRowByteBudget(envelope, "retain");
				const groups = [];
				const start = Math.min(offset, this.#groups.length);
				const end = Math.min(this.#groups.length, start + limit);
				for (let index = start; index < end && budget.canAdmitMore(); index += 1) {
					const group = this.#groups[index];
					const projected = {
						method: group.method,
						origin: group.origin,
						path_template: group.path_template,
						templated_segments: group.segments.map((segment) => ({
							segment_index: segment.segment_index,
							rule: segment.rule,
							basis: "inferred",
							observed_values: [...segment.values].sort(compareUnicodeCodePoints)
						})),
						record_ordinals: [...group.ordinals],
						statuses: [...group.statuses].sort((a, b) => a - b),
						content_types: [...group.contentTypes].sort(compareUnicodeCodePoints),
						...group.queryNames === undefined ? {} : { query_parameter_names: sortedNames(group.queryNames) },
						...group.headers === undefined ? {} : { request_header_names: {
							request_headers: sortedNames(group.headers.request),
							cookie_names: sortedNames(group.headers.cookie),
							set_cookie_names: sortedNames(group.headers.setCookie)
						} },
						flags: [
							...group.ordinals.length === 1 ? ["single-sample"] : [],
							...group.statuses.size > 1 ? ["mixed-statuses"] : [],
							...group.contentTypes.size > 1 ? ["mixed-content-types"] : []
						]
					};
					if (budget.admit(projected)) groups.push(projected);
				}
				return {
					coverage: pageViewCoverage(offset, groups.length, this.#groups.length),
					groups,
					templated_groups,
					excluded_records,
					limitations,
					unknowns
				};
			}
		};
	})))();
}

export { WebNetworkApiSurfaceAccumulator, init_WebNetworkApiSurfaceAccumulator };