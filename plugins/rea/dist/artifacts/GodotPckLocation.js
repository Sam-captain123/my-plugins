import { hasGodotPckHeader, readGodotPckTrailerFacts, } from "../domain/godotPckFormat.js";
import { readExactArtifactSource } from "./ArtifactFileRange.js";
import { assertArtifactReadActive } from "../resources/index.js";
export const observeEmbeddedGodotPck = async (size, headerBytes, read) => {
    const trailer = await read(size - 12, 12, size);
    const declaration = readGodotPckTrailerFacts(trailer, size);
    if (declaration.state === "absent")
        return declaration;
    const { start, end, packBytes } = declaration;
    if (start === null || packBytes < BigInt(headerBytes))
        return { state: "invalid-extent", declaration };
    const header = await read(start, headerBytes, end);
    if (!hasGodotPckHeader(header))
        return { state: "header-mismatch", declaration };
    return { state: "located", declaration, start, header };
};
export const locateGodotPck = async (source, signal) => {
    assertArtifactReadActive(signal);
    const { size } = source;
    if (!Number.isSafeInteger(size) || size < 4)
        return undefined;
    const read = (offset, length, end) => readExactArtifactSource("godot-pck", source, offset, length, end, signal);
    const magic = await read(0, 4, size);
    if (hasGodotPckHeader(magic))
        return { start: 0, end: size, embedded: false };
    if (size < 12)
        return undefined;
    const observation = await observeEmbeddedGodotPck(size, 4, read);
    if (observation.state !== "located")
        return undefined;
    return {
        start: observation.start,
        end: observation.declaration.end,
        embedded: true,
    };
};
