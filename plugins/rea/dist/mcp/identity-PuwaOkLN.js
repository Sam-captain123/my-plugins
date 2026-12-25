import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { toUSVString } from "node:util";
import { PACKAGE_METADATA } from "../generatedPackageMetadata.js";

// dist/domain/explicitSensitiveValues.js
/**
* Every occurrence of any declared literal in `value`, in order. Overlapping
* occurrences (of one literal or of several) merge into one span, so no part
* of an overlapping declaration survives between two replacements. Spans are
* produced lazily with one cursor per literal, so a caller that stops at a
* budget does no further matching work.
*/
function* explicitValueSpans(value, sensitiveValues) {
	const literals = declaredLiterals(sensitiveValues);
	const next = literals.map((literal) => value.indexOf(literal));
	let pending;
	for (;;) {
		let selected = -1;
		for (let index = 0; index < literals.length; index += 1) if (next[index] >= 0 && (selected < 0 || next[index] < next[selected])) selected = index;
		if (selected < 0) break;
		const start = next[selected];
		const end = start + literals[selected].length;
		next[selected] = value.indexOf(literals[selected], start + 1);
		if (pending !== undefined && start < pending.end) pending = {
			start: pending.start,
			end: Math.max(pending.end, end)
		};
		else {
			if (pending !== undefined) yield pending;
			pending = {
				start,
				end
			};
		}
	}
	if (pending !== undefined) yield pending;
}
var TRANSPORT_CREDENTIAL_HEADERS, isTransportCredentialHeader, declaredLiterals, explicitValuesOccurIn, explicitUtf8Spellings, base64Stable, spellingsOf, explicitTextSpellings, explicitUtf16Spellings, lowercasePercentEscapes, redactExplicitText, redactExplicitOutput, cutOffPrefixLength;
function init_explicitSensitiveValues() {
	return (init_explicitSensitiveValues = __esmMin((() => {
		TRANSPORT_CREDENTIAL_HEADERS = new Set([
			"authorization",
			"proxy-authorization",
			"cookie",
			"set-cookie"
		]);
		isTransportCredentialHeader = (name) => TRANSPORT_CREDENTIAL_HEADERS.has(name.toLowerCase());
		declaredLiterals = (values) => [...new Set(values)].filter((literal) => literal !== "");
		explicitValuesOccurIn = (value, sensitiveValues) => sensitiveValues.some((literal) => literal !== "" && value.includes(literal));
		explicitUtf8Spellings = (sensitiveValues) => declaredLiterals(sensitiveValues).flatMap((value) => {
			const encoded = Buffer.from(value, "utf8");
			return encoded.toString("utf8") === value ? [encoded] : [];
		});
		base64Stable = (bytes, offset) => {
			const encoded = Buffer.concat([Buffer.alloc(offset), bytes]).toString("base64");
			return encoded.slice(Math.ceil(8 * offset / 6), Math.floor(8 * (offset + bytes.length) / 6));
		};
		spellingsOf = (value, spelling) => {
			const scalar = toUSVString(value);
			switch (spelling) {
				case "uri-component": return [encodeURIComponent(scalar)];
				case "uri-query": return [encodeURIComponent(scalar).replace(/'/gu, "%27")];
				case "uri-plus-space": return [encodeURIComponent(scalar).replaceAll("%20", "+")];
				case "form": return [new URLSearchParams([["value", scalar]]).toString().slice("value=".length)];
				case "json-escaped": return [JSON.stringify(value).slice(1, -1)];
				case "hex": {
					const hex = Buffer.from(value, "utf8").toString("hex");
					return [hex, hex.toUpperCase()];
				}
				case "base64": {
					const bytes = Buffer.from(value, "utf8");
					const aligned = [
						0,
						1,
						2
					].map((offset) => base64Stable(bytes, offset));
					return [...aligned, ...aligned.map((text) => text.replaceAll("+", "-").replaceAll("/", "_"))];
				}
			}
		};
		explicitTextSpellings = (value, spellings) => [...new Set(spellings.flatMap((spelling) => spellingsOf(value, spelling)).filter((text) => text !== "" && text !== value))];
		explicitUtf16Spellings = (value) => {
			const little = Buffer.from(value, "utf16le");
			return [little, Buffer.from(little).swap16()];
		};
		lowercasePercentEscapes = (value) => value.includes("%") ? value.replace(/%[0-9a-f]{2}/giu, (escape) => escape.toLowerCase()) : value;
		redactExplicitText = (value, sensitiveValues, options = {}) => {
			const literals = declaredLiterals(sensitiveValues);
			if (literals.length === 0) return value;
			const replacement = [
				...options.replacement === undefined ? [] : [options.replacement],
				"[REDACTED]",
				"…",
				""
			].find((candidate) => literals.every((literal) => !candidate.includes(literal))) ?? "";
			let result = "";
			let cursor = 0;
			for (const { start, end } of explicitValueSpans(value, literals)) {
				result += value.slice(cursor, start) + replacement;
				cursor = end;
			}
			result += value.slice(cursor);
			if (options.cutOff === true) {
				const tail = cutOffPrefixLength(result, literals);
				if (tail > 0) result = `${result.slice(0, result.length - tail)}${replacement}`;
			}
			return literals.some((literal) => result.includes(literal)) ? "" : result;
		};
		redactExplicitOutput = (output, sensitiveValues, replacement) => redactExplicitText(output.text, sensitiveValues, {
			cutOff: output.observedBytes > output.bytes,
			...replacement === undefined ? {} : { replacement }
		});
		cutOffPrefixLength = (text, literals) => {
			let longest = 0;
			for (const literal of literals) for (let length = Math.min(text.length, literal.length - 1); length > longest; length -= 1) if (text.endsWith(literal.slice(0, length))) {
				longest = length;
				break;
			}
			return longest;
		};
	})))();
}

// dist/identity.js
var PRODUCT_IDENTITY, SDK_IDENTITY;
function init_identity() {
	return (init_identity = __esmMin((() => {
		PRODUCT_IDENTITY = {
			displayName: "REA",
			packageName: PACKAGE_METADATA.name,
			packageSpecifier: `${PACKAGE_METADATA.name}@latest`,
			registrationPackageSpecifier: `${PACKAGE_METADATA.name}@${PACKAGE_METADATA.version}`,
			packageVersion: PACKAGE_METADATA.version,
			cliBinary: "rea",
			mcpCommand: `npx -y ${PACKAGE_METADATA.name}@${PACKAGE_METADATA.version} mcp`,
			mcpServerKey: "rea",
			skillName: "reverse-engineer-anything",
			skillVersion: PACKAGE_METADATA.skillVersion,
			configFileName: "rea.json"
		};
		SDK_IDENTITY = {
			server: PACKAGE_METADATA.serverSdkVersion,
			client_test: PACKAGE_METADATA.clientSdkVersion,
			core: PACKAGE_METADATA.coreSdkVersion
		};
	})))();
}

export { explicitTextSpellings as a, explicitValueSpans as c, isTransportCredentialHeader as d, lowercasePercentEscapes as f, TRANSPORT_CREDENTIAL_HEADERS as i, explicitValuesOccurIn as l, redactExplicitText as m, SDK_IDENTITY as n, explicitUtf16Spellings as o, redactExplicitOutput as p, init_identity as r, explicitUtf8Spellings as s, PRODUCT_IDENTITY as t, init_explicitSensitiveValues as u };