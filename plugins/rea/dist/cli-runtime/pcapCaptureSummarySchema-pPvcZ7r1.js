import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { cachedImmutableJsonIndex, init_immutableJson } from "./cliOutput-BEhRRYpR.js";
import { groupByNonNullKey, init_appendToMapList } from "./peSectionHeader-DEa34S86.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_canonicalOrdering, sameOrderedStrings } from "./canonicalOrdering-CSAABkw8.js";
import { evidenceFileTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { completeSummaryView, init_analysisViewBase, init_viewParentIdentity, producerSummarySchema, viewParentIdentity } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView, invalidAnalysisViewSubject } from "./analysisViewErrors-CSxe6oNc.js";
import { WIDEST_VIEW_PAGE_COVERAGE, init_analysisViewPageBudget } from "./analysisViewPageBudget-B6So8M6N.js";
import { createByteBoundedFacetSelector, init_byteBoundedViewRows } from "./byteBoundedViewRows-CmVxU_lo.js";
import { createReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { byteBoundedAnalysisTextPage, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";
import { analysisViewPageFields, facetPage, init_analysisViewPageFields } from "./analysisViewPageFields-BRsJC2t8.js";
import { init_pcapAnalysis, pcapResultSchemas } from "./uefiFirmwareAnalysis-DKc_dul5.js";

// dist/domain/analysisView/pcapCaptureView.js
var captureSchema, fields, pageShape, pcapViewRequestSchema, pcapViewPageSchema, pcapSummarySchema, summarize, equalLabelsHex, indexedDnsQueries, matchesDnsAddressQuery, selectDnsQuery, selectRows, projectPcapCaptureView;
function init_pcapCaptureView() {
	return (init_pcapCaptureView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_analysisViewPageFields();
		init_appendToMapList();
		init_canonicalOrdering();
		init_analysisViewErrors();
		init_pcapAnalysis();
		init_analysisViewParent();
		init_immutableJson();
		init_result();
		init_byteBoundedViewRows();
		init_analysisViewText();
		init_analysisViewPageBudget();
		init_evidence();
		captureSchema = pcapResultSchemas.inspect_pcap_capture;
		fields = captureSchema.shape;
		pageShape = analysisViewPageFields("pcap");
		pcapViewRequestSchema = z.discriminatedUnion("facet", [
			z.strictObject({
				...pageShape,
				facet: z.enum([
					"endpoints",
					"dns-queries",
					"tls-sni",
					"protocols",
					"http-uris",
					"unattributed-addresses"
				])
			}),
			z.strictObject({
				...pageShape,
				facet: z.literal("dns-addresses"),
				query: z.string().min(1),
				query_labels_hex: fields.dns_queries.element.shape.query_labels_hex.optional().describe("Select the exact retained wire label bytes for this query display. Null selects unknown identity; omit this selector to match any identity."),
				query_index: z.int().nonnegative().optional().describe("Zero-based index in the full retained dns_queries array, independent of page offset; use it to select one occurrence when display and wire identity remain ambiguous.")
			}),
			z.strictObject({
				...pageShape,
				facet: z.literal("diagnostics"),
				stream: z.enum(["tshark", "capinfos"])
			})
		]);
		pcapViewPageSchema = z.discriminatedUnion("facet", [
			facetPage("endpoints", fields.endpoints),
			facetPage("dns-queries", z.array(fields.dns_queries.element.omit({ response_addresses: true }).extend({ retained_response_address_count: z.int().nonnegative() }))),
			facetPage("tls-sni", fields.tls_sni_values),
			facetPage("protocols", fields.protocol_distribution),
			facetPage("http-uris", fields.http_request_uris),
			facetPage("unattributed-addresses", fields.unattributed_dns_addresses),
			facetPage("dns-addresses", fields.unattributed_dns_addresses),
			z.strictObject({
				facet: z.literal("diagnostics"),
				text: z.string(),
				status: z.enum(["retained", "unknown"])
			})
		]);
		pcapSummarySchema = captureSchema.omit({
			endpoints: true,
			dns_queries: true,
			tls_sni_values: true,
			protocol_distribution: true,
			http_request_uris: true,
			unattributed_dns_addresses: true,
			diagnostics: true
		}).extend({
			retained_counts: z.strictObject({
				endpoints: z.int().nonnegative(),
				dns_queries: z.int().nonnegative(),
				tls_sni_values: z.int().nonnegative(),
				protocol_distribution: z.int().nonnegative(),
				http_request_uris: z.int().nonnegative(),
				unattributed_dns_addresses: z.int().nonnegative()
			}),
			diagnostics_code_units: z.strictObject({
				tshark: z.int().nonnegative(),
				capinfos: z.int().nonnegative()
			}).nullable()
		});
		summarize = ({ endpoints, dns_queries, tls_sni_values, protocol_distribution, http_request_uris, unattributed_dns_addresses, diagnostics, ...metadata }) => ({
			...metadata,
			retained_counts: {
				endpoints: endpoints.length,
				dns_queries: dns_queries.length,
				tls_sni_values: tls_sni_values.length,
				protocol_distribution: protocol_distribution.length,
				http_request_uris: http_request_uris.length,
				unattributed_dns_addresses: unattributed_dns_addresses.length
			},
			diagnostics_code_units: diagnostics === undefined ? null : {
				tshark: diagnostics.tshark_stderr.length,
				capinfos: diagnostics.capinfos_stderr.length
			}
		});
		equalLabelsHex = (left, right) => left === right || left !== null && right !== null && sameOrderedStrings(left, right);
		indexedDnsQueries = cachedImmutableJsonIndex((capture) => groupByNonNullKey(capture.dns_queries, (entry) => entry.query));
		matchesDnsAddressQuery = (candidate, view) => candidate.query === view.query && (view.query_labels_hex === undefined || equalLabelsHex(candidate.query_labels_hex, view.query_labels_hex));
		selectDnsQuery = (capture, view) => {
			if (view.query_index !== undefined) {
				const candidate = capture.dns_queries[view.query_index];
				return candidate !== undefined && matchesDnsAddressQuery(candidate, view) ? candidate : undefined;
			}
			const byName = indexedDnsQueries(capture);
			const candidates = byName === undefined ? capture.dns_queries : byName.get(view.query) ?? [];
			let matched;
			for (const candidate of candidates) {
				if (!matchesDnsAddressQuery(candidate, view)) continue;
				if (matched !== undefined) return undefined;
				matched = candidate;
			}
			return matched;
		};
		selectRows = (capture, view, envelope) => {
			const select = createByteBoundedFacetSelector(view, envelope, "PCAP");
			const identity = (row) => row;
			switch (view.facet) {
				case "endpoints": return select(view.facet, capture.endpoints, identity);
				case "dns-queries": return select(view.facet, capture.dns_queries, ({ response_addresses, ...query }) => ({
					...query,
					retained_response_address_count: response_addresses.length
				}));
				case "tls-sni": return select(view.facet, capture.tls_sni_values, identity);
				case "protocols": return select(view.facet, capture.protocol_distribution, identity);
				case "http-uris": return select(view.facet, capture.http_request_uris, identity);
				case "unattributed-addresses": return select(view.facet, capture.unattributed_dns_addresses, identity);
				case "dns-addresses": {
					const matched = selectDnsQuery(capture, view);
					if (matched === undefined) return invalidAnalysisView("Select one exact retained DNS question using query_labels_hex or query_index when its display is ambiguous.", "query");
					return select(view.facet, matched.response_addresses, identity);
				}
			}
		};
		projectPcapCaptureView = createReportProjector(captureSchema, ["summary", "pcap"], "Packet summary parents support summary and pcap fact pages.", (parent, view, capture) => {
			const subject = evidenceFileTarget(parent);
			if (subject == null || subject.sha256 !== capture.target.sha256) return invalidAnalysisViewSubject("Packet parent subject must identify the report's SHA-256.");
			const shared = {
				...viewParentIdentity(parent, "inspect_pcap_capture"),
				artifact: {
					path: capture.target.path,
					sha256: capture.target.sha256
				},
				limitations: [...parent.limitations, "Page totals count retained rows or UTF-16 diagnostic code units. Exhaustion does not prove whole-network completeness; source coverage and examined counts remain separate."],
				unknowns: ["Saved packet observations do not establish process identity, causality, encrypted payload contents or traffic missing from the recording."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, summarize(capture));
			const pageEnvelope = (request) => ({
				kind: "pcap",
				view: request,
				...shared,
				source_coverage: capture.coverage
			});
			if (view.facet === "diagnostics") {
				const value = view.stream === "tshark" ? capture.diagnostics?.tshark_stderr : capture.diagnostics?.capinfos_stderr;
				const status = value === undefined ? "unknown" : "retained";
				const unknowns = value === undefined ? [...shared.unknowns, "The parent did not retain diagnostics; an empty text page does not establish their absence."] : shared.unknowns;
				const base = pageEnvelope(view);
				const text = byteBoundedAnalysisTextPage(value ?? "", view, {
					...base,
					page: {
						facet: "diagnostics",
						text: "",
						status
					},
					coverage: WIDEST_VIEW_PAGE_COVERAGE,
					unknowns
				}, "Diagnostics");
				if (!text.ok) return text;
				return ok({
					...base,
					page: {
						facet: "diagnostics",
						text: text.value.item.text,
						status
					},
					coverage: text.value.coverage,
					unknowns
				});
			}
			return selectRows(capture, view, pageEnvelope(view));
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/pcapCaptureSummarySchema.js
var pcapCaptureSummaryViewResultSchema;
function init_pcapCaptureSummarySchema() {
	return (init_pcapCaptureSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_pcapCaptureView();
		pcapCaptureSummaryViewResultSchema = producerSummarySchema("inspect_pcap_capture", pcapSummarySchema);
	})))();
}

export { init_pcapCaptureSummarySchema, init_pcapCaptureView, pcapCaptureSummaryViewResultSchema, pcapViewPageSchema, pcapViewRequestSchema, projectPcapCaptureView };