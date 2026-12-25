import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCancelledError, AnalysisError, AnalysisInputError, AnalysisResourceConstraintError, ArtifactOperationError, Budget, asRecord, cancelledBy, carriedReason, fixedAllowanceOptions, init_analysisErrorBase, init_analysisErrorCore, init_artifactOperationError, init_budget, init_fixedAllowanceRemediation, init_isRecord, init_jsonValue, jsonValueValidationSteps, measuredHeapConstraint, unsupportedTarget } from "./cliOutput-BEhRRYpR.js";
import { init_canonicalDigest, prefixedCanonicalId } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { getHeapStatistics } from "node:v8";
import { ArtifactReaderFailure, artifactFileCancellationError, artifactFilePrimaryFacts, init_ArtifactFileOperation, init_ArtifactReader, init_StableArtifactFailure, init_readStableArtifact, init_resources, projectSelectedArtifactFileFailure, projectStableArtifactFailure, readStableArtifact, readerIntegrityFailure, stableArtifactInputOptions } from "./resources-CK9M-Lve.js";
import { escapeJsonPointerToken, init_jsonPointer, jsonPointerSyntaxProblem, jsonPointerTokens } from "./jsonPointer-CH6Fls3q.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { init_recordedTransportUrl, parseRecordedTransportUrl } from "./recordedTransportUrl-BO7KZMBJ.js";
import { init_JsonInputFile, init_Utf8JsonInput, nativeJsonParseRequiredBytes, parseUtf8Json } from "./JsonInputFile-DwA-KRni.js";
import { setImmediate } from "node:timers/promises";
import { completeProviderEvidence, init_ProviderOperationExecution } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { API_CONTRACT_FACT_BYTES, API_CONTRACT_OPERATION, API_CONTRACT_PROVIDER, apiContractFileBytesLimit, apiContractSchema, init_apiContract, init_apiContractQuery, inspectApiContractInputSchema } from "./playwrightTraceSummarySchemas-D2_hm8EB.js";

// dist/domain/apiContract/contractFactAllowance.js
var contractFactAllowance;
function init_contractFactAllowance() {
	return (init_contractFactAllowance = __esmMin((() => {
		init_fixedAllowanceRemediation();
		init_apiContract();
		contractFactAllowance = fixedAllowanceOptions("The API contract retained-facts allowance", "parser", {
			limit: API_CONTRACT_FACT_BYTES,
			unit: "bytes",
			narrowing: "Select smaller complete contract documents. Page size does not raise the parser allowance; retain any partial observation returned with the refusal."
		});
	})))();
}

