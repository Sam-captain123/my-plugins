import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { evidenceEffects, init_toolEffects, toolContractMetadata } from "./toolEffects-DgJN0Jho.js";
import { evidenceResultOf, init_toolOutputSchemaPrimitives } from "./toolOutputSchemaPrimitives-koa-iVTT.js";
import { init_modelArtifact, init_modelArtifactQuery, init_modelArtifactSummarySchemas, inspectModelArtifactInputSchema, modelArtifactPageViewResultSchema, modelArtifactSchema, modelArtifactSummaryViewResultSchema } from "./modelArtifactSummarySchemas-DARTmjZ_.js";

// dist/contracts/model/modelToolContracts.js
var INSPECT_MODEL_ARTIFACT_CONTRACT, MODEL_TOOL_CONTRACTS;
function init_modelToolContracts() {
	return (init_modelToolContracts = __esmMin((() => {
		init_modelArtifactQuery();
		init_modelArtifact();
		init_modelArtifactSummarySchemas();
		init_toolEffects();
		init_toolOutputSchemaPrimitives();
		INSPECT_MODEL_ARTIFACT_CONTRACT = {
			name: "inspect_model_artifact",
			availability: "standalone",
			cli: true,
			...toolContractMetadata("inspect_model_artifact", evidenceEffects),
			kind: "artifact-provider",
			description: "Inspect GGUF v2/v3, safetensors, PyTorch checkpoint (ZIP or legacy torch.save) or protocol 2-5 pickle declarations without loading weights, unpickling or running inference. Default hash header commits only a prefix (for PyTorch ZIP, data.pkl): full-file SHA-256 and Evidence subject remain unknown; hash full streams every byte for file identity. Tensor shapes/IDs/offsets are observed; textual types and totals are derived, with ambiguous layouts retaining unknown byte lengths. Pickles are walked statically: pickle.references lists every GLOBAL/STACK_GLOBAL/INST/OBJ/REDUCE/NEWOBJ/BUILD/EXT with its offset and whether it is on the tensor-rebuild allow-list; nothing is imported or called. max_pickle_opcodes and max_pickle_memo_entries bound the walk. Metadata arrays are eight-element previews; scalar metadata is complete. Default summary retains complete Evidence; detail complete returns all declarations inline. Optional view selects metadata/tensors/types. To page retained tensors, use inspect_analysis_view with source:{kind:\"retained-evidence\",evidence_id:\"<parent_evidence_id>\"} and view:{kind:\"model-artifact\",collection:\"tensors\",offset:0,limit:32}. No payload inspection, quality claim, network or model runtime; one inspection at a time with explicit resource refusals.",
			inputSchema: inspectModelArtifactInputSchema,
			outputSchema: evidenceResultOf(z.union([
				modelArtifactSchema,
				modelArtifactSummaryViewResultSchema,
				modelArtifactPageViewResultSchema
			])),
			examples: [{
				title: "Read model declarations without reading weights",
				input: {
					path: "/artifacts/model.gguf",
					hash: "header",
					detail: "summary"
				}
			}]
		};
		MODEL_TOOL_CONTRACTS = [INSPECT_MODEL_ARTIFACT_CONTRACT];
	})))();
}

export { INSPECT_MODEL_ARTIFACT_CONTRACT, MODEL_TOOL_CONTRACTS, init_modelToolContracts };