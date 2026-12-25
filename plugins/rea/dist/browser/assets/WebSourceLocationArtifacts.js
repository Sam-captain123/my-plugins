import { selectedSourceMapLimits, sourceMapBudgetLimit, sourceMapLimitRecovery, } from "../../domain/sourceMapLimits.js";
import { err, ok } from "../../domain/result.js";
import { WebArtifactCleanup } from "../WebArtifactCleanup.js";
import { decodeWebArtifact, WebArtifactAcquisition, webArtifactReadError, } from "./WebArtifactReads.js";
export class LocalWebSourceLocationArtifacts {
    scripts;
    #cleanup;
    constructor(scripts, resources) {
        this.#cleanup = new WebArtifactCleanup("web-source-location-artifacts", resources, scripts);
        this.scripts = this.#cleanup.scripts;
    }
    async close() {
        return this.#cleanup.close();
    }
    async load(input, options) {
        const acquisition = new WebArtifactAcquisition();
        try {
            return await this.#cleanup.resources.run(() => this.#load(input, acquisition, options));
        }
        catch (cause) {
            const { mapBytes } = selectedSourceMapLimits(input.source_map_limits);
            return err(acquisition.retain(webArtifactReadError(cause, {
                operation: "trace_web_source_location",
                field: ["source_map", "path"],
                targetPath: input.source_map.path,
                callerSelected: true,
                limitRecovery: sourceMapLimitRecovery("map_bytes", mapBytes),
                limit: (failure) => failure.boundary === "file-size"
                    ? sourceMapBudgetLimit("map_bytes", mapBytes, failure.observedBytes !== undefined &&
                        failure.observedBytes <= BigInt(Number.MAX_SAFE_INTEGER)
                        ? Number(failure.observedBytes)
                        : undefined)
                    : undefined,
            }, options?.signal)));
        }
    }
    async #load(input, acquisition, options) {
        const loaded = await this.scripts.load(input, options);
        if (!loaded.ok)
            return loaded;
        acquisition.record("manifest", loaded.value.manifestFile, "manifest-validated");
        acquisition.record("source", loaded.value.sourceFile, "source-verified");
        const data = await acquisition.read("source-map", input.source_map.path, selectedSourceMapLimits(input.source_map_limits).mapBytes, options?.signal, this.#cleanup.resources);
        return ok({
            ...loaded.value,
            sourceMap: {
                file: {
                    path: input.source_map.path,
                    sha256: data.sha256,
                    bytes: data.bytes.length,
                },
                url: input.source_map.url,
                text: decodeWebArtifact(data.bytes),
            },
        });
    }
}