// dist/domain/apiContract/parseApiContract.js
function* additionalOperations(value, context, inventory) {
	const { pointer } = context;
	const operations = asRecord(value);
	if (operations === undefined) return inventory.diagnostic("invalid-additional-operations", pointer, "additionalOperations must be an object mapping HTTP method tokens to Operation Objects.");
	let examined = 0;
	for (const method in operations) {
		if (!Object.hasOwn(operations, method)) continue;
		if (examined++ % 128 === 0) yield;
		const admitted = inventory.reserve(512 + method.length * 24);
		if (!admitted.ok) return admitted;
		const source = `${pointer}/${escapeJsonPointerToken(method)}`;
		const reserved = reservedAdditionalMethods.has(method);
		const added = !httpToken.test(method) || reserved ? inventory.diagnostic("invalid-additional-method", source, "The additional HTTP method is not a token or duplicates a fixed method; it is not treated as a valid operation.") : inventory.operation(operations[method], {
			...context,
			method,
			pointer: source
		});
		if (!added.ok) return added;
	}
	return ok(undefined);
}
function* resolvePathItem(first, root, inventory) {
	const sources = [first];
	const seen = new Set([first.item]);
	const fields = new Set();
	let current = first;
	while (true) {
		yield;
		for (const key in current.item) {
			if (key === "$ref" || !Object.hasOwn(current.item, key)) continue;
			const admitted = inventory.reserve(32 + key.length * 2);
			if (!admitted.ok) return admitted;
			if (fields.has(key)) return ok({
				reason: "conflicting-fields",
				sources
			});
			fields.add(key);
			if (fields.size % 128 === 0) yield;
		}
		if (!Object.hasOwn(current.item, "$ref")) return ok({
			sources,
			targetPointer: sources[1].pointer
		});
		const reference = current.item.$ref;
		if (typeof reference !== "string") return ok({
			reason: "invalid-target",
			sources
		});
		if (!reference.startsWith("#")) return ok({
			reason: "external-reference",
			sources
		});
		const admitted = inventory.reserve(256 + reference.length * 24);
		if (!admitted.ok) return admitted;
		const pointer = localPointer(reference);
		if (pointer === undefined) return ok({
			reason: "invalid-fragment",
			sources
		});
		const target = pointerTarget(root, pointer);
		if (target === undefined) return ok({
			reason: "missing-target",
			sources
		});
		const item = asRecord(target);
		if (item === undefined) return ok({
			reason: "invalid-target",
			sources
		});
		if (seen.has(item)) return ok({
			reason: "cyclic-reference",
			sources
		});
		seen.add(item);
		current = {
			item,
			pointer
		};
		sources.push(current);
	}
}
function* pathItem(value, context) {
	const { inventory, root, path, pointer, modern } = context;
	const item = asRecord(value);
	if (item === undefined) return inventory.diagnostic("invalid-path-item", pointer, "Path Item must be an object; its operations are unknown.");
	const first = {
		item,
		pointer
	};
	const hasReference = Object.hasOwn(item, "$ref");
	let sources = [first];
	let unresolvedReference = hasReference;
	if (hasReference) {
		const resolved = typeof item.$ref === "string" ? yield* resolvePathItem(first, root, inventory) : ok(undefined);
		if (!resolved.ok) return resolved;
		const added = inventory.reference(path, `${pointer}/$ref`, item.$ref, resolved.value);
		if (!added.ok) return added;
		if (resolved.value !== undefined) {
			sources = resolved.value.sources;
			unresolvedReference = "reason" in resolved.value;
		}
	}
	const seenMethods = unresolvedReference ? new Set() : undefined;
	for (const source of sources) {
		const referenced = source !== first;
		if (referenced && Object.hasOwn(source.item, "$ref") && typeof source.item.$ref !== "string") {
			const diagnostic = inventory.invalidPathReference(`${source.pointer}/$ref`);
			if (!diagnostic.ok) return diagnostic;
		}
		const added = yield* pathItemFields(source.item, {
			path,
			pointer: source.pointer,
			unresolvedReference,
			referenced,
			seenMethods
		}, inventory, modern);
		if (!added.ok) return added;
	}
	return ok(undefined);
}
function* pathItemFields(item, context, inventory, modern) {
	const { pointer } = context;
	const fixedMethods = modern ? modernMethods : methods;
	let examined = 0;
	for (const key in item) {
		if (!Object.hasOwn(item, key)) continue;
		if (examined++ % 128 === 0) yield;
		if (fixedMethods.includes(key)) {
			const added = inventory.operation(item[key], {
				...context,
				method: key.toUpperCase(),
				pointer: `${pointer}/${key}`
			});
			if (!added.ok) return added;
		} else if (key === "additionalOperations" && modern) {
			const added = yield* additionalOperations(item[key], {
				...context,
				pointer: `${pointer}/${key}`
			}, inventory);
			if (!added.ok) return added;
		} else if (!pathMetadata.has(key) && !key.startsWith("x-")) {
			const admitted = inventory.reserve(512 + key.length * 24);
			if (!admitted.ok) return admitted;
			const diagnosed = inventory.diagnostic("unknown-path-item-field", `${pointer}/${escapeJsonPointerToken(key)}`, "This field is not an operation or a recognized Path Item field in the selected OpenAPI minor version.");
			if (!diagnosed.ok) return diagnosed;
		}
	}
	return ok(undefined);
}
function* collectPaths(sourcePaths, root, inventory, context, modern) {
	for (const path in sourcePaths) {
		if (!Object.hasOwn(sourcePaths, path) || path.startsWith("x-")) continue;
		yield;
		const admitted = inventory.reserve(512 + path.length * 16);
		if (!admitted.ok) return admitted;
		const pointer = `/paths/${escapeJsonPointerToken(path)}`;
		const read = path.startsWith("/") ? yield* pathItem(sourcePaths[path], {
			inventory,
			root,
			path,
			pointer,
			modern
		}) : inventory.diagnostic("invalid-path-key", pointer, "A Paths entry must start with /; it was not interpreted as an endpoint.");
		if (!read.ok) return read;
		context.examined++;
	}
	return ok(undefined);
}
function* parseApiContractSteps(value, artifact) {
	const root = asRecord(value);
	if (root === undefined || typeof root.openapi !== "string") return err(new AnalysisInputError(API_CONTRACT_OPERATION, undefined, [{
		path: ["path"],
		reason: "invalid_format",
		message: "Expected an OpenAPI JSON object with an openapi version string."
	}]));
	const version = /^3\.([012])\.(?:0|[1-9][0-9]*)$/u.exec(root.openapi);
	if (version === null) return err(unsupportedTarget(API_CONTRACT_OPERATION, artifact.path, "openapi", "Only OpenAPI 3.0, 3.1 and 3.2 JSON documents are supported."));
	const inventory = new ContractInventory(artifact);
	const versionAdmitted = inventory.reserve(root.openapi.length * 12);
	if (!versionAdmitted.ok) return versionAdmitted;
	const info = infoFacts(root, inventory);
	if (!info.ok) return info;
	const paths = asRecord(root.paths);
	const pathsState = paths !== undefined ? "object" : Object.hasOwn(root, "paths") ? "malformed" : "absent";
	const context = {
		openapi: root.openapi,
		info: info.value,
		pathsState,
		examined: 0
	};
	const interrupted = (error) => {
		const retainedRows = inventory.operations.length + inventory.references.length + inventory.diagnostics.length;
		if (retainedRows > 0) error.retainPartialObservation(contractReport(inventory, context, true));
		return err(error);
	};
	if (pathsState === "malformed" || pathsState === "absent" && version[1] === "0") {
		const diagnosed = inventory.diagnostic("invalid-paths", "/paths", "paths must be an object and is required for OpenAPI 3.0; a missing or malformed inventory is not proof of zero operations.");
		if (!diagnosed.ok) return interrupted(diagnosed.error);
	}
	try {
		const read = yield* collectPaths(paths ?? {}, root, inventory, context, version[1] === "2");
		if (!read.ok) return interrupted(read.error);
	} catch (cause) {
		if (cause instanceof AnalysisCancelledError) return interrupted(cause);
		throw cause;
	}
	return ok(contractReport(inventory, context));
}
var methods, modernMethods, reservedAdditionalMethods, pathMetadata, httpToken, ContractInventory, infoFacts, localPointer, ARRAY_INDEX_TOKEN, pointerTarget, contractReport;
function init_parseApiContract() {
	return (init_parseApiContract = __esmMin((() => {
		init_contractFactAllowance();
		init_budget();
		init_jsonPointer();
		init_analysisErrorCore();
		init_canonicalDigest();
		init_result();
		init_recordedTransportUrl();
		init_apiContract();
		init_isRecord();
		methods = [
			"get",
			"put",
			"post",
			"delete",
			"options",
			"head",
			"patch",
			"trace"
		];
		modernMethods = [...methods, "query"];
		reservedAdditionalMethods = new Set(modernMethods.map((method) => method.toUpperCase()));
		pathMetadata = new Set([
			"$ref",
			"summary",
			"description",
			"servers",
			"parameters"
		]);
		httpToken = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/u;
		ContractInventory = class {
			artifact;
			operations = [];
			references = [];
			diagnostics = [];
			#diagnosticPointers = new Map();
			#retainedBytes = new Budget(API_CONTRACT_FACT_BYTES);
			constructor(artifact) {
				this.artifact = artifact;
			}
			reserve(bytes) {
				return this.#retainedBytes.tryCharge(bytes) ? ok(undefined) : err(new AnalysisResourceConstraintError(API_CONTRACT_OPERATION, "memory", "API contract declarations exceed the retained-facts representation allowance.", { representation_bytes: API_CONTRACT_FACT_BYTES }, contractFactAllowance));
			}
			invalidPathReference(pointer) {
				return this.diagnostic("invalid-path-reference", pointer, "Path Item $ref must be a string; reference resolution was not attempted.");
			}
			diagnostic(code, pointer, message) {
				const known = this.#diagnosticPointers.get(code);
				if (known?.has(pointer)) return ok(undefined);
				const admitted = this.reserve(1024 + pointer.length * 12);
				if (!admitted.ok) return admitted;
				if (known === undefined) this.#diagnosticPointers.set(code, new Set([pointer]));
				else known.add(pointer);
				this.diagnostics.push({
					diagnostic_id: prefixedCanonicalId("api_contract_diagnostic", [
						this.artifact.sha256,
						pointer,
						code
					]),
					source_pointer: pointer,
					code,
					message
				});
				return ok(undefined);
			}
			reference(path, pointer, value, resolution) {
				const admitted = this.reserve(1024 + path.length * 12 + pointer.length * 12 + (resolution && "targetPointer" in resolution ? resolution.targetPointer.length * 12 : 0) + (typeof value === "string" ? value.length * 12 : 0));
				if (!admitted.ok) return admitted;
				const credentials = typeof value === "string" ? parseRecordedTransportUrl(value).credentials : null;
				const reference = typeof value !== "string" || credentials === "ambiguous" ? null : credentials === null ? value : value.slice(0, credentials.start) + value.slice(credentials.end);
				this.references.push({
					reference_id: prefixedCanonicalId("api_path_reference", [this.artifact.sha256, pointer]),
					path,
					source_pointer: pointer,
					reference,
					credential_redacted: credentials !== null,
					...resolution && "targetPointer" in resolution ? {
						state: "resolved",
						target_pointer: resolution.targetPointer
					} : {
						state: typeof value === "string" ? "unresolved" : "malformed",
						...resolution && "reason" in resolution ? { reason: resolution.reason } : {}
					}
				});
				return typeof value === "string" ? ok(undefined) : this.invalidPathReference(pointer);
			}
			operation(value, slot) {
				const object = asRecord(value);
				const declaredId = typeof object?.operationId === "string" ? object.operationId : null;
				if (!slot.seenMethods?.has(slot.method)) {
					slot.seenMethods?.add(slot.method);
					const admitted = this.reserve(1536 + slot.path.length * 32 + slot.method.length * 24 + (slot.referenced ? slot.pointer.length * 12 : 0) + (declaredId?.length ?? 0) * 12);
					if (!admitted.ok) return admitted;
					const reason = object === undefined ? "malformed-operation" : slot.unresolvedReference ? "unresolved-path-item-reference" : null;
					this.operations.push({
						operation_id: prefixedCanonicalId("api_operation", [
							this.artifact.sha256,
							slot.pointer,
							...slot.referenced ? [slot.path] : []
						]),
						operation_key: prefixedCanonicalId("api_operation_key", [slot.path, slot.method]),
						method: slot.method,
						path: slot.path,
						declared_id: declaredId,
						source_pointer: slot.pointer,
						state: reason === null ? "declared" : "unknown",
						reason
					});
				}
				if (object === undefined) return this.diagnostic("invalid-operation", slot.pointer, "The method's value is not an Operation Object.");
				if (Object.hasOwn(object, "operationId") && declaredId === null) return this.diagnostic("invalid-operation-id", `${slot.pointer}/operationId`, "operationId is present but is not a string; its identity remains unavailable.");
				return ok(undefined);
			}
		};
		infoFacts = (root, inventory) => {
			const info = asRecord(root.info);
			const title = typeof info?.title === "string" ? info.title : null;
			const version = typeof info?.version === "string" ? info.version : null;
			const admitted = inventory.reserve(4096 + inventory.artifact.path.length * 12 + (title?.length ?? 0) * 12 + (version?.length ?? 0) * 12);
			if (!admitted.ok) return admitted;
			if (info === undefined || title === null || version === null) {
				const diagnosed = inventory.diagnostic("invalid-info", "/info", "Info title/version are not both present strings; usable metadata and operation slots are retained without claiming a valid OpenAPI document.");
				if (!diagnosed.ok) return diagnosed;
			}
			return ok({
				title,
				version
			});
		};
		localPointer = (reference) => {
			try {
				const pointer = decodeURIComponent(reference.slice(1));
				if (pointer.startsWith("/") && jsonPointerSyntaxProblem(pointer) === null) return pointer;
			} catch {}
			return undefined;
		};
		ARRAY_INDEX_TOKEN = /^(?:0|[1-9][0-9]*)$/u;
		pointerTarget = (root, pointer) => {
			let value = root;
			for (const token of jsonPointerTokens(pointer)) {
				const container = asRecord(value) ?? (Array.isArray(value) ? value : undefined);
				if (container === undefined || !Object.hasOwn(container, token)) return undefined;
				if (Array.isArray(container) && !ARRAY_INDEX_TOKEN.test(token)) return undefined;
				value = container[token];
			}
			return value;
		};
		contractReport = (inventory, context, incomplete = false) => {
			const artifact = inventory.artifact;
			let declared = 0;
			for (const operation of inventory.operations) if (operation.state === "declared") declared++;
			let unresolved = 0;
			for (const reference of inventory.references) if (reference.state !== "resolved") unresolved++;
			return {
				contract_id: `api_contract_${artifact.sha256}`,
				format: "openapi-json",
				openapi: context.openapi,
				artifact,
				info: context.info,
				operations: inventory.operations,
				path_item_references: inventory.references,
				diagnostics: inventory.diagnostics,
				summary: {
					operation_slots: inventory.operations.length,
					declared,
					unknown: inventory.operations.length - declared,
					unresolved_path_items: unresolved,
					diagnostics: inventory.diagnostics.length
				},
				source_coverage: {
					scope: "path-operations",
					status: incomplete || unresolved > 0 || inventory.diagnostics.length > 0 ? "partial" : "complete-within-scope",
					paths_state: context.pathsState,
					path_entries_examined: context.examined,
					reference_resolution: "same-document-path-items",
					schema_validation: "not-performed",
					duplicate_json_members: "last-value-wins"
				},
				limitations: [
					...incomplete ? ["Traversal stopped before the inventory was complete. Row counts describe retained facts; path_entries_examined counts fully traversed entries, excluding an interrupted entry whose rows may be retained."] : [],
					"Operations are document declarations, not evidence of runtime implementation, reachability or authorization.",
					"Operations are inventoried under paths, including reachable same-document Path Items. Callbacks, webhooks, standalone components, servers, parameters, schemas, request/response contracts and security are outside this inventory.",
					"Path Item resolution follows same-document JSON Pointer fragments. External, invalid, cyclic, missing or conflicting targets leave adjacent inline operations unknown.",
					"Transport userinfo credentials are excluded from reference URIs. credential_redacted marks the exclusion; an ambiguous credential span leaves the displayed reference unknown. Other reference text is preserved.",
					"This is a structural inventory, not full OpenAPI schema validation. operationId values are preserved without assuming uniqueness; operation_key matches exact method/path spelling, not semantic equivalence across APIs.",
					"Source JSON members use last-value-wins parsing. Original bytes remain in the caller-selected artifact, identified by SHA-256; this Evidence does not embed the complete source document."
				]
			};
		};
	})))();
}

