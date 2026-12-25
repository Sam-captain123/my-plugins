import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { absoluteCallerPath, init_callerPath } from "./peSectionHeader-DEa34S86.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { CALLER_SELECTED_ROOT_FORMATS, init_targetFormats } from "./targetFormats-S1qux2RP.js";
import { OPEN_BINARY_TOOL_CONTRACT, init_openBinaryToolContract } from "./toolOutputSchemaGroups-CgsVBB8R.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { init_contractCommandRunners, runOnSessionTarget } from "./contractCommandRunners-BDMjRzE2.js";
import { PRODUCER_LIMITS_HELP, init_producerLimitsOption } from "./producerLimitsOption-t2pOsMeo.js";
import { ARTIFACT_TOOL_CONTRACTS, init_artifactToolContracts } from "./artifactToolContracts-D3TGenDQ.js";

// dist/application/artifacts/ArtifactExtractionDestination.js
var createArtifactExtractionDestination;
function init_ArtifactExtractionDestination() {
	return (init_ArtifactExtractionDestination = __esmMin((() => {
		init_callerPath();
		createArtifactExtractionDestination = (outputRoot) => outputRoot ?? absoluteCallerPath(`${tmpdir()}/rea-extracted-${randomUUID()}`);
	})))();
}

// dist/cli/artifactCommands.js
var artifactCommands_exports = /* @__PURE__ */ __exportAll({
	registerAppleBundleCommands: () => registerAppleBundleCommands,
	registerInventoryCommands: () => registerInventoryCommands
});
var artifactTarget, artifactFields, registerInventoryCommands, registerAppleBundleCommands;
function init_artifactCommands() {
	return (init_artifactCommands = __esmMin((() => {
		init_artifactToolContracts();
		init_openBinaryToolContract();
		init_contractCliDescription();
		init_contractCommand();
		init_producerLimitsOption();
		init_contractCommandRunners();
		init_targetFormats();
		init_ArtifactExtractionDestination();
		artifactTarget = {
			description: "Application or package path",
			open: {
				contract: OPEN_BINARY_TOOL_CONTRACT,
				fields: {
					format: {
						name: "targetFormat",
						values: ["esp-flash-image", ...CALLER_SELECTED_ROOT_FORMATS],
						description: "Read the target as an ESP flash dump (esp-flash-image; required with --flash-offset or --partition-table-offset) or as an ESP8266 firmware image (esp8266-image, never detected because it shares the ESP32 image magic)"
					},
					flash_offset: { description: "Flash address (0xhex) of the dump's first byte" },
					partition_table_offset: { description: "Flash address (0xhex, a multiple of 0x1000) of the partition table; disables the table scan" }
				}
			}
		};
		artifactFields = {
			artifact_limits: { description: "JSON artifact producer admissions: bun, dotnet_bundle, node_sea, godot, android_sparse_image, android_super_image, android_vbmeta, media_asset, android_dtbo, swf, and expanded_bytes. Omitted fields keep defaults; changes apply on the next call without restart. Independent of summary/paging and client delivery limits." },
			integrity_policy: { description: "Behavior when declared artifact integrity does not match" }
		};
		registerInventoryCommands = (cli, logger, runProviderAnalysis) => {
			const run = runOnSessionTarget(runProviderAnalysis, logger);
			registerContractCommand(cli, logger, contractNamed(ARTIFACT_TOOL_CONTRACTS, "inspect_artifact"), {
				description: "Inspect one artifact and return all available observations and next probes",
				sessionTarget: artifactTarget,
				jsonText: ["artifact_limits"],
				fields: artifactFields,
				omit: { path: "The positional target is the selected file or directory" },
				evidenceDelivery: true
			}, run);
			registerContractCommand(cli, logger, contractNamed(ARTIFACT_TOOL_CONTRACTS, "extract_artifact"), {
				description: "Extract all or selected regular artifact contents safely; DMG extraction is unavailable",
				sessionTarget: artifactTarget,
				jsonText: ["artifact_limits"],
				fields: {
					...artifactFields,
					occurrence_ids: {
						name: "occurrenceId",
						description: "Inventory occurrence ID to extract (repeatable); omit to extract all regular entries"
					}
				},
				evidenceDelivery: true
			}, (input, context) => run({
				...input,
				output_root: createArtifactExtractionDestination(input.output_root)
			}, context));
		};
		registerAppleBundleCommands = (cli, logger, runProviderAnalysis) => {
			const run = runOnSessionTarget(runProviderAnalysis, logger);
			const contract = (name) => contractNamed(ARTIFACT_TOOL_CONTRACTS, name);
			registerContractCommand(cli, logger, contract("inspect_keyed_archive"), {
				description: "Inspect a Foundation keyed archive as an object-reference graph",
				sessionTarget: { description: "Foundation plist archive or Apple app bundle" },
				positionals: ["path"],
				fields: {
					path: {
						name: "archive",
						description: "Relative archive path (required for bundles; omit for a standalone archive)"
					},
					root: { description: "Named $top archive root" },
					offset: { description: "First original object-table index" },
					limit: { description: "Maximum object-table entries to return" }
				}
			}, run);
			registerContractCommand(cli, logger, contract("trace_dylib_resolution"), {
				description: "Trace dyld load-path resolution for a Mach-O or every executable in an app bundle",
				sessionTarget: { description: "Mach-O file or Apple .app bundle path" },
				fields: {
					roots: {
						name: "root",
						description: "Process root relative to the bundle or the Mach-O's directory (repeatable)"
					},
					architecture: { description: "Trace only this slice of each root" }
				}
			}, run);
			registerContractCommand(cli, logger, contract("inspect_asset_catalog"), {
				description: "Inspect compiled Apple asset catalog metadata",
				sessionTarget: { description: "Apple .app bundle path" },
				jsonText: ["producer_limits"],
				fields: {
					offset: { description: "First metadata record" },
					limit: { description: "Maximum records to return" },
					producer_limits: { description: PRODUCER_LIMITS_HELP }
				}
			}, run);
			registerContractCommand(cli, logger, contract("decode_interface_builder"), {
				description: "Decode compiled storyboard and nib archives from an app bundle",
				sessionTarget: { description: "Apple .app bundle path" },
				fields: {
					max_documents: { description: "Maximum archives to decode" },
					max_objects: { description: "Maximum graph objects" },
					max_connections: { description: "Maximum decoded connections" }
				},
				omit: { detail: "One-shot output is complete Evidence; this command has no summary delivery" }
			}, run);
		};
	})))();
}

export { artifactCommands_exports, init_artifactCommands };