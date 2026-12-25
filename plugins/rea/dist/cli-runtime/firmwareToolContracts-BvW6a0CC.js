import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_toolEffects, toolContractMetadata, toolEffects } from "./toolEffects-DgJN0Jho.js";
import { evidenceResultOf, init_toolOutputSchemaPrimitives } from "./toolOutputSchemaPrimitives-koa-iVTT.js";
import { firmwareInputSchemas, firmwareResultSchemas, init_firmwareAnalysis } from "./firmwareAnalysis-CdUTTFr5.js";

// dist/contracts/firmware/firmwareToolRequirements.js
var defineToolRequirement, FIRMWARE_TOOL_REQUIREMENTS, FIRMWARE_OPERATION_ENGINES;
function init_firmwareToolRequirements() {
	return (init_firmwareToolRequirements = __esmMin((() => {
		defineToolRequirement = (release) => {
			const [major, minor, patch] = release.version;
			const version = `${major}.${minor}.${patch}`;
			const line = `${major}.${minor}.x`;
			return {
				...release,
				version,
				major,
				minor,
				line,
				requirement: `${release.name} ${line} (verified with ${version})`
			};
		};
		FIRMWARE_TOOL_REQUIREMENTS = {
			binwalk: defineToolRequirement({
				name: "Binwalk",
				commandEnvironment: "REA_BINWALK_COMMAND",
				version: [
					3,
					1,
					0
				],
				revision: "4fdab3d464d97b68e0af9088df3f9e2e1545b21c",
				repository: "https://github.com/ReFirmLabs/binwalk"
			}),
			unblob: defineToolRequirement({
				name: "Unblob",
				commandEnvironment: "REA_UNBLOB_COMMAND",
				version: [
					26,
					6,
					4
				],
				revision: "1fcc7a0a584a70a96c31f5a276c20944d199a089",
				repository: "https://github.com/onekey-sec/unblob"
			})
		};
		FIRMWARE_OPERATION_ENGINES = {
			inspect_firmware_regions: "binwalk",
			extract_firmware: "unblob"
		};
	})))();
}

// dist/contracts/firmware/firmwareToolContracts.js
var FIRMWARE_TOOL_CONTRACTS;
function init_firmwareToolContracts() {
	return (init_firmwareToolContracts = __esmMin((() => {
		init_firmwareAnalysis();
		init_toolOutputSchemaPrimitives();
		init_toolEffects();
		init_firmwareToolRequirements();
		FIRMWARE_TOOL_CONTRACTS = [{
			name: "inspect_firmware_regions",
			availability: { host: "firmwareInspection" },
			cli: true,
			...toolContractMetadata("inspect_firmware_regions", toolEffects({
				mutatesSession: true,
				launchesProcess: true,
				writesFilesystem: true
			})),
			kind: "firmware-provider",
			description: `Inspect signature candidates in a local firmware file with ${FIRMWARE_TOOL_REQUIREMENTS[FIRMWARE_OPERATION_ENGINES.inspect_firmware_regions].requirement}. Returns offsets, reported lengths, descriptions and raw confidence values. Length validation and runtime addresses remain unknown. No extraction or target execution. Linux, caller-supplied tool, util-linux prlimit and procps ps required; 128 MiB input limit, one worker. Adjust analysis_timeout_ms for the analysis wall-clock budget (default 120000); fixed per-process limits are unchanged.`,
			inputSchema: firmwareInputSchemas.inspect_firmware_regions,
			outputSchema: evidenceResultOf(firmwareResultSchemas.inspect_firmware_regions),
			examples: [{
				title: "Inspect firmware regions",
				input: { path: "/tmp/firmware.bin" }
			}]
		}, {
			name: "extract_firmware",
			availability: { host: "firmwareExtraction" },
			cli: true,
			...toolContractMetadata("extract_firmware", toolEffects({
				mutatesSession: true,
				launchesProcess: true,
				writesFilesystem: true,
				idempotent: false
			})),
			kind: "firmware-provider",
			description: `Extract selected local firmware bytes with ${FIRMWARE_TOOL_REQUIREMENTS[FIRMWARE_OPERATION_ENGINES.extract_firmware].requirement} into an absent output directory. Returns verified child paths/digests, derivations, uncovered ranges, unknown chunks and extraction_gaps with continuation_id recovery instructions. Linux, format-specific extractors, prlimit and procps ps are required. Preserves the sandbox and publishes only regular files; no mounts or extracted-code execution. Select a returned native file with open_binary for analysis. Decompressed offsets are not original-file addresses.`,
			inputSchema: firmwareInputSchemas.extract_firmware,
			outputSchema: evidenceResultOf(firmwareResultSchemas.extract_firmware),
			examples: [{
				title: "Extract selected firmware",
				input: {
					path: "/tmp/firmware.bin",
					output_directory: "/tmp/firmware-output",
					range: {
						offset: 64,
						length: 4096
					}
				}
			}]
		}];
	})))();
}

export { FIRMWARE_OPERATION_ENGINES, FIRMWARE_TOOL_CONTRACTS, FIRMWARE_TOOL_REQUIREMENTS, init_firmwareToolContracts, init_firmwareToolRequirements };