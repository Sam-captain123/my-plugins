import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { evidenceEffects, init_toolEffects, toolContractMetadata } from "./toolEffects-DgJN0Jho.js";
import { analysisDetailOutputSchemaOf, init_analysisDetail } from "./analysisDetail-BSHvU2Jw.js";
import { il2cppMetadataSchema, init_il2cppMetadata, inspectIl2cppMetadataInputSchema } from "./il2cppMetadata-CgTcrm0f.js";
import { il2cppMetadataSummaryViewResultSchema, init_il2cppMetadataSummarySchema } from "./il2cppMetadataSummarySchema-CtAoG9wU.js";

// dist/contracts/il2cpp/il2cppToolContracts.js
var IL2CPP_TOOL_CONTRACTS;
function init_il2cppToolContracts() {
	return (init_il2cppToolContracts = __esmMin((() => {
		init_il2cppMetadataSummarySchema();
		init_il2cppMetadata();
		init_toolEffects();
		init_analysisDetail();
		IL2CPP_TOOL_CONTRACTS = [{
			name: "inspect_il2cpp_metadata",
			availability: "standalone",
			cli: true,
			...toolContractMetadata("inspect_il2cpp_metadata", evidenceEffects),
			kind: "artifact-provider",
			description: "Inspect Unity IL2CPP metadata versions 24/27/29/31/39, optionally linking a selected 64-bit little-endian Mach-O/PE/ELF binary without execution. Returns metadata tables and derived native method links; shared addresses retain every method, zero slots mean no-body, and unknown ownership/relocations stay unknown. Default summary retains complete Evidence for inspect_analysis_view kind il2cpp-metadata using parent_evidence_id, named collections, original indices, fields and pages. Unrequested native counts are null; version27 names may be unknown. generic_instances adds supported static registration-table matches for versions 27/29/31. Executable-byte fallback is inferred and does not verify instruction boundaries. Full detail remains available; static agreement proves neither same-build pairing nor runtime behavior. Resource/unsupported-layout failures name their reasons.",
			inputSchema: inspectIl2cppMetadataInputSchema,
			outputSchema: analysisDetailOutputSchemaOf(il2cppMetadataSchema, il2cppMetadataSummaryViewResultSchema),
			examples: [{
				title: "Summarize metadata and retain rows for paging",
				input: {
					path: "/artifacts/Data/Managed/Metadata/global-metadata.dat",
					detail: "summary"
				}
			}, {
				title: "Link method addresses from a universal macOS binary",
				input: {
					path: "/artifacts/Game.app/Contents/Resources/Data/il2cpp_data/Metadata/global-metadata.dat",
					binary_path: "/artifacts/Game.app/Contents/Frameworks/GameAssembly.dylib",
					binary_architecture: "arm64"
				}
			}]
		}];
	})))();
}

export { IL2CPP_TOOL_CONTRACTS, init_il2cppToolContracts };