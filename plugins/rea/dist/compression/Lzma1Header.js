import { BinaryReader } from "../domain/binaryContainer.js";
import { checkLzma1AloneHeader, LZMA1_DICTIONARY_OFFSET, LZMA1_SIZE_OFFSET, lzma1AloneHeader, } from "./Lzma1.js";
export const readLzma1AloneHeader = (alone) => {
    const invalid = checkLzma1AloneHeader(alone);
    if (invalid !== undefined)
        return invalid;
    const reader = new BinaryReader(alone, true, "LZMA-Alone");
    return lzma1AloneHeader(reader.u32(LZMA1_DICTIONARY_OFFSET), reader.word(LZMA1_SIZE_OFFSET, 64));
};
