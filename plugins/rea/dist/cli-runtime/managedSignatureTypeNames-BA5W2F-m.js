import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_managedReaderFailure, managedFailure, readManagedValue } from "./managedUnresolvedDefinitions-CjviHthf.js";
import { MANAGED_CODED_INDEXES, decodeMetadataCodedIndex, fullName, init_managedDecodeBudget, init_managedMemberInspectorCore, init_managedMetadataHeaps, init_managedMetadataLayout, managedDecodeBudget, metadataRowCursor, metadataRowOffset, metadataToken, readMetadataString } from "./managedMemberOwnership-DwM1isfi.js";
import { createHash } from "node:crypto";

// dist/domain/managed/managedTypeReferences.js
var managedTypeReferences;
function init_managedTypeReferences() {
	return (init_managedTypeReferences = __esmMin((() => {
		init_managedDecodeBudget();
		init_managedMetadataHeaps();
		init_managedReaderFailure();
		init_managedMetadataLayout();
		managedTypeReferences = (bytes, layout, issues) => {
			const rows = new Map();
			const names = new Map();
			const checked = new Map();
			const read = (row) => {
				const cached = rows.get(row);
				if (cached !== undefined) return cached;
				managedDecodeBudget(layout).reserve(384, null);
				const value = readManagedValue(() => {
					const cursor = metadataRowCursor(bytes, layout, 1, row);
					const raw = cursor.readIndex(layout.codedIndexSize("ResolutionScope"));
					const scope = decodeMetadataCodedIndex(raw, MANAGED_CODED_INDEXES.ResolutionScope.bits, MANAGED_CODED_INDEXES.ResolutionScope.tables, layout.rowCounts);
					if (scope.kind === "invalid") issues.push({
						code: "invalid-row",
						scope: `metadata.TypeRef:${metadataToken(1, row)}`,
						offset: cursor.start,
						detail: `TypeRef ResolutionScope coded index 0x${raw.toString(16)} is invalid: ${scope.reason}`
					});
					return {
						nameIndex: cursor.readIndex(layout.stringIndexSize),
						namespaceIndex: cursor.readIndex(layout.stringIndexSize),
						enclosingRow: scope.kind !== "null" && scope.table === 1 ? scope.row : null,
						scopeValid: scope.kind !== "invalid"
					};
				}, issues) ?? null;
				rows.set(row, value);
				return value;
			};
			const validate = (row) => {
				const prior = checked.get(row);
				if (prior !== undefined) return prior;
				const path = [];
				const seen = new Set();
				let current = row;
				let valid = true;
				while (current !== null) {
					const known = checked.get(current);
					if (known !== undefined) {
						valid = known;
						break;
					}
					if (seen.has(current)) {
						issues.push({
							code: "invalid-row",
							scope: `metadata.TypeRef:${metadataToken(1, current)}`,
							offset: metadataRowOffset(layout, 1, current),
							detail: "TypeRef ResolutionScope chain contains a cycle"
						});
						valid = false;
						break;
					}
					seen.add(current);
					path.push(current);
					const value = read(current);
					if (value === null || !value.scopeValid) {
						valid = false;
						break;
					}
					current = value.enclosingRow;
				}
				for (const visited of path) checked.set(visited, valid);
				return valid;
			};
			return (row) => {
				const cached = names.get(row);
				if (cached !== undefined) return cached;
				const value = read(row);
				if (value === null) return null;
				const scopeValid = validate(row);
				managedDecodeBudget(layout).reserve(128, null);
				const named = readManagedValue(() => ({
					namespace: readMetadataString(bytes, layout, value.namespaceIndex),
					name: readMetadataString(bytes, layout, value.nameIndex),
					enclosingRow: value.enclosingRow,
					scopeValid
				}), issues) ?? null;
				names.set(row, named);
				return named;
			};
		};
	})))();
}

