import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { evidenceFileTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { init_machoTargetSelection, metadataReportSubjectFacts } from "./nativeProviderOutput-DGN_Ep3s.js";
import { init_analysisViewErrors, invalidAnalysisViewSubject } from "./analysisViewErrors-CSxe6oNc.js";
import { createAnalysisViewResultReader, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";

// dist/domain/analysisView/metadataReportSubject.js
var createMetadataReportReader;
function init_metadataReportSubject() {
	return (init_metadataReportSubject = __esmMin((() => {
		init_machoTargetSelection();
		init_evidence();
		init_analysisViewErrors();
		init_analysisViewParent();
		createMetadataReportReader = (schema, message) => {
			const parse = createAnalysisViewResultReader(schema);
			return (parent) => {
				const parsed = parse(parent);
				if (!parsed.ok) return parsed;
				const subject = evidenceFileTarget(parent);
				const { format, architecture } = metadataReportSubjectFacts(parsed.value);
				if (subject == null || subject.sha256 !== parsed.value.artifact.sha256 || subject.format !== format || subject.architecture !== (architecture ?? null)) return invalidAnalysisViewSubject(message);
				return parsed;
			};
		};
	})))();
}

export { createMetadataReportReader, init_metadataReportSubject };