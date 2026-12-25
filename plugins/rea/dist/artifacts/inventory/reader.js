import { HOST_PLATFORM } from "../../platform/HostPlatform.js";
import { artifactFormatDescriptor } from "../artifactFormats.js";
import { createArtifactReader } from "../createArtifactReader.js";
import { isZipPackageFormat, ZIP_NON_ENTRY_LIMITATION, } from "../../domain/zipPackageFormat.js";
export const createReader = (path, format, environment, readerAdmission, asarHeaderAdmission, selectedPath, readerLimits, integrity) => {
    if (artifactFormatDescriptor(format)?.requiresDarwin === true &&
        HOST_PLATFORM.platform !== "darwin")
        return undefined;
    return createArtifactReader(path, format, {
        environment,
        unreadableDirectories: "omit",
        admission: readerAdmission,
        asarHeaderAdmission,
        selectedPath,
        readerLimits,
        integrity,
    });
};
export const inventoryCoverage = (format, reader, traversal) => {
    if (reader !== undefined)
        return {
            coverage: { scope: "container-entries", status: traversal.status },
            limitations: [
                ...(isZipPackageFormat(reader.format)
                    ? [ZIP_NON_ENTRY_LIMITATION]
                    : []),
                ...(artifactFormatDescriptor(reader.format)?.readerLimitation ===
                    undefined
                    ? []
                    : [artifactFormatDescriptor(reader.format).readerLimitation]),
                ...traversal.limitations,
            ],
        };
    const absent = artifactFormatDescriptor(format)?.absentInventory ?? "root";
    const limitation = absent === "platform"
        ? `${format.toUpperCase()} root hash is observed; child inventory requires a native macOS adapter.`
        : absent === "universal"
            ? "Universal Mach-O slices require the native macOS lipo adapter."
            : absent === "unavailable"
                ? `${format} child inventory reader is unavailable.`
                : undefined;
    if (limitation !== undefined)
        return {
            coverage: { scope: "container-entries", status: "unknown" },
            limitations: [limitation],
        };
    return {
        coverage: { scope: "root", status: "complete" },
        limitations: [
            "Inventory covers root bytes only; child container entries were not examined.",
        ],
    };
};
