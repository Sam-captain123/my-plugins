import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_jsonValue, jsonObjectSchema, jsonValueSchema } from "./cliOutput-BEhRRYpR.js";
import { init_javascriptApplicationEvidenceSchemas, partialApplicationCoverage } from "./javascriptApplicationGraph-BcYIO4Um.js";
import { flattenSemanticReturnValue, init_javascriptSemanticReturns } from "./javascriptSemanticReturns-EHRDnpDT.js";

// dist/domain/javascript/javascriptExportReturnShapeProjection.js
var projectJavaScriptExportReturnShapes, projectReturnSites;
function init_javascriptExportReturnShapeProjection() {
	return (init_javascriptExportReturnShapeProjection = __esmMin((() => {
		init_jsonValue();
		init_javascriptApplicationEvidenceSchemas();
		init_javascriptSemanticReturns();
		projectJavaScriptExportReturnShapes = (input) => {
			if (input.link.callableId === null || input.link.exportedName === null) return null;
			const callable = input.ir.callables.find(({ callableId }) => callableId === input.link.callableId);
			if (callable === undefined) return null;
			const shapes = projectReturnSites(callable);
			const semanticOmitted = callable.returnCoverage.omittedCount;
			const omittedSites = semanticOmitted === 0 ? 0 : semanticOmitted;
			const coverage = input.baseCoverage.status === "complete" && callable.returnCoverage.status === "complete" ? input.baseCoverage : partialApplicationCoverage(input.baseCoverage.limits, omittedSites);
			const limitations = [
				...input.ir.limitations,
				"Return shapes are inferred from inert syntax and do not prove runtime behavior.",
				...callable.returnSites.length === 0 ? ["No direct return value was retained; runtime return behavior remains unknown."] : []
			];
			return {
				properties: jsonObjectSchema.parse({
					semantic_role: "export-return-shapes",
					module_path: input.modulePath,
					exported_name: input.link.exportedName,
					callable_id: callable.callableId,
					callable_kind: callable.kind,
					static_return_shapes: shapes,
					return_shape_coverage: {
						status: callable.returnCoverage.status,
						retained_return_sites: shapes.length,
						omitted_return_sites: omittedSites,
						omitted_fields: 0,
						omitted_property_coverage: 0,
						projection_complete: true
					}
				}),
				range: callable.location,
				coverage,
				limitations
			};
		};
		projectReturnSites = (callable) => callable.returnSites.map((site) => {
			const flattened = flattenSemanticReturnValue(site.value);
			const fields = flattened.fields.map((field) => ({
				...field,
				value: jsonValueSchema.parse(field.value)
			}));
			const propertyCoverage = flattened.propertyCoverage;
			return {
				source_range: site.location,
				value_status: site.value.status,
				fields,
				property_coverage: propertyCoverage
			};
		});
	})))();
}

export { init_javascriptExportReturnShapeProjection, projectJavaScriptExportReturnShapes };