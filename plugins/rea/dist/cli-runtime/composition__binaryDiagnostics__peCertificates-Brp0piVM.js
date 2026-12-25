import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisResourceConstraintError, fixedAllowanceOptions, init_analysisErrorCore, init_fixedAllowanceRemediation } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ArtifactReaderFailure, ArtifactResourceScope, artifactFileCeilingConstraint, artifactReadBudgetConstraint, closeArtifactScope, init_ArtifactReader, init_ArtifactResourceScope, init_StableArtifactFailure, init_artifactReadBudget, init_readStableArtifact, init_resources, withStableArtifactHandle } from "./resources-CK9M-Lve.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { PE_CERTIFICATES_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { MAX_INSPECT_PE_CERTIFICATE_FILE_BYTES, init_peCertificates as init_peCertificates$1, inspectPeCertificatesInputSchema, peCertificateEntryLimit, peCertificatesSchema } from "./peCertificates-3kb71UnD.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { PeCertificateAsn1Failure, init_PeCertificateAsn1, init_PeCertificateParser, parsePeCertificatesFromHandle } from "./PeCertificateParser-B-ry8fUc.js";
import { artifactRangeLocation, init_artifactRange, insideArtifact } from "./artifactRange-Ro2Btpjf.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { PE_FILE_CEILING_BYTES, init_artifactReadBudget as init_artifactReadBudget$1, maxFileBytesReadBudget } from "./artifactReadBudget-DrfbPg7E.js";
import { init_observedPeEvidence, observedPeEvidence } from "./observedPeEvidence-RDKyw8hO.js";

// dist/application/binaryDiagnostics/PeCertificatesService.js
var OPERATION$1, PeCertificatesService, validReport;
function init_PeCertificatesService() {
	return (init_PeCertificatesService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_artifactRange();
		init_peCertificates$1();
		init_observedPeEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_pe_certificates";
		PeCertificatesService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectPeCertificatesInputSchema,
					outputSchema: peCertificatesSchema,
					provider: this.provider,
					invalidOutputMessage: "PE certificate provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: (value, identity, parameters) => observedPeEvidence(value, identity, OPERATION$1, parameters, value.table === null ? [] : [artifactRangeLocation(value.table.location)])
				}, rawInput, options);
			}
		};
		validReport = (report, { max_entries }) => {
			const inside = insideArtifact(report.artifact.bytes);
			if (report.coverage.examined_entries > max_entries || report.coverage.examined_entries !== report.entries.length || report.coverage.certificates !== report.entries.reduce((count, entry) => count + (entry.pkcs7?.certificates.length ?? 0), 0)) return false;
			if (report.coverage.status === "complete" && report.entries.some((entry) => entry.pkcs7?.signers.some((signer) => Array.isArray(signer.unsigned_attribute_oids)))) return false;
			if (report.table === null) return report.entries.length === 0;
			if (!inside(report.table.location) || !inside(report.table.data_directory_location)) return false;
			const table = report.table;
			const contains = (outer, inner) => inner.offset >= outer.offset && inner.offset - outer.offset <= outer.bytes - inner.bytes;
			return report.entries.every((entry) => contains(table.location, entry.location) && contains(entry.location, entry.payload.location) && (entry.pkcs7?.certificates.every((certificate) => contains(entry.payload.location, certificate.location)) ?? true));
		};
	})))();
}

