import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCapabilityUnavailableError, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ANALYSIS_VIEW_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";

// dist/application/analysisView/AnalysisViewRetention.js
var requireAnalysisViewRetention;
function init_AnalysisViewRetention() {
	return (init_AnalysisViewRetention = __esmMin((() => {
		init_analysisErrorCore();
		init_investigationProviders();
		init_result();
		requireAnalysisViewRetention = (operation, retention) => {
			if (retention.recordEvidence === undefined || retention.evidenceById === undefined) return err(new AnalysisCapabilityUnavailableError(ANALYSIS_VIEW_PROVIDER.id, operation, "summary detail requires a server session that retains Evidence for later views", { userMessage: "This server does not retain Evidence. Select detail complete to receive the complete analysis inline." }));
			return ok({
				evidenceById: retention.evidenceById,
				recordEvidence: retention.recordEvidence
			});
		};
	})))();
}

export { init_AnalysisViewRetention, requireAnalysisViewRetention };