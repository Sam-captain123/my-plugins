import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { setImmediate } from "node:timers/promises";
import { _ as init_analysisErrorCore, m as cancelledBy, v as isAborted } from "./analysisErrorCore-b9O9_YS5.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { _ as init_evidenceErrors, p as EvidenceIntegrityError } from "./jsonSerialization-6957i1gK.js";
import { r as init_inputIssueProjection, t as analysisInputErrorFromIssues } from "./inputIssueProjection-BHgDQgxf.js";
import { i as requireAuthenticationHeadroom, r as init_JsonAuthenticationHeadroom } from "./JsonAuthenticationHeadroom-5dBkdehy.js";
import { r as readJsonFileWithSource, t as init_JsonFiles } from "./JsonFiles-C8d6uFDD.js";
import { a as init_referenceSourceGraph, i as historicalSourceGraphStructureSchema, n as historicalSourceGraphCommitmentHolds } from "./referenceSourceGraph-aYwBUTFH.js";

// dist/application/javascript/SourceToBundleReference.js
var resolveSourceToBundleReference;
function init_SourceToBundleReference() {
	return (init_SourceToBundleReference = __esmMin((() => {
		init_JsonAuthenticationHeadroom();
		init_referenceSourceGraph();
		init_evidenceErrors();
		init_analysisErrorCore();
		init_inputIssueProjection();
		init_result();
		init_JsonFiles();
		resolveSourceToBundleReference = async (reference, signal, resources, requestedPath) => {
			if (isAborted(signal)) return err(cancelledBy("compare_source_to_bundle", signal));
			if (!("kind" in reference)) return ok({ reference });
			const read = await readJsonFileWithSource(reference.path, signal, resources, "compare_source_to_bundle");
			if (!read.ok) return read;
			await setImmediate();
			if (isAborted(signal)) return err(cancelledBy("compare_source_to_bundle", signal));
			const headroom = requireAuthenticationHeadroom(read.value.data, {
				operation: "compare_source_to_bundle",
				path: read.value.path,
				description: "Insufficient heap headroom to authenticate the historical source graph"
			});
			if (!headroom.ok) return headroom;
			const parsed = historicalSourceGraphStructureSchema.safeParse(read.value.data);
			const commitmentHolds = parsed.success && historicalSourceGraphCommitmentHolds(parsed.data);
			await setImmediate();
			if (isAborted(signal)) return err(cancelledBy("compare_source_to_bundle", signal));
			if (!parsed.success) return err(analysisInputErrorFromIssues("compare_source_to_bundle", parsed.error.issues.map((issue) => ({
				...issue,
				path: ["reference", ...issue.path]
			})), { reference: read.value.data }, { cause: parsed.error }));
			if (!commitmentHolds) return err(new EvidenceIntegrityError(`Historical source graph ${read.value.path} does not match its root_sha256 commitment.`, { userMessage: "The selected historical source graph's entries do not match its root_sha256 commitment." }));
			return ok({
				reference: parsed.data,
				reference_source: {
					kind: "file",
					path: read.value.path,
					requested_path: requestedPath ?? reference.path
				}
			});
		};
	})))();
}

init_SourceToBundleReference();
export { resolveSourceToBundleReference };