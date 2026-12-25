import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";

// dist/domain/arFormat.js
var AR_MAGIC, THIN_MAGIC, AR_HEADER_BYTES, arArchiveKind, numberField, AR_SYMBOL_NAMES, COFF_EC_INDEX, readArHeader, arInlineName, GNU_NAME_TERMINATOR, COFF_NAME_TERMINATOR, ArNameTable, arMetadataSchema, arEntryMetadataSchema;
function init_arFormat() {
	return (init_arFormat = __esmMin((() => {
		init_result();
		AR_MAGIC = Buffer.from("!<arch>\n", "ascii");
		THIN_MAGIC = Buffer.from("!<thin>\n", "ascii");
		AR_HEADER_BYTES = 60;
		arArchiveKind = (prefix) => {
			if (prefix.length < AR_MAGIC.length) return undefined;
			if (AR_MAGIC.every((byte, index) => prefix[index] === byte)) return "regular";
			if (THIN_MAGIC.every((byte, index) => prefix[index] === byte)) return "thin";
			return undefined;
		};
		numberField = (text, radix, signed = false) => {
			const pattern = radix === 8 ? /^[0-7]+$/u : signed ? /^-?\d+$/u : /^\d+$/u;
			const value = pattern.test(text) ? Number.parseInt(text, radix) : NaN;
			return Number.isSafeInteger(value) ? value : null;
		};
		AR_SYMBOL_NAMES = new Set([
			"/",
			"/SYM64/",
			"__.SYMDEF",
			"__.SYMDEF SORTED",
			"__.SYMDEF_64",
			"__.SYMDEF_64 SORTED"
		]);
		COFF_EC_INDEX = "/<ECSYMBOLS>/";
		readArHeader = (bytes, archiveKind = "regular", allowCoffEcIndex = false) => {
			const header = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
			if (header.length !== 60 || header[58] !== 96 || header[59] !== 10) return err("header");
			const field = (start, end) => header.toString("latin1", start, end).trim();
			const size = numberField(field(48, 58), 10);
			if (size === null) return err("size");
			const rawName = header.toString("latin1", 0, 16).replace(/ +$/u, "");
			let name;
			if (rawName === "//") name = { kind: "gnu-table" };
			else if (AR_SYMBOL_NAMES.has(rawName) || allowCoffEcIndex && rawName === COFF_EC_INDEX) name = {
				kind: "symbol-table",
				value: rawName
			};
			else if (rawName === COFF_EC_INDEX) name = {
				kind: "short",
				value: rawName
			};
			else if (rawName.startsWith("#1/")) {
				const length = numberField(rawName.slice(3), 10);
				if (length === null) return err("name");
				name = {
					kind: "bsd-inline",
					length
				};
			} else if (rawName.startsWith("/")) {
				const parts = rawName.slice(1).split(":");
				if (parts.length > 2 || parts.length === 2 && archiveKind !== "thin") return err("name");
				const offset = numberField(parts[0] ?? "", 10);
				if (offset === null) return err("name");
				const nestedOffset = parts.length === 2 ? numberField(parts[1] ?? "", 10) : undefined;
				if (nestedOffset === null) return err("name");
				name = {
					kind: "gnu-reference",
					offset,
					...nestedOffset === undefined ? {} : { nestedOffset }
				};
			} else name = {
				kind: "short",
				value: rawName.replace(/\/$/u, "")
			};
			return ok({
				name,
				size,
				mtime: numberField(field(16, 28), 10, true),
				uid: numberField(field(28, 34), 10),
				gid: numberField(field(34, 40), 10),
				mode: numberField(field(40, 48), 8)
			});
		};
		arInlineName = (bytes) => {
			let end = bytes.length;
			while (end > 0 && bytes[end - 1] === 0) end -= 1;
			const name = bytes.subarray(0, end);
			return name.includes(0) ? null : name;
		};
		GNU_NAME_TERMINATOR = Buffer.from("/\n", "ascii");
		COFF_NAME_TERMINATOR = Buffer.of(0);
		ArNameTable = class {
			table;
			#entries = new Map();
			#terminator;
			constructor(table) {
				this.table = table;
				const final = table.at(-1) === 10 ? table.at(-2) : table.at(-1);
				this.#terminator = final === 0 ? COFF_NAME_TERMINATOR : GNU_NAME_TERMINATOR;
			}
			resolve(offset, maximum) {
				const terminatorStart = offset - this.#terminator.length;
				if (offset >= this.table.length || offset !== 0 && (terminatorStart < 0 || !this.table.subarray(terminatorStart, offset).equals(this.#terminator))) return err({ kind: "reference" });
				let entry = this.#entries.get(offset);
				if (entry === undefined) {
					entry = this.#entry(offset);
					this.#entries.set(offset, entry);
				}
				if (!entry.ok) return entry;
				if (entry.value.length > maximum) return err({
					kind: "limit",
					required: entry.value.length
				});
				return entry;
			}
			#entry(offset) {
				const end = this.table.indexOf(this.#terminator, offset);
				return end > offset ? ok(this.table.subarray(offset, end)) : err({ kind: "reference" });
			}
		};
		arMetadataSchema = z.strictObject({
			kind: z.literal("ar"),
			archive_kind: z.enum(["regular", "thin"]),
			symbol_tables: z.int().nonnegative()
		});
		arEntryMetadataSchema = z.strictObject({
			kind: z.literal("ar-entry"),
			source_path: z.string(),
			header_offset: z.int().nonnegative(),
			member_bytes: z.int().nonnegative(),
			mode: z.int().nonnegative().nullable(),
			uid: z.int().nonnegative().nullable(),
			gid: z.int().nonnegative().nullable(),
			mtime: z.int().nullable(),
			external: z.boolean(),
			nested_member_offset: z.int().nonnegative().exactOptional()
		});
	})))();
}

export { AR_MAGIC, AR_SYMBOL_NAMES, ArNameTable, arArchiveKind, arEntryMetadataSchema, arInlineName, arMetadataSchema, init_arFormat, readArHeader };