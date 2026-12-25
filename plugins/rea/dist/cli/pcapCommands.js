import { createPcapAnalysisService } from "../application/ProviderOperationServices.js";
import { createPcapAnalysisProvider } from "../composition/pcap.js";
import { PCAP_TOOL_CONTRACTS } from "../contracts/pcap/pcapToolContracts.js";
import { contractNamed } from "./contractCliDescription.js";
import { registerContractCommand } from "./contractCommand.js";
import { analyzeWithService, inspectWithService, bindProviderInspection, } from "./contractCommandRunners.js";
import { PRODUCER_LIMITS_HELP } from "./producerLimitsOption.js";
export const registerPcapCommands = (cli, logger, environment, provider = createPcapAnalysisProvider(environment)) => {
    const pcap = createPcapAnalysisService(provider);
    const service = bindProviderInspection(pcap, provider);
    registerContractCommand(cli, logger, contractNamed(PCAP_TOOL_CONTRACTS, "inspect_pcap_client"), {
        description: "Inspect the caller-selected tshark and capinfos binaries without reading a capture",
    }, analyzeWithService(service("inspect_pcap_client"), "pcap"));
    registerContractCommand(cli, logger, contractNamed(PCAP_TOOL_CONTRACTS, "inspect_pcap_capture"), {
        description: "Inspect one pcap/pcapng capture: endpoints, DNS, TLS SNI, and protocol distribution",
        positionals: ["path"],
        callerPaths: ["path"],
        jsonText: ["producer_limits"],
        fields: {
            path: { description: "Local pcap or pcapng capture file to inspect" },
            producer_limits: { description: PRODUCER_LIMITS_HELP },
        },
        omit: {
            detail: "The one-shot command returns complete Evidence; summaries are retained by MCP sessions.",
        },
    }, inspectWithService(service("inspect_pcap_capture"), "pcap"));
};
