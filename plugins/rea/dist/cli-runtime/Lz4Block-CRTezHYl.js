import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { scheduler } from "node:timers/promises";
import { BinaryResourceFailure, init_binaryContainer, rejectMalformedBinary } from "./peSectionHeader-DEa34S86.js";
import { assertArtifactReadActive, init_ArtifactFileOperation, init_resources } from "./resources-CK9M-Lve.js";

// dist/compression/Lz4Block.js
var decodeLz4Block;
function init_Lz4Block() {
	return (init_Lz4Block = __esmMin((() => {
		init_resources();
		init_binaryContainer();
		decodeLz4Block = async (input, expected, maximumBytes, signal) => {
			if (!Number.isSafeInteger(expected) || expected < 0 || expected > maximumBytes) throw new BinaryResourceFailure("structure", maximumBytes, "LZ4 decoded length exceeds the object budget");
			assertArtifactReadActive(signal);
			const output = Buffer.alloc(expected);
			let read = 0, write = 0, checkpoint = 0;
			const byte = () => {
				if (read >= input.length) return rejectMalformedBinary("Truncated LZ4 block");
				return input[read++];
			};
			const length = (nibble, remaining) => {
				let total = nibble;
				if (nibble === 15) {
					let extra;
					do {
						extra = byte();
						if (extra > remaining - total) rejectMalformedBinary("LZ4 length exceeds its declared output");
						total += extra;
					} while (extra === 255);
				}
				if (total > remaining) rejectMalformedBinary("LZ4 length exceeds its declared output");
				return total;
			};
			while (read < input.length) {
				if (write - checkpoint >= 4 * 1024 * 1024) {
					await scheduler.yield();
					checkpoint = write;
				}
				assertArtifactReadActive(signal);
				const token = byte();
				const literals = length(token >>> 4, expected - write);
				if (literals > input.length - read) rejectMalformedBinary("LZ4 literals exceed their encoded input");
				input.copy(output, write, read, read + literals);
				read += literals;
				write += literals;
				if (read === input.length) break;
				const distance = byte() | byte() << 8;
				if (distance === 0 || distance > write) rejectMalformedBinary("LZ4 match has an invalid backward distance");
				const match = length(token & 15, expected - write - 4) + 4;
				let copied = Math.min(distance, match);
				output.copy(output, write, write - distance, write - distance + copied);
				while (copied < match) {
					const count = Math.min(copied, match - copied);
					output.copy(output, write + copied, write, write + count);
					copied += count;
				}
				write += match;
			}
			if (write !== expected) rejectMalformedBinary("LZ4 decoded length disagrees with its declaration");
			assertArtifactReadActive(signal);
			return output;
		};
	})))();
}

export { decodeLz4Block, init_Lz4Block };