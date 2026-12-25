import { peSubjectArchitecture } from "../../domain/peMachine.js";
import { observedFileEvidence, } from "../observedFileEvidence.js";
export const observedPeEvidence = (report, provider, operation, parameters, locations = []) => {
    const architecture = peSubjectArchitecture(report.machine, report.format);
    return observedFileEvidence(report, provider, operation, parameters, locations, {
        format: "pe",
        ...(architecture === undefined ? {} : { architecture }),
    });
};
