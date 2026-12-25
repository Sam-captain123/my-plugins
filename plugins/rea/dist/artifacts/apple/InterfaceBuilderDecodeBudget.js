import { Budget } from "../../domain/budget.js";
import { decodeLimit, } from "../../domain/parseFailure.js";
const AGGREGATE_DECODE_LIMIT = "aggregate-decode-bytes";
export const interfaceBuilderDecodeBudgetExceeded = (format, detail, maximumBytes) => decodeLimit(format, detail, {
    name: AGGREGATE_DECODE_LIMIT,
    maximum: maximumBytes,
});
export class InterfaceBuilderDecodeBudget {
    #bytes;
    constructor(maxBytes) {
        this.#bytes = new Budget(maxBytes);
    }
    get remainingBytes() {
        return this.#bytes.remaining;
    }
    get usedBytes() {
        return this.#bytes.used;
    }
    reserve(bytes, message) {
        this.#bytes.charge(bytes, () => interfaceBuilderDecodeBudgetExceeded("interface-builder", message, this.#bytes.maximum));
    }
    release(bytes) {
        this.#bytes.refund(bytes);
    }
    reserveJsonStringOccurrence(value) {
        this.reserve(value.length * 6 + 2, "projected JSON strings exceed the aggregate Interface Builder decode budget");
    }
    reserveBase64JsonStringOccurrence(value) {
        this.reserve(value.length + 2, "projected NIB base64 values exceed the aggregate Interface Builder decode budget");
    }
    reserveJsonPropertyNameOccurrence(value) {
        this.reserve(value.length * 6 + 3, "projected JSON property names exceed the aggregate Interface Builder decode budget");
    }
    tryReserve(bytes) {
        return this.#bytes.tryCharge(bytes);
    }
}
