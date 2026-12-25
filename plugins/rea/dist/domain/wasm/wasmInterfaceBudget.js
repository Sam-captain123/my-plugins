import { Budget } from "../budget.js";
import { AnalysisResourceConstraintError } from "../analysisErrorCore.js";
import { DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES, MAX_WASM_INTERFACE_REPRESENTATION_BYTES, wasmInterfaceByteBudgetLimit, } from "./wasmInterface.js";
/** One selected interface allowance, shared by nested producer reads and comparison. */
export class WasmInterfaceBudget {
    operation;
    #bytes;
    maximumBytes;
    source;
    constructor(maximumBytes, operation = "inspect_wasm_artifact") {
        this.operation = operation;
        this.maximumBytes =
            maximumBytes ?? DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES;
        this.source = maximumBytes === undefined ? "default" : "request";
        this.#bytes = new Budget(this.maximumBytes);
    }
    reserve(bytes) {
        this.#bytes.charge(bytes, () => this.#exhausted());
    }
    #exhausted() {
        return new AnalysisResourceConstraintError(this.operation, "capacity", `Typed WASM interface representation exceeds max_interface_bytes (${String(this.maximumBytes)} bytes)`, {
            maximum_bytes: this.maximumBytes,
            default_bytes: DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES,
            maximum_supported_bytes: MAX_WASM_INTERFACE_REPRESENTATION_BYTES,
            source: this.source,
            unit: "bytes",
        }, {
            retryable: false,
            limit: wasmInterfaceByteBudgetLimit(this.maximumBytes),
        });
    }
}
