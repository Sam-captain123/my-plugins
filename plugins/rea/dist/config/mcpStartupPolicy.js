import { mcpPhaseBudgetRecovery, } from "./mcpStartupBudgets.js";
export const MCP_STARTUP_POLICY = {
    clientStartupTimeoutMs: 30_000,
    toolOperationHeadroomMs: 120_000,
    doctorStderrBytes: 64 * 1024,
};
export const mcpDoctorDeadlineRecovery = (budget) => `${mcpPhaseBudgetRecovery(budget)} Codex startup_timeout_sec of ${String(MCP_STARTUP_POLICY.clientStartupTimeoutMs / 1000)} seconds is client guidance; REA does not enforce that figure as this deadline.`;
export const mcpProviderDeadlineAllowanceMs = (inputs) => {
    const selectedProvider = inputs.analysisProvider;
    const ghidraAllowance = inputs.ghidraStartupTimeoutMs + (inputs.ghidraDecompileTimeoutMs ?? 0);
    const selectedTimeout = selectedProvider === "ghidra"
        ? ghidraAllowance
        : selectedProvider === "hopper"
            ? inputs.hopperStartupTimeoutMs
            : Math.max(ghidraAllowance, inputs.hopperStartupTimeoutMs);
    return Math.max(selectedTimeout, inputs.jebMcpTimeoutMs ?? 0, inputs.providerRequestTimeoutMs ?? 0);
};
export const mcpProviderDeadlineControl = (inputs) => {
    const allowance = mcpProviderDeadlineAllowanceMs(inputs);
    if (inputs.providerRequestTimeoutMs === allowance)
        return "the selected provider's request timeout";
    if (inputs.jebMcpTimeoutMs === allowance)
        return "jeb.mcp_timeout_ms";
    if (inputs.analysisProvider !== "ghidra" &&
        inputs.hopperStartupTimeoutMs === allowance)
        return "hopper.startup_timeout_ms";
    return inputs.ghidraDecompileTimeoutMs === undefined
        ? "ghidra.startup_timeout_ms"
        : "ghidra.startup_timeout_ms or ghidra.decompile_timeout_seconds";
};
export const recommendedMcpToolTimeoutMs = (inputs) => mcpProviderDeadlineAllowanceMs(inputs) +
    MCP_STARTUP_POLICY.toolOperationHeadroomMs;
