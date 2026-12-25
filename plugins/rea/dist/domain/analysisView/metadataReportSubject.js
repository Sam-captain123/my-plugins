import { metadataReportSubjectFacts } from "../apple/machoTargetSelection.js";
import { evidenceFileTarget } from "../evidence.js";
import { invalidAnalysisViewSubject } from "./analysisViewErrors.js";
import { createAnalysisViewResultReader, } from "./analysisViewParent.js";
export const createMetadataReportReader = (schema, message) => {
    const parse = createAnalysisViewResultReader(schema);
    return (parent) => {
        const parsed = parse(parent);
        if (!parsed.ok)
            return parsed;
        const subject = evidenceFileTarget(parent);
        const { format, architecture } = metadataReportSubjectFacts(parsed.value);
        if (subject == null ||
            subject.sha256 !== parsed.value.artifact.sha256 ||
            subject.format !== format ||
            subject.architecture !== (architecture ?? null))
            return invalidAnalysisViewSubject(message);
        return parsed;
    };
};
