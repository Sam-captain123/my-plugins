import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_sha256Hex, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { ArtifactResourceScope, assertArtifactReadActive, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources } from "./resources-CK9M-Lve.js";
import { MAX_XML_PLIST_PROBE_BYTES, createXmlPlistSignatureProbe, init_appleArchiveFormat } from "./appleArchiveFormat-jCT-T5ku.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { PE_OVERLAY_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { ANDROID_SUPER_RECOGNITION_BYTES, init_androidSuperImage, init_artifactFormatRecognition, init_dfuse, recognizeBoundedArtifactFormat } from "./artifactFormatRecognition-CWUFNz9M.js";
import { init_peMachine, peSubjectArchitecture } from "./peMachine-DfqfFDvE.js";
import { computeBlockEntropy, init_byteEntropy } from "./firmwareMmio-DSJeaJSE.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { PE_OVERLAY_ENTROPY_WINDOW_BYTES, computePeOverlay, init_peOverlay as init_peOverlay$1, inspectPeOverlayInputSchema, peOverlayFileLimit, peOverlaySchema } from "./binaryDiagnosticsToolContracts-DHY5exyd.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { init_peImage, readPeImage } from "./peImage-DC-QN10B.js";
import { init_peImageHeaders, requirePeExtent } from "./peImageHeaders-Ch8kZVrk.js";
import { artifactRangeLocation, init_artifactRange } from "./artifactRange-Ro2Btpjf.js";
import { init_inspectBufferedArtifact, inspectScopedBufferedArtifact } from "./inspectBufferedArtifact-D7FYung_.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { init_PeBinaryFailure, projectPeBinaryFailure } from "./PeBinaryFailure-C4N8jfaE.js";

// dist/application/binaryDiagnostics/PeOverlayService.js
var OPERATION$1, PeOverlayService;
function init_PeOverlayService() {
	return (init_PeOverlayService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_evidence();
		init_peOverlay$1();
		init_peMachine();
		init_AnalysisInput();
		init_ArtifactInspectionExecution();
		init_artifactRange();
		OPERATION$1 = "inspect_pe_overlay";
		PeOverlayService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				const selectedParameters = callerAnalysisParameters(rawInput);
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectPeOverlayInputSchema,
					outputSchema: peOverlaySchema,
					provider: this.provider,
					invalidOutputMessage: "PE overlay provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath((report, parameters) => report.artifact.bytes <= parameters.max_file_bytes),
					buildEvidence: (value, identity, parameters) => {
						const architecture = peSubjectArchitecture(value.machine, value.format);
						const locations = [{
							kind: "artifact-path",
							path: value.artifact.path
						}, ...value.ranges.map(({ offset, size }) => artifactRangeLocation({
							offset,
							bytes: size
						}))];
						return createEvidence({
							path: value.artifact.path,
							format: "pe",
							sha256: value.artifact.sha256,
							...architecture === undefined ? {} : { architecture }
						}, identity, {
							operation: OPERATION$1,
							parameters: selectedParameters(parameters),
							result: value,
							confidence: "derived",
							limitations: value.limitations,
							locations
						});
					}
				}, rawInput, options);
			}
		};
	})))();
}

