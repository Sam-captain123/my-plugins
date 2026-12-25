import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/application/binaryDiagnostics/BinaryDiagnosticService.js
var BinaryDiagnosticService;
function init_BinaryDiagnosticService() {
	return (init_BinaryDiagnosticService = __esmMin((() => {
		BinaryDiagnosticService = class {
			provider;
			constructor(provider) {
				this.provider = provider;
			}
			close() {
				return this.provider.close?.() ?? Promise.resolve();
			}
		};
	})))();
}

export { BinaryDiagnosticService, init_BinaryDiagnosticService };