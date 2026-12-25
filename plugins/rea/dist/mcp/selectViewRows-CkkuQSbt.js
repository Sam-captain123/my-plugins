import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { _ as init_analysisErrorCore, o as AnalysisInputError } from "./analysisErrorCore-b9O9_YS5.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { H as absoluteLocalPathStringSchema, Q as NON_BLANK_PATTERN, Tt as init_coverage, U as init_localPath, Z as NON_BLANK_MESSAGE, _ as freezeJsonSnapshot, tt as init_stringPatterns, wt as coverageStatusSchema, x as init_immutableJson } from "./jsonValue-CgKR-vlZ.js";
import { B as init_digests, C as InvalidResidualUnknownGraphError, D as compositeKey, E as compareUnicodeCodePoints, H as prefixedDigestSchema, O as init_unicodeCodePointOrder, T as init_residualUnknownGraphError, _ as init_evidenceErrors, a as init_jsonSerialization, i as equalJsonText, p as EvidenceIntegrityError, z as digestSchema } from "./jsonSerialization-6957i1gK.js";
import { a as sameOrderedStrings, c as uniqueSortedBy, i as init_canonicalOrdering, o as sortByStringKey, s as uniqueSorted } from "./canonicalOrdering-DX_Y2CD_.js";
import { Ct as evidenceFormatSchema, F as withEvidenceSubjectDeclaration, P as init_evidenceSubject, S as init_evidence, St as admitEvidenceBundleFormat, T as providerSchema, Tt as isUnsupportedEvidenceFormat, b as immutableEvidence, o as detachedEvidenceSchema, p as evidenceSchema, r as authenticateParsedEvidence, u as evidenceFileTarget, w as parseEvidence, wt as init_evidenceFormat, x as indexEvidenceById, xt as RECREATE_EVIDENCE_GUIDANCE } from "./evidence-bhL2B3g7.js";
import { a as digestCanonicalValue, c as serializeCanonicalValue, i as canonicalJsonSerializer, o as init_canonicalDigest } from "./hexLiteral-DPXOXoqi.js";
import { n as firstValidationIssue, r as init_validationFailure, t as describeValidationFailure } from "./validationFailure-BxqbXvKj.js";
import { n as init_addToMapSet, t as addToMapSet } from "./addToMapSet-DJw6D8mh.js";
import { r as init_appendToMapList, t as appendToMapList } from "./appendToMapList-C1fxnYcs.js";
import { n as init_nativeAddress, o as nativeAddressSchema } from "./nativeAddress-cYYRi5QA.js";
import { z } from "zod";

// dist/domain/evidenceInputContract.js
var declarations, referenceAlternatives, borrowedDeclarations, isDeclaredEvidenceInput, isDeclaredEvidenceRecord, declareEvidenceInput, isEvidenceReferenceAlternative, declareEvidenceReferenceAlternative, declareBorrowedEvidenceInput, contracts, identity, getEvidenceInputContract, compile, replaceWrappedSchema, objectContract, arrayContract, unionContract;
function init_evidenceInputContract() {
	return (init_evidenceInputContract = __esmMin((() => {
		init_result();
		declarations = z.registry();
		referenceAlternatives = z.registry();
		borrowedDeclarations = new WeakMap();
		isDeclaredEvidenceInput = (schema) => declarations.get(schema) !== undefined;
		isDeclaredEvidenceRecord = (schema) => {
			const declaration = declarations.get(schema);
			if (declaration?.kind === "evidence") return true;
			if (declaration?.kind !== "borrowed") return false;
			const owner = borrowedDeclarations.get(declaration.owner);
			return owner !== undefined && declarations.get(owner)?.kind === "evidence";
		};
		declareEvidenceInput = (schema) => {
			declarations.add(schema, { kind: "evidence" });
			return schema;
		};
		isEvidenceReferenceAlternative = (schema) => referenceAlternatives.get(schema) !== undefined;
		declareEvidenceReferenceAlternative = (schema) => {
			referenceAlternatives.add(schema, { retained: true });
			return schema;
		};
		declareBorrowedEvidenceInput = (schema, declaration) => {
			const owner = {};
			borrowedDeclarations.set(owner, declaration);
			declarations.add(schema, {
				kind: "borrowed",
				owner
			});
			return schema;
		};
		contracts = new WeakMap();
		identity = (schema, hasEvidenceReferenceAlternative = false) => ({
			frameSchema: schema,
			hasEvidence: false,
			hasEvidenceReferenceAlternative,
			selectsParsedBranch: false,
			resolve: (input) => ok(input)
		});
		getEvidenceInputContract = (schema) => {
			const existing = contracts.get(schema);
			if (existing !== undefined) return existing;
			const result = compile(schema);
			contracts.set(schema, result);
			return result;
		};
		compile = (schema) => {
			if (isEvidenceReferenceAlternative(schema)) return identity(schema, true);
			const declared = declarations.get(schema);
			if (declared?.kind === "evidence") return {
				frameSchema: z.unknown().nonoptional(),
				hasEvidence: true,
				hasEvidenceReferenceAlternative: true,
				selectsParsedBranch: false,
				resolve: (input, visit, path = []) => visit(input, path)
			};
			if (declared?.kind === "borrowed") {
				const declaration = borrowedDeclarations.get(declared.owner);
				if (declaration === undefined) throw new TypeError("Borrowed Evidence schema has no owning declaration");
				const source = getEvidenceInputContract(declaration);
				if (source.selectsParsedBranch) throw new TypeError("Borrowed Evidence declarations cannot select union branches by parsing");
				return {
					...source,
					frameSchema: schema
				};
			}
			if (schema instanceof z.ZodObject) return objectContract(schema);
			if (schema instanceof z.ZodArray) return arrayContract(schema);
			if (schema instanceof z.ZodUnion) return unionContract(schema);
			if (schema instanceof z.ZodOptional || schema instanceof z.ZodExactOptional || schema instanceof z.ZodNullable || schema instanceof z.ZodDefault || schema instanceof z.ZodPrefault || schema instanceof z.ZodNonOptional || schema instanceof z.ZodReadonly) {
				const child = getEvidenceInputContract(schema.unwrap());
				if (!child.hasEvidence) return identity(schema, child.hasEvidenceReferenceAlternative);
				return {
					hasEvidence: true,
					hasEvidenceReferenceAlternative: child.hasEvidenceReferenceAlternative,
					selectsParsedBranch: child.selectsParsedBranch,
					frameSchema: replaceWrappedSchema(schema, child.frameSchema),
					resolve: (input, visit, path = []) => input === undefined || input === null && schema instanceof z.ZodNullable ? ok(input) : child.resolve(input, visit, path)
				};
			}
			return identity(schema);
		};
		replaceWrappedSchema = (schema, innerType) => {
			const definition = {
				...schema.def,
				innerType
			};
			return z.clone(schema, definition, { parent: true });
		};
		objectContract = (schema) => {
			const children = Object.entries(schema.shape).map(([key, child]) => [key, getEvidenceInputContract(child)]);
			const selected = children.filter(([, child]) => child.hasEvidence);
			const hasEvidenceReferenceAlternative = children.some(([, child]) => child.hasEvidenceReferenceAlternative);
			if (selected.length === 0) return identity(schema, hasEvidenceReferenceAlternative);
			return {
				hasEvidence: true,
				hasEvidenceReferenceAlternative,
				selectsParsedBranch: selected.some(([, child]) => child.selectsParsedBranch),
				frameSchema: schema.clone({
					...schema.def,
					shape: Object.fromEntries(children.map(([key, child]) => [key, child.frameSchema]))
				}, { parent: true }),
				resolve: (input, visit, path = []) => {
					if (typeof input !== "object" || input === null || Array.isArray(input)) return ok(input);
					let result = input;
					for (const [key, child] of selected) {
						if (!Object.hasOwn(result, key)) continue;
						const value = child.resolve(result[key], visit, [...path, key]);
						if (!value.ok) return value;
						if (value.value !== result[key]) result = {
							...result,
							[key]: value.value
						};
					}
					return ok(result);
				}
			};
		};
		arrayContract = (schema) => {
			const child = getEvidenceInputContract(schema.element);
			if (!child.hasEvidence) return identity(schema, child.hasEvidenceReferenceAlternative);
			return {
				hasEvidence: true,
				hasEvidenceReferenceAlternative: child.hasEvidenceReferenceAlternative,
				selectsParsedBranch: child.selectsParsedBranch,
				frameSchema: schema.clone({
					...schema.def,
					element: child.frameSchema
				}, { parent: true }),
				resolve: (input, visit, path = []) => {
					if (!Array.isArray(input)) return ok(input);
					let result = input;
					for (const [index, item] of input.entries()) {
						const value = child.resolve(item, visit, [...path, index]);
						if (!value.ok) return value;
						if (value.value !== item) {
							if (result === input) result = input.slice();
							result[index] = value.value;
						}
					}
					return ok(result);
				}
			};
		};
		unionContract = (schema) => {
			const options = schema.options.map((option) => getEvidenceInputContract(option));
			const hasEvidenceReferenceAlternative = options.some((option) => option.hasEvidenceReferenceAlternative);
			if (!options.some((option) => option.hasEvidence)) return identity(schema, hasEvidenceReferenceAlternative);
			const branches = new WeakMap();
			const frame = z.union(options.map((option) => option.frameSchema.transform((value) => {
				if (typeof value === "object" && value !== null) branches.set(value, option);
				return value;
			})));
			return {
				hasEvidence: true,
				hasEvidenceReferenceAlternative,
				selectsParsedBranch: true,
				frameSchema: frame.clone({
					...frame.def,
					...schema.def.error === undefined ? {} : { error: schema.def.error },
					...schema.def.checks === undefined ? {} : { checks: schema.def.checks }
				}),
				resolve: (input, visit, path = []) => {
					const selected = typeof input === "object" && input !== null ? branches.get(input) : undefined;
					return selected?.resolve(input, visit, path) ?? ok(input);
				}
			};
		};
	})))();
}

