import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { declaredCheckedPattern, init_schemaConstraints } from "./cliOutput-BEhRRYpR.js";

// dist/cli/decimalTokenPattern.js
var digits, digitRange, sameWidthRange, openEndedPattern, decimalTokenPattern;
function init_decimalTokenPattern() {
	return (init_decimalTokenPattern = __esmMin((() => {
		digits = (count) => count === 0 ? "" : count === 1 ? "[0-9]" : `[0-9]{${count}}`;
		digitRange = (low, high) => low === high ? String(low) : `[${low}-${high}]`;
		sameWidthRange = (low, high) => {
			if (low === high) return low;
			const width = low.length;
			if (low === "0".repeat(width) && high === "9".repeat(width)) return digits(width);
			const first = Number(low[0]);
			const last = Number(high[0]);
			if (width === 1) return digitRange(first, last);
			if (low.slice(1) === "0".repeat(width - 1) && high.slice(1) === "9".repeat(width - 1)) return `${digitRange(first, last)}${digits(width - 1)}`;
			if (first === last) return `${first}${sameWidthRange(low.slice(1), high.slice(1))}`;
			const branches = [`${first}${sameWidthRange(low.slice(1), "9".repeat(width - 1))}`];
			if (first + 1 <= last - 1) branches.push(`${digitRange(first + 1, last - 1)}${digits(width - 1)}`);
			branches.push(`${last}${sameWidthRange("0".repeat(width - 1), high.slice(1))}`);
			return `(?:${branches.join("|")})`;
		};
		openEndedPattern = (minimum) => {
			if (minimum === 0) return "^[0-9]+$";
			const low = String(minimum);
			const atFloorWidth = sameWidthRange(low, "9".repeat(low.length));
			return `^0*(?:${atFloorWidth}|[1-9][0-9]{${String(low.length)},})$`;
		};
		decimalTokenPattern = (domain) => {
			let minimum = domain.minValue !== null && domain.minValue > 0 ? Math.ceil(domain.minValue) : 0;
			let maximum = domain.maxValue !== null && domain.maxValue < Infinity ? Math.floor(domain.maxValue) : Infinity;
			for (const check of domain._zod.def.checks ?? []) {
				const def = check._zod.def;
				if (typeof def.value !== "number") continue;
				if (def.check === "greater_than") {
					minimum = Math.max(minimum, def.inclusive === false ? Math.floor(def.value) + 1 : Math.ceil(def.value));
				} else if (def.check === "less_than") {
					maximum = Math.min(maximum, def.inclusive === false ? Math.ceil(def.value) - 1 : Math.floor(def.value));
				}
			}
			if (!Number.isSafeInteger(minimum)) return "^[0-9]+$";
			if (maximum === Infinity) return openEndedPattern(minimum);
			if (!Number.isSafeInteger(maximum)) return "^[0-9]+$";
			if (minimum > maximum) return "^(?!)$";
			const low = String(minimum);
			const high = String(maximum);
			const branches = [];
			for (let width = low.length; width <= high.length; width++) {
				branches.push(sameWidthRange(width === low.length ? low : `1${"0".repeat(width - 1)}`, width === high.length ? high : "9".repeat(width)));
			}
			return `^0*(?:${branches.join("|")})$`;
		};
	})))();
}

// dist/cli/options.js
var DECIMAL_INTEGER_TOKEN, DECIMAL_INTEGER_MESSAGE, isNumericCore, literalTokenGrammar, tokenGrammar, decimalToken, unwrapSchema, publishArgvInput, numericStack, applyDecimalWrappers, cliDecimalField, cliDecimalShape;
function init_options() {
	return (init_options = __esmMin((() => {
		init_schemaConstraints();
		init_decimalTokenPattern();
		DECIMAL_INTEGER_TOKEN = /^[0-9]+$/u;
		DECIMAL_INTEGER_MESSAGE = "Expected a decimal integer";
		isNumericCore = (field) => field instanceof z.ZodNumber || field instanceof z.ZodLiteral && [...field.values].every((value) => typeof value === "number" && Number.isSafeInteger(value) && value >= 0);
		literalTokenGrammar = (domain) => {
			const members = [...domain.values];
			return {
				pattern: new RegExp(`^0*(?:${members.join("|")})$`, "u"),
				message: `Expected one of ${members.join(", ")}`
			};
		};
		tokenGrammar = (domain) => {
			if (domain instanceof z.ZodNumber) return declaredCheckedPattern(z.string().regex(DECIMAL_INTEGER_TOKEN, DECIMAL_INTEGER_MESSAGE), new RegExp(decimalTokenPattern(domain), "u"));
			const { pattern, message } = literalTokenGrammar(domain);
			return z.string().regex(pattern, message);
		};
		decimalToken = (domain) => tokenGrammar(domain).pipe(z.coerce.number()).pipe(domain);
		unwrapSchema = (field) => field.unwrap();
		publishArgvInput = (field) => {
			const { $schema: _dialect, ...inputSchema } = z.toJSONSchema(field, { io: "input" });
			return field.meta(inputSchema);
		};
		numericStack = (field) => {
			const wrappers = [];
			let description;
			let current = field;
			for (;;) {
				if (description === undefined && current.description !== undefined) description = current.description;
				if (current instanceof z.ZodDefault || current instanceof z.ZodPrefault) wrappers.push({
					kind: current instanceof z.ZodDefault ? "default" : "prefault",
					value: current.parse(undefined)
				});
				else if (current instanceof z.ZodOptional) wrappers.push({ kind: "optional" });
				else if (current instanceof z.ZodExactOptional) wrappers.push({ kind: "exactOptional" });
				else if (current instanceof z.ZodNullable) wrappers.push({ kind: "nullable" });
				else if (current instanceof z.ZodReadonly) wrappers.push({ kind: "readonly" });
				else break;
				current = unwrapSchema(current);
			}
			return isNumericCore(current) ? {
				core: current,
				wrappers,
				description
			} : undefined;
		};
		applyDecimalWrappers = (field, wrappers) => {
			let admitted = field;
			for (const wrapper of wrappers.toReversed()) {
				if (wrapper.kind === "nullable") admitted = admitted.nullable();
				else if (wrapper.kind === "optional") admitted = admitted.optional();
				else if (wrapper.kind === "exactOptional") admitted = admitted.exactOptional();
				else if (wrapper.kind === "readonly") admitted = admitted.readonly();
				else if (wrapper.kind === "prefault") admitted = admitted.prefault(wrapper.value);
				else if (wrapper.kind === "default") admitted = admitted.default(wrapper.value);
			}
			return admitted;
		};
		cliDecimalField = (field) => {
			const numeric = numericStack(field);
			if (numeric === undefined) throw new Error(`cliDecimalField expected a numeric domain field, received ${field.constructor.name}`);
			const branches = [numeric.core, decimalToken(numeric.core)];
			const admitted = applyDecimalWrappers(z.union(branches, { error: numeric.core instanceof z.ZodLiteral ? literalTokenGrammar(numeric.core).message : DECIMAL_INTEGER_MESSAGE }), numeric.wrappers);
			const described = numeric.description === undefined ? admitted : admitted.describe(numeric.description);
			return publishArgvInput(described);
		};
		cliDecimalShape = (shape) => Object.fromEntries(Object.entries(shape).map(([key, field]) => [key, numericStack(field) === undefined ? field : cliDecimalField(field)]));
	})))();
}

export { cliDecimalField, cliDecimalShape, init_options, isNumericCore, publishArgvInput };