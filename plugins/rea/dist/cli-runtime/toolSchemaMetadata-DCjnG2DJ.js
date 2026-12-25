import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { isDeepStrictEqual } from "node:util";
import { appendAll, init_appendAll, init_isRecord, init_retainedViewOperations, init_schemaAnnotations, init_setJsonProperty, isAgentBudgetOperation, isRecord, presentObjectRoot, schemaAnnotations, setJsonProperty } from "./cliOutput-BEhRRYpR.js";
import { digestCanonicalValue, init_canonicalDigest } from "./peSectionHeader-DEa34S86.js";
import { agentBudgetSummaryResultOf, init_agentResultBudget } from "./agentResultBudget-DlCmNyum.js";
import { JsonSchemaReferences, advertisedSchemaPatterns, init_advertisedDialect, init_jsonSchemaKeywords, init_jsonSchemaReferences, mapSchemaChildren, schemaArrays, schemaChildren, schemaLiteralValues, schemaMaps, schemaPointerSteps, schemaSubschemas } from "./advertisedDialect-DL0GyWo-.js";
import { evidenceSchema, init_evidence } from "./evidence-DV6bNxTV.js";
import { getEvidenceInputContract, init_evidenceInputContract, isDeclaredEvidenceRecord } from "./evidenceInputContract-Bx9no1H1.js";
import { fallbackPropertyDescription, init_portablePattern, init_propertyFallbackDescriptions, projectPortablePattern } from "./advertisedTool-MwA3yqwU.js";

// dist/contracts/advertisedInputExamples.js
var evidenceRecordId, referenceEmbeddedEvidence, advertisedInputExamples;
function init_advertisedInputExamples() {
	return (init_advertisedInputExamples = __esmMin((() => {
		init_evidence();
		evidenceRecordId = (value) => typeof value.evidence_id === "string" && Object.hasOwn(value, "normalized_result") && evidenceSchema.safeParse(value).success ? value.evidence_id : undefined;
		referenceEmbeddedEvidence = (value) => {
			let embedsEvidence = false;
			const visit = (child) => {
				if (Array.isArray(child)) return child.map(visit);
				if (child === null || typeof child !== "object") return child;
				const evidenceId = evidenceRecordId(child);
				if (evidenceId !== undefined) {
					embedsEvidence = true;
					return {
						kind: "retained-evidence",
						evidence_id: evidenceId
					};
				}
				return Object.fromEntries(Object.entries(child).map(([key, entry]) => [key, visit(entry)]));
			};
			const projected = visit(value);
			return {
				value: projected,
				embedsEvidence
			};
		};
		advertisedInputExamples = (contract) => {
			const advertised = new Map();
			for (const { input } of contract.examples) {
				const projection = referenceEmbeddedEvidence(input);
				if (projection.embedsEvidence && !contract.inputSchema.safeParse(projection.value).success) continue;
				advertised.set(JSON.stringify(projection.value), projection.value);
			}
			return [...advertised.values()];
		};
	})))();
}