// dist/domain/evidenceValidation.js
var safeParseEvidence, safeParseImmutableEvidence, recognizeEvidence, unsupportedEvidenceFormatError, readEvidence, readImmutableEvidence, authenticateEvidence, readEvidencePayload, readEvidenceResult, validationIssueOptions, integrityFailure;
function init_evidenceValidation() {
	return (init_evidenceValidation = __esmMin((() => {
		init_evidence();
		init_evidenceErrors();
		init_evidenceFormat();
		init_validationFailure();
		init_result();
		safeParseEvidence = (input) => authenticateEvidence(input, parseEvidence);
		safeParseImmutableEvidence = (input) => authenticateEvidence(input, immutableEvidence);
		recognizeEvidence = (input) => typeof input === "object" && input !== null && "evidence_id" in input ? readEvidence(input) : ok(undefined);
		unsupportedEvidenceFormatError = (cause, side) => new EvidenceIntegrityError(cause.message, {
			cause,
			userMessage: cause.message,
			...side === undefined ? {} : { side }
		});
		readEvidence = (input, location) => {
			const parsed = safeParseEvidence(input);
			return parsed.ok ? parsed : err(integrityFailure(parsed.error, {
				...location,
				within: []
			}));
		};
		readImmutableEvidence = (input) => {
			const parsed = safeParseImmutableEvidence(input);
			return parsed.ok ? parsed : err(integrityFailure(parsed.error, { within: [] }));
		};
		authenticateEvidence = (input, parse) => {
			try {
				return ok(parse(input));
			} catch (cause) {
				if (cause instanceof z.ZodError || isUnsupportedEvidenceFormat(cause)) return err(cause);
				throw cause;
			}
		};
		readEvidencePayload = (schema, input, location) => {
			const parsed = schema.safeParse(input);
			return parsed.success ? ok(parsed.data) : err(integrityFailure(parsed.error, location));
		};
		readEvidenceResult = (schema, evidence) => readEvidencePayload(schema, evidence.normalized_result, { within: ["normalized_result"] });
		validationIssueOptions = (cause, within) => {
			const issue = firstValidationIssue(cause);
			if (issue === undefined) return {};
			return {
				...within === undefined ? {} : { issuePath: [...within, ...issue.path] },
				...issue.constraint === undefined ? {} : { constraint: issue.constraint },
				remainingIssueCount: issue.remainingIssueCount
			};
		};
		integrityFailure = (cause, location) => {
			if (isUnsupportedEvidenceFormat(cause)) return unsupportedEvidenceFormatError(cause, location?.side);
			const message = `Evidence validation failed ${describeValidationFailure(cause)}`;
			return new EvidenceIntegrityError(message, {
				cause,
				userMessage: message,
				...location?.side === undefined ? {} : { side: location.side },
				...validationIssueOptions(cause, location?.within)
			});
		};
	})))();
}

// dist/domain/comparisonStatus.js
var comparisonStatusSchema$1, comparisonStatusForRows;
function init_comparisonStatus() {
	return (init_comparisonStatus = __esmMin((() => {
		comparisonStatusSchema$1 = z.enum([
			"unchanged",
			"changed",
			"unknown"
		]);
		comparisonStatusForRows = (rows) => {
			if (rows.some(({ status }) => status === "changed")) return "changed";
			return rows.some(({ status }) => status === "unknown") ? "unknown" : "unchanged";
		};
	})))();
}

// dist/domain/functionComparisonResults.js
var dimensionResult, unresolvedDimension, overallStatus, summarize, digest;
function init_functionComparisonResults() {
	return (init_functionComparisonResults = __esmMin((() => {
		init_canonicalDigest();
		init_comparisonStatus();
		dimensionResult = (input) => {
			const context = {
				dimension: input.dimension,
				left_digest: digest(input.left),
				right_digest: digest(input.right),
				left_count: input.leftCount,
				right_count: input.rightCount,
				text_delta: input.textDelta,
				evidence_links: [...input.links],
				limitations: [...input.limitations]
			};
			const status = input.status === "unchanged" ? "unchanged" : "changed";
			return status === "changed" && input.providersDiffer ? {
				...context,
				status,
				conclusion_kind: "contradiction"
			} : {
				...context,
				status,
				conclusion_kind: "derived_relationship"
			};
		};
		unresolvedDimension = (input) => ({
			dimension: input.dimension,
			status: "unknown",
			left_digest: null,
			right_digest: null,
			left_count: input.leftCount,
			right_count: input.rightCount,
			text_delta: null,
			conclusion_kind: "unresolved_branch",
			evidence_links: [...input.links],
			limitations: [...input.limitations]
		});
		overallStatus = (dimensions, match) => {
			if (match === "mismatched") return "changed";
			if (match === "ambiguous") return "unknown";
			return comparisonStatusForRows(dimensions);
		};
		summarize = (dimensions) => ({
			unchanged: dimensions.filter(({ status }) => status === "unchanged").length,
			changed: dimensions.filter(({ status }) => status === "changed").length,
			unknown: dimensions.filter(({ status }) => status === "unknown").length
		});
		digest = (value) => digestCanonicalValue(value, "Function comparison");
	})))();
}

