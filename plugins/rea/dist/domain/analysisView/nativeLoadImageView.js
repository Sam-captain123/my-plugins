import { completeSummaryView } from "./analysisViewBase.js";
import { nativeViewParentContext } from "./nativeViewContext.js";
import { filterSet, pickSourceOrderedFields } from "./selectViewRows.js";
import { PLACEHOLDER_COVERAGE, selectViewPageWithSingleRowFallback, } from "./byteBoundedViewRows.js";
import { analysisViewPageFields } from "./analysisViewPageFields.js";
import { z } from "zod";
import { nativeLoadImageCheckSchema, nativeLoadImageObservationSchema, nativeLoadImageSchema, nativeUnsupportedLoadImageSchema, nativeDosMzLoadImageSchema, nativeDosComVerifiedComLoaderLoadImageSchema, nativeDosComVerifiedBinaryLoaderLoadImageSchema, nativeDosComMismatchLoadImageSchema, nativeRawLoadImageSchema, nativeSegmentsLoadImageSchema, nativeDolLoadImageSchema, } from "../native/nativeLoadImage.js";
import { nativeAddressObservationSchema } from "../native/nativeAddress.js";
import { ok } from "../result.js";
import { createReportProjector } from "./analysisViewParent.js";
import { boundedViewLimitations, unavailableViewCoverage, } from "./analysisViewCoverage.js";
const observation = nativeLoadImageObservationSchema.shape;
const rows = {
    source_files: observation.source_files.element,
    mappings: observation.mappings.element,
    relocations: observation.relocations.element,
    entry_points: z.strictObject({ address: nativeAddressObservationSchema }),
    entry_context: observation.entry_context.element,
    checks: nativeLoadImageCheckSchema,
    sections: nativeDolLoadImageSchema.shape.sections.element,
};
const defaultFields = {
    relocations: rows.relocations
        .pick({
        address: true,
        segment: true,
        offset: true,
        status: true,
        type: true,
        symbol: true,
        values: true,
    })
        .keyof().options,
    checks: rows.checks
        .pick({ name: true, matched: true, file_offset: true, address: true })
        .keyof().options,
};
const selection = {
    ...analysisViewPageFields("native-load-image"),
    indices: z.array(z.int().nonnegative()).optional(),
};
const request = (name) => z.strictObject({
    ...selection,
    collection: z.literal(name),
    fields: z
        .array(rows[name].keyof())
        .optional()
        .describe(name === "relocations"
        ? "Defaults to address, segment, offset, status, type, symbol and values. Select original_bytes_hex or memory_bytes_hex explicitly."
        : name === "checks"
            ? "Defaults to name, matched, file_offset and address. Select expected or observed explicitly; these can contain complete comparison inventories."
            : "Omit to return every recorded field in each selected row."),
});
export const nativeLoadImageViewRequestSchema = z.discriminatedUnion("collection", [
    request("source_files"),
    request("mappings"),
    request("relocations"),
    request("entry_points"),
    request("entry_context"),
    request("checks"),
    request("sections"),
]);
const items = (name) => {
    const records = z.array(z.strictObject({
        source_index: z.int().nonnegative(),
        record: rows[name].partial(),
    }));
    return z.strictObject({
        collection: z.literal(name),
        rows: name === "checks" || name === "sections" ? records.nullable() : records,
    });
};
export const nativeLoadImageViewItemsSchema = z.discriminatedUnion("collection", [
    items("source_files"),
    items("mappings"),
    items("relocations"),
    items("entry_points"),
    items("entry_context"),
    items("checks"),
    items("sections"),
]);
const verificationDetails = { observations: true, limitations: true };
const verificationWithChecks = {
    ...verificationDetails,
    checks: true,
};
// Keep the format owner's verification states and small identity facts. A
// measured unsupported format must never become a verified empty check set.
export const nativeLoadImageSummarySchema = z.strictObject({
    verification: z.union([
        nativeUnsupportedLoadImageSchema.omit(verificationDetails),
        nativeDosMzLoadImageSchema.omit(verificationWithChecks),
        nativeDosComVerifiedComLoaderLoadImageSchema.omit(verificationWithChecks),
        nativeDosComVerifiedBinaryLoaderLoadImageSchema.omit(verificationWithChecks),
        nativeDosComMismatchLoadImageSchema.omit(verificationWithChecks),
        nativeRawLoadImageSchema.omit(verificationWithChecks),
        nativeSegmentsLoadImageSchema.omit(verificationWithChecks),
        nativeDolLoadImageSchema.omit({
            ...verificationWithChecks,
            sections: true,
        }),
    ]),
    observation: nativeLoadImageObservationSchema.pick({
        executable_format: true,
        language_id: true,
        compiler_spec_id: true,
        image_base: true,
        default_address_space: true,
    }),
    counts: z.strictObject({
        source_files: z.int().nonnegative(),
        mappings: z.int().nonnegative(),
        relocations: z.int().nonnegative(),
        entry_points: z.int().nonnegative(),
        entry_context: z.int().nonnegative(),
        metadata_recovery: z.int().nonnegative().nullable(),
        checks: z.int().nonnegative().nullable(),
        sections: z.int().nonnegative().nullable(),
    }),
});
const selectRows = (source, view, context) => {
    const fields = filterSet(view.fields ?? defaultFields[view.collection]);
    const project = (value, source_index) => {
        const record = typeof value === "string" ? { address: value } : value;
        return {
            source_index,
            record: fields === undefined ? record : pickSourceOrderedFields(record, fields),
        };
    };
    return selectViewPageWithSingleRowFallback(source, view, { matches: undefined, project, candidateIndices: filterSet(view.indices) }, context, `native load image ${view.collection}`, {
        envelope: {
            ...context,
            items: { collection: view.collection, rows: [] },
            coverage: PLACEHOLDER_COVERAGE,
        },
    });
};
export const projectNativeLoadImageView = createReportProjector(nativeLoadImageSchema, ["summary", "native-load-image"], "Native load-image Evidence supports summary and native-load-image views.", (parent, view, report) => {
    const observed = report.observations;
    const { observations: _, limitations, ...verification } = report;
    const { checks, sections, ...smallVerification } = {
        checks: undefined,
        sections: undefined,
        ...verification,
    };
    const { source_files, mappings, relocations, entry_points, entry_context, metadata_recovery, ...identity } = observed;
    const shared = {
        ...nativeViewParentContext(parent, "inspect_native_load_image"),
        limitations: boundedViewLimitations(parent, limitations),
        unknowns: [
            "Counts and pages describe retained provider observations, not complete runtime mappings or relocation behavior.",
            "Null collection counts or rows mean not recorded or not applicable, not observed absence.",
            ...(report.status === "unsupported" ? [report.reason] : []),
        ],
    };
    if (view.kind === "summary")
        return completeSummaryView(shared, view, {
            verification: smallVerification,
            observation: identity,
            counts: {
                source_files: source_files.length,
                mappings: mappings.length,
                relocations: relocations.length,
                entry_points: entry_points.length,
                entry_context: entry_context.length,
                metadata_recovery: metadata_recovery?.length ?? null,
                checks: checks?.length ?? null,
                sections: sections?.length ?? null,
            },
        });
    const selected = view.collection === "checks"
        ? checks
        : view.collection === "sections"
            ? sections
            : observed[view.collection];
    const context = {
        ...shared,
        kind: "native-load-image",
        verification_status: report.status,
        view,
    };
    const { items: pageRows, coverage } = selected === undefined
        ? { items: null, coverage: unavailableViewCoverage() }
        : selectRows(selected, view, context);
    return ok({
        ...context,
        items: nativeLoadImageViewItemsSchema.parse({
            collection: view.collection,
            rows: pageRows,
        }),
        coverage,
    });
});
