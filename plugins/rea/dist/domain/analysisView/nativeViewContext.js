import { digestSchema } from "../digests.js";
import { providerSchema } from "../evidence.js";
import { jsonValueSchema } from "../jsonValue.js";
import { viewParentIdentity } from "./viewParentIdentity.js";
export const nativeViewSourceContext = {
    source_provider: providerSchema.nullable(),
    source_analysis_profile_digest: digestSchema.nullable(),
    source_parameters: jsonValueSchema,
};
export const nativeViewParentContext = (parent, operation) => ({
    ...viewParentIdentity(parent, operation),
    artifact: parent.artifact ?? null,
    source_provider: parent.provider ?? null,
    source_analysis_profile_digest: parent.analysisProfile?.digest ?? null,
    source_parameters: jsonValueSchema.parse(parent.parameters ?? null),
});
