import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { BinaryReader, bufferView, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";

// dist/domain/elfSectionHeader.js
var elfSectionHeaderWidth, readElfSectionHeader;
function init_elfSectionHeader() {
	return (init_elfSectionHeader = __esmMin((() => {
		init_binaryContainer();
		init_result();
		elfSectionHeaderWidth = (bits) => bits === 64 ? 64 : 40;
		readElfSectionHeader = (bytes, bits, littleEndian) => {
			const wide = bits === 64;
			if (bytes.byteLength < elfSectionHeaderWidth(bits)) return err({
				kind: "malformed",
				message: "ELF section header is truncated"
			});
			const reader = new BinaryReader(bufferView(bytes), littleEndian, "elf");
			const flags = reader.word(8, bits);
			return ok({
				nameOffset: reader.u32(0),
				type: reader.u32(4),
				flags,
				compressed: (flags & 2048n) !== 0n,
				address: reader.word(wide ? 16 : 12, bits),
				offset: reader.word(wide ? 24 : 16, bits),
				size: reader.word(wide ? 32 : 20, bits),
				link: reader.u32(wide ? 40 : 24),
				info: reader.u32(wide ? 44 : 28),
				alignment: reader.word(wide ? 48 : 32, bits),
				entrySize: reader.word(wide ? 56 : 36, bits)
			});
		};
	})))();
}

export { elfSectionHeaderWidth, init_elfSectionHeader, readElfSectionHeader };