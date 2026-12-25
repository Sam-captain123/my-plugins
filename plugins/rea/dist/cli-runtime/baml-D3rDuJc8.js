import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, coverageStatusSchema, init_artifactReportSource, init_coverage, init_localPath, init_parameterBudget, parameterBudgetLimit, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";

// dist/domain/managed/baml.js
var BAML_FORMAT, BAML_HEADER_BYTES, BAML_SIGNATURE, hasBamlHeader, BAML_READ_BUDGETS, bamlBudget, bamlBudgetLimit, budget, bamlLimitsSchema, inspectBamlInputSchema, id, count, BAML_VALUE_KINDS, bamlPropertySchema, bamlElementSchema, bamlDocumentSchema;
function init_baml() {
	return (init_baml = __esmMin((() => {
		init_coverage();
		init_artifactReportSource();
		init_localPath();
		init_parameterBudget();
		BAML_FORMAT = "baml";
		BAML_HEADER_BYTES = 28;
		BAML_SIGNATURE = Buffer.concat([Buffer.of(12, 0, 0, 0), Buffer.from("MSBAML", "utf16le")]);
		hasBamlHeader = (prefix) => prefix.length >= BAML_SIGNATURE.length && BAML_SIGNATURE.equals(prefix.subarray(0, BAML_SIGNATURE.length));
		BAML_READ_BUDGETS = {
			max_file_bytes: {
				minimum: 28,
				maximum: 64 * 1024 * 1024,
				default_value: 16 * 1024 * 1024
			},
			max_records: {
				minimum: 1,
				maximum: 4194304,
				default_value: 262144
			},
			max_elements: {
				minimum: 1,
				maximum: 262144,
				default_value: 16384
			},
			max_text_bytes: {
				minimum: 1,
				maximum: 256 * 1024 * 1024,
				default_value: 64 * 1024 * 1024
			}
		};
		bamlBudget = (parameter) => ({
			...BAML_READ_BUDGETS[parameter],
			unit: parameter === "max_file_bytes" || parameter === "max_text_bytes" ? "bytes" : "count"
		});
		bamlBudgetLimit = (parameter, effectiveValue) => parameterBudgetLimit(parameter, bamlBudget(parameter), effectiveValue);
		budget = (name) => parameterBudgetSchema(bamlBudget(name));
		bamlLimitsSchema = z.strictObject({
			max_file_bytes: budget("max_file_bytes").describe("Maximum selected file size in bytes; exceeding the budget fails without partial success"),
			max_records: budget("max_records").describe("Maximum BAML records to read; exceeding the budget fails without partial success"),
			max_elements: budget("max_elements").describe("Maximum elements to report; exceeding the budget fails without partial success"),
			max_text_bytes: budget("max_text_bytes").describe("Maximum UTF-8 bytes of names and values to report, counting a declared name again for every record that uses it; exceeding the budget fails without partial success")
		});
		inspectBamlInputSchema = bamlLimitsSchema.extend({ path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to the selected .baml file, such as a member extracted from <Assembly>.g.resources") });
		id = z.int().min(-32768).max(32767);
		count = z.int().nonnegative();
		BAML_VALUE_KINDS = [
			"literal",
			"converted",
			"custom",
			"extension",
			"static-resource",
			"type",
			"string",
			"event",
			"directive"
		];
		bamlPropertySchema = z.strictObject({
			/** `Owner.Name`, or `x:Name` for a XAML directive. */
			property: z.string(),
			value_kind: z.enum(BAML_VALUE_KINDS),
			/** The value as XAML would spell it; null when the bytes have no text form here. */
			value: z.string().nullable(),
			/** Type converter or binary serializer, when the record names one. */
			converter: z.string().nullable()
		});
		bamlElementSchema = z.strictObject({
			index: count,
			parent: count.nullable(),
			depth: count,
			/** Full type name: WPF's known types by name, others from the document's type table. */
			type: z.string(),
			/** The property element that holds this element, such as `Window.Resources`. */
			property: z.string().nullable(),
			/** `element` for content, `key` for a dictionary key, `static-resource` for a key's resource value. */
			role: z.enum([
				"element",
				"key",
				"static-resource"
			]),
			name: z.string().nullable(),
			/** Its resource dictionary key, from the deferred key section. */
			key: z.string().nullable(),
			uid: z.string().nullable(),
			/** The code-behind connection ID; `IComponentConnector.Connect` switches on it. */
			connection_id: z.int().nullable(),
			properties: z.array(bamlPropertySchema),
			/** Text content and constructor arguments, in order. */
			content: z.array(z.string())
		});
		bamlDocumentSchema = z.strictObject({
			artifact: artifactReportSourceSchema(count),
			format: z.strictObject({
				feature: z.literal("MSBAML"),
				reader_version: z.string(),
				updater_version: z.string(),
				writer_version: z.string()
			}),
			/** The dotnet/wpf revision WPF's known type, property and string names come from. */
			known_types_source: z.string(),
			/** `x:Class`, or the root element's type when the document declares it, as compiled BAML does. */
			class_name: z.string().nullable(),
			assemblies: z.array(z.strictObject({
				id,
				name: z.string()
			})),
			types: z.array(z.strictObject({
				id,
				name: z.string(),
				assembly: z.string().nullable()
			})),
			xml_namespaces: z.array(z.strictObject({
				prefix: z.string(),
				namespace: z.string(),
				assemblies: z.array(z.string())
			})),
			clr_mappings: z.array(z.strictObject({
				xml_namespace: z.string(),
				clr_namespace: z.string(),
				assembly: z.string().nullable()
			})),
			elements: z.array(bamlElementSchema),
			bindings: z.array(z.strictObject({
				element: count,
				/** The target property, such as `TextBlock.Text`. */
				property: z.string().nullable(),
				kind: z.enum(["Binding", "TemplateBinding"]),
				path: z.string().nullable()
			})),
			resource_references: z.array(z.strictObject({
				element: count,
				property: z.string(),
				kind: z.enum(["StaticResource", "DynamicResource"]),
				key: z.string()
			})),
			record_counts: z.record(z.string(), count),
			coverage: z.strictObject({
				status: coverageStatusSchema,
				records: count,
				elements: count
			}),
			limitations: z.array(z.string().min(1))
		});
	})))();
}

export { BAML_FORMAT, bamlBudgetLimit, bamlDocumentSchema, hasBamlHeader, init_baml, inspectBamlInputSchema };