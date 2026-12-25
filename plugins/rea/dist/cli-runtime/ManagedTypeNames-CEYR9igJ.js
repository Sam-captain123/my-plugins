import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_jsonStringByteLength, jsonStringByteLength } from "./cliOutput-BEhRRYpR.js";
import { BinaryReader, appendToMapList, init_appendToMapList, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { ManagedHeapAmbiguityFailure, ManagedReaderFailure, appendManagedParseIssues, init_managedReaderFailure, init_managedUnresolvedDefinitions, managedFailure, readDefinitionField, readManagedValue } from "./managedUnresolvedDefinitions-CjviHthf.js";
import { init_managedMemberInstructionFacts, isManagedMemberReferenceInstruction } from "./managedMemberInstructionFacts-BNHD5LQk.js";
import { MANAGED_CODED_INDEXES, admitManagedProjection, decodeMetadataCodedIndex, fullName, init_managedDecodeBudget, init_managedMemberInspectorCore, init_managedMemberOwnership, init_managedMemberReferenceRows, init_managedMetadataHeaps, init_managedMetadataLayout, managedDecodeBudget, memberDeclaringTypeRowLookup, memberTargetIdentity, metadataBlobOffset, metadataRowCursor, metadataRowOffset, metadataSignature, metadataToken, readMemberReferenceRowFacts, readMetadataBlob, readMetadataString, readRequiredMetadataName, signatureGenericArity, specSignatureFacts } from "./managedMemberOwnership-DwM1isfi.js";
import { init_ManagedMethodBodyReader, init_ManagedMethodDefinitionRows, methodBody, readMethodDefinitionName, readMethodDefinitionRow } from "./ManagedMethodDefinitionRows-DF2VUVJw.js";

// dist/dotnet/ManagedFieldDefinitionRows.js
var readFieldDefinitionRow, readFieldDefinitionName;
function init_ManagedFieldDefinitionRows() {
	return (init_ManagedFieldDefinitionRows = __esmMin((() => {
		init_managedMetadataHeaps();
		readFieldDefinitionRow = (bytes, layout, row) => {
			const cursor = metadataRowCursor(bytes, layout, 4, row);
			return {
				token: metadataToken(4, row),
				rowOffset: cursor.start,
				flags: cursor.u16(),
				nameOffset: cursor.offset,
				nameIndex: cursor.readIndex(layout.stringIndexSize),
				signatureIndex: cursor.readIndex(layout.blobIndexSize)
			};
		};
		readFieldDefinitionName = (bytes, layout, definition) => readRequiredMetadataName(bytes, layout, "Field", definition.token, definition);
	})))();
}

// dist/dotnet/ManagedConstantValue.js
var booleanValue, nullReference, jsonFloat, CONSTANT_TYPES, managedConstantType, decodeManagedConstantValue;
function init_ManagedConstantValue() {
	return (init_ManagedConstantValue = __esmMin((() => {
		init_binaryContainer();
		init_managedReaderFailure();
		booleanValue = (reader, scope, offset) => {
			const value = reader.u8(0);
			if (value !== 0 && value !== 1) throw managedFailure("invalid-blob", scope, "Boolean Constant must encode zero or one.", offset);
			return value === 1;
		};
		nullReference = (reader, scope, offset) => {
			if (reader.u32(0) !== 0) throw managedFailure("invalid-blob", scope, "Class Constant must encode a four-byte null reference.", offset);
			return null;
		};
		jsonFloat = (value) => Object.is(value, -0) ? "-0" : Number.isFinite(value) ? value : String(value);
		CONSTANT_TYPES = {
			2: {
				name: "boolean",
				bytes: 1,
				read: booleanValue
			},
			3: {
				name: "char",
				bytes: 2,
				read: (b) => String.fromCharCode(b.u16(0))
			},
			4: {
				name: "i1",
				bytes: 1,
				read: (b) => b.i8(0)
			},
			5: {
				name: "u1",
				bytes: 1,
				read: (b) => b.u8(0)
			},
			6: {
				name: "i2",
				bytes: 2,
				read: (b) => b.i16(0)
			},
			7: {
				name: "u2",
				bytes: 2,
				read: (b) => b.u16(0)
			},
			8: {
				name: "i4",
				bytes: 4,
				read: (b) => b.i32(0)
			},
			9: {
				name: "u4",
				bytes: 4,
				read: (b) => b.u32(0)
			},
			10: {
				name: "i8",
				bytes: 8,
				read: (b) => b.i64(0).toString()
			},
			11: {
				name: "u8",
				bytes: 8,
				read: (b) => b.word(0, 64).toString()
			},
			12: {
				name: "r4",
				bytes: 4,
				read: (b) => jsonFloat(b.f32(0))
			},
			13: {
				name: "r8",
				bytes: 8,
				read: (b) => jsonFloat(b.f64(0))
			},
			14: {
				name: "string",
				bytes: null,
				read: (b) => b.bytes.toString("utf16le")
			},
			18: {
				name: "class",
				bytes: 4,
				read: nullReference
			}
		};
		managedConstantType = (code) => CONSTANT_TYPES[code]?.name ?? null;
		decodeManagedConstantValue = (code, bytes, scope, offset) => {
			const encoding = CONSTANT_TYPES[code];
			if (encoding === undefined) throw managedFailure("unsupported-metadata", scope, `Unsupported Constant element type 0x${code.toString(16)}.`, offset);
			if (encoding.bytes === null ? bytes.length % 2 !== 0 : bytes.length !== encoding.bytes) throw managedFailure("invalid-blob", scope, `Constant ${encoding.name} has an invalid encoded byte length.`, offset);
			return encoding.read(new BinaryReader(bytes, true, "cli-metadata"), scope, offset);
		};
	})))();
}

// dist/dotnet/ManagedFieldConstants.js
var fieldConstantDeclarations, createManagedFieldConstantReader;
function init_ManagedFieldConstants() {
	return (init_ManagedFieldConstants = __esmMin((() => {
		init_appendToMapList();
		init_managedDecodeBudget();
		init_managedMetadataLayout();
		init_managedMetadataHeaps();
		init_managedReaderFailure();
		init_ManagedConstantValue();
		fieldConstantDeclarations = (bytes, layout, issues) => {
			const result = new Map();
			const budget = managedDecodeBudget(layout);
			for (let row = 1; row <= (layout.table(11)?.rowCount ?? 0); row++) {
				const cursor = metadataRowCursor(bytes, layout, 11, row);
				const typeAndPadding = cursor.u16();
				const parentRaw = cursor.readIndex(layout.codedIndexSize("HasConstant"));
				const blobIndex = cursor.readIndex(layout.blobIndexSize);
				const definition = MANAGED_CODED_INDEXES.HasConstant;
				const parent = decodeMetadataCodedIndex(parentRaw, definition.bits, definition.tables, layout.rowCounts);
				budget.reserveRow(11, row, cursor.start);
				if (parent.kind !== "valid") {
					budget.reserve(512, cursor.start);
					issues.push({
						code: "invalid-row",
						scope: "metadata.Constant",
						offset: cursor.start,
						detail: parent.kind === "invalid" ? parent.reason : "Constant parent is null."
					});
					continue;
				}
				if (parent.table !== 4) continue;
				const declaration = {
					row_offset: cursor.start,
					type_code: typeAndPadding & 255,
					padding: typeAndPadding >>> 8,
					blob_index: blobIndex
				};
				appendToMapList(result, parent.row, declaration);
			}
			return result;
		};
		createManagedFieldConstantReader = (bytes, layout, issues) => {
			let declarations;
			return (row, flags) => {
				declarations ??= fieldConstantDeclarations(bytes, layout, issues);
				const rows = declarations.get(row) ?? [];
				const hasDefault = (flags & 32768) !== 0;
				if (rows.length === 0 && !hasDefault) return null;
				const budget = managedDecodeBudget(layout);
				const result = {
					state: "unavailable",
					declarations: rows,
					element_type: null,
					raw_hex: null,
					value: null,
					limitation: null
				};
				const scope = `metadata.Constant:${metadataToken(4, row)}`;
				const first = rows[0];
				const offset = first?.row_offset ?? metadataRowCursor(bytes, layout, 4, row).start;
				try {
					if (!hasDefault || rows.length !== 1 || first === undefined) throw managedFailure("invalid-row", scope, "A field default requires HasDefault and exactly one Constant row.", offset);
					if (first.padding !== 0) throw managedFailure("invalid-row", scope, "Constant row padding must be zero.", offset);
					const value = readMetadataBlob(bytes, layout, first.blob_index);
					budget.admitTransient(value.length * 8 + 1024, offset);
					result.raw_hex = value.toString("hex");
					result.element_type = managedConstantType(first.type_code);
					result.value = decodeManagedConstantValue(first.type_code, value, scope, offset);
					result.state = "decoded";
				} catch (cause) {
					if (!(cause instanceof ManagedReaderFailure) || cause.issue.code === "resource-limit") throw cause;
					if (!(cause instanceof ManagedHeapAmbiguityFailure)) issues.push(cause.issue);
					result.limitation = cause.issue.detail;
				} finally {
					budget.releaseTransient();
				}
				return admitManagedProjection(result, budget);
			};
		};
	})))();
}

// dist/dotnet/ManagedMemberRows.js
var isSelected, canIterateMemberIntervals, inPageRange, memberInterval, declaringTypeRowFromIntervals, decodeFieldRow, parseFields, TYPE_FORWARDER_FLAG, parseExportedTypes, parseMemberRefs, decodeMethodRow, parseSelectedMethodIntervals, parseMethods, readReferencedMemberCores, NAMEABLE_KINDS, targetKind, namedTarget, edges, callerName, callerNameBytes, budgetedSignature;
function init_ManagedMemberRows() {
	return (init_ManagedMemberRows = __esmMin((() => {
		init_ManagedFieldDefinitionRows();
		init_ManagedFieldConstants();
		init_managedMemberReferenceRows();
		init_ManagedMethodDefinitionRows();
		init_jsonStringByteLength();
		init_managedMemberInstructionFacts();
		init_managedDecodeBudget();
		init_managedMetadataLayout();
		init_managedMemberInspectorCore();
		init_managedMetadataHeaps();
		init_managedReaderFailure();
		init_ManagedMethodBodyReader();
		init_managedMemberOwnership();
		init_managedUnresolvedDefinitions();
		isSelected = (selected, declared) => selected === null || declared !== undefined && selected.has(declared.token);
		canIterateMemberIntervals = (layout, table, memberLists, ranges) => {
			const pointers = layout.table(table - 1);
			if (pointers !== undefined && pointers.rowCount > 0) return false;
			const typeCount = layout.table(2)?.rowCount ?? 0;
			if (memberLists.entries.length !== typeCount || ranges.length !== typeCount) return false;
			for (const entry of memberLists.entries) {
				const range = table === 4 ? entry.field : entry.method;
				if (range.start === null || range.end === null) return false;
			}
			return true;
		};
		inPageRange = (start, end, methodOffset, methodLimit) => {
			const pageStart = methodOffset >= end ? end : methodOffset + 1;
			const pageEnd = methodLimit >= end - pageStart ? end : pageStart + methodLimit;
			const from = Math.max(start, pageStart);
			return {
				from,
				to: Math.max(from, pageEnd)
			};
		};
		memberInterval = (range, table) => range === undefined ? {
			start: null,
			end: null
		} : table === 4 ? {
			start: range.fieldStart,
			end: range.fieldEnd
		} : {
			start: range.methodStart,
			end: range.methodEnd
		};
		declaringTypeRowFromIntervals = (ranges, table, row) => {
			if (ranges.length === 0 || row < 1) return 0;
			const firstStart = memberInterval(ranges[0], table).start;
			if (firstStart === null || row < firstStart) return 0;
			let lo = 0;
			let hi = ranges.length - 1;
			while (lo < hi) {
				const mid = Math.ceil((lo + hi) / 2);
				const { start } = memberInterval(ranges[mid], table);
				if (start !== null && start <= row) lo = mid;
				else hi = mid - 1;
			}
			const { start, end } = memberInterval(ranges[lo], table);
			return start !== null && end !== null && row >= start && row < end ? lo + 1 : 0;
		};
		decodeFieldRow = (context, row, owner, declared) => {
			const { bytes, layout, signatureTypeName, displayTypeName, declarationTypeName, selected, constant, fields, core, issues } = context;
			readManagedValue(() => {
				const definition = readFieldDefinitionRow(bytes, layout, row);
				const { token, rowOffset, flags, signatureIndex } = definition;
				const name = readFieldDefinitionName(bytes, layout, definition);
				const owned = owner ?? 0;
				core.set(token, {
					token,
					name,
					declaringType: declared?.fullName ?? null,
					kind: "field"
				});
				if (!isSelected(selected, declared)) return;
				const sig = readMetadataBlob(bytes, layout, signatureIndex);
				const decoded = budgetedSignature(sig, layout, signatureTypeName, displayTypeName, issues, {
					scope: `Field:${token}.signature`,
					kind: "field",
					artifact: bytes
				});
				core.set(token, {
					token,
					name,
					declaringType: declared?.fullName ?? null,
					kind: "field",
					identitySha256: memberTargetIdentity(name, declared === undefined ? null : {
						table: 2,
						row: owned
					}, decoded, declarationTypeName)
				});
				fields.push({
					token,
					row_offset: rowOffset,
					declaring_type_token: declared?.token ?? null,
					declaring_type: declared?.fullName ?? null,
					name,
					flags,
					signature: decoded,
					constant: constant(row, flags)
				});
			}, issues);
		};
		parseFields = (bytes, layout, ranges, memberLists, { signatureTypeName, displayTypeName, declarationTypeName, selected = null }) => {
			const fields = [];
			const core = new Map();
			const issues = [];
			const constant = createManagedFieldConstantReader(bytes, layout, issues);
			const rowCount = layout.table(4)?.rowCount ?? 0;
			const context = {
				bytes,
				layout,
				signatureTypeName,
				displayTypeName,
				declarationTypeName,
				selected,
				constant,
				fields,
				core,
				issues
			};
			if (selected !== null && canIterateMemberIntervals(layout, 4, memberLists, ranges)) {
				for (let owner = 1; owner <= ranges.length; owner += 1) {
					const declared = ranges[owner - 1];
					if (declared === undefined || !isSelected(selected, declared)) continue;
					const start = declared.fieldStart;
					const end = declared.fieldEnd;
					if (start === null || end === null) continue;
					const lastExclusive = Math.min(end, rowCount + 1);
					for (let row = start; row < lastExclusive; row += 1) decodeFieldRow(context, row, owner, declared);
				}
				return {
					fields,
					core,
					issues
				};
			}
			const ownerRow = readManagedValue(() => memberDeclaringTypeRowLookup(bytes, layout, 4, memberLists), issues);
			for (let row = 1; row <= rowCount; row += 1) {
				const owner = ownerRow === undefined ? undefined : readManagedValue(() => ownerRow(row), issues);
				const declared = owner === undefined ? undefined : ranges[owner - 1];
				if (owner !== undefined && selected !== null && !isSelected(selected, declared)) continue;
				decodeFieldRow(context, row, owner, declared);
			}
			return {
				fields,
				core,
				issues
			};
		};
		TYPE_FORWARDER_FLAG = 2097152;
		parseExportedTypes = (bytes, layout) => {
			const exportedTypes = [];
			const issues = [];
			const table = layout.table(39);
			for (let row = 1; row <= (table?.rowCount ?? 0); row += 1) {
				readManagedValue(() => {
					const cursor = metadataRowCursor(bytes, layout, 39, row);
					const flags = cursor.u32();
					const typeDefId = cursor.u32();
					const name = cursor.readString(layout);
					const namespace = cursor.readString(layout);
					const implementationOffset = cursor.offset;
					const implementationRaw = cursor.readIndex(layout.codedIndexSize("Implementation"));
					const token = metadataToken(39, row);
					const implementation = decodeMetadataCodedIndex(implementationRaw, MANAGED_CODED_INDEXES.Implementation.bits, MANAGED_CODED_INDEXES.Implementation.tables, layout.rowCounts);
					if (implementation.kind !== "valid") issues.push({
						code: "invalid-row",
						scope: `metadata.ExportedType:${token}`,
						offset: implementationOffset,
						detail: implementation.kind === "null" ? "ExportedType implementation coded index 0x0 is null, but the Implementation column must reference a row" : `ExportedType implementation coded index 0x${implementationRaw.toString(16)} is invalid: ${implementation.reason}`
					});
					exportedTypes.push({
						token,
						row_offset: cursor.start,
						namespace,
						name,
						flags,
						forwarder: (flags & TYPE_FORWARDER_FLAG) !== 0,
						type_def_id: typeDefId,
						implementation_token: implementation.kind === "valid" ? implementation.token : null
					});
				}, issues);
			}
			return {
				exportedTypes,
				issues
			};
		};
		parseMemberRefs = (bytes, layout, { typeName, isResolvedTypeSpec, signatureTypeName, displayTypeName, declarationTypeName }) => {
			const refs = [];
			const core = new Map();
			const issues = [];
			const table = layout.table(10);
			for (let row = 1; row <= (table?.rowCount ?? 0); row += 1) {
				readManagedValue(() => {
					const { token, rowOffset, parentRaw, parent, nameIndex, signatureIndex } = readMemberReferenceRowFacts(bytes, layout, row);
					const name = readMetadataString(bytes, layout, nameIndex);
					const sig = readMetadataBlob(bytes, layout, signatureIndex);
					if (parent.kind !== "valid") issues.push({
						code: "invalid-row",
						scope: `metadata.MemberRef:${token}`,
						offset: rowOffset,
						detail: parent.kind === "null" ? "MemberRef parent coded index 0x0 is null, but the Class column must reference a row" : `MemberRef parent coded index 0x${parentRaw.toString(16)} is invalid: ${parent.reason}`
					});
					const parentToken = parent.kind === "valid" ? parent.token : null;
					const parentName = typeName(parent.kind === "valid" ? parent : null);
					const decoded = budgetedSignature(sig, layout, signatureTypeName, displayTypeName, issues, {
						scope: `MemberRef:${token}.signature`,
						artifact: bytes
					});
					refs.push({
						token,
						row_offset: rowOffset,
						parent_token: parentToken,
						parent_name: parentName,
						name,
						signature: decoded
					});
					core.set(token, {
						token,
						name,
						declaringType: parentName,
						kind: decoded.kind,
						genericArity: signatureGenericArity(decoded),
						rowResolved: parent.kind === "valid" && parent.table === 27 && isResolvedTypeSpec(parent) && decoded.parse_status === "decoded" && decoded.resolved_sha256 !== null,
						identitySha256: memberTargetIdentity(name, parent.kind === "valid" ? parent : null, decoded, declarationTypeName)
					});
				}, issues);
			}
			return {
				refs,
				core,
				issues
			};
		};
		decodeMethodRow = (context, row, owner, declared) => {
			const { bytes, layout, pe, signatureTypeName, displayTypeName, declarationTypeName, memberRefKinds, selected, methodOffset, methodLimit, methods, unresolvedDefinitions, core, issues } = context;
			const inPage = row > methodOffset && row - methodOffset <= methodLimit;
			const selectedForEvidence = inPage && isSelected(selected, declared);
			const mayBeSelected = inPage && (selected === null || owner === undefined || owner === 0 || isSelected(selected, declared) || declared?.fullName === null);
			const produced = methods.length;
			readManagedValue(() => {
				const definition = readMethodDefinitionRow(bytes, layout, row);
				const { token, rowOffset, rva, implFlags, flags, signatureIndex, implementation } = definition;
				const name = readDefinitionField(() => readMethodDefinitionName(bytes, layout, definition), issues, "Name", definition.nameOffset, definition.nameIndex);
				if (typeof name !== "string") {
					if (selectedForEvidence) unresolvedDefinitions.push(admitManagedProjection({
						kind: "MethodDef",
						token,
						row_offset: rowOffset,
						declaring_type_token: declared?.token ?? null,
						rva,
						failed_fields: [name]
					}, managedDecodeBudget(layout)));
					return;
				}
				const member = {
					token,
					name,
					declaringType: declared?.fullName ?? null,
					kind: "method"
				};
				core.set(token, member);
				if (!selectedForEvidence) return;
				const sig = readMetadataBlob(bytes, layout, signatureIndex);
				const decoded = budgetedSignature(sig, layout, signatureTypeName, displayTypeName, issues, {
					scope: `MethodDef:${token}.signature`,
					kind: "method",
					artifact: bytes
				});
				core.set(token, {
					...member,
					genericArity: signatureGenericArity(decoded),
					identitySha256: memberTargetIdentity(name, declared === undefined || owner === undefined ? null : {
						table: 2,
						row: owner
					}, decoded, declarationTypeName)
				});
				const read = methodBody(bytes, pe, rva, {
					implementation,
					budget: managedDecodeBudget(layout),
					metadataLayout: layout,
					methodToken: token,
					memberRefKinds
				});
				appendManagedParseIssues(issues, read.issues);
				if (!read.scanned) context.unscannedMethods += 1;
				managedDecodeBudget(layout).reserve(128, rowOffset);
				methods.push({
					tokenInstructions: read.tokenInstructions,
					catchTokens: read.catchTokens,
					method: {
						token,
						row_offset: rowOffset,
						declaring_type_token: declared?.token ?? null,
						declaring_type: declared?.fullName ?? null,
						name,
						rva,
						impl_flags: implFlags,
						flags,
						signature: decoded,
						body: read.body
					}
				});
			}, issues);
			if (mayBeSelected && methods.length === produced) context.unscannedMethods += 1;
		};
		parseSelectedMethodIntervals = (context, ranges, selected, rowCount) => {
			const firstStart = ranges[0]?.methodStart ?? rowCount + 1;
			const unownedEnd = Math.min(firstStart, rowCount + 1);
			if (unownedEnd > 1) {
				const unownedPage = inPageRange(1, unownedEnd, context.methodOffset, context.methodLimit);
				context.unscannedMethods += unownedPage.to - unownedPage.from;
			}
			for (let owner = 1; owner <= ranges.length; owner += 1) {
				const declared = ranges[owner - 1];
				if (declared === undefined) continue;
				const start = declared.methodStart;
				const end = declared.methodEnd;
				if (start === null || end === null) continue;
				const lastExclusive = Math.min(end, rowCount + 1);
				if (!isSelected(selected, declared)) {
					if (declared.fullName === null) {
						const page = inPageRange(start, lastExclusive, context.methodOffset, context.methodLimit);
						context.unscannedMethods += page.to - page.from;
					}
					continue;
				}
				for (let row = start; row < lastExclusive; row += 1) decodeMethodRow(context, row, owner, declared);
			}
		};
		parseMethods = ({ bytes, layout, pe, ranges, signatureTypeName, displayTypeName, declarationTypeName, memberRefKinds, memberLists, selected = null, methodOffset = 0, methodLimit = Number.MAX_SAFE_INTEGER }) => {
			const methods = [];
			const unresolvedDefinitions = [];
			const core = new Map();
			const issues = [];
			const context = {
				bytes,
				layout,
				pe,
				signatureTypeName,
				displayTypeName,
				declarationTypeName,
				memberRefKinds,
				selected,
				methodOffset,
				methodLimit,
				methods,
				unresolvedDefinitions,
				core,
				issues,
				unscannedMethods: 0
			};
			const rowCount = layout.table(6)?.rowCount ?? 0;
			if (selected !== null && canIterateMemberIntervals(layout, 6, memberLists, ranges)) {
				parseSelectedMethodIntervals(context, ranges, selected, rowCount);
				return {
					methods,
					core,
					issues,
					unscannedMethods: context.unscannedMethods,
					unresolvedDefinitions
				};
			}
			const ownerRow = readManagedValue(() => memberDeclaringTypeRowLookup(bytes, layout, 6, memberLists), issues);
			for (let row = 1; row <= rowCount; row += 1) {
				const owner = ownerRow === undefined ? undefined : readManagedValue(() => ownerRow(row), issues);
				const declared = owner === undefined ? undefined : ranges[owner - 1];
				if (owner !== undefined && selected !== null && !isSelected(selected, declared)) {
					const inPage = row > methodOffset && row - methodOffset <= methodLimit;
					if (inPage && (owner === 0 || declared?.fullName === null)) context.unscannedMethods += 1;
					continue;
				}
				decodeMethodRow(context, row, owner, declared);
			}
			return {
				methods,
				core,
				issues,
				unscannedMethods: context.unscannedMethods,
				unresolvedDefinitions
			};
		};
		readReferencedMemberCores = (bytes, layout, ranges, memberLists, references) => {
			const core = new Map();
			const issues = [];
			const ownerRows = new Map();
			const ownerOf = (table, row) => {
				if (!ownerRows.has(table)) ownerRows.set(table, canIterateMemberIntervals(layout, table, memberLists, ranges) ? (targetRow) => declaringTypeRowFromIntervals(ranges, table, targetRow) : readManagedValue(() => memberDeclaringTypeRowLookup(bytes, layout, table, memberLists), issues));
				return ownerRows.get(table)?.(row) ?? 0;
			};
			for (const { table, row, token } of references) {
				if (table !== 4 && table !== 6) continue;
				if (core.has(token)) continue;
				if (row < 1 || row > (layout.table(table)?.rowCount ?? 0)) continue;
				readManagedValue(() => {
					const declared = ranges[ownerOf(table, row) - 1];
					const name = table === 4 ? readFieldDefinitionName(bytes, layout, readFieldDefinitionRow(bytes, layout, row)) : readMethodDefinitionName(bytes, layout, readMethodDefinitionRow(bytes, layout, row));
					core.set(token, {
						token,
						name,
						declaringType: declared?.fullName ?? null,
						kind: table === 4 ? "field" : "method"
					});
				}, issues);
			}
			return {
				core,
				issues
			};
		};
		NAMEABLE_KINDS = new Map([["method", new Set(["method", "unknown"])], ["field", new Set(["field"])]]);
		targetKind = (table) => table === 6 ? "method-def" : table === 10 ? "member-ref" : table === 43 ? "method-spec" : "unknown";
		namedTarget = (members, operandKind, operand) => {
			const member = members.get(operand);
			return member !== undefined && NAMEABLE_KINDS.get(operandKind)?.has(member.kind) === true ? member : undefined;
		};
		edges = (methods, members, budget) => {
			const callEdges = [];
			const fieldAccesses = [];
			for (const { method, tokenInstructions } of methods) {
				const derives = tokenInstructions.some((instruction) => isManagedMemberReferenceInstruction({
					opcode: instruction.opcode,
					operand_kind: instruction.operandKind,
					operand: instruction.operand
				}));
				if (derives) budget.admitTransient(callerNameBytes(method), null);
				const caller = derives ? callerName(method) : method.name;
				for (const instruction of tokenInstructions) {
					const anchor = {
						opcode: instruction.opcode,
						operand_kind: instruction.operandKind,
						operand: instruction.operand
					};
					if (!isManagedMemberReferenceInstruction(anchor)) continue;
					const { operand } = anchor;
					const target = namedTarget(members, anchor.operand_kind, operand);
					const targetRowResolved = target !== undefined && (target.identitySha256 != null || target.rowResolved === true);
					if (anchor.operand_kind === "method") {
						callEdges.push(admitManagedProjection({
							caller_token: method.token,
							il_offset: instruction.offset,
							target_identity_sha256: target?.identitySha256 ?? null,
							target_row_resolved: targetRowResolved,
							caller,
							opcode: anchor.opcode,
							target_token: operand,
							target_kind: targetKind(instruction.reference.table),
							target_name: target?.name ?? null,
							target_declaring_type: target?.declaringType ?? null
						}, budget));
					}
					if (anchor.operand_kind === "field") {
						fieldAccesses.push(admitManagedProjection({
							method_token: method.token,
							il_offset: instruction.offset,
							target_identity_sha256: target?.identitySha256 ?? null,
							target_row_resolved: targetRowResolved,
							method: caller,
							opcode: anchor.opcode,
							field_token: operand,
							field_name: target?.name ?? null,
							field_declaring_type: target?.declaringType ?? null
						}, budget));
					}
				}
				if (derives) budget.releaseTransient();
			}
			return {
				callEdges,
				fieldAccesses
			};
		};
		callerName = (method) => method.declaring_type === null ? method.name : `${method.declaring_type}.${method.name}`;
		callerNameBytes = (method) => method.declaring_type === null ? jsonStringByteLength(method.name) : jsonStringByteLength(method.declaring_type) + jsonStringByteLength(method.name) - 1;
		budgetedSignature = (bytes, layout, signatureTypeName, displayTypeName, issues, owner) => {
			const budget = managedDecodeBudget(layout);
			budget.admitTransient(bytes.length * 256, metadataBlobOffset(layout));
			try {
				return admitManagedProjection(metadataSignature(bytes, {
					rawSha256: budget.digest(bytes, "sha256"),
					typeName: signatureTypeName,
					displayTypeName: (operand, copies) => {
						const name = displayTypeName(operand, copies);
						if (name !== null) budget.admitTransient((name.length * 6 + 2) * copies, metadataBlobOffset(layout));
						return name;
					},
					layout,
					issues,
					scope: owner.scope,
					blobOffset: bytes.byteOffset - owner.artifact.byteOffset,
					...owner.kind === undefined ? {} : { expectedKind: owner.kind }
				}), budget);
			} finally {
				budget.releaseTransient();
			}
		};
	})))();
}

// dist/dotnet/ManagedTypeNames.js
var typeNameLookup;
function init_ManagedTypeNames() {
	return (init_ManagedTypeNames = __esmMin((() => {
		init_managedMemberInspectorCore();
		init_managedMetadataLayout();
		init_managedMetadataHeaps();
		init_managedReaderFailure();
		typeNameLookup = (bytes, layout, ranges, issues, references, signatureTypeName) => {
			const unknown = {
				name: null,
				resolvedSpec: false
			};
			const names = new Map();
			const definitionName = (table, row) => {
				if (table === 2) {
					metadataRowOffset(layout, 2, row);
					return ranges[row - 1]?.fullName ?? null;
				}
				const reference = references(row);
				return reference === null ? null : fullName(reference.namespace, reference.name);
			};
			const specName = (row) => {
				const cursor = metadataRowCursor(bytes, layout, 27, row);
				const spec = readMetadataBlob(bytes, layout, cursor.readIndex(layout.blobIndexSize));
				const owner = {
					form: "type",
					scope: `metadata.TypeSpec:${metadataToken(27, row)}`,
					offset: cursor.start
				};
				const { nominalGenericType, resolvedSha256 } = specSignatureFacts(layout, spec, owner, signatureTypeName);
				return {
					name: nominalGenericType === null ? null : definitionName(nominalGenericType.table, nominalGenericType.row),
					resolvedSpec: resolvedSha256 !== null
				};
			};
			const read = (reference) => {
				if (reference === null) return unknown;
				const { token, table, row } = reference;
				if (names.has(token)) return names.get(token) ?? unknown;
				const name = readManagedValue(() => table === 27 ? specName(row) : table === 1 || table === 2 ? {
					name: definitionName(table, row),
					resolvedSpec: false
				} : unknown, issues) ?? unknown;
				names.set(token, name);
				return name;
			};
			return {
				name: (reference) => read(reference).name,
				isResolvedTypeSpec: (reference) => read(reference).resolvedSpec
			};
		};
	})))();
}

export { edges, init_ManagedFieldDefinitionRows, init_ManagedMemberRows, init_ManagedTypeNames, parseExportedTypes, parseFields, parseMemberRefs, parseMethods, readFieldDefinitionName, readFieldDefinitionRow, readReferencedMemberCores, typeNameLookup };