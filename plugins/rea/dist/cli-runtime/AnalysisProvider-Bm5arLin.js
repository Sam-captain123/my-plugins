import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_jsonValue, jsonValueSchema } from "./cliOutput-BEhRRYpR.js";
import { init_relationshipCoverage, relationshipCoverageSchema } from "./relationshipCoverage-BoyLPhNh.js";
import { analysisSourceDescriptorSchema, init_analysisSource, init_pseudocodeRepresentation, pseudocodeRepresentationSchema } from "./pseudocodeRepresentation-BDVek5sh.js";
import { init_pseudocodeAbsence, pseudocodeAbsenceSchema } from "./pseudocodeAbsence-D4YvHGXe.js";

// dist/ports/AnalysisProvider.js
function createAnalysisExecution(result, provider, options = {}) {
	return {
		result: jsonValueSchema.parse(result),
		rawResult: options.rawResult === undefined ? null : jsonValueSchema.parse(options.rawResult),
		provider,
		...options.pseudocodeAbsence === undefined ? {} : { pseudocodeAbsence: pseudocodeAbsenceSchema.parse(options.pseudocodeAbsence) },
		...options.pseudocodeRepresentation === undefined ? {} : { pseudocodeRepresentation: pseudocodeRepresentationSchema.parse(options.pseudocodeRepresentation) },
		...options.sourceDescriptor === undefined ? {} : { sourceDescriptor: analysisSourceDescriptorSchema.parse(options.sourceDescriptor) },
		...options.cachePolicy === undefined ? {} : { cachePolicy: options.cachePolicy },
		...options.analysisProfile === undefined ? {} : { analysisProfile: structuredClone(options.analysisProfile) },
		limitations: [...options.limitations ?? []],
		...options.sessionLimitations === undefined ? {} : { sessionLimitations: [...options.sessionLimitations] },
		...options.relationshipCoverage === undefined ? {} : { relationshipCoverage: relationshipCoverageSchema.parse(options.relationshipCoverage) },
		...options.referencesTruncated === undefined ? {} : { referencesTruncated: options.referencesTruncated },
		...options.requiresSourceEvidence === undefined ? {} : { requiresSourceEvidence: options.requiresSourceEvidence },
		...options.referenceCoverageGaps === undefined ? {} : { referenceCoverageGaps: options.referenceCoverageGaps },
		...options.referenceClassifications === undefined ? {} : { referenceClassifications: options.referenceClassifications },
		...options.siblingUnavailability === undefined ? {} : { siblingUnavailability: options.siblingUnavailability },
		locations: [...options.locations ?? []],
		...options.sourceEvidence === undefined ? {} : { sourceEvidence: Object.freeze([...options.sourceEvidence]) },
		...options.subject === undefined ? {} : { subject: options.subject },
		...options.authority === undefined ? {} : { authority: options.authority }
	};
}
var UPCOMING_DECOMPILES_WINDOW;
function init_AnalysisProvider() {
	return (init_AnalysisProvider = __esmMin((() => {
		init_jsonValue();
		init_pseudocodeAbsence();
		init_pseudocodeRepresentation();
		init_analysisSource();
		init_relationshipCoverage();
		UPCOMING_DECOMPILES_WINDOW = 32;
	})))();
}

export { createAnalysisExecution, init_AnalysisProvider };