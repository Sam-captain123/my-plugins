import { ownedJsonObjectSchema } from "../../domain/jsonValue.js";
import { err, ok } from "../../domain/result.js";
import { WebArtifactCleanup } from "../WebArtifactCleanup.js";
import { WebArtifactAcquisition, webArtifactReadError, } from "../assets/WebArtifactReads.js";
export class LocalWebModuleArtifacts {
    scripts;
    #cleanup;
    constructor(scripts, resources) {
        this.#cleanup = new WebArtifactCleanup("web-module-artifacts", resources, scripts);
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
            return err(acquisition.retain(webArtifactReadError(cause, {
                operation: "trace_web_module_imports",
                field: input.import_map === undefined
                    ? ["manifest_path"]
                    : ["import_map", "path"],
                targetPath: input.import_map?.path ?? input.manifest_path,
                callerSelected: input.import_map !== undefined,
            }, options?.signal)));
        }
    }
    async #load(input, acquisition, options) {
        const loaded = await this.scripts.load(input, options);
        if (!loaded.ok)
            return loaded;
        acquisition.record("manifest", loaded.value.manifestFile, "manifest-validated");
        acquisition.record("source", loaded.value.sourceFile, "source-verified");
        if (input.import_map === undefined)
            return ok({ ...loaded.value, importMap: null });
        const selected = input.import_map;
        const data = await acquisition.readJson("import-map", selected.path, 4 * 1024 * 1024, options?.signal, this.#cleanup.resources);
        const importMap = {
            file: {
                path: selected.path,
                sha256: data.sha256,
                bytes: data.bytes.length,
            },
            baseUrl: selected.base_url,
            value: ownedJsonObjectSchema.parse(data.value),
        };
        return ok({ ...loaded.value, importMap });
    }
}
