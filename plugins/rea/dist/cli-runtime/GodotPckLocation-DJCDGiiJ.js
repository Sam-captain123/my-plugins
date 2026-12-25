import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_internalInvariant, invariantViolation } from "./cliOutput-BEhRRYpR.js";
import { init_isSafeByteRange, isSafeByteRange } from "./peSectionHeader-DEa34S86.js";
import { ArtifactReaderFailure, assertArtifactReadActive, init_ArtifactFileOperation, init_ArtifactReader, init_readFileHandleRange, init_resources, malformedArtifact, readFileHandleRange, truncatedArtifact } from "./resources-CK9M-Lve.js";
import { hasGodotPckHeader, init_godotPckFormat, readGodotPckTrailerFacts } from "./unityfsFormat-D5X4q5HN.js";
import { init_byteSource, readByteSourceSlice } from "./byteSource-CdH7Tnnx.js";

// dist/artifacts/ArtifactFileRange.js
var assertArtifactFileRange, readArtifactFileBytes, createExactArtifactRead, createBoundedArtifactRead, artifactFileByteSource, readExactArtifactSource;
function init_ArtifactFileRange() {
	return (init_ArtifactFileRange = __esmMin((() => {
		init_byteSource();
		init_readFileHandleRange();
		init_resources();
		init_internalInvariant();
		init_isSafeByteRange();
		assertArtifactFileRange = (format, position, length, end) => {
			if (!Number.isSafeInteger(end) || end < 0) throw invariantViolation(`Artifact source end is not a byte count: ${String(end)}`);
			if (!isSafeByteRange(position, length)) throw malformedArtifact(format, `Artifact read range is not a byte range: ${String(position)}+${String(length)}`);
			if (length > end - position) throw truncatedArtifact(format, "Artifact read exceeds its source range", {
				offset: position,
				availableBytes: Math.max(0, end - position),
				requiredBytes: length
			});
		};
		readArtifactFileBytes = async (format, handle, position, length, end, signal) => {
			assertArtifactFileRange(format, position, length, end);
			const buffer = Buffer.alloc(length);
			let consumed = 0;
			while (consumed < length) {
				assertArtifactReadActive(signal);
				const { bytesRead } = await handle.read(buffer, consumed, length - consumed, position + consumed);
				assertArtifactReadActive(signal);
				if (bytesRead === 0) throw new ArtifactReaderFailure("integrity", "Artifact source ended before its admitted extent", { integrityCheck: "read-coverage" });
				consumed += bytesRead;
			}
			return buffer;
		};
		createExactArtifactRead = (format, handle, end, signal) => (offset, length) => readArtifactFileBytes(format, handle, offset, length, end, signal);
		createBoundedArtifactRead = (format, handle, end, signal) => (offset, length) => offset >= end ? Promise.resolve(Buffer.alloc(0)) : readArtifactFileBytes(format, handle, offset, Math.min(length, end - offset), end, signal);
		artifactFileByteSource = (handle, size, signal, prefix) => ({
			size,
			...prefix === undefined ? {} : { prefix: Buffer.from(prefix.buffer, prefix.byteOffset, prefix.byteLength) },
			readRange: (offset, length) => readFileHandleRange(handle, offset, length, () => assertArtifactReadActive(signal))
		});
		readExactArtifactSource = async (format, source, offset, length, end, signal) => {
			assertArtifactReadActive(signal);
			assertArtifactFileRange(format, offset, length, Math.min(end, source.size));
			const bytes = await readByteSourceSlice(source, offset, length);
			assertArtifactReadActive(signal);
			if (bytes.length !== length) throw new ArtifactReaderFailure("integrity", "Artifact source ended before its admitted extent", { integrityCheck: "read-coverage" });
			return bytes;
		};
	})))();
}

// dist/artifacts/GodotPckLocation.js
var observeEmbeddedGodotPck, locateGodotPck;
function init_GodotPckLocation() {
	return (init_GodotPckLocation = __esmMin((() => {
		init_godotPckFormat();
		init_ArtifactFileRange();
		init_resources();
		observeEmbeddedGodotPck = async (size, headerBytes, read) => {
			const trailer = await read(size - 12, 12, size);
			const declaration = readGodotPckTrailerFacts(trailer, size);
			if (declaration.state === "absent") return declaration;
			const { start, end, packBytes } = declaration;
			if (start === null || packBytes < BigInt(headerBytes)) return {
				state: "invalid-extent",
				declaration
			};
			const header = await read(start, headerBytes, end);
			if (!hasGodotPckHeader(header)) return {
				state: "header-mismatch",
				declaration
			};
			return {
				state: "located",
				declaration,
				start,
				header
			};
		};
		locateGodotPck = async (source, signal) => {
			assertArtifactReadActive(signal);
			const { size } = source;
			if (!Number.isSafeInteger(size) || size < 4) return undefined;
			const read = (offset, length, end) => readExactArtifactSource("godot-pck", source, offset, length, end, signal);
			const magic = await read(0, 4, size);
			if (hasGodotPckHeader(magic)) return {
				start: 0,
				end: size,
				embedded: false
			};
			if (size < 12) return undefined;
			const observation = await observeEmbeddedGodotPck(size, 4, read);
			if (observation.state !== "located") return undefined;
			return {
				start: observation.start,
				end: observation.declaration.end,
				embedded: true
			};
		};
	})))();
}

export { artifactFileByteSource, createBoundedArtifactRead, createExactArtifactRead, init_ArtifactFileRange, init_GodotPckLocation, locateGodotPck, observeEmbeddedGodotPck, readArtifactFileBytes, readExactArtifactSource };