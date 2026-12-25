import { Budget } from "../../domain/budget.js";
import { setImmediate } from "node:timers/promises";
import { AnalysisResourceConstraintError } from "../../domain/analysisErrorCore.js";
import { analysisSettingLimit } from "../../domain/analysisSettingDefinitions.js";
import { DEFAULT_NATIVE_MATCHING_ALLOWANCE, nativeMatchingByteAllowance, } from "../../config/nativeMatchingAllowance.js";
export class NativeMatchingAdmission {
    operation;
    signal;
    #maximum;
    #source;
    #bytes;
    #work = 0;
    #seen = new WeakSet();
    constructor(operation, signal, allowance = DEFAULT_NATIVE_MATCHING_ALLOWANCE) {
        this.operation = operation;
        this.signal = signal;
        this.#maximum = allowance.maximumBytes;
        this.#source = allowance.source;
        this.#bytes = new Budget(this.#maximum);
    }
    checkpoint = async (bytes = 0) => {
        this.#bytes.charge(bytes, () => this.#exhausted());
        this.signal?.throwIfAborted();
        if (++this.#work % 256 === 0)
            await setImmediate(undefined, this.signal === undefined ? {} : { signal: this.signal });
    };
    #exhausted() {
        return new AnalysisResourceConstraintError(this.operation, "capacity", `Native function matching exceeds its ${nativeMatchingByteAllowance(this.#maximum)} representation allowance (native.matching_representation_bytes).`, { maximum_bytes: this.#maximum }, {
            retryable: false,
            limit: analysisSettingLimit("native.matching_representation_bytes", this.#maximum, this.#source),
        });
    }
    async admitBorrowed(record) {
        await this.checkpoint(128);
        for (const [key, value] of Object.entries(record))
            if (key !== "raw_result" && key !== "normalized_result")
                await this.admit(value);
    }
    async admit(root) {
        const pending = [[root][Symbol.iterator]()];
        while (pending.length) {
            const next = pending[pending.length - 1].next();
            if (next.done) {
                pending.pop();
                continue;
            }
            const value = next.value;
            if (typeof value === "object" && value !== null) {
                if (this.#seen.has(value))
                    continue;
                this.#seen.add(value);
                await this.checkpoint(128);
                pending.push((function* () {
                    for (const key in value)
                        if (Object.hasOwn(value, key)) {
                            yield key;
                            yield value[key];
                        }
                })());
            }
            else
                await this.checkpoint(typeof value === "string" ? 64 + value.length * 4 : 128);
        }
    }
}