// dist/domain/comparisonSemantics.js
var absenceClaimable, canonicalJson, sameJsonValue;
function init_comparisonSemantics() {
	return (init_comparisonSemantics = __esmMin((() => {
		init_canonicalDigest();
		absenceClaimable = (coverage) => coverage.status === "complete" && coverage.truncated !== true && (coverage.omitted_count === undefined || coverage.omitted_count === 0);
		canonicalJson = (value, context = "Comparison") => {
			const encoded = serializeCanonicalValue(value);
			if (encoded === undefined) throw new TypeError(`${context} could not canonicalize data`);
			return encoded;
		};
		sameJsonValue = (left, right) => {
			const encoded = serializeCanonicalValue(left);
			return encoded !== undefined && encoded === serializeCanonicalValue(right);
		};
	})))();
}

// dist/domain/evidenceReference.js
var retainedEvidenceReferenceSchema, evidenceFileReferenceSchema, evidenceInputSchema, advertisedAs, borrowEvidenceInput, borrowEvidenceArray, evidenceSourceInputSchema;
function init_evidenceReference() {
	return (init_evidenceReference = __esmMin((() => {
		init_digests();
		init_localPath();
		init_evidenceInputContract();
		init_evidence();
		retainedEvidenceReferenceSchema = z.strictObject({
			kind: z.literal("retained-evidence"),
			evidence_id: prefixedDigestSchema("ev")
		});
		evidenceFileReferenceSchema = z.strictObject({
			kind: z.literal("evidence-file"),
			path: absoluteLocalPathStringSchema.describe("Absolute local path of one completed Evidence JSON file, or of an Evidence bundle written by --evidence_output or export_evidence_bundle. REA reads and authenticates it, then uses it like retained Evidence, so large records are not charged as inline input."),
			evidence_id: prefixedDigestSchema("ev").exactOptional().describe("The record to select when the file is an Evidence bundle, such as a summary's normalized_result.parent_evidence_id. A bundle holding exactly one record needs no selection.")
		});
		evidenceInputSchema = declareEvidenceInput(z.union([evidenceSchema, retainedEvidenceReferenceSchema]));
		advertisedAs = (schema, declaration) => {
			const base = schema._zod.constr;
			const Borrowed = z.core.$constructor(`BorrowedEvidence${schema._zod.def.type}`, (instance, definition) => {
				base.init(instance, definition);
				instance._zod.processJSONSchema = (context, json, params) => declaration._zod.processJSONSchema(context, json, params);
			});
			return new Borrowed(schema._zod.def);
		};
		borrowEvidenceInput = () => declareBorrowedEvidenceInput(advertisedAs(z.unknown().nonoptional(), evidenceInputSchema), evidenceInputSchema);
		borrowEvidenceArray = () => {
			const declaration = z.array(evidenceInputSchema);
			return declareBorrowedEvidenceInput(advertisedAs(z.custom(Array.isArray), declaration), declaration);
		};
		evidenceSourceInputSchema = declareEvidenceReferenceAlternative(z.union([...evidenceInputSchema.options, evidenceFileReferenceSchema]));
	})))();
}

// dist/domain/functionComparisonSchemas.js
var comparisonStatusSchema, functionComparisonDimensionNameSchema, evidenceIdSchema$1, functionComparisonInputSchema, textDeltaSchema, functionDimensionContextShape, functionDimensionSchema, functionMatchSchema, functionComparisonResultSchema;
function init_functionComparisonSchemas() {
	return (init_functionComparisonSchemas = __esmMin((() => {
		init_functionComparisonResults();
		init_comparisonSemantics();
		init_coverage();
		init_evidenceReference();
		init_digests();
		init_nativeAddress();
		comparisonStatusSchema = z.enum([
			"unchanged",
			"changed",
			"unknown"
		]);
		functionComparisonDimensionNameSchema = z.enum([
			"identity",
			"pseudocode",
			"assembly",
			"comments",
			"calls",
			"references",
			"strings_names",
			"cfg"
		]);
		evidenceIdSchema$1 = prefixedDigestSchema("ev");
		functionComparisonInputSchema = z.strictObject({
			left: evidenceInputSchema,
			right: evidenceInputSchema
		});
		textDeltaSchema = z.object({
			added_lines: z.int().min(0),
			removed_lines: z.int().min(0),
			hunks: z.int().min(0)
		});
		functionDimensionContextShape = {
			dimension: functionComparisonDimensionNameSchema,
			left_count: z.int().min(0).nullable(),
			right_count: z.int().min(0).nullable(),
			evidence_links: z.array(evidenceIdSchema$1).min(2),
			limitations: z.array(z.string()),
			discovery_status: coverageStatusSchema.describe("Static call discovery coverage for the compared observations; omission means unreported.").exactOptional()
		};
		functionDimensionSchema = z.discriminatedUnion("status", [
			z.object({
				...functionDimensionContextShape,
				status: z.literal("unchanged"),
				left_digest: digestSchema,
				right_digest: digestSchema,
				text_delta: textDeltaSchema.nullable(),
				conclusion_kind: z.literal("derived_relationship")
			}),
			z.object({
				...functionDimensionContextShape,
				status: z.literal("changed"),
				left_digest: digestSchema,
				right_digest: digestSchema,
				text_delta: textDeltaSchema.nullable(),
				conclusion_kind: z.enum(["derived_relationship", "contradiction"])
			}),
			z.object({
				...functionDimensionContextShape,
				status: z.literal("unknown"),
				left_digest: z.null(),
				right_digest: z.null(),
				text_delta: z.null(),
				conclusion_kind: z.literal("unresolved_branch")
			})
		]);
		functionMatchSchema = z.discriminatedUnion("method", [
			z.object({
				status: z.literal("matched"),
				method: z.literal("symbol"),
				left_name: z.string(),
				right_name: z.string()
			}),
			z.object({
				status: z.literal("matched"),
				method: z.literal("same-entry"),
				entry_address: nativeAddressSchema,
				left_name: z.string(),
				right_name: z.string()
			}),
			z.object({
				status: z.literal("matched"),
				method: z.literal("same-evidence"),
				left_name: z.string(),
				right_name: z.string()
			}),
			z.object({
				status: z.enum(["mismatched", "ambiguous"]),
				method: z.literal("explicit"),
				left_name: z.string(),
				right_name: z.string()
			})
		]);
		functionComparisonResultSchema = z.object({
			status: comparisonStatusSchema,
			function_match: functionMatchSchema,
			left_subject_sha256: digestSchema,
			right_subject_sha256: digestSchema,
			summary: z.object({
				unchanged: z.int().min(0),
				changed: z.int().min(0),
				unknown: z.int().min(0)
			}),
			dimensions: z.array(functionDimensionSchema).length(functionComparisonDimensionNameSchema.options.length),
			changes: z.array(functionDimensionSchema),
			limitations: z.array(z.string())
		}).superRefine((result, context) => {
			const dimensions = new Map();
			for (const [index, dimension] of result.dimensions.entries()) {
				if (dimensions.has(dimension.dimension)) context.addIssue({
					code: "custom",
					path: [
						"dimensions",
						index,
						"dimension"
					],
					message: "Function comparison dimensions must occur exactly once.",
					params: { constraint: "dimensions-unique" }
				});
				dimensions.set(dimension.dimension, dimension);
			}
			const expectedSummary = summarize(result.dimensions);
			for (const status of comparisonStatusSchema.options) if (result.summary[status] !== expectedSummary[status]) context.addIssue({
				code: "custom",
				path: ["summary", status],
				message: "Function comparison summary must count its dimensions.",
				params: { constraint: "summary-counts-dimensions" }
			});
			const changes = new Set();
			for (const [index, change] of result.changes.entries()) {
				const dimension = dimensions.get(change.dimension);
				if (changes.has(change.dimension) || dimension === undefined || change.status === "unchanged" || canonicalJson(change) !== canonicalJson(dimension)) context.addIssue({
					code: "custom",
					path: ["changes", index],
					message: "Function comparison changes must cite each changed or unknown dimension exactly as recorded.",
					params: { constraint: "changes-cite-dimensions" }
				});
				changes.add(change.dimension);
			}
			if (result.dimensions.some(({ dimension, status }) => status !== "unchanged" && !changes.has(dimension))) context.addIssue({
				code: "custom",
				path: ["changes"],
				message: "Function comparison changes must include every changed or unknown dimension.",
				params: { constraint: "changes-cover-dimensions" }
			});
			if (result.status !== overallStatus(result.dimensions, result.function_match.status)) context.addIssue({
				code: "custom",
				path: ["status"],
				message: "Function comparison status contradicts its dimensions or function match.",
				params: { constraint: "status-matches-dimensions" }
			});
		});
	})))();
}

