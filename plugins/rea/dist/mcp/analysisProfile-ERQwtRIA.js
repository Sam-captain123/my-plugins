import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { z } from "zod";
import { o as init_jsonValue, s as jsonObjectSchema } from "./jsonValue-CgKR-vlZ.js";
import { B as init_digests, z as digestSchema } from "./jsonSerialization-6957i1gK.js";
import { a as digestCanonicalValue, o as init_canonicalDigest } from "./hexLiteral-DPXOXoqi.js";

// dist/domain/analysisProfile.js
var committedProviderSchema, unsignedAnalysisProfileSchema, analysisProfileSchema, createAnalysisProfile, committedProvidersEqual, analysisProfilesEqual, profileDigest;
function init_analysisProfile() {
	return (init_analysisProfile = __esmMin((() => {
		init_canonicalDigest();
		init_jsonValue();
		init_digests();
		committedProviderSchema = z.strictObject({
			id: z.string().min(1),
			name: z.string().min(1),
			version: z.string().min(1)
		});
		unsignedAnalysisProfileSchema = z.strictObject({
			provider: committedProviderSchema,
			parameters: jsonObjectSchema
		});
		analysisProfileSchema = unsignedAnalysisProfileSchema.extend({ digest: digestSchema }).superRefine((profile, context) => {
			const { digest: _digest, ...unsigned } = profile;
			if (profileDigest(unsigned) !== profile.digest) context.addIssue({
				code: "custom",
				path: ["digest"],
				message: "Analysis profile digest does not match its parameters"
			});
		});
		createAnalysisProfile = (provider, parameters) => {
			const unsigned = unsignedAnalysisProfileSchema.parse({
				provider: {
					id: provider.id,
					name: provider.name,
					version: provider.version
				},
				parameters
			});
			return analysisProfileSchema.parse({
				...unsigned,
				digest: profileDigest(unsigned)
			});
		};
		committedProvidersEqual = (left, right) => left.id === right.id && left.name === right.name && left.version === right.version;
		analysisProfilesEqual = (left, right) => left.digest === right.digest && committedProvidersEqual(left.provider, right.provider);
		profileDigest = (profile) => digestCanonicalValue(profile, "Analysis profile");
	})))();
}

export { createAnalysisProfile as a, committedProvidersEqual as i, analysisProfilesEqual as n, init_analysisProfile as o, committedProviderSchema as r, analysisProfileSchema as t };