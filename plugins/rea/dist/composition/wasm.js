import { WasmArtifactService } from "../application/wasm/WasmArtifactService.js";
import { WabtArtifactProvider } from "../wasm/WabtArtifactProvider.js";
import { INSPECT_WASM_ARTIFACT_CONTRACT } from "../contracts/wasm/wasmToolContracts.js";
export const createWasmArtifactService = (environment = process.env, settings) => new WasmArtifactService(new WabtArtifactProvider(environment), settings);
export const wasmArtifactModule = {
    contract: INSPECT_WASM_ARTIFACT_CONTRACT,
    create(environment, injected, settings) {
        const service = injected ?? createWasmArtifactService(environment, settings);
        return {
            inspect: service.inspect.bind(service),
            close: service.close.bind(service),
        };
    },
};