// dist/native/pe/PeCertificatesProvider.js
var OPERATION, PE_HEADER_PREFIX_BYTES, PeCertificatesProvider, decoderAllowanceFailure, peCertificatesFailure;
function init_PeCertificatesProvider() {
	return (init_PeCertificatesProvider = __esmMin((() => {
		init_artifactReadBudget$1();
		init_resources();
		init_analysisErrorCore();
		init_peCertificates$1();
		init_result();
		init_fixedAllowanceRemediation();
		init_investigationProviders();
		init_PeCertificateAsn1();
		init_PeCertificateParser();
		init_classifyProviderFailure();
		OPERATION = "inspect_pe_certificates";
		PE_HEADER_PREFIX_BYTES = 4096;
		PeCertificatesProvider = class {
			identity = PE_CERTIFICATES_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, PE_CERTIFICATES_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				let observed;
				try {
					return await this.#resources.run(async () => withStableArtifactHandle(input.path, PE_FILE_CEILING_BYTES, {
						readBudget: maxFileBytesReadBudget(input.max_file_bytes, MAX_INSPECT_PE_CERTIFICATE_FILE_BYTES),
						retainBytes: (size) => Math.min(size, PE_HEADER_PREFIX_BYTES),
						signal: options?.signal,
						resourceScope: this.#resources,
						onIdentity: (identity) => {
							observed = identity;
						}
					}, async (handle) => ok(await parsePeCertificatesFromHandle(handle, {
						path: input.path,
						sha256: handle.sha256,
						bytes: handle.size
					}, input))));
				} catch (cause) {
					return err(peCertificatesFailure(cause, input, observed));
				}
			}
		};
		decoderAllowanceFailure = (cause, { allowance, limit }) => {
			const selected = {
				"asn1-nodes": {
					limits: { max_asn1_values: limit },
					name: "The PE certificate ASN.1 value allowance",
					unit: "values per PKCS#7 payload"
				},
				"asn1-depth": {
					limits: { max_asn1_depth: limit },
					name: "The PE certificate ASN.1 nesting allowance",
					unit: "nesting levels per PKCS#7 payload"
				},
				"decoded-text": {
					limits: { max_decoded_text_bytes: limit },
					name: "The PE certificate decoded-text allowance",
					unit: "bytes per PKCS#7 payload"
				},
				"oid-bytes": {
					limits: { max_oid_bytes: limit },
					name: "The PE certificate OBJECT IDENTIFIER allowance",
					unit: "bytes per OID"
				},
				"oid-arc-bytes": {
					limits: { max_oid_arc_bytes: limit },
					name: "The PE certificate OBJECT IDENTIFIER arc allowance",
					unit: "bytes per base-128 arc"
				}
			}[allowance];
			return new AnalysisResourceConstraintError(OPERATION, "memory", `PKCS#7 signedData exceeds a fixed decoder allowance: ${cause.message}`, selected.limits, {
				cause,
				...fixedAllowanceOptions(selected.name, "parser", {
					limit,
					unit: selected.unit
				})
			});
		};
		peCertificatesFailure = (cause, input, observed) => {
			return projectOfflineArtifactFailure(cause, {
				operation: OPERATION,
				providerId: PE_CERTIFICATES_PROVIDER.id,
				path: input.path,
				description: "PE image",
				fallbackMessage: "PE certificate inspection failed.",
				recognise: (failure, origin) => {
					const reported = {
						max_file_bytes: input.max_file_bytes,
						max_entries: input.max_entries
					};
					const readBudget = artifactReadBudgetConstraint(OPERATION, failure, reported);
					if (readBudget !== undefined) return readBudget;
					if (origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure && failure.reason === "limit" && failure.boundary === "file-size") return artifactFileCeilingConstraint(OPERATION, failure, {
						name: "The PE whole-file ceiling (32-bit file offsets)",
						bytes: PE_FILE_CEILING_BYTES
					}, reported);
					if (origin === "owned-or-classified" && failure instanceof PeCertificateAsn1Failure && failure.exhausted !== null) return decoderAllowanceFailure(failure, failure.exhausted);
					if (origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure && failure.reason === "limit") return new AnalysisResourceConstraintError(OPERATION, failure.boundary ?? "memory", failure.message, {
						max_file_bytes: input.max_file_bytes,
						max_entries: input.max_entries
					}, {
						cause: failure,
						...failure.boundary === "capacity" ? {
							retryable: false,
							limit: peCertificateEntryLimit(input.max_entries)
						} : { limit: undefined }
					});
					return undefined;
				}
			}, observed);
		};
	})))();
}

// dist/composition/binaryDiagnostics/peCertificates.js
var createPeCertificatesService;
function init_peCertificates() {
	return (init_peCertificates = __esmMin((() => {
		init_PeCertificatesService();
		init_PeCertificatesProvider();
		createPeCertificatesService = () => new PeCertificatesService(new PeCertificatesProvider());
	})))();
}

init_peCertificates();
export { createPeCertificatesService };