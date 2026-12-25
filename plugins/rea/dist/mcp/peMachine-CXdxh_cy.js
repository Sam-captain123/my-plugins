import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { M as BinaryFormatFailure, P as BinaryReader, Z as init_binaryContainer, q as hasElfMagic } from "./hexLiteral-DPXOXoqi.js";
import { C as readPeOptionalHeaderStructure, v as init_peOptionalHeader } from "./peSectionHeader-B59-FHME.js";

// dist/domain/elfFixedHeader.js
var elfFixedHeaderWidth, elfMagicMismatch, requireElfMagic, readElfHeaderFacts, readElfFixedHeader, admitElfFixedHeaderFacts, elfArchitecture;
function init_elfFixedHeader() {
	return (init_elfFixedHeader = __esmMin((() => {
		init_binaryContainer();
		init_result();
		elfFixedHeaderWidth = (bits) => bits === 32 ? 52 : 64;
		elfMagicMismatch = (bytes) => bytes.length >= 4 && !hasElfMagic(bytes) ? "not an ELF image" : undefined;
		requireElfMagic = (bytes, format = "native-binary") => {
			const mismatch = elfMagicMismatch(bytes);
			if (mismatch !== undefined) throw new BinaryFormatFailure("unrecognized", mismatch, { format });
		};
		readElfHeaderFacts = (bytes, totalBytes = bytes.length) => {
			const mismatch = elfMagicMismatch(bytes);
			if (mismatch !== undefined) return err(mismatch);
			if (bytes.length < 16) return err("ELF identification is truncated");
			const classByte = bytes[4];
			if (classByte !== 1 && classByte !== 2) return err("unsupported ELF class");
			const dataByte = bytes[5];
			if (dataByte !== 1 && dataByte !== 2) return err("unsupported ELF endianness");
			if (bytes[6] !== 1) return err("unsupported ELF identification version");
			const elfClass = classByte === 1 ? 32 : 64;
			const minimumSize = elfFixedHeaderWidth(elfClass);
			if (!Number.isSafeInteger(totalBytes) || totalBytes < bytes.length || totalBytes < minimumSize || bytes.length < minimumSize) return err(`truncated ELF header: an ELF${elfClass} header needs ${minimumSize} bytes; the file has ${totalBytes}`);
			const littleEndian = dataByte === 1;
			const reader = new BinaryReader(bytes, littleEndian, "elf");
			const machine = reader.u16(18);
			const headerSize = reader.u16(elfClass === 32 ? 40 : 52);
			return ok({
				elfClass,
				byteOrder: littleEndian ? "little" : "big",
				headerSize,
				machine,
				type: reader.u16(16),
				flags: reader.u32(elfClass === 32 ? 36 : 48),
				osAbi: bytes[7],
				version: reader.u32(20),
				abiVersion: bytes[8]
			});
		};
		readElfFixedHeader = (bytes, totalBytes = bytes.length) => {
			const parsed = readElfHeaderFacts(bytes, totalBytes);
			return parsed.ok ? admitElfFixedHeaderFacts(parsed.value, totalBytes) : parsed;
		};
		admitElfFixedHeaderFacts = (facts, totalBytes) => {
			if (facts.version !== 1 && !(facts.machine === 190 && facts.osAbi === 51)) return err("unsupported ELF header version");
			const minimumSize = elfFixedHeaderWidth(facts.elfClass);
			if (facts.headerSize < minimumSize || facts.headerSize > totalBytes) return err("invalid ELF header size");
			return ok({
				elfClass: facts.elfClass,
				byteOrder: facts.byteOrder,
				headerSize: facts.headerSize,
				machine: facts.machine,
				type: facts.type,
				flags: facts.flags,
				osAbi: facts.osAbi,
				abiVersion: facts.abiVersion,
				architecture: elfArchitecture(facts.machine, facts.elfClass) ?? null
			});
		};
		elfArchitecture = (machine, elfClass) => {
			switch (machine) {
				case 3: return "x86";
				case 62: return "x86_64";
				case 8: return "mips";
				case 20: return elfClass === 64 ? undefined : "powerpc";
				case 21: return elfClass === 64 ? "powerpc" : undefined;
				case 40: return "arm";
				case 164: return "hexagon";
				case 94: return "xtensa";
				case 183: return "arm64";
				case 243: return "riscv";
			}
			return undefined;
		};
	})))();
}

// dist/domain/peMachine.js
var architectureForMachine, peOptionalHeaderMagic, NATIVE_OS_OVERRIDES, decodePeMachine, peSubjectArchitecture, readPeOptionalHeader;
function init_peMachine() {
	return (init_peMachine = __esmMin((() => {
		init_peOptionalHeader();
		init_result();
		architectureForMachine = (machine) => {
			switch (machine) {
				case 332: return "x86";
				case 34404: return "x86_64";
				case 448:
				case 450:
				case 452: return "arm";
				case 43620: return "arm64";
			}
			return undefined;
		};
		peOptionalHeaderMagic = (architecture) => architecture === "x86_64" || architecture === "arm64" ? 523 : 267;
		NATIVE_OS_OVERRIDES = [
			17988,
			44484,
			44485,
			31609,
			6547,
			6546
		];
		decodePeMachine = (machine) => {
			const direct = architectureForMachine(machine);
			if (direct !== undefined) return {
				architecture: direct,
				nativeOsOverride: false
			};
			for (const override of NATIVE_OS_OVERRIDES) {
				const architecture = architectureForMachine(machine ^ override);
				if (architecture !== undefined) return {
					architecture,
					nativeOsOverride: true
				};
			}
			return undefined;
		};
		peSubjectArchitecture = (machineType, format) => {
			const machine = decodePeMachine(machineType);
			if (machine === undefined || machine.nativeOsOverride) return undefined;
			const magic = format === "pe32-plus" ? 523 : 267;
			return magic === peOptionalHeaderMagic(machine.architecture) ? machine.architecture : undefined;
		};
		readPeOptionalHeader = (optionalHeader, machineType) => {
			const parsed = Buffer.isBuffer(optionalHeader) ? readPeOptionalHeaderStructure(optionalHeader) : ok(optionalHeader);
			if (!parsed.ok) return err({
				kind: parsed.error.kind,
				message: parsed.error.message
			});
			const facts = parsed.value;
			const cli = facts.dataDirectories[14];
			const managed = cli !== undefined && (cli.address !== 0 || cli.size !== 0);
			const decoded = decodePeMachine(machineType);
			const machine = decoded?.nativeOsOverride && !managed ? null : decoded ?? null;
			if (machine !== null && facts.magic !== peOptionalHeaderMagic(machine.architecture)) return err({
				kind: "malformed",
				message: "PE optional-header magic does not match its architecture"
			});
			return ok({
				...facts,
				machine,
				managed
			});
		};
	})))();
}

export { elfArchitecture as a, readElfFixedHeader as c, readPeOptionalHeader as i, readElfHeaderFacts as l, init_peMachine as n, elfFixedHeaderWidth as o, peSubjectArchitecture as r, init_elfFixedHeader as s, decodePeMachine as t, requireElfMagic as u };