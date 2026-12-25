import { CdpBrowserProvider } from "../browser/CdpBrowserProvider.js";
import { resolveJavaScriptMemberMutationAllowance } from "../config/javascriptMemberMutationAllowance.js";
export const createBrowserObservationProvider = (admission, environment, settings) => new CdpBrowserProvider(admission, () => resolveJavaScriptMemberMutationAllowance(environment, settings?.().overrides));
