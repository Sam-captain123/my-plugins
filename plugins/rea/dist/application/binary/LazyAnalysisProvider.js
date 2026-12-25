import { cancelledBy } from "../../domain/analysisErrorCore.js";
import { DeferredAnalysisClient } from "../../providers/DeferredAnalysisClient.js";
export class LazyAnalysisProvider {
    #providerIdentity;
    #capabilityDescriptors;
    #loadProvider;
    #provider;
    constructor(options) {
        this.#providerIdentity = options.identity;
        this.#capabilityDescriptors = options.capabilities;
        this.#loadProvider = options.load;
    }
    identity() {
        return this.#providerIdentity;
    }
    capabilities() {
        return this.#capabilityDescriptors;
    }
    createClient(target, profile, context) {
        return new DeferredAnalysisClient(async (signal) => {
            const provider = await this.#load();
            if (signal.aborted)
                throw cancelledBy("create_analysis_client", signal);
            return provider.createClient(target, profile, context);
        }, this.#providerIdentity.id);
    }
    async #load() {
        this.#provider ??= this.#loadProvider().catch((cause) => {
            this.#provider = undefined;
            throw cause;
        });
        return this.#provider;
    }
}
