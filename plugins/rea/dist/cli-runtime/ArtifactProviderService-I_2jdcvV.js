import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/application/ArtifactProviderService.js
var ArtifactProviderService;
function init_ArtifactProviderService() {
	return (init_ArtifactProviderService = __esmMin((() => {
		ArtifactProviderService = class {
			provider;
			constructor(provider) {
				this.provider = provider;
			}
			close() {
				return this.provider.close();
			}
		};
	})))();
}

export { ArtifactProviderService, init_ArtifactProviderService };