// dist/domain/residualUnknown.js
var evidenceIdSchema, unknownIdSchema, text, environmentRequirementSchema, stableUnknownId, probeSchema, comparisonConclusionScopeSchema, relationshipSchema, resolutionSchema, residualUnknownObjectSchema, refineRevision, residualUnknownSchema, generatedRevisionSchema, recordUnknownInputSchema, updateUnknownInputSchema, createResidualUnknown, updateResidualUnknown, createRevision, projectRevisionDetails, computeRevisionDigest, sortedRelationships;
function init_residualUnknown() {
	return (init_residualUnknown = __esmMin((() => {
		init_canonicalOrdering();
		init_stringPatterns();
		init_canonicalDigest();
		init_unicodeCodePointOrder();
		init_digests();
		init_functionComparisonSchemas();
		evidenceIdSchema = prefixedDigestSchema("ev");
		unknownIdSchema = prefixedDigestSchema("unk");
		text = z.string().regex(NON_BLANK_PATTERN, NON_BLANK_MESSAGE).trim();
		environmentRequirementSchema = z.strictObject({
			id: z.string().min(1).nullable(),
			platform: z.string().min(1).nullable(),
			architecture: z.string().min(1).nullable(),
			isolation: z.enum([
				"none",
				"process",
				"container",
				"virtual-machine"
			]).nullable()
		});
		stableUnknownId = (question, domain, scopeDigest, comparisonConclusionScope) => `unk_${digestCanonicalValue({
			domain: domain.trim(),
			question: question.replace(/\s+/gu, " ").trim(),
			scope_digest: scopeDigest,
			...comparisonConclusionScope === undefined ? {} : { comparison_conclusion_scope: comparisonConclusionScope }
		}, "Unknown identity")}`;
		probeSchema = z.strictObject({
			operation: z.string().min(1),
			rationale: text
		});
		comparisonConclusionScopeSchema = z.object({
			comparison_evidence_id: evidenceIdSchema,
			dimensions: z.array(z.union([z.literal("overall"), functionComparisonDimensionNameSchema])).min(1)
		}).strict().superRefine(({ dimensions }, context) => {
			if (!sameOrderedStrings(dimensions, uniqueSorted(dimensions))) context.addIssue({
				code: "custom",
				message: "Comparison dimensions must be sorted and unique"
			});
		});
		relationshipSchema = z.strictObject({
			type: z.enum([
				"depends-on",
				"related-to",
				"contradicts"
			]),
			unknown_id: unknownIdSchema
		});
		resolutionSchema = z.discriminatedUnion("disposition", [z.strictObject({
			disposition: z.literal("verified"),
			rationale: text,
			evidence_ids: z.array(evidenceIdSchema).min(1)
		}), z.strictObject({
			disposition: z.enum(["withdrawn", "out-of-scope"]),
			rationale: text,
			evidence_ids: z.array(evidenceIdSchema)
		})]);
		residualUnknownObjectSchema = z.strictObject({
			unknown_id: unknownIdSchema,
			revision: z.int().min(1),
			previous_revision_digest: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			revision_digest: z.string().regex(/^[a-f0-9]{64}$/u),
			scope_digest: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			question: text,
			status: z.enum([
				"open",
				"investigating",
				"blocked",
				"contradicted",
				"resolved"
			]),
			severity: z.enum([
				"low",
				"medium",
				"high",
				"critical"
			]),
			domain: text,
			comparison_conclusion_scope: comparisonConclusionScopeSchema.exactOptional(),
			supporting_evidence_ids: z.array(evidenceIdSchema),
			contradicting_evidence_ids: z.array(evidenceIdSchema),
			required_authority: z.enum([
				"shipped-artifact",
				"controlled-replay",
				"historical-reference",
				"external-service",
				"analyst-inference"
			]).nullable(),
			required_confidence: z.enum([
				"observed",
				"derived",
				"inferred"
			]),
			required_environment: environmentRequirementSchema.nullable(),
			recommended_probes: z.array(probeSchema),
			relationships: z.array(relationshipSchema),
			resolution: resolutionSchema.nullable(),
			mutation_evidence_ids: z.array(evidenceIdSchema).min(1)
		});
		refineRevision = (value, context) => {
			const fieldIssue = (field, message) => {
				context.addIssue({
					code: "custom",
					message,
					path: [field]
				});
			};
			if (value.unknown_id !== stableUnknownId(value.question, value.domain, value.scope_digest, value.comparison_conclusion_scope)) fieldIssue("unknown_id", "Residual unknown ID does not match its immutable identity");
			if (value.revision === 1 !== (value.previous_revision_digest === null)) fieldIssue("previous_revision_digest", "Only the first revision has no predecessor");
			if (value.status === "resolved" !== (value.resolution !== null)) fieldIssue("resolution", "Only resolved unknowns carry a resolution");
			if (value.status === "contradicted" && value.contradicting_evidence_ids.length === 0) fieldIssue("contradicting_evidence_ids", "Contradicted status requires contradicting evidence");
			if (value.relationships.some((relationship) => relationship.unknown_id === value.unknown_id)) fieldIssue("relationships", "An unknown cannot relate to itself");
			for (const ids of [
				value.supporting_evidence_ids,
				value.contradicting_evidence_ids,
				value.mutation_evidence_ids
			]) if (new Set(ids).size !== ids.length) context.addIssue({
				code: "custom",
				message: "Evidence IDs must be unique"
			});
			if (value.comparison_conclusion_scope !== undefined && ![...value.supporting_evidence_ids, ...value.contradicting_evidence_ids].includes(value.comparison_conclusion_scope.comparison_evidence_id)) fieldIssue("comparison_conclusion_scope", "Scoped comparison Evidence must support or contradict the unknown");
			if (value.comparison_conclusion_scope !== undefined && value.domain !== "function-comparison") fieldIssue("comparison_conclusion_scope", "Comparison conclusion scope requires function-comparison domain");
			const contradictingEvidence = new Set(value.contradicting_evidence_ids);
			if (value.supporting_evidence_ids.some((id) => contradictingEvidence.has(id))) context.addIssue({
				code: "custom",
				message: "Evidence cannot simultaneously support and contradict"
			});
			const relationships = value.relationships.map((relationship) => `${relationship.type}:${relationship.unknown_id}`);
			if (new Set(relationships).size !== relationships.length) fieldIssue("relationships", "Relationships must be unique");
		};
		residualUnknownSchema = residualUnknownObjectSchema.superRefine((value, context) => {
			if (computeRevisionDigest(value) !== value.revision_digest) context.addIssue({
				code: "custom",
				message: "Residual unknown revision digest does not match",
				path: ["revision_digest"]
			});
			refineRevision(value, context);
		});
		generatedRevisionSchema = residualUnknownObjectSchema.omit({ revision_digest: true }).superRefine(refineRevision);
		recordUnknownInputSchema = residualUnknownObjectSchema.omit({
			unknown_id: true,
			revision: true,
			previous_revision_digest: true,
			revision_digest: true,
			scope_digest: true,
			status: true,
			supporting_evidence_ids: true,
			contradicting_evidence_ids: true,
			resolution: true,
			mutation_evidence_ids: true,
			required_authority: true,
			required_confidence: true,
			required_environment: true,
			recommended_probes: true,
			relationships: true
		}).extend({
			supporting_evidence_ids: z.array(evidenceIdSchema).default([]),
			contradicting_evidence_ids: z.array(evidenceIdSchema).default([]),
			required_authority: residualUnknownObjectSchema.shape.required_authority.default(null),
			required_confidence: residualUnknownObjectSchema.shape.required_confidence.default("inferred"),
			required_environment: environmentRequirementSchema.nullable().default(null),
			recommended_probes: z.array(probeSchema).default([]),
			relationships: z.array(relationshipSchema).default([])
		}).strict();
		updateUnknownInputSchema = z.strictObject({
			unknown_id: unknownIdSchema,
			expected_revision: z.int().min(1),
			status: residualUnknownObjectSchema.shape.status,
			severity: residualUnknownObjectSchema.shape.severity,
			supporting_evidence_ids: z.array(evidenceIdSchema),
			contradicting_evidence_ids: z.array(evidenceIdSchema),
			required_authority: residualUnknownObjectSchema.shape.required_authority,
			required_confidence: residualUnknownObjectSchema.shape.required_confidence,
			required_environment: environmentRequirementSchema.nullable(),
			recommended_probes: z.array(probeSchema),
			relationships: z.array(relationshipSchema),
			resolution: resolutionSchema.nullable()
		});
		createResidualUnknown = (input, mutationEvidenceId, scopeDigest) => {
			const question = input.question.replace(/\s+/gu, " ").trim();
			const domain = input.domain.trim();
			const comparisonConclusionScope = input.comparison_conclusion_scope === undefined ? undefined : {
				comparison_evidence_id: input.comparison_conclusion_scope.comparison_evidence_id,
				dimensions: input.comparison_conclusion_scope.dimensions
			};
			const revision = {
				unknown_id: stableUnknownId(question, domain, scopeDigest, comparisonConclusionScope),
				revision: 1,
				previous_revision_digest: null,
				scope_digest: scopeDigest,
				question,
				status: input.contradicting_evidence_ids.length > 0 ? "contradicted" : "open",
				domain,
				...comparisonConclusionScope === undefined ? {} : { comparison_conclusion_scope: comparisonConclusionScope },
				...projectRevisionDetails(input),
				resolution: null,
				mutation_evidence_ids: [mutationEvidenceId]
			};
			return createRevision(revision);
		};
		updateResidualUnknown = (current, input, mutationEvidenceId) => {
			const revision = {
				unknown_id: current.unknown_id,
				revision: current.revision + 1,
				previous_revision_digest: current.revision_digest,
				scope_digest: current.scope_digest,
				question: current.question,
				status: input.status,
				domain: current.domain,
				...current.comparison_conclusion_scope === undefined ? {} : { comparison_conclusion_scope: current.comparison_conclusion_scope },
				...projectRevisionDetails(input),
				resolution: input.resolution,
				mutation_evidence_ids: uniqueSorted([...current.mutation_evidence_ids, mutationEvidenceId])
			};
			return createRevision(revision);
		};
		createRevision = (value) => {
			const revision = generatedRevisionSchema.parse(value);
			return {
				...revision,
				revision_digest: computeRevisionDigest(revision)
			};
		};
		projectRevisionDetails = (input) => ({
			severity: input.severity,
			supporting_evidence_ids: uniqueSorted(input.supporting_evidence_ids),
			contradicting_evidence_ids: uniqueSorted(input.contradicting_evidence_ids),
			required_authority: input.required_authority,
			required_confidence: input.required_confidence,
			required_environment: input.required_environment,
			recommended_probes: [...input.recommended_probes],
			relationships: sortedRelationships(input.relationships)
		});
		computeRevisionDigest = (value) => {
			const { revision_digest: _revisionDigest, ...semantic } = "revision_digest" in value ? value : {
				...value,
				revision_digest: ""
			};
			void _revisionDigest;
			return digestCanonicalValue(semantic, "Unknown identity");
		};
		sortedRelationships = (values) => [...values].sort((left, right) => compareUnicodeCodePoints(compositeKey([left.type, left.unknown_id]), compositeKey([right.type, right.unknown_id])));
	})))();
}

