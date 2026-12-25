import { z } from "zod";
import { digestSchema } from "../digests.js";
import { appleBundleLayoutSchema } from "./bundleResourceRoot.js";
export const bundleExecutableProvenanceSchema = z.strictObject({
    canonical_path: z.string().min(1),
    layout: appleBundleLayoutSchema,
    info_plist_path: z.string().min(1),
    info_plist_sha256: digestSchema,
    declared_executable: z.string().min(1),
    version_directory: z.string().min(1).exactOptional(),
    framework: z
        .strictObject({
        directory_name: z.string().min(1),
        matches_declared_executable: z.boolean(),
    })
        .exactOptional(),
});
export const bundleExecutableProvenance = (target) => target.bundleInfoPlist === undefined ||
    target.bundleExecutableSelection === undefined
    ? undefined
    : {
        ...target.bundleExecutableSelection,
        info_plist_path: target.bundleInfoPlist,
    };
