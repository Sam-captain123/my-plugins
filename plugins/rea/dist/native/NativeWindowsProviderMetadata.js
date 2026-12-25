import { NATIVE_WINDOWS_TOOL_CONTRACTS } from "../contracts/native/nativeToolContracts.js";
import { NATIVE_WINDOWS_PROVIDER_IDENTITY } from "./NativeWindowsProviderIdentity.js";
const WINDOWS_PROCESS_TARGET_APPLICABILITY = Object.freeze({
    kinds: Object.freeze(["executable"]),
    formats: Object.freeze(["pe"]),
    reason: "Windows read-only process sampling requires an active PE executable target.",
});
/** Declare Windows-only read-only runtime sampling coverage without loading native controls. */
export const nativeWindowsCapabilities = (platform) => {
    const supported = platform === "win32";
    const limitations = Object.freeze([
        "Windows read-only process sampling requires Windows x64 with the bundled native controls (processSample support) and matching user privileges for the selected PID.",
    ]);
    return Object.freeze(NATIVE_WINDOWS_TOOL_CONTRACTS.map((contract) => {
        const availability = supported
            ? { available: true, reason: null }
            : {
                available: false,
                availabilityCode: "unsupported_host",
                reason: "Windows read-only process sampling requires Windows.",
            };
        return Object.freeze({
            provider: NATIVE_WINDOWS_PROVIDER_IDENTITY,
            operation: contract.name,
            ...(supported
                ? { targetApplicability: WINDOWS_PROCESS_TARGET_APPLICABILITY }
                : {}),
            ...availability,
            effects: Object.freeze({
                mutatesArtifact: false,
                launchesProcess: supported,
                mayShowUi: false,
                mayAccessNetwork: false,
                mayWriteFilesystem: false,
                changesPermissions: false,
                requiresRoot: false,
            }),
            limitations,
        });
    }));
};
