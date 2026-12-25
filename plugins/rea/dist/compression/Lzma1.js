/**
 * The one owner of LZMA1 stream facts and decoding for every LZMA1 consumer
 * (UnityFS blocks, UEFI LZMA custom sections). Formats keep only their own
 * framing and limits; header validation, the decoder window and the verdict
 * on a stream are decided here.
 *
 * This module must not import other repository modules: the UnityFS decode
 * worker thread loads it directly, from source in development and from the
 * build otherwise.
 *
 * Sources: LZMA SDK `lzma-specification.txt` and `LzmaDec.c`
 * (`LzmaProps_Decode`, `LzmaDecode`), as vendored by tianocore/edk2
 * `MdeModulePkg/Library/LzmaCustomDecompressLib`.
 */
const LZMA1_PROPERTIES_BYTES = 5;
export const LZMA1_ALONE_HEADER_BYTES = LZMA1_PROPERTIES_BYTES + 8;
export const LZMA1_UNKNOWN_SIZE = 0xffffffffffffffffn;
export const LZMA1_DICTIONARY_OFFSET = 1;
export const LZMA1_SIZE_OFFSET = LZMA1_PROPERTIES_BYTES;
const DICTIONARY_OFFSET = LZMA1_DICTIONARY_OFFSET;
const SIZE_OFFSET = LZMA1_SIZE_OFFSET;
const PROPERTIES_LIMIT = 9 * 5 * 5;
const MIN_DICTIONARY_BYTES = 1 << 12;
const RANGE_CODER_INIT_BYTES = 5;
const refusal = (kind, message, limit) => limit === undefined
    ? { ok: false, kind, message }
    : { ok: false, kind, message, limit };
export const checkLzma1AloneHeader = (alone) => {
    if (alone.length < LZMA1_ALONE_HEADER_BYTES)
        return refusal("truncated", "Incomplete LZMA stream header.");
    if (alone[0] >= PROPERTIES_LIMIT)
        return refusal("malformed", "LZMA properties are outside lc 0-8, lp 0-4 and pb 0-4.");
    return undefined;
};
export const lzma1AloneHeader = (dictionaryBytes, size) => ({
    ok: true,
    dictionaryBytes,
    declared: size === LZMA1_UNKNOWN_SIZE ? null : size,
});
export const checkLzma1RangeCoderLeadIn = (alone) => {
    if (alone.length < LZMA1_ALONE_HEADER_BYTES + RANGE_CODER_INIT_BYTES)
        return refusal("truncated", "Incomplete LZMA range coder header.");
    if (alone[LZMA1_ALONE_HEADER_BYTES] !== 0)
        return refusal("malformed", "The initial LZMA range coder byte must be zero.");
    return undefined;
};
export const lzma1WindowBytes = (dictionaryBytes, outputBound) => Math.max(MIN_DICTIONARY_BYTES, Math.min(dictionaryBytes, outputBound));
const CODEC_VERDICTS = new Set([
    "Error in data stream",
    "Incorrect stream properties",
]);
const isCodecVerdict = (cause) => typeof cause === "string" && CODEC_VERDICTS.has(cause);
class Lzma1Stop {
    refusal;
    constructor(refusal) {
        this.refusal = refusal;
    }
}
class BoundedOutput {
    #buffer;
    #used = 0;
    bound;
    overflow;
    constructor(bound, exact, overflow) {
        this.bound = bound;
        this.overflow = overflow;
        this.#buffer = Buffer.allocUnsafeSlow(exact ? bound : Math.min(bound, 0x10000));
    }
    writeByte(byte) {
        const position = this.#used;
        if (position >= this.bound)
            throw new Lzma1Stop(this.overflow());
        if (position >= this.#buffer.length) {
            const next = Buffer.allocUnsafeSlow(Math.min(this.bound, Math.max(0x10000, this.#buffer.length * 2)));
            this.#buffer.copy(next, 0, 0, position);
            this.#buffer = next;
        }
        this.#buffer[position] = byte;
        this.#used = position + 1;
    }
    get used() {
        return this.#used;
    }
    take() {
        if (this.#used === this.#buffer.length)
            return this.#buffer;
        const exact = Buffer.allocUnsafeSlow(this.#used);
        this.#buffer.copy(exact, 0, 0, this.#used);
        return exact;
    }
}
export const decodeLzma1Alone = (codec, alone, header, options) => {
    const invalid = checkLzma1AloneHeader(alone);
    if (invalid !== undefined)
        return invalid;
    const declared = header.declared ??
        (options.expectedOutput === undefined
            ? null
            : BigInt(options.expectedOutput));
    if (declared !== null && declared > BigInt(options.outputLimit))
        return refusal("output-limit", `Declared LZMA output exceeds ${String(options.outputLimit)} bytes.`, { maximum: options.outputLimit, required: declared });
    const leadIn = checkLzma1RangeCoderLeadIn(alone);
    if (leadIn !== undefined)
        return leadIn;
    const bound = declared === null ? options.outputLimit : Number(declared);
    alone.writeUInt32LE(lzma1WindowBytes(header.dictionaryBytes, bound), DICTIONARY_OFFSET);
    const output = new BoundedOutput(bound, declared !== null, () => declared === null
        ? refusal("output-limit", `Decompressed output exceeds the ${String(bound)} byte budget.`, { maximum: bound })
        : refusal("malformed", `LZMA decoded more than its declared ${String(bound)} bytes.`));
    let position = 0;
    try {
        codec.decompressFile({
            readByte() {
                if (position >= alone.length)
                    throw new Lzma1Stop(refusal("truncated", "Compressed stream ends before the decoder can finish."));
                return alone[position++];
            },
        }, output);
    }
    catch (cause) {
        if (cause instanceof Lzma1Stop)
            return cause.refusal;
        if (isCodecVerdict(cause))
            return refusal("malformed", `${cause}.`);
        throw cause;
    }
    if (declared !== null && BigInt(output.used) !== declared)
        return refusal("malformed", `LZMA decoded ${String(output.used)} bytes; stream declared ${String(declared)} bytes.`);
    return { ok: true, output: output.take(), consumed: position };
};
export const lzma1AloneFromRaw = (raw, size) => {
    if (raw.length < LZMA1_PROPERTIES_BYTES)
        return Buffer.from(raw);
    const alone = Buffer.allocUnsafeSlow(raw.length + LZMA1_ALONE_HEADER_BYTES - LZMA1_PROPERTIES_BYTES);
    raw.copy(alone, 0, 0, LZMA1_PROPERTIES_BYTES);
    alone.writeBigUInt64LE(size, SIZE_OFFSET);
    raw.copy(alone, LZMA1_ALONE_HEADER_BYTES, LZMA1_PROPERTIES_BYTES);
    return alone;
};
/**
 * Decode a private LZMA-Alone copy of a stream whose size its format declares
 * outside the stream. A writer may end it at that size or with an end marker;
 * any other trailing byte is malformed.
 *
 * @public LzmaUnityBlock's worker loads it by module URL, which static
 * analysis cannot follow.
 */
export const decodeLzma1KnownSize = (codec, alone, dictionaryBytes, expected) => {
    const options = { outputLimit: expected, expectedOutput: expected };
    for (const size of [BigInt(expected), LZMA1_UNKNOWN_SIZE]) {
        alone.writeBigUInt64LE(size, SIZE_OFFSET);
        const decoded = decodeLzma1Alone(codec, alone, lzma1AloneHeader(dictionaryBytes, size), options);
        if (!decoded.ok || decoded.consumed === alone.length)
            return decoded;
    }
    return refusal("malformed", "LZMA stream has trailing bytes.");
};