// dist/domain/evidenceBundle.js
var artifactManifestBaseSchema, artifactManifestSchema, providerManifestSchema, environmentManifestSchema, scenarioManifestSchema, captureManifestSchema, evidenceBundleSchema, detachedEvidenceBundleSchema, immutableBundles, isImmutableEvidenceBundle, NonCanonicalEvidenceBundleError, DuplicateEvidenceRecordError, createImmutableEvidenceBundle, createEvidenceBundle, groupUnknownHistories, evidenceBundleForTarget, referencedEvidenceIds, describeEvidenceBundleFailure, parseEvidenceBundle, parseImmutableEvidenceBundle, safeParseEvidenceBundle, safeParseImmutableEvidenceBundle, parseBundle, singleEvidenceRecordIssue, readEvidenceBundle, readBundle, authenticateParsedEvidenceBundle, authenticateBundle, validateUnknownGraph, validateVerifiedResolution, validateUnknownReferences, validateResidualUnknownAddition, reachesUnknown, evidenceQualifies, rejectDependencyCycles, serializeValidatedEvidenceBundle, serializeEvidenceBundle;
function init_evidenceBundle() {
	return (init_evidenceBundle = __esmMin((() => {
		init_addToMapSet();
		init_appendToMapList();
		init_residualUnknownGraphError();
		init_evidenceSubject();
		init_digests();
		init_evidenceErrors();
		init_analysisErrorCore();
		init_result();
		init_validationFailure();
		init_jsonSerialization();
		init_canonicalDigest();
		init_canonicalOrdering();
		init_unicodeCodePointOrder();
		init_evidence();
		init_residualUnknown();
		init_immutableJson();
		init_evidenceFormat();
		artifactManifestBaseSchema = z.strictObject({ digest: z.strictObject({ sha256: digestSchema }) });
		artifactManifestSchema = withEvidenceSubjectDeclaration(artifactManifestBaseSchema);
		providerManifestSchema = providerSchema;
		environmentManifestSchema = evidenceSchema.shape.environment.unwrap();
		scenarioManifestSchema = z.strictObject({
			evidence_id: evidenceSchema.shape.evidence_id,
			operation: z.string().min(1),
			authority: z.literal("controlled-replay")
		});
		captureManifestSchema = z.strictObject({
			evidence_id: evidenceSchema.shape.evidence_id,
			predicate_type: z.string().min(1)
		});
		evidenceBundleSchema = z.strictObject({
			evidence_format: evidenceFormatSchema,
			artifacts: z.array(artifactManifestSchema),
			providers: z.array(providerManifestSchema),
			environments: z.array(environmentManifestSchema),
			scenarios: z.array(scenarioManifestSchema),
			captures: z.array(captureManifestSchema),
			unknowns: z.array(residualUnknownSchema),
			records: z.array(evidenceSchema)
		});
		detachedEvidenceBundleSchema = evidenceBundleSchema.extend({ records: z.array(detachedEvidenceSchema) });
		immutableBundles = new WeakMap();
		isImmutableEvidenceBundle = (input) => typeof input === "object" && input !== null && immutableBundles.has(input);
		NonCanonicalEvidenceBundleError = class extends TypeError {
			sections;
			/** The top-level sections whose content differs from canonical form. */
			constructor(sections) {
				super(`Evidence bundle sections are not canonical: ${sections.join(", ")}`);
				this.sections = sections;
				this.name = "NonCanonicalEvidenceBundleError";
			}
		};
		DuplicateEvidenceRecordError = class extends TypeError {
			constructor() {
				super("Evidence bundle contains duplicate record IDs");
				this.name = "DuplicateEvidenceRecordError";
			}
		};
		createImmutableEvidenceBundle = (records, unknowns = []) => {
			const checkedRecords = records.map(immutableEvidence);
			if (new Set(checkedRecords.map(({ evidence_id }) => evidence_id)).size !== checkedRecords.length) throw new DuplicateEvidenceRecordError();
			const checkedUnknowns = unknowns.map((unknown) => residualUnknownSchema.parse(unknown));
			validateUnknownGraph(checkedUnknowns, checkedRecords);
			const bundle = freezeJsonSnapshot(createEvidenceBundle(checkedRecords, checkedUnknowns));
			immutableBundles.set(bundle, bundle);
			return bundle;
		};
		createEvidenceBundle = (records, unknowns = []) => {
			const sortedRecords = sortByStringKey([...records], "evidence_id");
			return {
				evidence_format: 2,
				artifacts: uniqueSortedBy(sortedRecords.flatMap((record) => {
					const file = evidenceFileTarget(record);
					return file === undefined ? [] : [artifactManifestSchema.parse({
						digest: { sha256: file.sha256 },
						format: file.format,
						architecture: file.architecture
					})];
				}), JSON.stringify),
				providers: uniqueSortedBy(sortedRecords.map(({ provider }) => provider), JSON.stringify),
				environments: uniqueSortedBy(sortedRecords.flatMap(({ environment }) => environment === null ? [] : [environment]), JSON.stringify),
				scenarios: sortedRecords.flatMap((evidence) => evidence.authority === "controlled-replay" ? [{
					evidence_id: evidence.evidence_id,
					operation: evidence.operation,
					authority: evidence.authority
				}] : []),
				captures: sortedRecords.flatMap((evidence) => evidence.predicate_type === "rea.process-capture" ? [{
					evidence_id: evidence.evidence_id,
					predicate_type: evidence.predicate_type
				}] : []),
				unknowns: [...unknowns].sort((left, right) => compareUnicodeCodePoints(left.unknown_id, right.unknown_id) || left.revision - right.revision),
				records: sortedRecords
			};
		};
		groupUnknownHistories = (unknowns) => {
			const groups = new Map();
			for (const unknown of unknowns) appendToMapList(groups, unknown.unknown_id, unknown);
			return groups;
		};
		evidenceBundleForTarget = (bundle, sha256) => {
			const recordsById = indexEvidenceById(bundle.records);
			const histories = groupUnknownHistories(bundle.unknowns);
			const retained = new Set();
			const dependents = new Map();
			const relationships = new Map();
			for (const [id, history] of histories) {
				const eligible = history.every((unknown) => {
					if (unknown.scope_digest !== sha256) return false;
					const mutationEvidenceIds = new Set(unknown.mutation_evidence_ids);
					return referencedEvidenceIds(unknown).every((evidenceId) => {
						const record = recordsById.get(evidenceId);
						return record !== undefined && evidenceFileTarget(record)?.sha256 === sha256 || mutationEvidenceIds.has(evidenceId) && record?.predicate_type === "rea.residual-unknown-mutation";
					});
				});
				if (!eligible) continue;
				retained.add(id);
				const relatedIds = new Set(history.flatMap((unknown) => unknown.relationships.map(({ unknown_id }) => unknown_id)));
				relationships.set(id, relatedIds);
				for (const relatedId of relatedIds) addToMapSet(dependents, relatedId, id);
			}
			const pending = [];
			for (const [id, relatedIds] of relationships) if ([...relatedIds].some((relatedId) => !retained.has(relatedId))) pending.push(id);
			for (let index = 0; index < pending.length; index += 1) {
				const id = pending[index];
				if (id === undefined || !retained.delete(id)) continue;
				for (const dependent of dependents.get(id) ?? []) pending.push(dependent);
			}
			const unknowns = bundle.unknowns.filter((unknown) => retained.has(unknown.unknown_id));
			const mutationIds = new Set(unknowns.flatMap(({ mutation_evidence_ids: ids }) => ids));
			const selectedIds = new Set(bundle.records.filter((record) => evidenceFileTarget(record)?.sha256 === sha256 || mutationIds.has(record.evidence_id)).map((record) => record.evidence_id));
			const pendingEvidence = [...selectedIds];
			for (let index = 0; index < pendingEvidence.length; index += 1) {
				const record = recordsById.get(pendingEvidence[index] ?? "");
				for (const id of record?.evidence_links ?? []) {
					if (!selectedIds.has(id) && recordsById.has(id)) {
						selectedIds.add(id);
						pendingEvidence.push(id);
					}
				}
			}
			return createEvidenceBundle(bundle.records.filter((record) => selectedIds.has(record.evidence_id)), unknowns);
		};
		referencedEvidenceIds = (unknown) => [
			...unknown.supporting_evidence_ids,
			...unknown.contradicting_evidence_ids,
			...unknown.mutation_evidence_ids,
			...unknown.resolution?.evidence_ids ?? []
		];
		describeEvidenceBundleFailure = (input, cause) => {
			try {
				const record = parseEvidence(input);
				return {
					kind: "single-record",
					cause,
					message: `Expected an Evidence bundle with records and manifest arrays, but this JSON is one Evidence record (${record.evidence_id}). Export a session bundle with the MCP export_evidence_bundle tool and supply that file.`
				};
			} catch (recordFailure) {
				if (!(recordFailure instanceof z.ZodError) && !isUnsupportedEvidenceFormat(recordFailure)) throw recordFailure;
				if (isUnsupportedEvidenceFormat(cause)) return {
					kind: "unsupported-format",
					cause,
					message: cause.message
				};
				return {
					kind: "invalid-bundle",
					cause,
					message: cause instanceof z.ZodError ? `Evidence bundle does not match the bundle schema ${describeValidationFailure(cause)}. Supply an unmodified bundle produced by this REA release. ${RECREATE_EVIDENCE_GUIDANCE}` : `Evidence bundle validation failed: ${describeValidationFailure(cause)}. Recreate or re-export the bundle, then try again.`
				};
			}
		};
		parseEvidenceBundle = (input) => {
			return parseBundle(input, false);
		};
		parseImmutableEvidenceBundle = (input) => parseBundle(input, true);
		safeParseEvidenceBundle = (input) => readBundle(input, false);
		safeParseImmutableEvidenceBundle = (input) => readBundle(input, true);
		parseBundle = (input, seal) => {
			if (typeof input === "object" && input !== null) {
				const owned = immutableBundles.get(input);
				if (owned !== undefined) return owned;
			}
			admitEvidenceBundleFormat(input);
			return authenticateBundle(evidenceBundleSchema.parse(input), seal);
		};
		singleEvidenceRecordIssue = (path, message) => ({
			path,
			reason: "invalid_value",
			message,
			observed: { detected_kind: "evidence-record" }
		});
		readEvidenceBundle = (input, context) => {
			const parsed = safeParseEvidenceBundle(input);
			if (parsed.ok) return parsed;
			const { cause, kind, message } = parsed.error;
			if (kind === "single-record") return err(new AnalysisInputError(context.operation, {
				cause,
				userMessage: message,
				remediationAction: message
			}, [singleEvidenceRecordIssue(context.path, message)]));
			return err(new EvidenceIntegrityError(cause.message, {
				cause,
				userMessage: message
			}));
		};
		readBundle = (input, seal) => {
			try {
				return ok(seal ? parseImmutableEvidenceBundle(input) : parseEvidenceBundle(input));
			} catch (cause) {
				if (!isUnsupportedEvidenceFormat(cause) && !(cause instanceof z.ZodError) && !(cause instanceof DuplicateEvidenceRecordError) && !(cause instanceof InvalidResidualUnknownGraphError) && !(cause instanceof NonCanonicalEvidenceBundleError)) throw cause;
				return err(describeEvidenceBundleFailure(input, cause));
			}
		};
		authenticateParsedEvidenceBundle = (parsed) => authenticateBundle(parsed, false);
		authenticateBundle = (parsed, seal) => {
			const recordIds = parsed.records.map(({ evidence_id: id }) => id);
			if (new Set(recordIds).size !== recordIds.length) throw new DuplicateEvidenceRecordError();
			validateUnknownGraph(parsed.unknowns, parsed.records);
			const canonical = createEvidenceBundle(parsed.records.map((record, index) => {
				try {
					return authenticateParsedEvidence(record, seal);
				} catch (cause) {
					if (cause instanceof z.ZodError) throw new z.ZodError(cause.issues.map((issue) => ({
						...issue,
						path: [
							"records",
							index,
							...issue.path
						]
					})));
					throw cause;
				}
			}), parsed.unknowns);
			const differingSections = [];
			for (const section of Object.keys(canonical)) {
				if (section === "records") {
					let sameOrder = parsed.records.length === canonical.records.length;
					if (sameOrder) {
						for (let index = 0; index < parsed.records.length; index += 1) {
							if (parsed.records[index] !== canonical.records[index]) {
								sameOrder = false;
								break;
							}
						}
					}
					if (!sameOrder && !equalJsonText(parsed.records, canonical.records)) differingSections.push("records");
				} else if (!equalJsonText(parsed[section], canonical[section])) {
					differingSections.push(section);
				}
			}
			if (differingSections.length > 0) throw new NonCanonicalEvidenceBundleError(differingSections);
			if (seal) {
				freezeJsonSnapshot(canonical);
				immutableBundles.set(canonical, canonical);
			}
			return canonical;
		};
		validateUnknownGraph = (unknowns, records) => {
			const evidenceById = indexEvidenceById(records);
			const histories = groupUnknownHistories(unknowns);
			const unknownById = new Map();
			for (const [id, unordered] of histories) {
				const history = [...unordered].sort((left, right) => left.revision - right.revision);
				for (const [index, revision] of history.entries()) {
					if (revision.revision !== index + 1) throw new InvalidResidualUnknownGraphError({
						kind: "history_gap",
						unknown_id: id
					});
					if (index > 0 && revision.previous_revision_digest !== history[index - 1]?.revision_digest) throw new InvalidResidualUnknownGraphError({
						kind: "revision_chain",
						unknown_id: id
					});
				}
				const head = history.at(-1);
				if (head === undefined) throw new TypeError("Residual unknown revision history is empty");
				unknownById.set(id, head);
			}
			for (const unknown of unknowns) validateUnknownReferences(unknown, evidenceById, unknownById);
			rejectDependencyCycles(unknownById);
		};
		validateVerifiedResolution = (unknown, evidenceById) => {
			if (unknown.contradicting_evidence_ids.length > 0) throw new InvalidResidualUnknownGraphError({
				kind: "contradicting_evidence",
				unknown_id: unknown.unknown_id
			});
			const qualifies = unknown.resolution?.evidence_ids.some((evidenceId) => {
				const evidence = evidenceById.get(evidenceId);
				return unknown.supporting_evidence_ids.includes(evidenceId) && evidence !== undefined && evidence.predicate_type !== "rea.residual-unknown-mutation" && evidenceQualifies(unknown, evidence);
			});
			if (qualifies !== true) throw new InvalidResidualUnknownGraphError({
				kind: "resolution_unproven",
				unknown_id: unknown.unknown_id
			});
		};
		validateUnknownReferences = (unknown, evidenceById, knownUnknowns) => {
			for (const evidenceId of referencedEvidenceIds(unknown)) if (!evidenceById.has(evidenceId)) throw new InvalidResidualUnknownGraphError({
				kind: "missing_evidence",
				unknown_id: unknown.unknown_id,
				evidence_id: evidenceId
			});
			for (const relationship of unknown.relationships) if (relationship.unknown_id !== unknown.unknown_id && !knownUnknowns.has(relationship.unknown_id)) throw new InvalidResidualUnknownGraphError({
				kind: "missing_unknown",
				unknown_id: unknown.unknown_id,
				related_unknown_id: relationship.unknown_id
			});
			if (unknown.resolution?.disposition === "verified") validateVerifiedResolution(unknown, evidenceById);
		};
		validateResidualUnknownAddition = (unknown, evidenceById, currentHeads) => {
			const current = currentHeads.get(unknown.unknown_id);
			if (current === undefined ? unknown.revision !== 1 || unknown.previous_revision_digest !== null : unknown.revision !== current.revision + 1 || unknown.previous_revision_digest !== current.revision_digest) throw new InvalidResidualUnknownGraphError({
				kind: "revision_chain",
				unknown_id: unknown.unknown_id
			});
			validateUnknownReferences(unknown, evidenceById, currentHeads);
			if (current !== undefined) {
				const dependencies = unknown.relationships.filter((relationship) => relationship.type === "depends-on").map(({ unknown_id }) => unknown_id);
				if (dependencies.length > 0 && reachesUnknown(dependencies, unknown.unknown_id, currentHeads, unknown)) throw new InvalidResidualUnknownGraphError({
					kind: "dependency_cycle",
					unknown_id: unknown.unknown_id
				});
			}
		};
		reachesUnknown = (starts, goal, currentHeads, candidate) => {
			const pending = [...starts];
			const visited = new Set();
			while (pending.length > 0) {
				const id = pending.pop();
				if (id === undefined) break;
				if (id === goal) return true;
				if (visited.has(id)) continue;
				visited.add(id);
				const unknown = id === candidate.unknown_id ? candidate : currentHeads.get(id);
				if (unknown === undefined) continue;
				for (const relationship of unknown.relationships) if (relationship.type === "depends-on") pending.push(relationship.unknown_id);
			}
			return false;
		};
		evidenceQualifies = (unknown, evidence) => {
			if (unknown.required_authority !== null && evidence.authority !== unknown.required_authority) return false;
			const confidenceRank = {
				inferred: 1,
				derived: 2,
				observed: 3
			};
			if (confidenceRank[evidence.confidence] < confidenceRank[unknown.required_confidence]) return false;
			const requirement = unknown.required_environment;
			if (requirement === null) return true;
			if (evidence.environment === null) return false;
			return (requirement.id === null || requirement.id === evidence.environment.id) && (requirement.platform === null || requirement.platform === evidence.environment.platform) && (requirement.architecture === null || requirement.architecture === evidence.environment.architecture) && (requirement.isolation === null || requirement.isolation === evidence.environment.isolation);
		};
		rejectDependencyCycles = (unknownById) => {
			const visited = new Set();
			const active = new Set();
			const pending = [];
			for (const root of unknownById.keys()) {
				if (visited.has(root)) continue;
				const rootUnknown = unknownById.get(root);
				if (rootUnknown === undefined) throw new TypeError("Residual unknown dependency graph is inconsistent");
				active.add(root);
				pending.push({
					id: root,
					relationships: rootUnknown.relationships,
					nextRelationship: 0
				});
				while (pending.length > 0) {
					const frame = pending[pending.length - 1];
					if (frame === undefined) break;
					let descended = false;
					while (frame.nextRelationship < frame.relationships.length) {
						const relationship = frame.relationships[frame.nextRelationship];
						frame.nextRelationship += 1;
						if (relationship?.type !== "depends-on") continue;
						const dependency = relationship.unknown_id;
						if (active.has(dependency)) throw new InvalidResidualUnknownGraphError({
							kind: "dependency_cycle",
							unknown_id: dependency
						});
						if (visited.has(dependency)) continue;
						const unknown = unknownById.get(dependency);
						if (unknown === undefined) throw new TypeError("Residual unknown dependency graph is inconsistent");
						active.add(dependency);
						pending.push({
							id: dependency,
							relationships: unknown.relationships,
							nextRelationship: 0
						});
						descended = true;
						break;
					}
					if (descended) continue;
					pending.pop();
					active.delete(frame.id);
					visited.add(frame.id);
				}
			}
		};
		serializeValidatedEvidenceBundle = canonicalJsonSerializer("Evidence bundle canonicalization failed");
		serializeEvidenceBundle = (bundle) => serializeValidatedEvidenceBundle(parseEvidenceBundle(bundle));
	})))();
}

