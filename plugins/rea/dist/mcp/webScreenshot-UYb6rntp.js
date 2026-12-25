import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { z } from "zod";
import { An as parameterBudgetSchema, En as init_parameterBudget } from "./appleBundleTypes-uuQCYmRH.js";
import { U as init_sha256Hex, W as sha256Hex } from "./jsonSerialization-6957i1gK.js";
import { _ as utcDateTimeSchema, a as browserCompletenessSchema, c as init_browserCompleteness, d as init_offsetDateTime, n as browserVersionSchema, r as init_browserObservationSchemas } from "./browserObservationSchemas-CUZk7goo.js";
import { f as init_browserDeadline, o as browserDiscoveryTimeoutSchema, v as webRuntimeCommandTimeoutSchema } from "./browserDeadline-CdWQtiaE.js";
import { b as init_browserObservation, g as browserObservationEndpointSchema, m as browserAllowedOriginsSchema, p as browserAllowedFilePathsSchema } from "./cdpObservationSchemas-DtZF9QH3.js";

// dist/domain/screenshotRegion.js
var SCREENSHOT_REGION_PIXEL_VISIT_BUDGET, screenshotRegionPixelVisitBudgetSchema, webScreenshotRegionSchema, webScreenshotRegionsSchema, pixelMetricsShape, webScreenshotRegionDiffSchema, validateScreenshotSpatialMetrics, containsScreenshotRegion;
function init_screenshotRegion() {
	return (init_screenshotRegion = __esmMin((() => {
		init_parameterBudget();
		SCREENSHOT_REGION_PIXEL_VISIT_BUDGET = {
			minimum: 1,
			maximum: Number.MAX_SAFE_INTEGER,
			default_value: 64 * 1024 * 1024,
			unit: "count"
		};
		screenshotRegionPixelVisitBudgetSchema = parameterBudgetSchema(SCREENSHOT_REGION_PIXEL_VISIT_BUDGET).removeDefault().optional();
		webScreenshotRegionSchema = z.strictObject({
			x: z.int().nonnegative(),
			y: z.int().nonnegative(),
			width: z.int().positive(),
			height: z.int().positive()
		});
		webScreenshotRegionsSchema = z.array(webScreenshotRegionSchema);
		pixelMetricsShape = {
			compared_pixels: z.int().positive(),
			changed_pixels: z.int().nonnegative(),
			changed_ratio: z.number().min(0).max(1),
			maximum_channel_delta: z.int().min(0).max(255),
			mean_absolute_channel_delta: z.number().min(0).max(255),
			changed_bounds: webScreenshotRegionSchema.nullable()
		};
		webScreenshotRegionDiffSchema = z.object({
			region: webScreenshotRegionSchema,
			status: z.enum(["identical", "different"]),
			...pixelMetricsShape
		});
		validateScreenshotSpatialMetrics = (diff, context) => {
			if (diff.status === "dimension_mismatch") return;
			const image = {
				x: 0,
				y: 0,
				...diff.before
			};
			const comparisons = [{
				...diff,
				region: image
			}, ...diff.region_diffs ?? []];
			for (const [index, comparison] of comparisons.entries()) {
				const { region, changed_bounds: bounds } = comparison;
				if (comparison.changed_pixels === null || comparison.changed_ratio === null || !containsScreenshotRegion(image, region) || comparison.compared_pixels !== region.width * region.height || comparison.changed_pixels > comparison.compared_pixels || diff.changed_pixels !== null && comparison.changed_pixels > diff.changed_pixels || comparison.changed_ratio !== comparison.changed_pixels / comparison.compared_pixels || comparison.status === "identical" !== (comparison.changed_pixels === 0) || bounds !== undefined && bounds === null !== (comparison.changed_pixels === 0) || bounds !== undefined && bounds !== null && (!containsScreenshotRegion(region, bounds) || bounds.width * bounds.height < comparison.changed_pixels || diff.changed_bounds != null && !containsScreenshotRegion(diff.changed_bounds, bounds))) context.addIssue({
					code: "custom",
					path: index === 0 ? [] : ["region_diffs", index - 1],
					message: "Pixel metrics and changed bounds must match their comparison region"
				});
			}
		};
		containsScreenshotRegion = (outer, inner) => inner.x >= outer.x && inner.y >= outer.y && inner.width <= outer.width - (inner.x - outer.x) && inner.height <= outer.height - (inner.y - outer.y);
	})))();
}

