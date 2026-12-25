import { z } from "zod";
const armMProfile = (label) => ({ architecture: "arm", label, isaMode: "thumb" });
export const ARCHITECTURE_VARIANTS = {
    "armv6-m": armMProfile("ARMv6-M"),
    "armv7-m": armMProfile("ARMv7-M"),
    "armv7e-m": armMProfile("ARMv7E-M"),
    "armv8-m.base": armMProfile("ARMv8-M Baseline"),
    "armv8-m.main": armMProfile("ARMv8-M Mainline"),
    "armv8.1-m.main": armMProfile("ARMv8.1-M Mainline"),
};
export const ARCHITECTURE_VARIANT_NAMES = Object.keys(ARCHITECTURE_VARIANTS);
export const architectureVariantSchema = z.enum(ARCHITECTURE_VARIANT_NAMES);
export const architectureVariantRow = (name) => {
    const parsed = architectureVariantSchema.safeParse(name);
    return parsed.success
        ? { name: parsed.data, ...ARCHITECTURE_VARIANTS[parsed.data] }
        : undefined;
};
export const RAW_ENTRY_ISA_MODES = [
    "thumb",
];
export const RAW_ENTRY_ROLES = ["entry", "reset"];
export const RAW_ENTRY_BASES = ["caller", "vector-table"];