// dist/domain/analysisView/selectViewRows.js
var indexedRow, anomalyRow, filterSet, matchingViewFields, orderedViewRowIndices, selectViewRows, pickFields, pickSourceOrderedFields;
function init_selectViewRows() {
	return (init_selectViewRows = __esmMin((() => {
		indexedRow = (row, source_index) => ({
			...row,
			source_index
		});
		anomalyRow = (anomaly, source_index) => ({
			anomaly,
			source_index
		});
		filterSet = (values) => values === undefined ? undefined : new Set(values);
		matchingViewFields = (filters) => {
			const activeFilters = filters.flatMap(([key, values]) => values === undefined ? [] : [[key, new Set(values)]]);
			if (activeFilters.length === 0) return undefined;
			return (row) => {
				for (const [key, selected] of activeFilters) {
					const value = row[key];
					if (typeof value !== "string" || !selected.has(value)) return false;
				}
				return true;
			};
		};
		orderedViewRowIndices = (rowCount, candidateIndices) => {
			const ordered = [];
			for (const index of candidateIndices) {
				if (Number.isInteger(index) && index >= 0 && index < rowCount) ordered.push(index);
			}
			return ordered.sort((left, right) => left - right);
		};
		selectViewRows = (rows, view, matches, project, candidateIndices) => {
			const ordered = candidateIndices !== undefined && "has" in candidateIndices ? orderedViewRowIndices(rows.length, candidateIndices) : candidateIndices;
			const count = ordered?.length ?? rows.length;
			const selected = [];
			if (matches === undefined) {
				const start = Math.max(0, view.offset);
				const end = Math.min(count, start + Math.max(0, view.limit));
				for (let position = start; position < end; position += 1) {
					const index = ordered?.[position] ?? position;
					selected.push(project(rows[index], index));
				}
				return {
					rows: selected,
					total: count
				};
			}
			let total = 0;
			for (let position = 0; position < count; position += 1) {
				const index = ordered?.[position] ?? position;
				const row = rows[index];
				if (!matches(row, index)) continue;
				if (total >= view.offset && selected.length < view.limit) selected.push(project(row, index));
				total++;
			}
			return {
				rows: selected,
				total
			};
		};
		pickFields = (row, fields) => {
			const picked = {};
			for (const field of fields) {
				if (Object.hasOwn(row, field)) picked[field] = row[field];
			}
			return picked;
		};
		pickSourceOrderedFields = (row, fields) => {
			if (fields === undefined) return { ...row };
			const out = {};
			for (const key of Object.keys(row)) if (fields.has(String(key))) out[key] = row[key];
			return out;
		};
	})))();
}

