import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, coverageStatusSchema, init_artifactReportSource, init_coverage, init_localPath, init_parameterBudget, parameterBudgetLimit, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { artifactSummaryView, init_analysisViewBase, producerSummarySchema } from "./analysisViewBase-BjftrRzU.js";
import { createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { createSummaryTextBound, init_analysisViewText, omissionNotice } from "./analysisViewText-ChzCBdBL.js";
import { init_managedInspectionLimits, managedInspectionBudgetShape } from "./managedInspectionLimits-0ySRCwv_.js";

// dist/domain/managed/managedFeatureInventory.js
var MANAGED_FEATURE_INVENTORY_FORMAT, MANAGED_FEATURE_INVENTORY_BUDGETS, budget, managedFeatureInventoryBudgetLimit, inventoryManagedFeaturesInputSchema, count$1, token, value, site, enumSchema, enumArgumentSchema, guidLiteralSchema, managedFeatureInventorySchema;
function init_managedFeatureInventory() {
	return (init_managedFeatureInventory = __esmMin((() => {
		init_coverage();
		init_artifactReportSource();
		init_localPath();
		init_parameterBudget();
		init_managedInspectionLimits();
		MANAGED_FEATURE_INVENTORY_FORMAT = "managed-feature-inventory";
		MANAGED_FEATURE_INVENTORY_BUDGETS = {
			max_entries: {
				minimum: 1,
				maximum: 1048576,
				default_value: 65536
			},
			max_text_bytes: {
				minimum: 1,
				maximum: 256 * 1024 * 1024,
				default_value: 16 * 1024 * 1024
			}
		};
		budget = (name) => ({
			...MANAGED_FEATURE_INVENTORY_BUDGETS[name],
			unit: name === "max_entries" ? "count" : "bytes"
		});
		managedFeatureInventoryBudgetLimit = (parameter, effectiveValue) => parameterBudgetLimit(parameter, budget(parameter), effectiveValue);
		inventoryManagedFeaturesInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a managed PE assembly"),
			...managedInspectionBudgetShape,
			max_entries: parameterBudgetSchema(budget("max_entries")).describe("Maximum reported rows: enum members, enum argument sites and GUID literals together; exceeding it fails without partial success"),
			max_text_bytes: parameterBudgetSchema(budget("max_text_bytes")).describe("Maximum reported name and literal text in bytes; exceeding it fails without partial success")
		});
		count$1 = z.int().nonnegative();
		token = z.string().regex(/^0x[0-9a-f]{8}$/u);
		value = z.string().regex(/^-?\d+$/u);
		site = {
			/** The method whose CIL holds the site, as `Namespace.Type.Method`. */
			method: z.string(),
			method_token: token,
			il_offset: count$1
		};
		enumSchema = z.strictObject({
			type: z.string(),
			token,
			/** The `value__` field's element type, such as `i4`; null when unreadable. */
			underlying_type: z.string().nullable(),
			/** The name ends in Type, Kind, Mode or Category: an enum of kinds. */
			kind_name: z.boolean(),
			members: z.array(z.strictObject({
				name: z.string(),
				value
			})),
			/** Sites in `enum_arguments` that pass one of this enum's values. */
			argument_sites: count$1
		});
		enumArgumentSchema = z.strictObject({
			/** The parameter's enum type, as the callee's signature names it. */
			enum: z.string(),
			/** Whether the enum is defined in this assembly, so `member` can resolve. */
			defined_here: z.boolean(),
			value,
			/** The first member with this value, when the enum is defined here. */
			member: z.string().nullable(),
			/** The called method, as `Type.Method`. */
			callee: z.string(),
			/** Zero-based position among the callee's declared parameters. */
			parameter: count$1,
			...site
		});
		guidLiteralSchema = z.strictObject({
			/** Lower-case, without braces. */
			value: z.string().regex(/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/u),
			...site
		});
		managedFeatureInventorySchema = z.strictObject({
			artifact: artifactReportSourceSchema(count$1),
			enums: z.array(enumSchema),
			enum_arguments: z.array(enumArgumentSchema),
			guid_literals: z.array(guidLiteralSchema),
			coverage: z.strictObject({
				status: coverageStatusSchema,
				methods: count$1,
				/** Methods whose CIL could not be decoded completely and were not searched in full. */
				undecoded_methods: count$1
			}),
			limitations: z.array(z.string().min(1))
		});
	})))();
}

