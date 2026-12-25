import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { contractNamed, init_contractCliDescription, pathWithEvidence } from "./contractCliDescription-BFMBbdJK.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { deliverWithService, init_contractCommandRunners } from "./contractCommandRunners-BDMjRzE2.js";
import { UNIVERSAL_SLICE_ARCHITECTURE_FIELD, init_universalSliceOption } from "./universalSliceOption-Dxy6nMQ0.js";
import { createGoBinaryService, init_go } from "./go-DVQ1_qIH.js";
import { GO_TOOL_CONTRACTS, init_goToolContracts } from "./goToolContracts-CCfG2boJ.js";

// dist/cli/goCommands.js
var goCommands_exports = /* @__PURE__ */ __exportAll({ registerGoCommands: () => registerGoCommands });
var registerGoCommands;
function init_goCommands() {
	return (init_goCommands = __esmMin((() => {
		init_go();
		init_goToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		init_universalSliceOption();
		registerGoCommands = (cli, logger) => {
			const contract = contractNamed(GO_TOOL_CONTRACTS, "inspect_go_binary");
			registerContractCommand(cli, logger, contract, {
				description: "Inspect embedded Go compiler, modules, build settings and optional static (ptr, len) string literals without target execution",
				...pathWithEvidence,
				fields: {
					path: { description: "Local ELF, PE, thin Mach-O or universal Mach-O image" },
					architecture: UNIVERSAL_SLICE_ARCHITECTURE_FIELD,
					include_string_literals: { description: "Also recover bounded inferred Go UTF-8 string literals from static (ptr, len) headers" }
				}
			}, deliverWithService(createGoBinaryService, "go-build-info"));
		};
	})))();
}

export { goCommands_exports, init_goCommands };