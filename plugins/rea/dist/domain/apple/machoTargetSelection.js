import { z } from "zod";
import { binaryMetadataArchitecture } from "../binaryMetadataArchitecture.js";
import { machoKnownArm64Subtype, machoKnownX86_64Subtype, } from "./machoCpuIdentity.js";
export const machoTargetSelectionSchema = z
    .strictObject({
    kind: z.literal("macho-selected-image-v1"),
    container: z.enum(["thin", "fat"]),
    offset: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
    byte_length: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
    cpu_type: z.number().int().nonnegative().max(0xffff_ffff),
    cpu_subtype: z.number().int().nonnegative().max(0xffff_ffff),
    container_table_sha256: z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .nullable(),
})
    .superRefine((selection, context) => {
    const problem = selection.container === "thin"
        ? selection.offset !== 0 || selection.container_table_sha256 !== null
            ? "A thin Mach-O selection has offset 0 and container_table_sha256 null"
            : undefined
        : selection.container_table_sha256 === null
            ? "A fat Mach-O selection requires the container_table_sha256 of its fat header table"
            : undefined;
    if (problem !== undefined)
        context.addIssue({ code: "custom", message: problem });
});
export const profileMachoTargetSelection = (profile) => {
    const raw = profile?.parameters.target_selection;
    if (raw === undefined)
        return undefined;
    const parsed = machoTargetSelectionSchema.safeParse(raw);
    return parsed.success ? parsed.data : undefined;
};
export const MACHO_CPU_TYPES = {
    x86: 7,
    x86_64: 0x01000007,
    arm: 12,
    arm64: 0x0100000c,
};
export const machoSliceArchitectureSchema = z
    .enum(["x86", "x86_64", "arm", "arm64", "arm64e", "arm64e.x1"])
    .describe("Architecture of the slice to read from a universal (FAT) Mach-O. Required for universal files and rejected for every other image. A CPU family with one slice is selected by its family name; arm64e and arm64e.x1 each read only a slice of that subtype, as lipo -thin does. When several slices share a family, the value must name the slice's subtype: arm64 reads the arm64 or arm64v8 slice, and x86_64 the x86_64 slice but not x86_64h; capability bits are ignored. A value that matches no slice or several is refused.");
export const machoSliceNamesSubtypeOnly = (architecture) => architecture === "arm64e" || architecture === "arm64e.x1";
export const machoSliceFamily = (architecture) => machoSliceNamesSubtypeOnly(architecture) ? "arm64" : architecture;
export const machoSliceSubtypeSelector = (cpuType, cpuSubtype) => {
    if (cpuType === MACHO_CPU_TYPES.arm64)
        switch (machoKnownArm64Subtype(cpuSubtype)) {
            case "arm64":
            case "arm64v8":
                return "arm64";
            case "arm64e":
                return "arm64e";
            case "arm64e.x1":
                return "arm64e.x1";
            default:
                return undefined;
        }
    if (cpuType === MACHO_CPU_TYPES.x86_64)
        return machoKnownX86_64Subtype(cpuSubtype) === "x86_64"
            ? "x86_64"
            : undefined;
    return undefined;
};
export const machoSelectionAnswersArchitecture = (selection, architecture) => selection === null || selection === undefined || architecture === undefined
    ? (selection === null || selection === undefined) ===
        (architecture === undefined)
    : selection.cpu_type === MACHO_CPU_TYPES[machoSliceFamily(architecture)] &&
        (!machoSliceNamesSubtypeOnly(architecture) ||
            machoSliceSubtypeSelector(selection.cpu_type, selection.cpu_subtype) ===
                architecture);
export const metadataReportAnswersSelection = (report, input) => report.artifact.path === input.path &&
    machoSelectionAnswersArchitecture(report.selected_slice, input.architecture);
export const machoTargetSelectionMatchesArchitecture = (selection, architecture) => {
    const cpuTypes = MACHO_CPU_TYPES;
    return cpuTypes[architecture] === selection.cpu_type;
};
export const machoSelectionContainsRange = (selection, fileBytes, offset, bytes) => selection.offset + selection.byte_length <= fileBytes &&
    offset >= selection.offset &&
    bytes <= selection.offset + selection.byte_length - offset;
export const machoTargetSelectionMatchesFormat = (selection, format) => selection.container === (format === "mach-o" ? "thin" : "fat");
export const sameMachoTargetSelection = (left, right) => left !== undefined &&
    right !== undefined &&
    left.container === right.container &&
    left.offset === right.offset &&
    left.byte_length === right.byte_length &&
    left.cpu_type === right.cpu_type &&
    left.cpu_subtype === right.cpu_subtype &&
    left.container_table_sha256 === right.container_table_sha256;
export const metadataReportSubjectFormat = (report) => report.format === "wasm"
    ? "file"
    : report.format !== "macho"
        ? report.format
        : report.selected_slice === undefined
            ? "mach-o"
            : "mach-o-universal";
export const metadataReportSubjectFacts = (report) => {
    const architecture = report.architecture === null
        ? undefined
        : binaryMetadataArchitecture(report.architecture);
    return {
        format: metadataReportSubjectFormat(report),
        ...(architecture === undefined ? {} : { architecture }),
    };
};
export const selectedSliceAgreesWithReport = (selection, format, architecture) => selection.container === "fat" &&
    format === "macho" &&
    architecture !== undefined &&
    machoTargetSelectionMatchesArchitecture(selection, architecture);