// dist/native/pe/PeOverlayParser.js
/** Project the shared PE owner's declared section facts onto overlay inputs. */
function* overlaySections(sections) {
	for (const [index, section] of sections.entries()) yield {
		index,
		name: section.name,
		pointerToRawData: section.raw_offset,
		sizeOfRawData: section.raw_size,
		characteristics: section.characteristics
	};
}
var hasXmlPlistSignature, recognizeLeadingFormat, describeRange, parsePeOverlay;
function init_PeOverlayParser() {
	return (init_PeOverlayParser = __esmMin((() => {
		init_appleArchiveFormat();
		init_artifactFormatRecognition();
		init_androidSuperImage();
		init_dfuse();
		init_byteEntropy();
		init_peOverlay$1();
		init_peImage();
		init_peImageHeaders();
		init_sha256Hex();
		hasXmlPlistSignature = (bytes) => {
			const probe = createXmlPlistSignatureProbe();
			probe.write(bytes.subarray(0, MAX_XML_PLIST_PROBE_BYTES));
			return probe.state === "matched";
		};
		recognizeLeadingFormat = (bytes) => {
			const format = recognizeBoundedArtifactFormat({
				prefix: bytes.subarray(0, ANDROID_SUPER_RECOGNITION_BYTES),
				fileSize: bytes.length,
				suffix: bytes.subarray(Math.max(0, bytes.length - 16)),
				xmlPlistSignature: hasXmlPlistSignature(bytes)
			});
			return format === "iso9660" ? "unrecognized" : format ?? "unrecognized";
		};
		describeRange = (bytes, range) => {
			if (range.role === "certificate_table") return {
				role: "certificate_table",
				offset: range.offset,
				size: range.size
			};
			requirePeExtent(bytes.length, range.offset, range.size);
			const slice = bytes.subarray(range.offset, range.offset + range.size);
			const sampled = slice.subarray(0, Math.min(slice.length, PE_OVERLAY_ENTROPY_WINDOW_BYTES));
			const prefix = slice.subarray(0, Math.min(slice.length, 16));
			return {
				role: "other",
				offset: range.offset,
				size: range.size,
				sha256: sha256Hex(slice),
				entropy: {
					window_bytes: PE_OVERLAY_ENTROPY_WINDOW_BYTES,
					sampled_bytes: sampled.length,
					shannon_bits: computeBlockEntropy(sampled)
				},
				prefix_hex: prefix.toString("hex"),
				leading_format: recognizeLeadingFormat(slice)
			};
		};
		parsePeOverlay = (bytes, artifact) => {
			const image = readPeImage(bytes, "headers");
			const facts = {
				sizeOfHeaders: image.pe_size_of_headers,
				sectionAlignment: image.pe_section_alignment,
				fileAlignment: image.pe_file_alignment,
				sections: overlaySections(image.sections)
			};
			const layout = computePeOverlay(facts, bytes.length, image.pe_data_directories[4]);
			return {
				artifact,
				format: image.bits === 64 ? "pe32-plus" : "pe32",
				machine: image.pe_machine,
				size_of_headers: layout.size_of_headers,
				image_end: layout.image_end,
				file_size: layout.file_size,
				present: layout.present,
				raw_pointer_rounding: layout.raw_pointer_rounding,
				sections: layout.sections,
				section_coverage: layout.section_coverage,
				security_directory: layout.security_directory,
				ranges: layout.ranges.map((range) => describeRange(bytes, range)),
				header_anomalies: [...image.pe_header_anomalies],
				limitations: [...layout.limitations]
			};
		};
	})))();
}

// dist/native/pe/PeOverlayProvider.js
var OPERATION, PeOverlayProvider;
function init_PeOverlayProvider() {
	return (init_PeOverlayProvider = __esmMin((() => {
		init_inspectBufferedArtifact();
		init_PeBinaryFailure();
		init_resources();
		init_peOverlay$1();
		init_investigationProviders();
		init_PeOverlayParser();
		OPERATION = "inspect_pe_overlay";
		PeOverlayProvider = class {
			identity = PE_OVERLAY_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, PE_OVERLAY_PROVIDER, OPERATION);
			}
			inspect(input, options) {
				return inspectScopedBufferedArtifact(this.#resources, input, options, (bytes, artifact) => {
					assertArtifactReadActive(options?.signal);
					const report = parsePeOverlay(bytes, artifact);
					assertArtifactReadActive(options?.signal);
					return report;
				}, (cause, input, snapshot) => projectPeBinaryFailure(cause, input, {
					operation: OPERATION,
					providerId: PE_OVERLAY_PROVIDER.id,
					fileCeiling: { parameterLimit: peOverlayFileLimit(input.max_file_bytes) }
				}, snapshot));
			}
		};
	})))();
}

// dist/composition/binaryDiagnostics/peOverlay.js
var createPeOverlayService;
function init_peOverlay() {
	return (init_peOverlay = __esmMin((() => {
		init_PeOverlayService();
		init_PeOverlayProvider();
		createPeOverlayService = () => new PeOverlayService(new PeOverlayProvider());
	})))();
}

init_peOverlay();
export { createPeOverlayService };