// dist/domain/analysisView/managedFeatureInventoryView.js
var SUMMARY_ENUMS, SUMMARY_ARGUMENT_GROUPS, SUMMARY_GUIDS, SUMMARY_TEXT_UNITS, count, managedFeatureInventorySummarySchema, projectManagedFeatureInventoryView;
function init_managedFeatureInventoryView() {
	return (init_managedFeatureInventoryView = __esmMin((() => {
		init_analysisViewBase();
		init_managedFeatureInventory();
		init_analysisViewParent();
		init_analysisViewText();
		init_boundedList();
		SUMMARY_ENUMS = 48;
		SUMMARY_ARGUMENT_GROUPS = 32;
		SUMMARY_GUIDS = 16;
		SUMMARY_TEXT_UNITS = 200;
		count = z.int().nonnegative();
		managedFeatureInventorySummarySchema = managedFeatureInventorySchema.pick({
			artifact: true,
			coverage: true
		}).extend({
			enums: z.array(z.strictObject({
				type: z.string(),
				kind_name: z.boolean(),
				member_count: count,
				argument_sites: count
			})),
			enum_count: count,
			enum_argument_groups: z.array(z.strictObject({
				enum: z.string(),
				defined_here: z.boolean(),
				sites: count,
				distinct_values: count
			})),
			enum_argument_group_count: count,
			enum_argument_count: count,
			guid_literals: z.array(z.strictObject({
				value: z.string(),
				method: z.string()
			})),
			guid_literal_count: count,
			text_truncated: z.boolean(),
			limitation_count: count
		});
		projectManagedFeatureInventoryView = createSummaryReportProjector(managedFeatureInventorySchema, "Managed feature inventory Evidence supports the summary view.", (parent, view, report) => {
			const text = createSummaryTextBound(SUMMARY_TEXT_UNITS);
			const enums = boundedList([...report.enums].sort((left, right) => Number(right.kind_name) - Number(left.kind_name) || right.argument_sites - left.argument_sites), SUMMARY_ENUMS);
			const groups = new Map();
			for (const argument of report.enum_arguments) {
				const group = groups.get(argument.enum) ?? {
					defined_here: argument.defined_here,
					sites: 0,
					values: new Set()
				};
				group.sites += 1;
				group.values.add(argument.value);
				groups.set(argument.enum, group);
			}
			const ranked = boundedList([...groups].sort(([, left], [, right]) => right.sites - left.sites), SUMMARY_ARGUMENT_GROUPS);
			const guids = boundedList(report.guid_literals, SUMMARY_GUIDS);
			const summary = {
				artifact: report.artifact,
				coverage: report.coverage,
				enums: enums.items.map((entry) => ({
					type: text.clip(entry.type),
					kind_name: entry.kind_name,
					member_count: entry.members.length,
					argument_sites: entry.argument_sites
				})),
				enum_count: report.enums.length,
				enum_argument_groups: ranked.items.map(([name, group]) => ({
					enum: text.clip(name),
					defined_here: group.defined_here,
					sites: group.sites,
					distinct_values: group.values.size
				})),
				enum_argument_group_count: groups.size,
				enum_argument_count: report.enum_arguments.length,
				guid_literals: guids.items.map(({ value, method }) => ({
					value,
					method: text.clip(method)
				})),
				guid_literal_count: report.guid_literals.length,
				text_truncated: text.truncated,
				limitation_count: report.limitations.length
			};
			const { evidenceId } = parent;
			const required = [
				...omissionNotice(enums, "enums", evidenceId),
				...omissionNotice(ranked, "enum argument groups", evidenceId),
				...omissionNotice(guids, "GUID literals", evidenceId),
				...text.truncationNotice(evidenceId)
			];
			return artifactSummaryView(parent, view, {
				operation: "inventory_managed_features",
				summary,
				examined: summary.enum_count,
				reportLimitations: report.limitations,
				requiredLimitations: required
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/managedFeatureInventorySummarySchema.js
var managedFeatureInventorySummaryViewResultSchema;
function init_managedFeatureInventorySummarySchema() {
	return (init_managedFeatureInventorySummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_managedFeatureInventoryView();
		managedFeatureInventorySummaryViewResultSchema = producerSummarySchema("inventory_managed_features", managedFeatureInventorySummarySchema);
	})))();
}

export { MANAGED_FEATURE_INVENTORY_FORMAT, init_managedFeatureInventory, init_managedFeatureInventorySummarySchema, init_managedFeatureInventoryView, inventoryManagedFeaturesInputSchema, managedFeatureInventoryBudgetLimit, managedFeatureInventorySchema, managedFeatureInventorySummaryViewResultSchema, projectManagedFeatureInventoryView };