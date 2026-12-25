import { z } from "zod";
import { parameterBudgetSchema, } from "./parameterBudget.js";
/** Additional regional pixel comparisons; full-image work has separate admission. */
export const SCREENSHOT_REGION_PIXEL_VISIT_BUDGET = {
    minimum: 1,
    maximum: Number.MAX_SAFE_INTEGER,
    default_value: 64 * 1024 * 1024,
    unit: "count",
};
export const screenshotRegionPixelVisitBudgetSchema = parameterBudgetSchema(SCREENSHOT_REGION_PIXEL_VISIT_BUDGET)
    .removeDefault()
    .optional();
/** Half-open rectangle in decoded PNG pixels, relative to the image origin. */
export const webScreenshotRegionSchema = z.strictObject({
    x: z.int().nonnegative(),
    y: z.int().nonnegative(),
    width: z.int().positive(),
    height: z.int().positive(),
});
export const webScreenshotRegionsSchema = z.array(webScreenshotRegionSchema);
const pixelMetricsShape = {
    compared_pixels: z.int().positive(),
    changed_pixels: z.int().nonnegative(),
    changed_ratio: z.number().min(0).max(1),
    maximum_channel_delta: z.int().min(0).max(255),
    mean_absolute_channel_delta: z.number().min(0).max(255),
    changed_bounds: webScreenshotRegionSchema.nullable(),
};
export const webScreenshotRegionDiffSchema = z.object({
    region: webScreenshotRegionSchema,
    status: z.enum(["identical", "different"]),
    ...pixelMetricsShape,
});
/** Validate spatial fields without inventing values absent from historical evidence. */
export const validateScreenshotSpatialMetrics = (diff, context) => {
    if (diff.status === "dimension_mismatch")
        return;
    const image = { x: 0, y: 0, ...diff.before };
    const comparisons = [
        { ...diff, region: image },
        ...(diff.region_diffs ?? []),
    ];
    for (const [index, comparison] of comparisons.entries()) {
        const { region, changed_bounds: bounds } = comparison;
        if (comparison.changed_pixels === null ||
            comparison.changed_ratio === null ||
            !containsScreenshotRegion(image, region) ||
            comparison.compared_pixels !== region.width * region.height ||
            comparison.changed_pixels > comparison.compared_pixels ||
            (diff.changed_pixels !== null &&
                comparison.changed_pixels > diff.changed_pixels) ||
            comparison.changed_ratio !==
                comparison.changed_pixels / comparison.compared_pixels ||
            (comparison.status === "identical") !==
                (comparison.changed_pixels === 0) ||
            (bounds !== undefined &&
                (bounds === null) !== (comparison.changed_pixels === 0)) ||
            (bounds !== undefined &&
                bounds !== null &&
                (!containsScreenshotRegion(region, bounds) ||
                    bounds.width * bounds.height < comparison.changed_pixels ||
                    (diff.changed_bounds != null &&
                        !containsScreenshotRegion(diff.changed_bounds, bounds)))))
            context.addIssue({
                code: "custom",
                path: index === 0 ? [] : ["region_diffs", index - 1],
                message: "Pixel metrics and changed bounds must match their comparison region",
            });
    }
};
/** Subtraction keeps containment checks safe for large caller coordinates. */
export const containsScreenshotRegion = (outer, inner) => inner.x >= outer.x &&
    inner.y >= outer.y &&
    inner.width <= outer.width - (inner.x - outer.x) &&
    inner.height <= outer.height - (inner.y - outer.y);
