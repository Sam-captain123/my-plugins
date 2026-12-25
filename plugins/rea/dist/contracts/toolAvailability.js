export const HOST_RESTRICTED_FEATURES = [
    "packetCapture",
    "pcapCapture",
    "signalRecording",
    "evmInterface",
    "binaryLayout",
    "recordedCrash",
    "firmwareInspection",
    "firmwareExtraction",
    "javascriptRecovery",
    "persistentDebugger",
];
export const ACTIVE_TARGET_PREREQUISITE = "Needs an open target: call open_binary first.";
export const describeToolPrerequisite = (description, availability) => availability === "active-target"
    ? `${description} ${ACTIVE_TARGET_PREREQUISITE}`
    : description;
