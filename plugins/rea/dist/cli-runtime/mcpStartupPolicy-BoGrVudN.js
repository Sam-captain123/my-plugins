import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_mcpStartupBudgets, mcpPhaseBudgetRecovery } from "./mcpToolFamilies-nhtzWkXE.js";

// dist/config/mcpStartupPolicy.js
var MCP_STARTUP_POLICY, mcpDoctorDeadlineRecovery, mcpProviderDeadlineAllowanceMs, mcpProviderDeadlineControl, recommendedMcpToolTimeoutMs;
function init_mcpStartupPolicy() {
	return (init_mcpStartupPolicy = __esmMin((() => {
		init_mcpStartupBudgets();
		MCP_STARTUP_POLICY = {
			clientStartupTimeoutMs: 3e4,
			toolOperationHeadroomMs: 12e4,
			doctorStderrBytes: 64 * 1024
		};
		mcpDoctorDeadlineRecovery = (budget) => `${mcpPhaseBudgetRecovery(budget)} Codex startup_timeout_sec of ${String(MCP_STARTUP_POLICY.clientStartupTimeoutMs / 1e3)} seconds is client guidance; REA does not enforce that figure as this deadline.`;
		mcpProviderDeadlineAllowanceMs = (inputs) => {
			const selectedProvider = inputs.analysisProvider;
			const ghidraAllowance = inputs.ghidraStartupTimeoutMs + (inputs.ghidraDecompileTimeoutMs ?? 0);
			const selectedTimeout = selectedProvider === "ghidra" ? ghidraAllowance : selectedProvider === "hopper" ? inputs.hopperStartupTimeoutMs : Math.max(ghidraAllowance, inputs.hopperStartupTimeoutMs);
			return Math.max(selectedTimeout, inputs.jebMcpTimeoutMs ?? 0, inputs.providerRequestTimeoutMs ?? 0);
		};
		mcpProviderDeadlineControl = (inputs) => {
			const allowance = mcpProviderDeadlineAllowanceMs(inputs);
			if (inputs.providerRequestTimeoutMs === allowance) return "the selected provider's request timeout";
			if (inputs.jebMcpTimeoutMs === allowance) return "jeb.mcp_timeout_ms";
			if (inputs.analysisProvider !== "ghidra" && inputs.hopperStartupTimeoutMs === allowance) return "hopper.startup_timeout_ms";
			return inputs.ghidraDecompileTimeoutMs === undefined ? "ghidra.startup_timeout_ms" : "ghidra.startup_timeout_ms or ghidra.decompile_timeout_seconds";
		};
		recommendedMcpToolTimeoutMs = (inputs) => mcpProviderDeadlineAllowanceMs(inputs) + MCP_STARTUP_POLICY.toolOperationHeadroomMs;
	})))();
}

export { MCP_STARTUP_POLICY, init_mcpStartupPolicy, mcpDoctorDeadlineRecovery, mcpProviderDeadlineAllowanceMs, mcpProviderDeadlineControl, recommendedMcpToolTimeoutMs };