// dist/application/apiContract/ApiContractEvidence.js
var apiContractEvidence;
function init_ApiContractEvidence() {
	return (init_ApiContractEvidence = __esmMin((() => {
		init_evidence();
		init_apiContract();
		apiContractEvidence = (input, report) => {
			const operationsPath = input.format === "graphql-sdl" ? input.operations_path : undefined;
			return createEvidence({
				path: input.path,
				format: "file",
				sha256: report.artifact.sha256
			}, API_CONTRACT_PROVIDER, {
				operation: API_CONTRACT_OPERATION,
				predicateType: "rea.api-contract-inventory",
				parameters: {
					path: input.path,
					format: input.format,
					max_file_bytes: input.max_file_bytes,
					...operationsPath === undefined ? {} : { operations_path: operationsPath }
				},
				result: report,
				confidence: "observed",
				limitations: report.limitations,
				locations: [{
					kind: "artifact-path",
					path: input.path
				}, ...operationsPath === undefined ? [] : [{
					kind: "artifact-path",
					path: operationsPath
				}]]
			});
		};
	})))();
}

// dist/application/apiContract/ApiContractRead.js
var apiContractFormatFailure, readFailure, readApiContract, apiContractParseMemoryFailure;
function init_ApiContractRead() {
	return (init_ApiContractRead = __esmMin((() => {
		init_resources();
		init_analysisErrorCore();
		init_artifactOperationError();
		init_apiContract();
		init_apiContractQuery();
		init_result();
		init_JsonInputFile();
		apiContractFormatFailure = (message, options = { cause: undefined }, parameter = "path") => new AnalysisInputError(API_CONTRACT_OPERATION, options, [{
			path: [parameter],
			reason: "invalid_format",
			message
		}]);
		readFailure = (failure, input) => {
			const { cause, origin } = artifactFilePrimaryFacts(failure);
			if (origin === "owned-or-classified" && cause instanceof ArtifactReaderFailure) {
				if (cause.reason === "cancelled") return artifactFileCancellationError(API_CONTRACT_OPERATION, cause);
				if (cause.reason === "integrity") return readerIntegrityFailure(API_CONTRACT_OPERATION, input.path, cause);
				if (cause.reason === "limit") return new AnalysisResourceConstraintError(API_CONTRACT_OPERATION, cause.boundary ?? "file-size", cause.message, { max_file_bytes: input.max_file_bytes }, {
					cause,
					retryable: false,
					...cause.boundary === undefined || cause.boundary === "file-size" ? { limit: apiContractFileBytesLimit(input.max_file_bytes, cause.observedBytes !== undefined && cause.observedBytes <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(cause.observedBytes) : undefined) } : {
						measuredExhaustion: true,
						remediationAction: "Reduce the API contract document size or inspect a smaller file before retrying."
					}
				});
				if (cause.reason === "path") return apiContractFormatFailure(`${cause.message} (${input.path})`, stableArtifactInputOptions(cause), input.parameter);
			}
			return projectSelectedArtifactFileFailure(cause, "inspect_api_contract", input.path, "API document", input.parameter) ?? new ArtifactOperationError("inspect_api_contract", "io", undefined, "API document read failed.", { cause });
		};
		readApiContract = async (input, resources, signal) => {
			try {
				const { bytes, sha256 } = await resources.run(() => readStableArtifact(input.path, input.max_file_bytes, signal, undefined, resources));
				const artifact = {
					path: input.path,
					sha256,
					bytes: bytes.length
				};
				return ok({
					bytes,
					artifact
				});
			} catch (cause) {
				return err(projectStableArtifactFailure(cause, readFailure(cause, input), input.path, API_CONTRACT_PROVIDER.id, API_CONTRACT_OPERATION));
			}
		};
		apiContractParseMemoryFailure = (inputBytes, reason, remediationAction) => {
			const required = nativeJsonParseRequiredBytes(inputBytes);
			const available = getHeapStatistics().total_available_size;
			if (required > available) {
				return measuredHeapConstraint(API_CONTRACT_OPERATION, reason, {
					input_bytes: inputBytes,
					required_bytes: required,
					available_heap_bytes: available
				}, remediationAction);
			}
			return undefined;
		};
	})))();
}