export { comparisonStatusSchema$1 as $, updateResidualUnknown as A, evidenceSourceInputSchema as B, safeParseImmutableEvidenceBundle as C, init_residualUnknown as D, createResidualUnknown as E, init_functionComparisonSchemas as F, init_comparisonSemantics as G, retainedEvidenceReferenceSchema as H, borrowEvidenceArray as I, init_functionComparisonResults as J, sameJsonValue as K, borrowEvidenceInput as L, functionComparisonDimensionNameSchema as M, functionComparisonInputSchema as N, recordUnknownInputSchema as O, functionComparisonResultSchema as P, comparisonStatusForRows as Q, evidenceFileReferenceSchema as R, safeParseEvidenceBundle as S, validateResidualUnknownAddition as T, absenceClaimable as U, init_evidenceReference as V, canonicalJson as W, summarize as X, overallStatus as Y, unresolvedDimension as Z, isImmutableEvidenceBundle as _, matchingViewFields as a, readImmutableEvidence as at, readEvidenceBundle as b, pickSourceOrderedFields as c, safeParseImmutableEvidence as ct, createImmutableEvidenceBundle as d, declareEvidenceReferenceAlternative as dt, init_comparisonStatus as et, detachedEvidenceBundleSchema as f, getEvidenceInputContract as ft, init_evidenceBundle as g, groupUnknownHistories as h, init_selectViewRows as i, readEvidenceResult as it, updateUnknownInputSchema as j, residualUnknownSchema as k, selectViewRows as l, unsupportedEvidenceFormatError as lt, evidenceBundleSchema as m, isDeclaredEvidenceRecord as mt, filterSet as n, readEvidence as nt, orderedViewRowIndices as o, recognizeEvidence as ot, evidenceBundleForTarget as p, init_evidenceInputContract as pt, dimensionResult as q, indexedRow as r, readEvidencePayload as rt, pickFields as s, safeParseEvidence as st, anomalyRow as t, init_evidenceValidation as tt, createEvidenceBundle as u, validationIssueOptions as ut, parseEvidenceBundle as v, singleEvidenceRecordIssue as w, referencedEvidenceIds as x, parseImmutableEvidenceBundle as y, evidenceInputSchema as z };