// dist/domain/managed/managedSignatureTypeNames.js
var TYPE_REF, TYPE_DEF, MAX_TYPE_NESTING_DEPTH, TOP_LEVEL, NESTED, NAME_SEPARATOR, nestedTypeNames, managedSignatureTypeNames;
function init_managedSignatureTypeNames() {
	return (init_managedSignatureTypeNames = __esmMin((() => {
		init_managedDecodeBudget();
		init_managedMemberInspectorCore();
		init_managedReaderFailure();
		TYPE_REF = 1;
		TYPE_DEF = 2;
		MAX_TYPE_NESTING_DEPTH = 64;
		TOP_LEVEL = Buffer.from([0]);
		NESTED = Buffer.from([1]);
		NAME_SEPARATOR = Buffer.from([0]);
		nestedTypeNames = (link, retain) => {
			const named = new Map();
			const remember = (row, value) => {
				retain();
				named.set(row, value);
			};
			const links = new Map();
			const readLink = (row) => {
				const known = links.get(row);
				if (known !== undefined) return known;
				const read = link(row);
				retain();
				links.set(row, read);
				return read;
			};
			return (row) => {
				const path = [];
				const seen = new Set();
				let outer = null;
				for (let current = row; current !== null;) {
					const known = named.get(current);
					if (known !== undefined) {
						if (known === null) {
							for (const step of path) remember(step.row, null);
							return null;
						}
						outer = known;
						break;
					}
					if (seen.has(current)) {
						for (const step of path) remember(step.row, null);
						return null;
					}
					if (path.length === 64) {
						remember(row, null);
						return null;
					}
					const step = readLink(current);
					if (step === null) {
						remember(current, null);
						for (const visited of path) remember(visited.row, null);
						return null;
					}
					seen.add(current);
					path.push({
						row: current,
						link: step
					});
					current = step.enclosingRow;
				}
				let inner = outer;
				let exceeded = false;
				for (const step of path.reverse()) {
					const depth = (inner?.depth ?? 0) + 1;
					exceeded ||= depth > 64;
					if (exceeded) {
						remember(step.row, null);
						continue;
					}
					const hash = createHash("sha256");
					if (inner === null) hash.update(TOP_LEVEL);
					else hash.update(NESTED).update(inner.digest);
					hash.update(step.link.namespace).update(NAME_SEPARATOR).update(step.link.name);
					const ownLength = step.link.namespace.length + step.link.name.length + Number(step.link.namespace.length > 0);
					retain(((inner?.name.length ?? -1) + 1 + ownLength) * 6 + 2);
					const ownName = fullName(step.link.namespace, step.link.name);
					const name = inner === null ? ownName : `${inner.name}/${ownName}`;
					inner = {
						digest: hash.digest(),
						name,
						depth
					};
					remember(step.row, inner);
				}
				return exceeded ? null : inner;
			};
		};
		managedSignatureTypeNames = (layout, issues, parsedTypes, reference) => {
			const retain = (bytes = 128) => managedDecodeBudget(layout).reserve(bytes, null);
			managedDecodeBudget(layout).reserve(parsedTypes.types.length * 128, null);
			const types = new Map();
			for (const { row, type } of parsedTypes.types) types.set(row, type);
			const definitions = nestedTypeNames((row) => {
				if (!parsedTypes.nesting.complete) return null;
				const type = types.get(row);
				if (type === undefined && (row < 1 || row > (layout.table(TYPE_DEF)?.rowCount ?? 0))) {
					readManagedValue(() => {
						throw managedFailure("invalid-row", `metadata.signature.type:${TYPE_DEF}:${row}`, `Signature references an unavailable TypeDef row ${row}`);
					}, issues);
					return null;
				}
				if (type === undefined) return null;
				const enclosingRow = parsedTypes.nesting.enclosing.get(row) ?? null;
				const nested = (type.flags & 7) >= 2;
				if (nested !== (enclosingRow !== null)) {
					managedDecodeBudget(layout).reserve(512, type.row_offset);
					readManagedValue(() => {
						throw managedFailure("invalid-row", `metadata.TypeDef:${type.token}`, nested ? `Nested TypeDef ${type.token} has no NestedClass enclosing entry` : `Top-level TypeDef ${type.token} has a NestedClass enclosing entry`, type.row_offset);
					}, issues);
					return null;
				}
				return {
					namespace: type.namespace,
					name: type.name,
					enclosingRow
				};
			}, retain);
			const references = nestedTypeNames((row) => {
				const value = reference(row);
				return value?.scopeValid === true ? value : null;
			}, retain);
			const names = new Map();
			const nameFor = (key, table, row) => {
				let named = names.get(key);
				if (named === undefined) {
					managedDecodeBudget(layout).reserve(256, null);
					named = table === TYPE_DEF ? definitions(row) : table === TYPE_REF ? references(row) : null;
					names.set(key, named);
				}
				return named;
			};
			return {
				operand: ({ value, coordinate }) => nameFor(value, coordinate.table, coordinate.row)?.digest ?? null,
				declaration: (table, row) => nameFor(row * 4 + Number(table === TYPE_REF), table, row)?.digest ?? null,
				displayName: ({ value, coordinate }) => nameFor(value, coordinate.table, coordinate.row)?.name ?? null
			};
		};
	})))();
}

export { init_managedSignatureTypeNames, init_managedTypeReferences, managedSignatureTypeNames, managedTypeReferences };