// dist/application/apiContract/ApiContractTraversal.js
var cancelSteps, completeApiContractSteps;
function init_ApiContractTraversal() {
	return (init_ApiContractTraversal = __esmMin((() => {
		init_analysisErrorCore();
		init_result();
		init_apiContract();
		cancelSteps = (steps, reason) => {
			const cancellation = cancelledBy(API_CONTRACT_OPERATION, carriedReason(reason));
			try {
				const stopped = steps.throw(cancellation);
				if (stopped.done && !stopped.value.ok) return stopped.value;
			} catch (cause) {
				if (cause !== cancellation) throw cause;
			}
			return err(cancellation);
		};
		completeApiContractSteps = async (steps, signal) => {
			let completed = false;
			try {
				for (;;) {
					if (signal?.aborted) return cancelSteps(steps, signal.reason);
					const next = steps.next();
					if (next.done) {
						completed = true;
						if (!next.value.ok) return next.value;
						await setImmediate();
						return next.value;
					}
					await setImmediate();
				}
			} finally {
				if (!completed) steps.return(undefined);
			}
		};
	})))();
}

// dist/application/apiContract/ApiContractService.js
var ApiContractService_exports = /* @__PURE__ */ __exportAll({ inspectApiContractEvidence: () => inspectApiContractEvidence });
function* documentSteps(document, artifact) {
	const issue = yield* jsonValueValidationSteps(document);
	if (issue !== undefined) return err(apiContractFormatFailure(issue));
	return yield* parseApiContractSteps(document, artifact);
}
var decodeDocument, importDocument, inspectApiContractEvidence;
function init_ApiContractService() {
	return (init_ApiContractService = __esmMin((() => {
		init_analysisErrorBase();
		init_jsonValue();
		init_result();
		init_apiContract();
		init_apiContractQuery();
		init_parseApiContract();
		init_AnalysisInput();
		init_Utf8JsonInput();
		init_ApiContractEvidence();
		init_ApiContractRead();
		init_ApiContractTraversal();
		init_ProviderOperationExecution();
		decodeDocument = (bytes, path) => {
			const memoryFailure = apiContractParseMemoryFailure(bytes.length, "Insufficient parser headroom for the admitted JSON representation expansion.", "Select a smaller complete document or free parser memory; paging a reply does not reduce JSON parsing work.");
			if (memoryFailure !== undefined) return err(memoryFailure);
			try {
				const parsed = parseUtf8Json(bytes, API_CONTRACT_OPERATION, path);
				return parsed.ok ? ok(parsed.value) : err(apiContractFormatFailure(parsed.error, { cause: parsed.cause }));
			} catch (cause) {
				if (cause instanceof AnalysisError) return err(cause);
				throw cause;
			}
		};
		importDocument = async (input, bytes, artifact, signal) => {
			const document = decodeDocument(bytes, input.path);
			if (!document.ok) return document;
			const parsed = await completeApiContractSteps(documentSteps(document.value, artifact), signal);
			if (!parsed.ok) {
				const partial = apiContractSchema.safeParse(parsed.error.partialObservation);
				if (partial.success) parsed.error.partialObservation = apiContractEvidence(input, partial.data);
				return parsed;
			}
			return completeProviderEvidence(apiContractEvidence(input, parsed.value), signal);
		};
		inspectApiContractEvidence = async (rawInput, resources, options = {}) => {
			const admitted = parseAnalysisInput(API_CONTRACT_OPERATION, rawInput, inspectApiContractInputSchema, options.signal);
			if (!admitted.ok) return admitted;
			const input = admitted.value;
			if (input.format === "graphql-sdl") {
				const { importGraphqlContract } = await import("./application__apiContract__GraphqlContractImport-DSnjHz5x.js");
				return importGraphqlContract(input, resources, options.signal);
			}
			const source = await readApiContract(input, resources, options.signal);
			if (!source.ok) return source;
			const result = await importDocument(input, source.value.bytes, source.value.artifact, options.signal);
			if (!result.ok) result.error.retainPartialObservation({
				kind: "file-snapshot-hash",
				...source.value.artifact
			});
			return result;
		};
	})))();
}

export { ApiContractService_exports, apiContractEvidence, apiContractFormatFailure, apiContractParseMemoryFailure, completeApiContractSteps, contractFactAllowance, init_ApiContractEvidence, init_ApiContractRead, init_ApiContractService, init_ApiContractTraversal, init_contractFactAllowance, readApiContract };