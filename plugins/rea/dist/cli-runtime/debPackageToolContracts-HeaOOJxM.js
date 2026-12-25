import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { evidenceEffects, init_toolEffects, toolContractMetadata } from "./toolEffects-DgJN0Jho.js";
import { analysisDetailOutputSchemaOf, analysisDetailSchema, init_analysisDetail } from "./analysisDetail-BSHvU2Jw.js";
import { debPackageSchema, init_debPackage, inspectDebPackageInputSchema } from "./tarFormat-yERF7TY-.js";
import { debPackageSummaryViewResultSchema, init_debPackageSummarySchema } from "./debPackageSummarySchema-COguWJLD.js";

// dist/contracts/deb/debPackageToolContracts.js
var DEB_PACKAGE_TOOL_CONTRACTS;
function init_debPackageToolContracts() {
	return (init_debPackageToolContracts = __esmMin((() => {
		init_debPackage();
		init_debPackageSummarySchema();
		init_analysisDetail();
		init_toolEffects();
		DEB_PACKAGE_TOOL_CONTRACTS = [{
			name: "inspect_deb_package",
			availability: "standalone",
			cli: true,
			...toolContractMetadata("inspect_deb_package", evidenceEffects),
			kind: "artifact-provider",
			description: "Inspect a local Debian .deb without installing it, running maintainer scripts, or contacting a mirror. Returns the ar container (magic, members, debian-binary version), control fields (Package, Version with epoch/revision, Architecture, Maintainer, relationships parsed into alternatives with operators and arch qualifiers), conffiles/md5sums presence and counts, maintainer-script interpreter lines and byte lengths, and a bounded data.tar file inventory with an md5sums path cross-check. gzip, zstd, xz, and uncompressed control/data members are decoded in-process; bzip2 and lzma members are unsupported. Missing optional fields stay null, not empty. Malformed or truncated ar/tar input is a typed refusal that retains members already parsed. Package signatures are not verified. Omitted detail returns complete Evidence within the agent result budget and otherwise the retained summary of package identity, ar members, coverage and relationship/script/data-entry counts; inspect_analysis_view kind evidence-json pages the complete record.",
			inputSchema: inspectDebPackageInputSchema.extend({ detail: analysisDetailSchema }),
			outputSchema: analysisDetailOutputSchemaOf(debPackageSchema, debPackageSummaryViewResultSchema),
			examples: [{
				title: "Inspect package identity, dependencies, and file inventory",
				input: { path: "/artifacts/hello_2.03-1_all.deb" }
			}]
		}];
	})))();
}

export { DEB_PACKAGE_TOOL_CONTRACTS, init_debPackageToolContracts };