// dist/domain/webScreenshot.js
var webScreenshotArtifactSchema, captureWebScreenshotInputSchema, webScreenshotSchema, DEFAULT_REGION_CELL_PIXELS, DEFAULT_MAX_REGIONS, compareWebScreenshotsInputSchema, webScreenshotChangedRegionSchema, webScreenshotChangedRegionsSchema, webScreenshotDiffContextShape, webScreenshotDiffSchema, createWebScreenshotArtifact, decodeCanonicalBase64;
function init_webScreenshot() {
	return (init_webScreenshot = __esmMin((() => {
		init_screenshotRegion();
		init_offsetDateTime();
		init_browserDeadline();
		init_browserCompleteness();
		init_browserObservation();
		init_browserObservationSchemas();
		init_sha256Hex();
		webScreenshotArtifactSchema = z.object({
			sha256: z.string().regex(/^[a-f0-9]{64}$/u),
			bytes: z.int().min(1),
			media_type: z.literal("image/png"),
			data_base64: z.string()
		}).superRefine((artifact, context) => {
			const bytes = decodeCanonicalBase64(artifact.data_base64);
			if (bytes === undefined) {
				context.addIssue({
					code: "custom",
					message: "Invalid canonical base64"
				});
				return;
			}
			const sha256 = sha256Hex(bytes);
			if (bytes.byteLength !== artifact.bytes || sha256 !== artifact.sha256) context.addIssue({
				code: "custom",
				message: "Screenshot artifact digest or size mismatch"
			});
		});
		captureWebScreenshotInputSchema = z.strictObject({
			cdp_endpoint: browserObservationEndpointSchema,
			allowed_origins: browserAllowedOriginsSchema,
			allowed_file_paths: browserAllowedFilePathsSchema,
			discovery_timeout_ms: browserDiscoveryTimeoutSchema,
			target_id: z.string().min(1),
			command_timeout_ms: webRuntimeCommandTimeoutSchema
		});
		webScreenshotSchema = z.object({
			browser: browserVersionSchema,
			target: z.object({
				target_id: z.string(),
				url: z.string(),
				origin: z.string()
			}),
			captured_at: utcDateTimeSchema,
			viewport: z.object({
				width: z.int().min(1),
				height: z.int().min(1)
			}),
			artifact: webScreenshotArtifactSchema,
			/**
			* The REA-local companion file named by a `file:` page URL, hashed after capture.
			* This does not prove the browser uses the same filesystem or loaded these bytes. Absent from
			* screenshots of HTTP(S) pages and from those recorded before it existed.
			*/
			document_file: z.object({
				path: z.string().min(1),
				sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
				bytes: z.int().min(0).nullable()
			}).optional(),
			completeness: browserCompletenessSchema,
			limitations: z.array(z.string())
		});
		DEFAULT_REGION_CELL_PIXELS = 16;
		DEFAULT_MAX_REGIONS = 32;
		compareWebScreenshotsInputSchema = z.strictObject({
			before: webScreenshotArtifactSchema,
			after: webScreenshotArtifactSchema,
			channel_threshold: z.int().min(0).max(255).default(0),
			/** Side of the square cells that group changed pixels into regions. */
			region_cell_pixels: z.int().min(4).max(256).default(16),
			/** Most changed regions returned; the rest are counted as omitted. */
			max_regions: z.int().min(1).max(1024).default(32),
			/** Also return a PNG with changed pixels in red. */
			include_diff_image: z.boolean().default(false),
			max_region_pixel_visits: screenshotRegionPixelVisitBudgetSchema.describe("Maximum additional pixel comparisons across selected regions. Overlaps count independently. Defaults to 67108864; raise this per-call budget or select fewer/smaller regions after a work refusal."),
			regions: webScreenshotRegionsSchema.optional().describe("Rectangles in PNG pixels (not CSS pixels), fully inside both images. Results preserve request order; overlaps are compared independently.")
		});
		webScreenshotChangedRegionSchema = z.object({
			x: z.int().min(0),
			y: z.int().min(0),
			width: z.int().min(1),
			height: z.int().min(1),
			changed_pixels: z.int().min(1)
		});
		webScreenshotChangedRegionsSchema = z.object({
			cell_pixels: z.int().min(1),
			total: z.int().min(1),
			omitted: z.int().min(0),
			items: z.array(webScreenshotChangedRegionSchema).min(1)
		}).refine(({ total, omitted, items }) => items.length + omitted === total, { message: "Returned and omitted regions must add up to the total" });
		webScreenshotDiffContextShape = {
			before: z.object({
				width: z.int().min(1),
				height: z.int().min(1)
			}),
			after: z.object({
				width: z.int().min(1),
				height: z.int().min(1)
			}),
			channel_threshold: z.int().min(0).max(255),
			limitations: z.array(z.string())
		};
		webScreenshotDiffSchema = z.discriminatedUnion("status", [
			z.object({
				...webScreenshotDiffContextShape,
				status: z.literal("identical"),
				changed_bounds: z.null().optional(),
				region_diffs: z.array(webScreenshotRegionDiffSchema).optional(),
				compared_pixels: z.int().positive(),
				changed_pixels: z.literal(0),
				changed_ratio: z.literal(0),
				maximum_channel_delta: z.int().min(0).max(255),
				mean_absolute_channel_delta: z.number().min(0).max(255)
			}),
			z.object({
				...webScreenshotDiffContextShape,
				status: z.literal("different"),
				changed_bounds: webScreenshotRegionSchema.optional(),
				region_diffs: z.array(webScreenshotRegionDiffSchema).optional(),
				compared_pixels: z.int().positive(),
				changed_pixels: z.int().positive(),
				changed_ratio: z.number().positive().max(1),
				maximum_channel_delta: z.int().positive().max(255),
				mean_absolute_channel_delta: z.number().positive().max(255),
				changed_regions: webScreenshotChangedRegionsSchema.optional(),
				diff_image: webScreenshotArtifactSchema.optional()
			}),
			z.object({
				...webScreenshotDiffContextShape,
				status: z.literal("dimension_mismatch"),
				changed_bounds: z.null().optional(),
				region_diffs: z.null().optional(),
				compared_pixels: z.literal(0),
				changed_pixels: z.null(),
				changed_ratio: z.null(),
				maximum_channel_delta: z.null(),
				mean_absolute_channel_delta: z.null()
			})
		]).superRefine((diff, context) => {
			const sameDimensions = diff.before.width === diff.after.width && diff.before.height === diff.after.height;
			if (sameDimensions !== (diff.status !== "dimension_mismatch")) context.addIssue({
				code: "custom",
				path: ["status"],
				message: "Screenshot comparison status must match viewport dimensions"
			});
			if (diff.status !== "dimension_mismatch" && diff.compared_pixels !== diff.before.width * diff.before.height) context.addIssue({
				code: "custom",
				path: ["compared_pixels"],
				message: "Compared pixel count must match the shared dimensions"
			});
			validateScreenshotSpatialMetrics(diff, context);
		});
		createWebScreenshotArtifact = (bytes) => {
			const sha256 = sha256Hex(bytes);
			return webScreenshotArtifactSchema.parse({
				sha256,
				bytes: bytes.byteLength,
				media_type: "image/png",
				data_base64: bytes.toString("base64")
			});
		};
		decodeCanonicalBase64 = (value) => {
			if (value.length === 0 || value.length % 4 !== 0) return undefined;
			const decoded = Buffer.from(value, "base64");
			return decoded.toString("base64") === value ? decoded : undefined;
		};
	})))();
}

export { init_webScreenshot as a, webScreenshotSchema as c, init_screenshotRegion as d, screenshotRegionPixelVisitBudgetSchema as f, decodeCanonicalBase64 as i, SCREENSHOT_REGION_PIXEL_VISIT_BUDGET as l, compareWebScreenshotsInputSchema as n, webScreenshotArtifactSchema as o, webScreenshotRegionsSchema as p, createWebScreenshotArtifact as r, webScreenshotDiffSchema as s, captureWebScreenshotInputSchema as t, containsScreenshotRegion as u };