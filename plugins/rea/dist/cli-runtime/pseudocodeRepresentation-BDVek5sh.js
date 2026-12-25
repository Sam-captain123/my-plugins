import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { absoluteLocalPathStringSchema, digestSchema, init_digests, init_localPath } from "./cliOutput-BEhRRYpR.js";
import { z } from "zod";

// dist/domain/analysisSource.js
var analysisSourceDescriptorSchema;
function init_analysisSource() {
	return (init_analysisSource = __esmMin((() => {
		init_digests();
		init_localPath();
		analysisSourceDescriptorSchema = z.discriminatedUnion("kind", [z.strictObject({
			kind: z.literal("file-range"),
			path: absoluteLocalPathStringSchema,
			sha256: digestSchema,
			byte_offset: z.int().nonnegative(),
			byte_length: z.int().nonnegative()
		}), z.strictObject({ kind: z.literal("single-function-decompile") })]);
	})))();
}

// dist/domain/native/pseudocodeRepresentation.js
var pseudocodeRepresentationFactSchema, pseudocodeRepresentationSchema;
function init_pseudocodeRepresentation() {
	return (init_pseudocodeRepresentation = __esmMin((() => {
		pseudocodeRepresentationFactSchema = z.string().trim().min(1);
		pseudocodeRepresentationSchema = z.strictObject({
			language: pseudocodeRepresentationFactSchema.exactOptional().describe("Provider-reported pseudocode language when explicitly established, for example rust-language or c-language."),
			representation: pseudocodeRepresentationFactSchema.exactOptional().describe("Provider-reported pseudocode representation form when explicitly established.")
		}).refine((value) => value.language !== undefined || value.representation !== undefined, "Pseudocode representation must establish at least one fact.");
	})))();
}

export { analysisSourceDescriptorSchema, init_analysisSource, init_pseudocodeRepresentation, pseudocodeRepresentationFactSchema, pseudocodeRepresentationSchema };