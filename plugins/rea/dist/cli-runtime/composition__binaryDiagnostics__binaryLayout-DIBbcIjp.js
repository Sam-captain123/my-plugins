import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisOutputError, HOST_PLATFORM, init_HostPlatform, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { err, init_result } from "./cliBuiltinArguments-0yBMiUKC.js";
import { PrivateRuntimeRoot, init_PrivateRuntimeRoot } from "./PrivateRuntimeRoot-Dm5ZoI5F.js";
import { completeProviderEvidence, init_ProviderOperationExecution } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { binaryLayoutPayloadSchema, binaryLayoutSchema, init_binaryLayout as init_binaryLayout$1, inspectBinaryLayoutInputSchema, safeParseProjectedBinaryLayout } from "./peResourcesSummarySchema-erHcASwn.js";
import { init_observedFileEvidence, observedFileEvidence } from "./observedFileEvidence-BEFRzJs_.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { PWNTOOLS_PROVIDER_IDENTITY, PwntoolsDecoder, init_PwntoolsDecoder, init_PwntoolsProviderIdentity } from "./PwntoolsDecoder-BnQ4SxE1.js";

// dist/application/binaryDiagnostics/BinaryLayoutService.js
var OPERATION, EVIDENCE_ARCHITECTURES, BinaryLayoutService;
function init_BinaryLayoutService() {
	return (init_BinaryLayoutService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_analysisErrorCore();
		init_binaryLayout$1();
		init_result();
		init_ProviderOperationExecution();
		init_AnalysisInput();
		init_observedFileEvidence();
		OPERATION = "inspect_binary_layout";
		EVIDENCE_ARCHITECTURES = {
			EM_X86_64: "x86_64",
			EM_AARCH64: "arm64",
			EM_386: "x86",
			EM_ARM: "arm",
			EM_MIPS: "mips"
		};
		BinaryLayoutService = class extends BinaryDiagnosticService {
			async inspect(rawInput, options) {
				return this.#inspect(rawInput, options, "inspect");
			}
			inspectAndClose(rawInput, options) {
				return this.#inspect(rawInput, options, "inspectAndClose");
			}
			async #inspect(rawInput, options, method) {
				const input = parseAnalysisInput(OPERATION, rawInput, inspectBinaryLayoutInputSchema, options?.signal);
				if (!input.ok) return input;
				const inspected = await this.provider[method](input.value, options);
				if (!inspected.ok) return inspected;
				const diagnostics = binaryLayoutSchema.shape.diagnostics.safeParse(inspected.value.diagnostics);
				const outputOptions = diagnostics.success ? { capturedOutput: diagnostics.data } : undefined;
				const report = binaryLayoutSchema.safeParse(inspected.value);
				if (!report.success || report.data.artifact.path !== input.value.path) return err(new AnalysisOutputError(OPERATION, "Binary layout provider returned malformed evidence or changed the selected artifact identity.", outputOptions));
				const value = report.data;
				return completeProviderEvidence(observedFileEvidence(value, this.provider.identity, OPERATION, {
					path: input.value.path,
					...input.value.producer_limits === undefined ? {} : { producer_limits: input.value.producer_limits },
					...input.value.pwntools_timeout_ms === undefined ? {} : { pwntools_timeout_ms: input.value.pwntools_timeout_ms }
				}, [], {
					format: "elf",
					architecture: EVIDENCE_ARCHITECTURES[value.architecture.machine]
				}), options?.signal, outputOptions?.capturedOutput);
			}
		};
	})))();
}

// dist/native/pwntools/PwntoolsLayoutProvider.js
var PwntoolsLayoutProvider;
function init_PwntoolsLayoutProvider() {
	return (init_PwntoolsLayoutProvider = __esmMin((() => {
		init_binaryLayout$1();
		init_analysisErrorCore();
		init_PwntoolsDecoder();
		init_PwntoolsProviderIdentity();
		init_PrivateRuntimeRoot();
		PwntoolsLayoutProvider = class extends PwntoolsDecoder {
			constructor(environment, launcher, createRuntime = () => PrivateRuntimeRoot.create({ prefix: "rea-elf-layout-" }), host) {
				super({
					identity: PWNTOOLS_PROVIDER_IDENTITY,
					operation: "inspect_binary_layout",
					bridge: new URL("../../../bridge/pwntools/layout.py", new URL("../native/pwntools/PwntoolsLayoutProvider.js", import.meta.url).href),
					targetFormat: "elf",
					payloadSchema: binaryLayoutPayloadSchema,
					project: ({ input, payload, snapshot, diagnostics }) => {
						const value = safeParseProjectedBinaryLayout(payload, {
							artifact: {
								path: input.path,
								sha256: snapshot.sha256,
								bytes: snapshot.bytes.length
							},
							diagnostics
						});
						if (!value.success) throw new AnalysisOutputError("inspect_binary_layout", `ELF reply contains invalid source ranges or value meanings: ${value.error.issues[0]?.message ?? "schema mismatch"}`, { capturedOutput: diagnostics });
						for (const table of value.data.packed_relative_relocations) {
							const start = Number(BigInt(table.location.offset));
							const length = Number(BigInt(table.location.bytes));
							if (!Buffer.from(table.encoded_bytes_base64, "base64").equals(snapshot.bytes.subarray(start, start + length))) throw new AnalysisOutputError("inspect_binary_layout", "Reported packed relocation bytes differ from the selected snapshot at their original file range.", { capturedOutput: diagnostics });
						}
						return value.data;
					}
				}, environment, launcher, createRuntime, host);
			}
		};
	})))();
}

// dist/composition/binaryDiagnostics/binaryLayout.js
var createBinaryLayoutService;
function init_binaryLayout() {
	return (init_binaryLayout = __esmMin((() => {
		init_BinaryLayoutService();
		init_PwntoolsLayoutProvider();
		init_HostPlatform();
		createBinaryLayoutService = (environment = process.env, host = HOST_PLATFORM) => new BinaryLayoutService(new PwntoolsLayoutProvider(environment, undefined, undefined, host));
	})))();
}

init_binaryLayout();
export { createBinaryLayoutService };