import { z } from "zod";
import { isRecord } from "../kernel/isRecord.js";
import { analysisErrorProjectionSchema } from "../domain/analysisErrorProjectionSchema.js";
export const analysisCliErrorEnvelopeSchema = z
    .object({
    error: z.string().min(1),
    input_path: z.string().optional(),
    input_reason: z
        .enum(["invalid-json", "read-failed", "too-large"])
        .optional(),
})
    .passthrough()
    .superRefine((value, context) => {
    const { error: _label, input_path: _inputPath, input_reason: _inputReason, ...projection } = value;
    const parsed = analysisErrorProjectionSchema.safeParse(projection);
    if (!parsed.success) {
        context.addIssue({
            code: "custom",
            message: "CLI error envelope must contain a canonical analysis error projection",
        });
    }
});
export const readCliErrorDocument = (value) => {
    if (!isRecord(value))
        return undefined;
    if (typeof value.error !== "string")
        return analysisErrorProjectionSchema.safeParse(value).success
            ? { projection: value }
            : undefined;
    if (!analysisCliErrorEnvelopeSchema.safeParse(value).success)
        return undefined;
    const { error, input_path: inputPath, input_reason: inputReason, ...projection } = value;
    return {
        envelope: {
            error,
            ...(inputPath === undefined ? {} : { input_path: inputPath }),
            ...(inputReason === undefined ? {} : { input_reason: inputReason }),
        },
        projection: projection,
    };
};