// dist/contracts/inputSchemaPresentation.js
var referencedDescription, describeSchema, objectBranch, requiredProperties, sharedRequiredProperties, inputGroup, literalValues, inputGroups, omitNestedDefaults, referencedDefaultPaths, flattenRootObjectUnion, presentDiscriminatedRoot, presentInputJsonSchema;
function init_inputSchemaPresentation() {
	return (init_inputSchemaPresentation = __esmMin((() => {
		init_jsonSchemaReferences();
		init_isRecord();
		init_setJsonProperty();
		init_jsonSchemaKeywords();
		referencedDescription = (references, schema, inherited) => {
			let value = schema;
			let scope = inherited;
			const active = new Set();
			while (isRecord(value)) {
				scope = references.enter(value, scope);
				if (typeof value.description === "string" && (typeof value.$ref !== "string" || scope?.dialect !== "draft-07")) return value.description;
				if (typeof value.$ref !== "string" || active.has(value)) return undefined;
				active.add(value);
				const target = references.resolve(scope, value.$ref);
				if (target.kind !== "target") return undefined;
				value = target.value;
			}
			return undefined;
		};
		describeSchema = (root, references, describeProperty) => {
			const visit = (schema, inherited, propertyDescription) => {
				if (!isRecord(schema)) return schema;
				const scope = references.enter(schema, inherited);
				const described = Object.fromEntries(Object.entries(schema).map(([key, value]) => {
					if (schemaMaps.has(key) && isRecord(value)) return [key, Object.fromEntries(Object.entries(value).map(([name, child]) => {
						const description = key === "properties" && isRecord(child) ? referencedDescription(references, child, scope) ?? describeProperty(name, child) : undefined;
						return [name, visit(child, scope, description)];
					}))];
					if (Array.isArray(value) && (schemaArrays.has(key) || schemaChildren.has(key))) return [key, value.map((child) => visit(child, scope))];
					if (schemaChildren.has(key)) return [key, visit(value, scope)];
					return [key, value];
				}));
				return propertyDescription === undefined ? described : {
					...described,
					description: propertyDescription
				};
			};
			return visit(root, references.rootScope);
		};
		objectBranch = (references, branch) => {
			let resolved = branch;
			if (isRecord(branch) && typeof branch.$ref === "string") {
				if (Object.keys(branch).length !== 1) return undefined;
				const target = references.resolve(references.rootScope, branch.$ref);
				if (target.kind !== "target") return undefined;
				resolved = target.value;
			}
			return isRecord(resolved) && references.enter(resolved, references.rootScope) === references.rootScope && ![
				"$id",
				"$schema",
				"$anchor",
				"$dynamicAnchor",
				"$recursiveAnchor",
				"$dynamicRef",
				"$recursiveRef"
			].some((key) => Object.hasOwn(resolved, key)) && resolved.type === "object" && isRecord(resolved.properties) ? resolved : undefined;
		};
		requiredProperties = (branch) => Array.isArray(branch.required) ? branch.required.filter((name) => typeof name === "string") : [];
		sharedRequiredProperties = (branches) => {
			const [first = [], ...others] = branches.map(requiredProperties);
			if (first.length === 0 || others.length === 0) return first;
			const otherSets = others.map((names) => new Set(names));
			return first.filter((name) => otherSets.every((names) => names.has(name)));
		};
		inputGroup = (branch, selectorValues = new Map()) => {
			const required = requiredProperties(branch);
			const requiredSet = new Set(required);
			const optional = Object.keys(branch.properties ?? {}).filter((name) => !requiredSet.has(name)).map((name) => `[${name}]`);
			return [...required.map((name) => {
				const values = selectorValues.get(name);
				return values === undefined ? name : `${name}=${values}`;
			}), ...optional].join(" + ");
		};
		literalValues = (branch, name) => {
			const schema = isRecord(branch.properties) ? branch.properties[name] : undefined;
			if (!isRecord(schema)) return undefined;
			if (Object.hasOwn(schema, "const")) return [schema.const];
			return Array.isArray(schema.enum) ? schema.enum : undefined;
		};
		inputGroups = (branches, required) => {
			const shapes = branches.map((branch) => inputGroup(branch));
			const distinct = [...new Set(shapes)];
			if (distinct.length < 2) return distinct;
			const selectors = required.filter((name) => branches.every((branch) => literalValues(branch, name) !== undefined));
			return distinct.map((shape) => {
				const members = branches.filter((_, index) => shapes[index] === shape);
				const values = new Map(selectors.map((name) => [name, [...new Set(members.flatMap((branch) => (literalValues(branch, name) ?? []).map((value) => typeof value === "string" ? value : JSON.stringify(value))))].join("|")]));
				return inputGroup(members[0] ?? {}, values);
			});
		};
		omitNestedDefaults = (schema, kept = new Set(), path = []) => {
			const trackPaths = kept.size > 0;
			if (Array.isArray(schema)) return schema.map((child, index) => omitNestedDefaults(child, kept, trackPaths ? [...path, String(index)] : path));
			if (!isRecord(schema)) return schema;
			const output = {};
			for (const [key, value] of Object.entries(schema)) {
				const childPath = trackPaths ? [...path, key] : path;
				if (trackPaths && kept.has(JSON.stringify(childPath))) {
					setJsonProperty(output, key, value);
					continue;
				}
				if (key === "default") continue;
				let projected = value;
				if (schemaMaps.has(key) && isRecord(value)) {
					const mapped = {};
					for (const [name, child] of Object.entries(value)) {
						setJsonProperty(mapped, name, omitNestedDefaults(child, kept, trackPaths ? [...childPath, name] : path));
					}
					projected = mapped;
				} else if (schemaArrays.has(key) && Array.isArray(value) || schemaChildren.has(key)) {
					projected = omitNestedDefaults(value, kept, childPath);
				}
				setJsonProperty(output, key, projected);
			}
			return output;
		};
		referencedDefaultPaths = (schema) => {
			const kept = new Set();
			for (const { target } of new JsonSchemaReferences(schema).references()) {
				if (target.kind !== "target") continue;
				const steps = schemaPointerSteps(target.path);
				const last = steps.at(-1);
				if (last?.kind !== "value" || last.keyword !== "default") continue;
				kept.add(JSON.stringify(target.path.slice(0, steps.length)));
			}
			return kept;
		};
		flattenRootObjectUnion = (root, references) => {
			const { anyOf, oneOf, ...rest } = root;
			const alternatives = Array.isArray(anyOf) ? anyOf : oneOf;
			if (!Array.isArray(alternatives) || alternatives.length === 0 || root.properties !== undefined) return root;
			for (const { scope, target } of references.references()) if (target.kind === "unresolved" && target.reason === "dynamic" || scope === references.rootScope && (target.kind !== "target" || target.path.length === 0 || target.path[0] === "anyOf" || target.path[0] === "oneOf")) return root;
			const branches = alternatives.map((branch) => objectBranch(references, branch));
			if (!branches.every((branch) => branch !== undefined)) return root;
			const variants = new Map();
			for (const branch of branches) for (const [name, schema] of Object.entries(branch.properties ?? {})) {
				const known = variants.get(name) ?? [];
				if (!known.some((seen) => isDeepStrictEqual(seen, schema))) known.push(schema);
				variants.set(name, known);
			}
			const required = sharedRequiredProperties(branches);
			for (const [name, schemas] of variants) {
				const properties = branches.map((branch) => isRecord(branch.properties) ? branch.properties[name] : undefined);
				const ownedByEveryGroup = properties.every(isRecord);
				const defaults = properties.map((property) => isRecord(property) ? property.default : undefined);
				if (defaults.every((value) => value !== undefined && isDeepStrictEqual(value, defaults[0]))) continue;
				const withoutDefaults = [];
				for (const schema of schemas) {
					const withoutDefault = ownedByEveryGroup ? isRecord(schema) && Object.hasOwn(schema, "default") ? Object.fromEntries(Object.entries(schema).filter(([key]) => key !== "default")) : schema : omitNestedDefaults(schema, isRecord(schema) ? referencedDefaultPaths(schema) : new Set());
					if (!withoutDefaults.some((known) => isDeepStrictEqual(known, withoutDefault))) withoutDefaults.push(withoutDefault);
				}
				variants.set(name, withoutDefaults);
			}
			const fewestRequired = Math.min(...branches.map((branch) => requiredProperties(branch).length));
			const groups = inputGroups(branches, required);
			const description = [typeof rest.description === "string" ? rest.description : undefined, groups.length > 1 ? `Provide a complete input group: ${groups.join("; ")}.` : undefined].filter((text) => text !== undefined);
			const { dependencies: _dependencies, dependentRequired: _dependentRequired, ...presentation } = rest;
			return {
				...presentation,
				type: "object",
				...description.length > 0 ? { description: description.join(" ") } : {},
				properties: Object.fromEntries([...variants].map(([name, schemas]) => [name, schemas.length === 1 ? schemas[0] : { anyOf: schemas }])),
				...required.length > 0 ? { required } : {},
				...fewestRequired > 0 ? { minProperties: fewestRequired } : {},
				...branches.every((branch) => branch.additionalProperties === false) ? { additionalProperties: false } : {}
			};
		};
		presentDiscriminatedRoot = (canonical, discriminator) => {
			const references = new JsonSchemaReferences(canonical);
			const flattened = flattenRootObjectUnion(canonical, references);
			if (discriminator === undefined || flattened === canonical) return flattened;
			const alternatives = canonical.anyOf ?? canonical.oneOf;
			if (!Array.isArray(alternatives) || alternatives.length !== 2) throw new TypeError("A presented root discriminator requires two object alternatives");
			const branches = alternatives.map((alternative) => {
				const branch = objectBranch(references, alternative);
				if (branch === undefined || branch.additionalProperties !== false) throw new TypeError("A presented root discriminator requires strict objects");
				return branch;
			});
			const requiredBranch = branches.find((branch) => requiredProperties(branch).includes(discriminator));
			const fallback = branches.find((branch) => !requiredProperties(branch).includes(discriminator));
			const literal = (branch) => {
				const properties = branch?.properties;
				const schema = isRecord(properties) ? properties[discriminator] : undefined;
				return isRecord(schema) ? schema.const : undefined;
			};
			const selected = literal(requiredBranch), otherwise = literal(fallback);
			if (requiredBranch === undefined || fallback === undefined || typeof selected !== "string" || typeof otherwise !== "string" || selected === otherwise) throw new TypeError("A presented root discriminator requires distinct literals and one default alternative");
			const properties = Object.fromEntries(Object.entries(isRecord(flattened.properties) ? flattened.properties : {}).map(([key, schema]) => {
				if (!isRecord(schema) || !Array.isArray(schema.anyOf)) return [key, schema];
				const possible = schema.anyOf.filter((alternative) => alternative !== false && !(isRecord(alternative) && isRecord(alternative.not) && Object.keys(alternative.not).length === 0));
				return [key, possible.length === 1 ? possible[0] : schema];
			}));
			const commonRequired = new Set(requiredProperties(flattened));
			const constraints = (branch) => {
				const own = isRecord(branch.properties) ? branch.properties : {};
				const differences = Object.fromEntries(Object.entries(properties).flatMap(([key, schema]) => {
					if (key === discriminator || isDeepStrictEqual(schema, own[key])) return [];
					return [[key, Object.hasOwn(own, key) ? own[key] : false]];
				}));
				const required = requiredProperties(branch).filter((key) => !commonRequired.has(key));
				return {
					...Object.keys(differences).length === 0 ? {} : { properties: differences },
					...required.length === 0 ? {} : { required }
				};
			};
			const { description: _description, ...presentation } = flattened;
			return {
				...presentation,
				properties,
				...canonical.description === undefined ? {} : { description: canonical.description },
				if: {
					properties: { [discriminator]: { const: selected } },
					required: [discriminator]
				},
				then: constraints(requiredBranch),
				else: constraints(fallback)
			};
		};
		presentInputJsonSchema = (root, describeProperty, annotations = {}) => {
			const flattened = presentDiscriminatedRoot(root, annotations.rootDiscriminator);
			const references = new JsonSchemaReferences(flattened);
			const described = describeSchema(flattened, references, describeProperty);
			return isRecord(described) ? { ...described } : flattened;
		};
	})))();
}

