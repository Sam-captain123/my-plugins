import { NATIVE_UI_TOOL_CONTRACTS } from "../contracts/native/nativeToolContracts.js";
import { NATIVE_UI_PROVIDER_IDENTITY } from "./NativeUiProviderIdentity.js";
const MACOS_UI_TARGET_APPLICABILITY = Object.freeze({
    kinds: Object.freeze(["executable"]),
    formats: Object.freeze(["mach-o", "mach-o-universal"]),
    reason: "Native UI observation on macOS requires an active Mach-O executable or app target.",
});
const WINDOWS_UI_TARGET_APPLICABILITY = Object.freeze({
    kinds: Object.freeze(["executable"]),
    formats: Object.freeze(["pe"]),
    reason: "Native UI observation on Windows requires an active PE executable target.",
});
/** Declare cross-platform native UI observation coverage without starting a helper. */
export const nativeUiCapabilities = (platform) => {
    const supported = platform === "darwin" || platform === "win32";
    const targetApplicability = platform === "darwin"
        ? MACOS_UI_TARGET_APPLICABILITY
        : platform === "win32"
            ? WINDOWS_UI_TARGET_APPLICABILITY
            : undefined;
    const limitations = platform === "win32"
        ? Object.freeze([
            "Windows observation requires the bundled Windows x64 native addon with UI Automation and WIC support.",
        ])
        : platform === "darwin"
            ? Object.freeze([
                "macOS observation requires Xcode command-line tools and Screen Recording / Accessibility permissions as requested.",
            ])
            : Object.freeze([
                "Native UI observation is available on macOS (Mach-O) and Windows (PE).",
            ]);
    return Object.freeze(NATIVE_UI_TOOL_CONTRACTS.map((contract) => {
        const availability = supported
            ? { available: true, reason: null }
            : {
                available: false,
                availabilityCode: "unsupported_host",
                reason: "Native UI observation requires macOS or Windows.",
            };
        return Object.freeze({
            provider: NATIVE_UI_PROVIDER_IDENTITY,
            operation: contract.name,
            ...(targetApplicability === undefined ? {} : { targetApplicability }),
            ...availability,
            effects: Object.freeze({
                mutatesArtifact: false,
                launchesProcess: supported,
                mayShowUi: contract.name === "capture_native_ui_scenario",
                mayAccessNetwork: contract.name === "capture_native_ui_scenario",
                mayWriteFilesystem: contract.effects.writesFilesystem,
                changesPermissions: false,
                requiresRoot: false,
            }),
            limitations,
        });
    }));
};