// dist/contracts/outputSchemaPresentation.js
var hasReference, REMOVABLE_KEYWORDS, DRAFT07_REDUCED_REFERENCE_KEYS, throughRemovableLocation, normalizationContext, normalizeAdvertisedSchema, presentOutputJsonSchema, hasLiteralReference, replaceExactPatterns;
function init_outputSchemaPresentation() {
	return (init_outputSchemaPresentation = __esmMin((() => {
		init_appendAll();
		init_jsonSchemaReferences();
		init_isRecord();
		init_advertisedDialect();
		init_portablePattern();
		init_jsonSchemaKeywords();
		hasReference = (schema) => [
			"$ref",
			"$dynamicRef",
			"$recursiveRef"
		].some((keyword) => typeof schema[keyword] === "string");
		REMOVABLE_KEYWORDS = new Set([
			"oneOf",
			"not",
			"if",
			"then",
			"else",
			"unevaluatedProperties",
			"unevaluatedItems"
		]);
		DRAFT07_REDUCED_REFERENCE_KEYS = new Set([
			"$id",
			"$schema",
			"$anchor",
			"$defs",
			"definitions",
			"description",
			"title",
			"default",
			"examples",
			"$comment"
		]);
		throughRemovableLocation = (root, path, draft07) => {
			let value = root;
			for (const [index, step] of schemaPointerSteps(path).entries()) {
				if (draft07 && step.kind !== "entry" && isRecord(value) && hasReference(value) && !DRAFT07_REDUCED_REFERENCE_KEYS.has(step.keyword)) return true;
				if (step.kind === "keyword" && REMOVABLE_KEYWORDS.has(step.keyword)) return true;
				value = typeof value === "object" && value !== null ? Reflect.get(value, path[index]) : undefined;
			}
			return false;
		};
		normalizationContext = (root) => {
			const references = new JsonSchemaReferences(root);
			const sites = new Map();
			const pending = [{
				schema: root,
				scope: references.rootScope
			}];
			const entries = [];
			while (pending.length > 0) {
				const entry = pending.pop();
				if (!isRecord(entry.schema)) continue;
				const scope = references.enter(entry.schema, entry.scope);
				let seen = sites.get(scope);
				if (seen === undefined) sites.set(scope, seen = new WeakSet());
				if (seen.has(entry.schema)) continue;
				seen.add(entry.schema);
				entries.push({
					schema: entry.schema,
					scope
				});
				for (const schema of schemaSubschemas(entry.schema, { includeDefinitions: true })) pending.push({
					schema,
					scope
				});
			}
			const indexed = new Map();
			const work = [];
			const changed = [];
			const markChanged = (fact) => {
				if (fact.changed) return;
				fact.changed = true;
				changed.push(fact);
			};
			const untracked = [];
			const factAt = (schema, inherited) => {
				if (!isRecord(schema)) return undefined;
				const scope = references.enter(schema, inherited);
				let facts = indexed.get(scope);
				if (facts === undefined) indexed.set(scope, facts = new WeakMap());
				const existing = facts.get(schema);
				if (existing !== undefined) return existing;
				const fact = {
					changed: false,
					lostEvaluation: false,
					dependents: new Set(),
					evaluationDependents: new Set()
				};
				facts.set(schema, fact);
				work.push({
					schema,
					scope,
					fact
				});
				return fact;
			};
			for (const { schema, scope } of entries) factAt(schema, scope);
			for (let index = 0; index < work.length; index++) {
				const { schema, scope, fact } = work[index];
				const ignoresSiblings = scope?.dialect === "draft-07" && typeof schema.$ref === "string";
				const projection = typeof schema.pattern === "string" ? projectPortablePattern(schema.pattern) : undefined;
				const patternChanged = projection !== undefined && (projection.kind !== "exact" || !sites.get(scope)?.has(schema) && projection.pattern !== schema.pattern);
				if (!ignoresSiblings && patternChanged) markChanged(fact);
				if (typeof schema.$ref === "string") {
					const target = references.resolve(scope, schema.$ref);
					if (target.kind === "target" && !throughRemovableLocation(scope?.root, target.path, scope?.dialect === "draft-07")) {
						const dependency = factAt(target.value, scope);
						dependency?.dependents.add(fact);
						dependency?.evaluationDependents.add(fact);
						if (dependency !== undefined && isRecord(target.value) && !sites.get(references.enter(target.value, scope))?.has(target.value)) fact.opaqueReference = dependency;
					} else if (target.kind !== "unresolved") {
						fact.opaqueReference = fact;
						markChanged(fact);
					} else untracked.push(fact);
				}
				if (scope?.dialect !== "draft-07" && (typeof schema.$dynamicRef === "string" || typeof schema.$recursiveRef === "string")) untracked.push(fact);
				if (!ignoresSiblings) for (const child of schemaSubschemas(schema, { includeDefinitions: false })) factAt(child, scope)?.dependents.add(fact);
				if (!ignoresSiblings) for (const key of [
					"allOf",
					"anyOf",
					"oneOf",
					"if",
					"then",
					"else",
					"dependentSchemas",
					"dependencies"
				]) {
					const value = schema[key];
					const children = Array.isArray(value) ? value : schemaMaps.has(key) && isRecord(value) ? Object.values(value) : [value];
					for (const child of children) factAt(child, scope)?.evaluationDependents.add(fact);
				}
			}
			if (changed.length > 0) for (const fact of untracked) {
				fact.opaqueReference = fact;
				markChanged(fact);
			}
			for (let index = 0; index < changed.length; index++) for (const dependent of changed[index].dependents) markChanged(dependent);
			const lost = [];
			for (const { schema, scope, fact } of work) if (sites.get(scope)?.has(schema) && (fact.opaqueReference?.changed || !(scope?.dialect === "draft-07" && typeof schema.$ref === "string") && factAt(schema.if, scope)?.changed)) {
				fact.lostEvaluation = true;
				lost.push(fact);
			}
			for (let index = 0; index < lost.length; index++) for (const dependent of lost[index].evaluationDependents) if (!dependent.lostEvaluation) {
				dependent.lostEvaluation = true;
				lost.push(dependent);
			}
			return {
				references,
				changed: (schema, scope) => indexed.get(scope)?.get(schema)?.changed === true,
				lostEvaluation: (schema, scope) => indexed.get(scope)?.get(schema)?.lostEvaluation === true,
				reduceReference: (schema, scope) => indexed.get(scope)?.get(schema)?.opaqueReference?.changed === true
			};
		};
		normalizeAdvertisedSchema = (value, context, inherited) => {
			if (!isRecord(value)) return {
				schema: value,
				changed: false
			};
			const owner = context ?? normalizationContext(value);
			const scope = owner.references.enter(value, context === undefined ? owner.references.rootScope : inherited);
			const normalize = (child) => normalizeAdvertisedSchema(child, owner, scope);
			const node = { ...value };
			const changed = owner.changed(value, scope);
			const normalizeMap = (map) => Object.fromEntries(Object.entries(map).map(([name, child]) => [name, normalize(child).schema]));
			for (const [key, child] of Object.entries(value)) {
				if (schemaMaps.has(key) && isRecord(child)) {
					node[key] = normalizeMap(child);
				} else if (schemaArrays.has(key) && key !== "anyOf" && key !== "oneOf" && Array.isArray(child)) {
					node[key] = child.map(normalize).map((result) => result.schema);
				} else if (schemaChildren.has(key) && key !== "not" && key !== "if" && key !== "then" && key !== "else") {
					const results = Array.isArray(child) ? child.map(normalize) : [normalize(child)];
					const nestedChanged = results.some((result) => result.changed);
					if (key === "contains" && nestedChanged && value.maxContains !== undefined) {
						delete node.maxContains;
						node.contains = results[0]?.schema;
					} else {
						node[key] = Array.isArray(child) ? results.map((result) => result.schema) : results[0]?.schema;
					}
				}
			}
			if (typeof node.pattern === "string") {
				const projected = projectPortablePattern(node.pattern);
				if (projected.kind === "unexpressible") delete node.pattern;
				else node.pattern = projected.pattern;
			}
			const negated = Object.hasOwn(value, "not") ? normalize(value.not) : undefined;
			if (negated?.changed) {
				delete node.not;
			} else if (negated !== undefined) {
				node.not = negated.schema;
			}
			const conditional = Object.hasOwn(value, "if") ? normalize(value.if) : undefined;
			const thenBranch = Object.hasOwn(value, "then") ? normalize(value.then) : undefined;
			const elseBranch = Object.hasOwn(value, "else") ? normalize(value.else) : undefined;
			if (conditional?.changed) {
				delete node.if;
				delete node.then;
				delete node.else;
			} else {
				if (conditional !== undefined) node.if = conditional.schema;
				if (thenBranch !== undefined) {
					node.then = thenBranch.schema;
				}
				if (elseBranch !== undefined) {
					node.else = elseBranch.schema;
				}
			}
			for (const combinator of ["anyOf", "oneOf"]) {
				const branches = value[combinator];
				if (!Array.isArray(branches)) continue;
				const normalized = branches.map(normalize);
				const schemas = normalized.map((result) => result.schema);
				const branchesChanged = normalized.some((result) => result.changed);
				if (combinator === "oneOf" && branchesChanged) {
					delete node.oneOf;
					if (Array.isArray(node.anyOf)) {
						const existingAllOf = Array.isArray(node.allOf) ? node.allOf : [];
						node.allOf = [...existingAllOf, { anyOf: schemas }];
					} else {
						node.anyOf = schemas;
					}
					continue;
				}
				node[combinator] = schemas;
			}
			if (owner.lostEvaluation(value, scope)) {
				delete node.unevaluatedProperties;
				delete node.unevaluatedItems;
			}
			if (owner.reduceReference(value, scope)) {
				if (scope?.dialect === "draft-07") {
					for (const key of Object.keys(node)) if (!DRAFT07_REDUCED_REFERENCE_KEYS.has(key)) delete node[key];
				} else {
					delete node.$ref;
					delete node.$dynamicRef;
					delete node.$recursiveRef;
				}
				node.description = [node.description, "This referenced schema is advertised in reduced form; the server validates the complete canonical value."].filter((text) => typeof text === "string").join(" ");
			}
			return {
				schema: node,
				changed
			};
		};
		presentOutputJsonSchema = (root) => {
			let widened = false;
			let rewritten = false;
			for (const { pattern } of advertisedSchemaPatterns(root)) {
				const projection = projectPortablePattern(pattern);
				if (projection.kind !== "exact") widened = true;
				else if (projection.pattern !== pattern) rewritten = true;
			}
			if (hasLiteralReference(root) || widened) return normalizeAdvertisedSchema(root).schema;
			return rewritten ? replaceExactPatterns(root) : root;
		};
		hasLiteralReference = (root) => {
			const pending = [root];
			const visited = new WeakSet();
			while (pending.length > 0) {
				const value = pending.pop();
				if (!isRecord(value) || visited.has(value)) continue;
				visited.add(value);
				if (typeof value.$ref === "string") {
					try {
						const reference = decodeURIComponent(value.$ref);
						if (/(?:^#\/|\/)(?:default|const|enum|examples)(?:\/|$)/u.test(reference)) return true;
					} catch {}
				}
				appendAll(pending, schemaSubschemas(value, { includeDefinitions: true }));
			}
			return false;
		};
		replaceExactPatterns = (schema) => {
			if (!isRecord(schema)) return schema;
			const rebuilt = mapSchemaChildren(schema, replaceExactPatterns);
			if (typeof rebuilt.pattern !== "string") return rebuilt;
			const projection = projectPortablePattern(rebuilt.pattern);
			if (projection.kind !== "exact" || projection.pattern === rebuilt.pattern) return rebuilt;
			return {
				...rebuilt,
				pattern: projection.pattern
			};
		};
	})))();
}

// dist/contracts/outputSchemaDefinitions.js
var RESOLUTION_KEYWORDS, DEFINITION_KEYWORDS, ALTERNATIVE_KEYWORDS, INLINE_ALTERNATIVE_BYTES, PLAIN_DEFINITION_NAME, shareOutputDefinitions, definitionKeyword, jsonStringLength, exceedsJsonArrayLength, exceedsJsonObjectLength, exceedsJsonLengthStep, exceedsJsonLength, everySchemaChild, resolvesWithinDefinitions, hoistLargeAlternatives, addReferrer, collectDefinitionReferrers, redirectWithAliases, seedMergeState, runMergeRound, mergeIdenticalDefinitions;
function init_outputSchemaDefinitions() {
	return (init_outputSchemaDefinitions = __esmMin((() => {
		init_jsonSchemaKeywords();
		init_isRecord();
		init_setJsonProperty();
		RESOLUTION_KEYWORDS = new Set([
			"$id",
			"$anchor",
			"$dynamicAnchor",
			"$dynamicRef",
			"$recursiveAnchor",
			"$recursiveRef"
		]);
		DEFINITION_KEYWORDS = ["$defs", "definitions"];
		ALTERNATIVE_KEYWORDS = new Set(["anyOf", "oneOf"]);
		INLINE_ALTERNATIVE_BYTES = 1024;
		PLAIN_DEFINITION_NAME = /^[A-Za-z0-9_.-]+$/u;
		shareOutputDefinitions = (root) => {
			const keyword = definitionKeyword(root);
			if (keyword === undefined) return root;
			const definitions = root[keyword];
			if (!isRecord(definitions)) return root;
			const prefix = `#/${keyword}/`;
			const names = new Set(Object.keys(definitions));
			if (!resolvesWithinDefinitions(root, prefix, names)) return root;
			return mergeIdenticalDefinitions(hoistLargeAlternatives(root, keyword, definitions, prefix), keyword, prefix);
		};
		definitionKeyword = (root) => {
			let found;
			for (const keyword of DEFINITION_KEYWORDS) {
				if (!Object.hasOwn(root, keyword)) continue;
				if (found !== undefined) return undefined;
				found = keyword;
			}
			return found;
		};
		jsonStringLength = (text) => {
			let len = 2;
			for (let i = 0; i < text.length; i++) {
				const code = text.charCodeAt(i);
				if (code === 34 || code === 92 || code < 32 || code >= 55296 && code <= 57343) return JSON.stringify(text).length;
				len += 1;
			}
			return len;
		};
		exceedsJsonArrayLength = (items, limit, used) => {
			used.total += 2;
			if (used.total > limit) return true;
			for (let i = 0; i < items.length; i++) {
				if (i > 0) {
					used.total += 1;
					if (used.total > limit) return true;
				}
				const item = items[i];
				if (item === undefined || typeof item === "function" || typeof item === "symbol") {
					used.total += 4;
					if (used.total > limit) return true;
					continue;
				}
				if (exceedsJsonLengthStep(item, limit, used)) return true;
			}
			return false;
		};
		exceedsJsonObjectLength = (object, limit, used) => {
			if (typeof object.toJSON === "function") {
				const text = JSON.stringify(object);
				used.total += text === undefined ? 0 : text.length;
				return used.total > limit;
			}
			used.total += 2;
			if (used.total > limit) return true;
			let first = true;
			for (const key in object) {
				if (!Object.hasOwn(object, key)) continue;
				const child = object[key];
				if (child === undefined || typeof child === "function" || typeof child === "symbol") continue;
				if (!first) {
					used.total += 1;
					if (used.total > limit) return true;
				}
				first = false;
				used.total += jsonStringLength(key) + 1;
				if (used.total > limit || exceedsJsonLengthStep(child, limit, used)) return true;
			}
			return false;
		};
		exceedsJsonLengthStep = (value, limit, used) => {
			if (typeof value === "string") {
				used.total += jsonStringLength(value);
				return used.total > limit;
			}
			if (value === null || typeof value !== "object") {
				const serialized = JSON.stringify(value);
				used.total += serialized === undefined ? 4 : serialized.length;
				return used.total > limit;
			}
			if (Array.isArray(value)) return exceedsJsonArrayLength(value, limit, used);
			return exceedsJsonObjectLength(value, limit, used);
		};
		exceedsJsonLength = (value, limit) => exceedsJsonLengthStep(value, limit, { total: 0 });
		everySchemaChild = (node, visit) => {
			for (const key in node) {
				if (!Object.hasOwn(node, key)) continue;
				const value = node[key];
				if (schemaMaps.has(key)) {
					if (!isRecord(value)) continue;
					for (const name in value) {
						if (Object.hasOwn(value, name) && !visit(value[name])) return false;
					}
				} else {
					const singleton = schemaChildren.has(key);
					if (!singleton && !schemaArrays.has(key)) continue;
					if (Array.isArray(value)) {
						for (let i = 0; i < value.length; i++) {
							if (!visit(value[i])) return false;
						}
					} else if (singleton && !visit(value)) {
						return false;
					}
				}
			}
			return true;
		};
		resolvesWithinDefinitions = (schema, prefix, names) => {
			const visit = (schema) => {
				if (!isRecord(schema)) return true;
				for (const keyword in schema) {
					if (!Object.hasOwn(schema, keyword)) continue;
					if (RESOLUTION_KEYWORDS.has(keyword)) return false;
				}
				if (Object.hasOwn(schema, "$ref")) {
					const reference = schema.$ref;
					if (typeof reference !== "string" || !reference.startsWith(prefix)) return false;
					const name = reference.slice(prefix.length);
					if (!PLAIN_DEFINITION_NAME.test(name) || !names.has(name)) return false;
				}
				return everySchemaChild(schema, visit);
			};
			return visit(schema);
		};
		hoistLargeAlternatives = (root, keyword, definitions, prefix) => {
			const hoisted = {};
			let hasHoisted = false;
			const names = new Set(Object.keys(definitions));
			let next = 0;
			const freshName = () => {
				let name;
				do
					name = `__branch${next++}`;
				while (names.has(name));
				names.add(name);
				return name;
			};
			const visit = (schema, own) => {
				if (!isRecord(schema)) return schema;
				return mapSchemaChildren(schema, (child, parent) => {
					const rebuilt = visit(child);
					if (!ALTERNATIVE_KEYWORDS.has(parent) || !isRecord(rebuilt) || Object.hasOwn(rebuilt, "$ref") || !exceedsJsonLength(rebuilt, 1024)) return rebuilt;
					const name = freshName();
					setJsonProperty(hoisted, name, rebuilt);
					hasHoisted = true;
					return { $ref: `${prefix}${name}` };
				}, own);
			};
			let rebuiltDefinitions;
			for (const name in definitions) {
				if (!Object.hasOwn(definitions, name)) continue;
				const body = definitions[name];
				const rebuilt = visit(body);
				if (rebuilt !== body) {
					if (rebuiltDefinitions === undefined) rebuiltDefinitions = { ...definitions };
					setJsonProperty(rebuiltDefinitions, name, rebuilt);
				}
			}
			const rebuiltRoot = visit(root, keyword);
			if (!hasHoisted && rebuiltDefinitions === undefined && rebuiltRoot === root) return root;
			return {
				...rebuiltRoot,
				[keyword]: hasHoisted ? {
					...rebuiltDefinitions ?? definitions,
					...hoisted
				} : rebuiltDefinitions ?? definitions
			};
		};
		addReferrer = (referrers, target, caller) => {
			let set = referrers.get(target);
			if (set === undefined) {
				set = new Set();
				referrers.set(target, set);
			}
			set.add(caller);
		};
		collectDefinitionReferrers = (caller, node, prefix, referrers) => {
			const visit = (node) => {
				if (!isRecord(node)) return true;
				if (Object.hasOwn(node, "$ref")) {
					const reference = node.$ref;
					if (typeof reference === "string" && reference.startsWith(prefix)) addReferrer(referrers, reference.slice(prefix.length), caller);
				}
				return everySchemaChild(node, visit);
			};
			visit(node);
		};
		redirectWithAliases = (node, aliases, prefix, onTarget, ownKeyword) => {
			if (!isRecord(node)) return node;
			const rebuilt = mapSchemaChildren(node, (child) => redirectWithAliases(child, aliases, prefix, onTarget), ownKeyword);
			if (!Object.hasOwn(rebuilt, "$ref")) return rebuilt;
			const reference = rebuilt.$ref;
			if (typeof reference !== "string" || !reference.startsWith(prefix)) return rebuilt;
			const target = aliases.get(reference.slice(prefix.length));
			if (target === undefined) return rebuilt;
			onTarget?.(target);
			return {
				...rebuilt,
				$ref: `${prefix}${target}`
			};
		};
		seedMergeState = (definitions, prefix) => {
			const order = new Map();
			const live = new Map();
			const bodyText = new Map();
			const firstByBody = new Map();
			const referrers = new Map();
			const finalAlias = new Map();
			let index = 0;
			for (const name in definitions) {
				if (!Object.hasOwn(definitions, name)) continue;
				order.set(name, index++);
				const body = definitions[name];
				const text = JSON.stringify(body);
				const first = firstByBody.get(text);
				if (first === undefined) {
					firstByBody.set(text, name);
					bodyText.set(name, text);
					live.set(name, body);
				} else {
					finalAlias.set(name, first);
				}
			}
			if (finalAlias.size > 0) {
				for (const [name, body] of live) collectDefinitionReferrers(name, body, prefix, referrers);
			}
			return {
				order,
				live,
				bodyText,
				firstByBody,
				referrers,
				finalAlias
			};
		};
		runMergeRound = (state, roundMerged, prefix) => {
			const dirtySet = new Set();
			for (const loser of roundMerged.keys()) {
				const callers = state.referrers.get(loser);
				if (callers === undefined) continue;
				for (const caller of callers) {
					if (state.live.has(caller)) dirtySet.add(caller);
				}
			}
			const nextMerged = new Map();
			if (dirtySet.size === 0) return nextMerged;
			const dirty = [...dirtySet].sort((left, right) => state.order.get(left) - state.order.get(right));
			for (const name of dirty) {
				state.firstByBody.delete(state.bodyText.get(name));
				const nextBody = redirectWithAliases(state.live.get(name), roundMerged, prefix, (target) => addReferrer(state.referrers, target, name));
				state.live.set(name, nextBody);
			}
			for (const name of dirty) {
				const text = JSON.stringify(state.live.get(name));
				const existing = state.firstByBody.get(text);
				if (existing === undefined) {
					state.firstByBody.set(text, name);
					state.bodyText.set(name, text);
					continue;
				}
				const nameWins = state.order.get(name) < state.order.get(existing);
				const winner = nameWins ? name : existing;
				const loser = nameWins ? existing : name;
				if (nameWins) {
					state.firstByBody.set(text, winner);
					state.bodyText.set(winner, text);
				}
				state.bodyText.delete(loser);
				state.live.delete(loser);
				nextMerged.set(loser, winner);
				state.finalAlias.set(loser, winner);
			}
			return nextMerged;
		};
		mergeIdenticalDefinitions = (root, keyword, prefix) => {
			const definitions = root[keyword];
			const state = seedMergeState(definitions, prefix);
			let roundMerged = state.finalAlias;
			while (roundMerged.size > 0) roundMerged = runMergeRound(state, roundMerged, prefix);
			if (state.finalAlias.size === 0) return root;
			for (const [loser, initial] of state.finalAlias) {
				let target = initial;
				while (state.finalAlias.has(target)) target = state.finalAlias.get(target);
				state.finalAlias.set(loser, target);
			}
			const mergedDefinitions = {};
			for (const [name, body] of state.live) setJsonProperty(mergedDefinitions, name, body);
			const redirectedRoot = redirectWithAliases(root, state.finalAlias, prefix, undefined, keyword);
			return {
				...redirectedRoot,
				[keyword]: mergedDefinitions
			};
		};
	})))();
}

// dist/contracts/toolSchemaMetadata.js
var advertisedInputSchemas, advertisedOutputSchemas, oncePerContract, COMPLETE_OBSERVATION_GUIDANCE, presentAnnotatedInput, objectRoot, toolInputSchemaWithMetadata, advertisedInputJsonSchema, deliveredOutputSchema, toolOutputSchemaWithMetadata, advertisedOutputJsonSchema, OBJECT_ROOT_OUTPUT_STUB, hasGuaranteedObjectOutputRoot, omitAdvertisedOutputJsonSchema, transformAdvertisedInputJsonSchema, hasRelativeSchemaReference, withAdvertisedJsonSchema, memoizeByTarget;
function init_toolSchemaMetadata() {
	return (init_toolSchemaMetadata = __esmMin((() => {
		init_jsonSchemaReferences();
		init_advertisedInputExamples();
		init_inputSchemaPresentation();
		init_propertyFallbackDescriptions();
		init_outputSchemaPresentation();
		init_jsonSchemaKeywords();
		init_canonicalDigest();
		init_outputSchemaDefinitions();
		init_evidenceInputContract();
		init_isRecord();
		init_schemaAnnotations();
		init_agentResultBudget();
		init_retainedViewOperations();
		advertisedInputSchemas = new WeakMap();
		advertisedOutputSchemas = new WeakMap();
		oncePerContract = (cache, contract, build) => {
			const cached = cache.get(contract);
			if (cached !== undefined) return cached;
			const built = build();
			cache.set(contract, built);
			return built;
		};
		COMPLETE_OBSERVATION_GUIDANCE = "Pass the complete returned normalized_result unchanged. Its fields are omitted from this declaration; the server still validates the complete canonical observation.";
		presentAnnotatedInput = ({ zodSchema, jsonSchema }) => {
			if (isDeclaredEvidenceRecord(zodSchema)) {
				const description = typeof jsonSchema.description === "string" ? jsonSchema.description : undefined;
				for (const key of Object.keys(jsonSchema)) delete jsonSchema[key];
				Object.assign(jsonSchema, {
					...description === undefined ? {} : { description },
					anyOf: [{
						type: "object",
						properties: {
							kind: {
								type: "string",
								enum: ["retained-evidence"]
							},
							evidence_id: { type: "string" }
						},
						required: ["kind", "evidence_id"],
						additionalProperties: false
					}, { type: "object" }]
				});
				return;
			}
			if (schemaAnnotations(zodSchema)?.completeObservation !== true) return;
			if (jsonSchema.type !== "object") throw new TypeError("A complete observation annotation requires an object schema");
			const description = [jsonSchema.description, COMPLETE_OBSERVATION_GUIDANCE].filter((text) => typeof text === "string").join(" ");
			for (const key of Object.keys(jsonSchema)) delete jsonSchema[key];
			Object.assign(jsonSchema, {
				type: "object",
				description
			});
		};
		objectRoot = ({ $defs, ...root }) => ({
			...root,
			type: "object",
			...$defs === undefined ? {} : { $defs }
		});
		toolInputSchemaWithMetadata = (contract) => oncePerContract(advertisedInputSchemas, contract, () => withAdvertisedJsonSchema(contract.inputSchema, "input", (project) => (options) => {
			const inline = project({
				...options,
				libraryOptions: {
					...options.libraryOptions,
					reused: "inline",
					override: presentAnnotatedInput
				}
			});
			const examples = advertisedInputExamples(contract);
			const presented = presentInputJsonSchema(inline, fallbackPropertyDescription, schemaAnnotations(contract.inputSchema));
			const sourceGuidance = getEvidenceInputContract(contract.inputSchema).hasEvidence ? "Declared Evidence fields accept complete records or {\"kind\":\"retained-evidence\",\"evidence_id\":\"ev_...\"}. For a complete source, use the summary's parent_evidence_id." : undefined;
			return {
				...presented,
				...sourceGuidance === undefined ? {} : { description: [presented.description, sourceGuidance].filter((text) => typeof text === "string").join(" ") },
				...examples.length === 0 ? {} : { examples }
			};
		}));
		advertisedInputJsonSchema = (contract) => toolInputSchemaWithMetadata(contract)["~standard"].jsonSchema.input({ target: "draft-2020-12" });
		deliveredOutputSchema = (contract) => isAgentBudgetOperation(contract.name) ? presentObjectRoot(z.union([contract.outputSchema, agentBudgetSummaryResultOf(contract.outputSchema)])) : contract.outputSchema;
		toolOutputSchemaWithMetadata = (contract) => oncePerContract(advertisedOutputSchemas, contract, () => {
			const delivered = deliveredOutputSchema(contract);
			return withAdvertisedJsonSchema(delivered, "output", (project) => (options) => {
				const projected = project({
					...options,
					libraryOptions: {
						reused: "ref",
						...options.libraryOptions
					}
				});
				const shared = shareOutputDefinitions(presentOutputJsonSchema(schemaAnnotations(delivered)?.objectRoot === true ? objectRoot(projected) : projected));
				if ("$id" in shared || hasRelativeSchemaReference(shared)) return shared;
				return {
					...shared,
					$id: `urn:rea:tool-output:sha256:${digestCanonicalValue({
						target: options.target,
						schema: shared
					}, "Tool output schema")}`
				};
			});
		});
		advertisedOutputJsonSchema = (contract, target = "draft-2020-12") => toolOutputSchemaWithMetadata(contract)["~standard"].jsonSchema.output({ target });
		OBJECT_ROOT_OUTPUT_STUB = Object.freeze({ type: "object" });
		hasGuaranteedObjectOutputRoot = (schema) => schema instanceof z.ZodObject || schema instanceof z.core.$ZodType && schemaAnnotations(schema)?.objectRoot === true;
		omitAdvertisedOutputJsonSchema = (schema) => {
			const standard = Reflect.get(schema, "~standard");
			if (!isRecord(standard)) return schema;
			const jsonSchema = Reflect.get(standard, "jsonSchema");
			if (!isRecord(jsonSchema)) return schema;
			if (typeof Reflect.get(jsonSchema, "output") !== "function") return schema;
			return {
				...schema,
				"~standard": {
					...standard,
					jsonSchema: {
						...jsonSchema,
						output: () => OBJECT_ROOT_OUTPUT_STUB
					}
				}
			};
		};
		transformAdvertisedInputJsonSchema = (schema, transform, resolveCached) => {
			const standard = Reflect.get(schema, "~standard");
			if (!isRecord(standard)) return schema;
			const jsonSchema = Reflect.get(standard, "jsonSchema");
			if (!isRecord(jsonSchema)) return schema;
			const project = Reflect.get(jsonSchema, "input");
			if (typeof project !== "function") return schema;
			const byTarget = new Map();
			const transformedInput = (options) => {
				const target = Reflect.get(options, "target");
				const cacheable = typeof target === "string" && Reflect.get(options, "libraryOptions") === undefined;
				if (cacheable) {
					const cached = byTarget.get(target);
					if (cached !== undefined) return cached;
					const seeded = resolveCached?.(target);
					if (seeded !== undefined) {
						byTarget.set(target, seeded);
						return seeded;
					}
				}
				const projected = project(options);
				const transformed = isRecord(projected) ? transform(projected) : projected;
				if (cacheable && isRecord(transformed)) byTarget.set(target, transformed);
				return transformed;
			};
			return {
				...schema,
				"~standard": {
					...standard,
					jsonSchema: {
						...jsonSchema,
						input: transformedInput
					}
				}
			};
		};
		hasRelativeSchemaReference = (schema) => {
			const references = new JsonSchemaReferences(schema);
			const pending = [{
				value: schema,
				scope: references.rootScope,
				position: "schema"
			}];
			const visited = new WeakMap();
			while (pending.length > 0) {
				const entry = pending.pop();
				const current = entry.value;
				if (current === null || typeof current !== "object") continue;
				const { position } = entry;
				const scope = position !== "map" && isRecord(current) ? references.enter(current, entry.scope) : entry.scope;
				if (scope === undefined) return true;
				let positions = visited.get(scope);
				if (positions === undefined) {
					positions = {
						schema: new WeakSet(),
						map: new WeakSet(),
						unknown: new WeakSet()
					};
					visited.set(scope, positions);
				}
				if (positions[position].has(current)) continue;
				positions[position].add(current);
				if (Array.isArray(current)) {
					for (const value of current) pending.push({
						value,
						scope,
						position
					});
					continue;
				}
				for (const [key, value] of Object.entries(current)) {
					if (position !== "map" && [
						"$id",
						"$ref",
						"$dynamicRef",
						"$recursiveRef"
					].includes(key) && typeof value === "string") {
						if (key === "$dynamicRef" || key === "$recursiveRef") return true;
						if (!value.startsWith("#") && !URL.canParse(value)) return true;
						if (key !== "$id" && value.startsWith("#")) {
							const target = references.resolve(scope, value);
							if (target.kind === "unresolved") return true;
							if (target.kind === "target") pending.push({
								value: target.value,
								scope,
								position: "schema"
							});
						}
					}
					if (position === "schema" && schemaLiteralValues.has(key)) continue;
					const childPosition = position === "map" ? "schema" : position === "schema" && schemaMaps.has(key) ? "map" : position === "schema" && (schemaArrays.has(key) || schemaChildren.has(key)) ? "schema" : "unknown";
					if (value !== null && typeof value === "object") pending.push({
						value,
						scope,
						position: childPosition
					});
				}
			}
			return false;
		};
		withAdvertisedJsonSchema = (canonical, io, advertise) => {
			const schema = canonical.meta(z.globalRegistry.get(canonical) ?? {});
			const standard = schema["~standard"];
			const project = standard.jsonSchema?.[io];
			if (project === undefined) throw new TypeError(`Tool ${io} schema does not expose Standard JSON Schema`);
			Object.defineProperty(schema, "~standard", { value: {
				...standard,
				jsonSchema: {
					...standard.jsonSchema,
					[io]: memoizeByTarget(advertise(project))
				}
			} });
			return schema;
		};
		memoizeByTarget = (project) => {
			const byTarget = new Map();
			return (options) => {
				if (options.libraryOptions !== undefined) return project(options);
				const cached = byTarget.get(options.target);
				if (cached !== undefined) return cached;
				const projected = project(options);
				byTarget.set(options.target, projected);
				return projected;
			};
		};
	})))();
}

export { advertisedInputJsonSchema, advertisedOutputJsonSchema, init_toolSchemaMetadata, transformAdvertisedInputJsonSchema };