import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { ArtifactOperationError, Budget, ParseFailureError, ProviderCleanupError, countJsonValues, decodeLimit, decodeStrictUtf8, errorMessage, fixedAllowanceOptions, fixedCeilingConstraint, hostRangeErrorKind, init_analysisErrorCore, init_artifactOperationError, init_budget, init_errorMessage, init_fixedAllowanceRemediation, init_isRecord, init_jsonStringByteLength, init_jsonValue, init_parseFailure, init_providerCleanupError, init_sha256Hex, init_strictUtf8, isRecord, jsonStringByteLength, malformedInput, sha256Hex, unrecognizedInput } from "./cliOutput-BEhRRYpR.js";
import { analysisErrorWithCleanupFailure, artifactExpansionBudgetBytes, init_analysisErrorCleanup, init_artifactExpansionBudget } from "./peSectionHeader-DEa34S86.js";
import { init_parseFailureAnalysisError, isParseLimit, parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactReaderFailure, ArtifactResourceScope, ZIP_READER_OPTIONS, ZIP_ZSTANDARD_WINDOW_CEILING, Zip64TailReader, accountZipMemberRegion, artifactFilePrimaryFacts, bindArtifactFileCleanup, closeArtifactScope, completedStableArtifactObservation, init_ArtifactFileOperation, init_ArtifactOperationFailure, init_ArtifactReader, init_ArtifactResourceScope, init_StableArtifactFailure, init_StableArtifactObservation, init_Zip64TailReader, init_ZipArtifactReader, init_boundedZipMember, init_resources, init_zipMemberRegion, isZipFileEntry, projectOwnedArtifactInputFailure, readBoundedZipMember, throwZipPackageFailure, translateArtifactFailure, zipDirectoryRecords, zipEntryNameLimitations, zipEntryPath, zipListingCoverage, zipLocalRecord, zipMemberSize } from "./resources-CK9M-Lve.js";
import { posix } from "node:path";
import { getNodeValue, parseTree, stripComments, visit } from "jsonc-parser";
import { Uint8ArrayReader, ZipReader } from "@zip.js/zip.js";
import { contractNamed, evidencePath, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { decodeXmlPlistText, init_propertyListXmlText } from "./propertyListXmlText-C_SznOZr.js";
import { init_xmlDocument, isXmlElement, parseXmlDocumentWithinNodeLimit, xmlChildrenNamed, xmlElementDepthConstraint, xmlFirstChildNamed, xmlTrimmedAttribute, xmlTrimmedDirectText } from "./xmlDocument-qeqMyXso.js";
import { hasZipSignature, init_zipPackageFormat } from "./zipPackageFormat-Cm6wJOeF.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { artifactFileSizeConstraint, classifyProviderFailure, init_classifyProviderFailure, init_offlineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { addToMapSet, init_addToMapSet } from "./addToMapSet-B3J2JbOz.js";
import { deliverWithService, init_contractCommandRunners } from "./contractCommandRunners-BDMjRzE2.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { init_artifactPathSyntax, isDirectoryPathForm } from "./artifactPathSyntax-CeAI3hhH.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { init_observedFileEvidence, observedFileEvidenceFor } from "./observedFileEvidence-BEFRzJs_.js";
import { init_inspectBufferedArtifact, inspectScopedBufferedArtifact } from "./inspectBufferedArtifact-D7FYung_.js";
import { MAX_INSPECT_VSIX_PACKAGE_MANIFEST_JSON_VALUES, MAX_INSPECT_VSIX_PACKAGE_MANIFEST_XML_NODES, VSIX_PACKAGE_BUDGETS, VSIX_PACKAGE_FORMAT, init_vsixPackage as init_vsixPackage$1, inspectVsixPackageInputSchema, isVsixInterestingMemberKind, vsixActivationIsEager, vsixMemberMagicKind, vsixPackageBudgetLimit, vsixPackageLogicalPath, vsixPackagePathKind, vsixPackagePathTraverses, vsixPackageSchema } from "./vsixPackageSummarySchema-U9N5b09_.js";
import { init_nonBlankString, nonBlankString } from "./nonBlankString-BeJ92yK8.js";
import { VSIX_PACKAGE_TOOL_CONTRACTS, init_vsixPackageToolContracts } from "./vsixPackageToolContracts-SDojPnnk.js";

// dist/application/vsix/VsixPackageService.js
var OPERATION$1, VsixPackageService, validReport;
function init_VsixPackageService() {
	return (init_VsixPackageService = __esmMin((() => {
		init_ArtifactProviderService();
		init_vsixPackage$1();
		init_AnalysisInput();
		init_observedFileEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_vsix_package";
		VsixPackageService = class extends ArtifactProviderService {
			inspect(rawInput, options) {
				const selectedParameters = callerAnalysisParameters(rawInput);
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectVsixPackageInputSchema,
					outputSchema: vsixPackageSchema,
					provider: this.provider,
					invalidOutputMessage: "VS Code vsix provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: observedFileEvidenceFor(OPERATION$1, selectedParameters)
				}, rawInput, options);
			}
		};
		validReport = (report, input) => {
			if (report.artifact.bytes > input.max_file_bytes || report.coverage.entries > input.max_entries || report.coverage.examined_manifest_bytes > input.max_manifest_bytes * 4 || (report.vsixmanifest?.bytes ?? 0) > input.max_manifest_bytes || (report.package_json?.bytes ?? 0) > input.max_manifest_bytes || report.interesting_members.some((member) => member.sha256 !== null && member.bytes !== null && member.bytes > input.max_member_bytes)) return false;
			return report.coverage.entries === report.contents.length;
		};
	})))();
}

// dist/vsix/VsixPackageProviderIdentity.js
var VSIX_PACKAGE_PROVIDER_IDENTITY;
function init_VsixPackageProviderIdentity() {
	return (init_VsixPackageProviderIdentity = __esmMin((() => {
		VSIX_PACKAGE_PROVIDER_IDENTITY = {
			id: "rea-vsix-package",
			name: "REA VS Code vsix reader",
			version: "1"
		};
	})))();
}

// dist/vsix/VsixPackageParser.js
var VSIX_LIMITATIONS, BASE_LIMITATIONS, emptyKindCounts, nonempty, wrapZipFailure, readMemberBytes, DEFAULT_COMMAND_TITLES_PATH, CATALOG_JSONC_OPTIONS, InvalidCommandTitleCatalog, commandTitleKey, addDefaultCommandTitles, parseExtensionList, asLiteralStringArray, capabilityValue, contributeCount, packageJsonEntryPath, NODE_FILE_CANDIDATES, NODE_INDEX_CANDIDATES, resolveEntryPoint, caseOnlyEntryPointMatch, directoryMainStopsLookup, directoryManifestMain, resolveNodeEntryPoint, sameIdSet, unixExecutable, parseVsixManifestDocument, parsePackageJsonDocument, identityDisagreements, resolveKind, parseVsixPackage;
function init_VsixPackageParser() {
	return (init_VsixPackageParser = __esmMin((() => {
		init_nonBlankString();
		init_addToMapSet();
		init_artifactPathSyntax();
		init_isRecord();
		init_zipMemberRegion();
		init_parseFailure();
		init_resources();
		init_xmlDocument();
		init_jsonStringByteLength();
		init_jsonValue();
		init_propertyListXmlText();
		init_strictUtf8();
		init_zipPackageFormat();
		init_sha256Hex();
		init_budget();
		init_artifactExpansionBudget();
		init_boundedList();
		init_vsixPackage$1();
		VSIX_LIMITATIONS = {
			noExecution: "This workflow reads the .vsix ZIP, extension.vsixmanifest and extension/package.json without installing, executing, or contacting a marketplace.",
			signaturesUnverified: "Signature files are reported as present or absent; this workflow does not verify signatures.",
			memberKinds: "Member kinds are derived from ZIP names and, for hashed members, from leading magic bytes; they are not a runtime load inventory.",
			noVsixmanifest: "No extension.vsixmanifest was selected.",
			malformedVsixmanifest: "The selected extension.vsixmanifest is not well-formed XML.",
			noPackageJson: "No extension/package.json was selected.",
			malformedPackageJson: "The selected extension/package.json is not well-formed JSON.",
			oversizedMainDirectoryPackageJson: (path, limit) => `Member ${JSON.stringify(path)} exceeds the ${String(limit)}-byte manifest budget and was not read, so the directory main is unresolved; its index files were not used.`,
			unreadMainDirectoryPackageJson: (path) => `Member ${JSON.stringify(path)} is encrypted or duplicated and was not read, so the directory main is unresolved; its index files were not used.`,
			overgrownMainDirectoryPackageJson: (path, limit) => `Member ${JSON.stringify(path)} holds more than ${String(limit)} JSON values and was not parsed, so the directory main is unresolved; its index files were not used.`,
			malformedMainDirectoryPackageJson: (path) => `Member ${JSON.stringify(path)} is not a JSON object, so the directory main does not resolve; its index files were not used.`,
			entryPointCaseOnlyMatch: (path, member) => `Entry point ${JSON.stringify(path)} matches member ${JSON.stringify(member)} only when case is ignored; it is reported absent, as a case-sensitive file system would not load it.`,
			entryPointBackslash: (path) => `Entry point ${JSON.stringify(path)} contains a backslash and is reported absent, as Node on POSIX treats "\\" as a literal filename character.`,
			emptyContributesKey: "extension/package.json contributes has an empty key; it is not listed in contributes.keys.",
			duplicatePath: (path) => `ZIP member ${JSON.stringify(path)} appears more than once; later copies were inventoried and not used as the unique manifest path.`,
			caseOnlyPaths: (paths) => `ZIP members ${paths.map((path) => JSON.stringify(path)).join(", ")} differ only in case; each was inventoried as its own member.`,
			manifestCaseOnlyMatch: (expected, member) => `ZIP member ${JSON.stringify(member)} matches ${JSON.stringify(expected)} only when case is ignored; it was not used as the manifest, as a case-sensitive file system would not load it.`,
			traverses: (name) => `ZIP member ${JSON.stringify(name)} leaves the package root and was not extracted.`,
			memberOversize: (path, maximum) => `Member ${JSON.stringify(path)} exceeds the ${String(maximum)}-byte hash budget and was listed without a digest.`,
			packageExpansionSpent: (path, maximum) => `Member ${JSON.stringify(path)} was listed without a digest because the package's ${String(maximum)}-byte total decode budget was spent.`
		};
		BASE_LIMITATIONS = [
			VSIX_LIMITATIONS.noExecution,
			VSIX_LIMITATIONS.memberKinds,
			VSIX_LIMITATIONS.signaturesUnverified,
			"Directory ZIP markers are omitted from contents; only file members are listed."
		];
		emptyKindCounts = () => ({
			vsixmanifest: 0,
			package_json: 0,
			content_types: 0,
			opc: 0,
			signature: 0,
			javascript: 0,
			native_addon: 0,
			wasm: 0,
			executable: 0,
			shell_script: 0,
			nested_archive: 0,
			unknown: 0
		});
		nonempty = (value) => typeof value === "string" ? value.trim() || null : null;
		wrapZipFailure = (cause, signal, compressionMethod) => {
			if (signal?.aborted === true && Object.is(cause, signal.reason)) throw new ArtifactReaderFailure("cancelled", "Artifact read cancelled", { cause: signal.reason });
			return throwZipPackageFailure(cause, VSIX_PACKAGE_FORMAT, "VS Code extension", compressionMethod);
		};
		readMemberBytes = async (entry, signal, maximum, label, limitName) => {
			const exceeded = (required) => decodeLimit(VSIX_PACKAGE_FORMAT, `${label} exceeds the ${String(maximum)}-byte budget.`, {
				name: limitName,
				maximum,
				...required === undefined ? {} : { required }
			});
			try {
				return await readBoundedZipMember(entry, signal, maximum, exceeded);
			} catch (cause) {
				return wrapZipFailure(cause, signal, entry.compressionMethod);
			}
		};
		DEFAULT_COMMAND_TITLES_PATH = "extension/package.nls.json";
		CATALOG_JSONC_OPTIONS = { allowTrailingComma: true };
		InvalidCommandTitleCatalog = class extends SyntaxError {};
		commandTitleKey = (title) => title !== null && title.length > 2 && title.startsWith("%") && title.endsWith("%") ? title.slice(1, -1) : undefined;
		addDefaultCommandTitles = (contributes, text, maximum, limitations) => {
			let messages;
			if (countJsonValues(stripComments(text, " "), 1048576) <= 1048576) {
				try {
					messages = JSON.parse(text);
				} catch (error) {
					if (!(error instanceof SyntaxError)) throw error;
					try {
						visit(text, { onError: () => {
							throw new InvalidCommandTitleCatalog();
						} }, CATALOG_JSONC_OPTIONS);
						const root = parseTree(text, undefined, CATALOG_JSONC_OPTIONS);
						if (root?.type === "object") messages = getNodeValue(root);
					} catch (cause) {
						if (cause instanceof InvalidCommandTitleCatalog) {
							limitations.push(`Could not parse default command titles from ${DEFAULT_COMMAND_TITLES_PATH}: invalid JSONC.`);
							return contributes;
						}
						if (hostRangeErrorKind(cause) !== "stack-overflow") throw cause;
						limitations.push(`Could not parse default command titles from ${DEFAULT_COMMAND_TITLES_PATH} within the JSONC nesting capacity.`);
						return contributes;
					}
				}
			}
			if (!isRecord(messages)) {
				limitations.push(`Could not parse default command titles from ${DEFAULT_COMMAND_TITLES_PATH} within the manifest JSON allowance.`);
				return contributes;
			}
			const budget = new Budget(maximum);
			let omitted = false;
			const commands = contributes.commands.map((row) => {
				const key = commandTitleKey(row.title);
				if (key === undefined || !Object.hasOwn(messages, key)) return row;
				const translated = messages[key];
				const value = nonBlankString(isRecord(translated) ? translated.message : translated);
				if (value === null) return row;
				if (!budget.tryCharge(jsonStringByteLength(value, budget.remaining))) {
					omitted = true;
					return row;
				}
				return {
					...row,
					default_title: value
				};
			});
			if (omitted) limitations.push(`Some default command titles exceed the ${String(maximum)}-byte manifest budget for delivered title text.`);
			return {
				...contributes,
				commands
			};
		};
		parseExtensionList = (value) => {
			const items = typeof value === "string" ? value.split(",") : value;
			if (!Array.isArray(items)) return [];
			const ids = new Set();
			for (const item of items) {
				const id = nonempty(item);
				if (id !== null) ids.add(id);
			}
			return [...ids];
		};
		asLiteralStringArray = (value) => {
			const items = typeof value === "string" ? [value] : value;
			if (!Array.isArray(items)) return [];
			const seen = new Set();
			const out = [];
			for (const item of items) {
				if (typeof item !== "string" || item === "" || seen.has(item)) continue;
				seen.add(item);
				out.push(item);
			}
			return out;
		};
		capabilityValue = (value) => {
			if (value === null || value === undefined) return null;
			if (typeof value === "boolean") return {
				supported: value ? "true" : "false",
				description: null
			};
			if (typeof value === "string") {
				const trimmed = value.trim();
				return trimmed === "" ? null : {
					supported: trimmed,
					description: null
				};
			}
			if (typeof value !== "object") return null;
			const record = value;
			const supported = typeof record.supported === "boolean" ? record.supported ? "true" : "false" : nonempty(record.supported);
			const description = nonempty(record.description);
			if (supported === null && description === null) return null;
			return {
				supported,
				description
			};
		};
		contributeCount = (value) => {
			if (Array.isArray(value)) return value.length;
			if (isRecord(value)) return Object.keys(value).length;
			return 1;
		};
		packageJsonEntryPath = (value) => {
			if (typeof value !== "string" || value === "") return null;
			const relative = value.replace(/^\/+/u, "");
			const segments = [];
			for (const segment of relative.split("/")) {
				if (segment === "" || segment === ".") continue;
				if (segment !== "..") segments.push(segment);
				else if (segments.pop() === undefined) return {
					kind: "escaped",
					path: `extension/${relative}`
				};
			}
			return {
				kind: "resolved",
				path: segments.length === 0 ? "extension" : `extension/${segments.join("/")}`
			};
		};
		NODE_FILE_CANDIDATES = [
			"",
			".js",
			".json",
			".node"
		];
		NODE_INDEX_CANDIDATES = [
			"/index.js",
			"/index.json",
			"/index.node"
		];
		resolveEntryPoint = (declared, suffixes, pathCounts) => {
			for (const suffix of suffixes) {
				const candidate = `${declared}${suffix}`;
				if (pathCounts.has(candidate)) return {
					path: candidate,
					present: true
				};
			}
			return {
				path: declared,
				present: false
			};
		};
		caseOnlyEntryPointMatch = (declared, suffixes, foldedMemberPaths) => {
			for (const suffix of suffixes) {
				const candidate = `${declared}${suffix}`;
				const member = foldedMemberPaths.get(candidate.toLowerCase());
				if (member !== undefined && member !== candidate) return member;
			}
			return undefined;
		};
		directoryMainStopsLookup = (main) => main.kind === "malformed" || main.kind === "unread";
		directoryManifestMain = (directory, text) => {
			if (countJsonValues(text, 1048576) > 1048576) return { kind: "unread" };
			let record;
			try {
				record = JSON.parse(text);
			} catch {
				return { kind: "malformed" };
			}
			if (!isRecord(record)) return { kind: "malformed" };
			const main = record.main;
			if (typeof main !== "string" || main === "") return { kind: "none" };
			if (main.startsWith("/")) return { kind: "none" };
			const segments = [];
			const joined = `${directory}/${main}`;
			for (const segment of joined.split("/")) {
				if (segment === "" || segment === ".") continue;
				if (segment !== "..") segments.push(segment);
				else if (segments.length <= 1) return { kind: "none" };
				else segments.pop();
			}
			return segments.length === 0 ? { kind: "none" } : {
				kind: "main",
				path: segments.join("/"),
				directoryOnly: segments.length === 1 && segments[0] === "extension"
			};
		};
		resolveNodeEntryPoint = (declared, pathCounts, directoryMain, directoryOnly) => {
			if (!directoryOnly) {
				const asFile = resolveEntryPoint(declared, NODE_FILE_CANDIDATES, pathCounts);
				if (asFile.present) return asFile;
			}
			if (directoryMainStopsLookup(directoryMain)) return {
				path: declared,
				present: false
			};
			if (directoryMain.kind === "main") {
				const viaManifest = resolveEntryPoint(directoryMain.path, directoryMain.directoryOnly ? NODE_INDEX_CANDIDATES : [...NODE_FILE_CANDIDATES, ...NODE_INDEX_CANDIDATES], pathCounts);
				if (viaManifest.present) return viaManifest;
			}
			return resolveEntryPoint(declared, NODE_INDEX_CANDIDATES, pathCounts);
		};
		sameIdSet = (left, right) => {
			if (left.length !== right.length) return false;
			const other = new Set(right);
			return left.every((id) => other.has(id));
		};
		unixExecutable = (entry) => {
			const attributes = "externalFileAttribute" in entry ? Number(entry.externalFileAttribute) : "externalFileAttributes" in entry ? Number(entry.externalFileAttributes) : NaN;
			if (!Number.isSafeInteger(attributes) || attributes < 0) return false;
			const mode = attributes >>> 16 & 65535;
			const type = mode & 61440;
			if (type !== 0 && type !== 32768) return false;
			return (mode & 73) !== 0;
		};
		parseVsixManifestDocument = (xml, limitations, foldedMemberPaths) => {
			const empty = {
				identity: null,
				engine: null,
				extensionDependencies: null,
				extensionPack: null,
				extensionKind: [],
				assets: []
			};
			const parsed = parseXmlDocumentWithinNodeLimit(xml, {
				maximumNodes: MAX_INSPECT_VSIX_PACKAGE_MANIFEST_XML_NODES,
				lineEndings: "normalize"
			});
			if (!parsed.ok && parsed.error.kind === "limit") throw parsed.error;
			if (!parsed.ok && parsed.error.kind === "node-limit") throw decodeLimit(VSIX_PACKAGE_FORMAT, `Selected extension.vsixmanifest holds more than ${String(parsed.error.maximum)} XML nodes, above the node allowance for its document tree.`, {
				name: "xml_nodes",
				maximum: parsed.error.maximum,
				required: parsed.error.required
			});
			if (!parsed.ok) {
				limitations.push(parsed.error.kind === "unsupported" ? "The selected extension.vsixmanifest declares a document type, which is unsupported." : VSIX_LIMITATIONS.malformedVsixmanifest);
				return empty;
			}
			const root = parsed.value.documentElement;
			if (!isXmlElement(root) || root.localName !== "PackageManifest") {
				limitations.push("The selected extension.vsixmanifest root element is not PackageManifest.");
				return empty;
			}
			const namespace = root.namespaceURI ?? "";
			const metadata = xmlFirstChildNamed(root, "Metadata", namespace);
			const metadataChild = (name) => metadata === undefined ? undefined : xmlFirstChildNamed(metadata, name, namespace);
			const identityElement = metadataChild("Identity");
			const properties = metadataChild("Properties");
			const propertyById = new Map();
			if (properties !== undefined) for (const property of xmlChildrenNamed(properties, "Property", namespace)) {
				const id = xmlTrimmedAttribute(property, "Id");
				const value = xmlTrimmedAttribute(property, "Value");
				if (id !== null && value !== null && !propertyById.has(id)) propertyById.set(id, value);
			}
			const assetsElement = xmlFirstChildNamed(root, "Assets", namespace);
			const assets = assetsElement === undefined ? [] : xmlChildrenNamed(assetsElement, "Asset", namespace).map((asset) => {
				const path = xmlTrimmedAttribute(asset, "Path");
				const logical = path === null ? null : vsixPackageLogicalPath(path);
				return {
					type: xmlTrimmedAttribute(asset, "Type"),
					path,
					present: logical === null ? null : foldedMemberPaths.has(logical.toLowerCase())
				};
			});
			const displayName = xmlTrimmedDirectText(metadataChild("DisplayName"));
			const description = xmlTrimmedDirectText(metadataChild("Description"));
			const identityAttribute = (name) => identityElement === undefined ? null : xmlTrimmedAttribute(identityElement, name);
			return {
				identity: identityElement === undefined && displayName === null && description === null ? null : {
					id: identityAttribute("Id"),
					version: identityAttribute("Version"),
					publisher: identityAttribute("Publisher"),
					target_platform: identityAttribute("TargetPlatform"),
					display_name: displayName,
					description
				},
				engine: propertyById.get("Microsoft.VisualStudio.Code.Engine") ?? null,
				extensionDependencies: parseExtensionList(propertyById.get("Microsoft.VisualStudio.Code.ExtensionDependencies")),
				extensionPack: parseExtensionList(propertyById.get("Microsoft.VisualStudio.Code.ExtensionPack")),
				extensionKind: parseExtensionList(propertyById.get("Microsoft.VisualStudio.Code.ExtensionKind")),
				assets
			};
		};
		parsePackageJsonDocument = (text, limitations) => {
			let record;
			try {
				record = JSON.parse(text);
			} catch {
				limitations.push(VSIX_LIMITATIONS.malformedPackageJson);
				return undefined;
			}
			if (!isRecord(record)) {
				limitations.push(VSIX_LIMITATIONS.malformedPackageJson);
				return undefined;
			}
			const engines = isRecord(record.engines) ? record.engines : undefined;
			const engine = nonempty(engines?.vscode);
			const contributesRaw = isRecord(record.contributes) ? record.contributes : undefined;
			const entries = contributesRaw === undefined ? [] : Object.entries(contributesRaw);
			if (entries.some(([name]) => name.length === 0)) limitations.push(VSIX_LIMITATIONS.emptyContributesKey);
			const commandsRaw = contributesRaw?.commands;
			const commandRows = Array.isArray(commandsRaw) ? commandsRaw : isRecord(commandsRaw) ? [commandsRaw] : [];
			const keys = entries.filter(([name]) => name.length > 0).map(([name, item]) => ({
				name,
				count: name === "commands" ? commandRows.length : contributeCount(item)
			}));
			const listedCommands = boundedList(commandRows, 32);
			const commands = listedCommands.items.map((command) => {
				if (!isRecord(command)) return {
					command: null,
					title: null
				};
				return {
					command: typeof command.command === "string" && command.command !== "" ? command.command : null,
					title: nonBlankString(command.title)
				};
			});
			const capabilities = isRecord(record.capabilities) ? record.capabilities : undefined;
			return {
				identity: {
					name: nonempty(record.name),
					publisher: nonempty(record.publisher),
					version: nonempty(record.version)
				},
				engine,
				main: packageJsonEntryPath(record.main),
				mainDirectoryOnly: typeof record.main === "string" && isDirectoryPathForm(record.main),
				browser: packageJsonEntryPath(record.browser),
				activationEvents: asLiteralStringArray(record.activationEvents),
				contributes: {
					keys,
					commands,
					commands_total: commandRows.length,
					commands_omitted: listedCommands.omitted
				},
				extensionDependencies: parseExtensionList(record.extensionDependencies),
				extensionPack: parseExtensionList(record.extensionPack),
				extensionKind: parseExtensionList(record.extensionKind),
				capabilities: {
					untrusted_workspaces: capabilityValue(capabilities?.untrustedWorkspaces),
					virtual_workspaces: capabilityValue(capabilities?.virtualWorkspaces)
				},
				enabledApiProposals: asLiteralStringArray(record.enabledApiProposals)
			};
		};
		identityDisagreements = (vsix, pkg) => {
			if (vsix === null || pkg === null) return [];
			const disagreements = [];
			const expectedId = pkg.publisher !== null && pkg.name !== null ? `${pkg.publisher}.${pkg.name}` : pkg.name;
			const fields = [
				[
					"id",
					vsix.id,
					expectedId
				],
				[
					"publisher",
					vsix.publisher,
					pkg.publisher
				],
				[
					"version",
					vsix.version,
					pkg.version
				]
			];
			for (const [field, manifestValue, packageValue] of fields) {
				if (manifestValue !== null && packageValue !== null && manifestValue !== packageValue && (field !== "id" || manifestValue !== pkg.name)) disagreements.push({
					field,
					vsixmanifest: manifestValue,
					package_json: packageValue
				});
			}
			return disagreements;
		};
		resolveKind = (pathKind, magicKind) => {
			if (magicKind === undefined) return {
				kind: pathKind,
				classification: "inferred"
			};
			if (pathKind === "unknown" || pathKind === magicKind) return {
				kind: magicKind,
				classification: "observed"
			};
			if (pathKind === "native_addon" && magicKind === "executable") return {
				kind: "native_addon",
				classification: "observed"
			};
			return {
				kind: pathKind,
				classification: "inferred"
			};
		};
		parseVsixPackage = async (bytes, artifact, input, signal) => {
			if (bytes.length !== artifact.bytes) throw malformedInput(VSIX_PACKAGE_FORMAT, "Selected artifact length disagrees with the retained bytes.");
			if (!hasZipSignature(bytes)) throw unrecognizedInput(VSIX_PACKAGE_FORMAT, "Selected file is not a ZIP archive (VS Code .vsix).");
			const reader = new ZipReader(new Zip64TailReader(new Uint8ArrayReader(bytes)), ZIP_READER_OPTIONS);
			const limitations = [...BASE_LIMITATIONS];
			try {
				const entries = [];
				try {
					for await (const { entry, declaredEntries } of zipDirectoryRecords(reader, signal === undefined ? {} : { signal })) {
						if (entries.length >= input.max_entries) throw decodeLimit(VSIX_PACKAGE_FORMAT, `VS Code extension ZIP declares ${String(declaredEntries)} entries, above the ${String(input.max_entries)}-entry budget.`, {
							name: "max_entries",
							maximum: input.max_entries,
							required: declaredEntries
						});
						entries.push(entry);
					}
				} catch (cause) {
					return wrapZipFailure(cause, signal);
				}
				const directoryOffset = reader.directoryOffset;
				const listing = zipListingCoverage(directoryOffset === undefined ? undefined : await accountZipMemberRegion(entries.map(zipLocalRecord), directoryOffset, (at, length) => Promise.resolve(bytes.subarray(at, at + length))));
				limitations.push(...listing.limitations);
				const files = [];
				const contents = [];
				const pathCounts = new Map();
				const caseVariants = new Map();
				const foldedMemberPaths = new Map();
				for (const entry of entries) {
					if (!isZipFileEntry(entry)) continue;
					const sourceName = zipEntryPath(entry);
					const path = vsixPackageLogicalPath(sourceName);
					if (path === "") continue;
					for (const limitation of zipEntryNameLimitations(entry)) limitations.push(`ZIP member ${JSON.stringify(sourceName)}: ${limitation}`);
					const traverses = vsixPackagePathTraverses(sourceName);
					if (traverses) limitations.push(VSIX_LIMITATIONS.traverses(sourceName));
					pathCounts.set(path, (pathCounts.get(path) ?? 0) + 1);
					const folded = path.toLowerCase();
					addToMapSet(caseVariants, folded, path);
					foldedMemberPaths.set(folded, path);
					const kind = vsixPackagePathKind(path);
					files.push({
						entry,
						sourceName,
						path,
						kind,
						traverses,
						encrypted: entry.encrypted === true
					});
					contents.push({
						name: sourceName,
						path,
						uncompressed_size: zipMemberSize(entry.uncompressedSize),
						compressed_size: zipMemberSize(entry.compressedSize),
						encrypted: entry.encrypted === true,
						kind,
						traverses
					});
				}
				const duplicatePaths = [...pathCounts.entries()].filter(([, count]) => count > 1).map(([path]) => path);
				for (const path of duplicatePaths) limitations.push(VSIX_LIMITATIONS.duplicatePath(path));
				for (const variants of caseVariants.values()) if (variants.size > 1) limitations.push(VSIX_LIMITATIONS.caseOnlyPaths([...variants]));
				const uniqueByPath = (logical) => {
					if (!pathCounts.has(logical)) for (const member of caseVariants.get(logical.toLowerCase()) ?? []) limitations.push(VSIX_LIMITATIONS.manifestCaseOnlyMatch(logical, member));
					if (pathCounts.get(logical) !== 1) return undefined;
					return files.find((file) => file.path === logical);
				};
				const vsixMember = uniqueByPath("extension.vsixmanifest");
				const packageMember = uniqueByPath("extension/package.json");
				let examined = 0;
				const readManifest = async (member, missing, textKind) => {
					if (member === undefined) {
						if (missing !== undefined) limitations.push(missing);
						return undefined;
					}
					let bytes = null;
					let text;
					if (member.traverses || member.encrypted) {
						limitations.push(member.encrypted ? `Selected ${member.path} is encrypted and was not extracted.` : VSIX_LIMITATIONS.traverses(member.sourceName));
					} else {
						const decoded = await readMemberBytes(member.entry, signal, input.max_manifest_bytes, `Selected ${member.path}`, "max_manifest_bytes");
						bytes = decoded.length;
						examined += bytes;
						try {
							text = decodeXmlPlistText(decoded);
						} catch {
							limitations.push(`The selected ${member.path} is not valid UTF-8 or BOM-marked UTF-16 ${textKind} text.`);
						}
					}
					return {
						manifest: {
							path: member.path,
							bytes
						},
						text
					};
				};
				const vsix = await readManifest(vsixMember, VSIX_LIMITATIONS.noVsixmanifest, "XML");
				const vsixParsed = vsix?.text === undefined ? undefined : parseVsixManifestDocument(vsix.text, limitations, foldedMemberPaths);
				const packageManifest = await readManifest(packageMember, VSIX_LIMITATIONS.noPackageJson, "JSON");
				const packageText = packageManifest?.text;
				let packageParsed;
				if (packageText !== undefined) {
					const values = countJsonValues(packageText, MAX_INSPECT_VSIX_PACKAGE_MANIFEST_JSON_VALUES);
					if (values > 1048576) throw decodeLimit(VSIX_PACKAGE_FORMAT, `Selected extension/package.json holds more than ${String(MAX_INSPECT_VSIX_PACKAGE_MANIFEST_JSON_VALUES)} JSON values, above the value allowance for its parsed document.`, {
						name: "json_values",
						maximum: MAX_INSPECT_VSIX_PACKAGE_MANIFEST_JSON_VALUES,
						required: values
					});
					packageParsed = parsePackageJsonDocument(packageText, limitations);
				}
				let contributes = packageParsed?.contributes;
				if (contributes?.commands.some(({ title }) => commandTitleKey(title) !== undefined)) {
					const member = uniqueByPath(DEFAULT_COMMAND_TITLES_PATH);
					if (member !== undefined) {
						try {
							const localized = await readManifest(member, undefined, "JSON");
							if (localized?.text !== undefined) contributes = addDefaultCommandTitles(contributes, localized.text, input.max_manifest_bytes, limitations);
						} catch (cause) {
							const windowRefused = cause instanceof ArtifactReaderFailure && cause.reason === "limit" && cause.fixedAllowance === ZIP_ZSTANDARD_WINDOW_CEILING;
							if (signal?.aborted || !(cause instanceof ParseFailureError) && !windowRefused) throw cause;
							limitations.push(`Could not read default command titles from ${DEFAULT_COMMAND_TITLES_PATH}: ${cause.message}`);
						}
					}
				}
				const interestingMembers = [];
				const kindCounts = emptyKindCounts();
				const expansion = new Budget(artifactExpansionBudgetBytes(bytes.length));
				for (const [index, file] of files.entries()) {
					let kind = file.kind;
					let classification = "inferred";
					const modeExecutable = kind === "unknown" && unixExecutable(file.entry);
					const shouldHash = isVsixInterestingMemberKind(kind) || modeExecutable;
					let hashed;
					if (shouldHash && !file.traverses && !file.encrypted) {
						const declared = zipMemberSize(file.entry.uncompressedSize);
						const allowance = Math.min(input.max_member_bytes, expansion.remaining);
						const unread = () => allowance < input.max_member_bytes ? VSIX_LIMITATIONS.packageExpansionSpent(file.path, expansion.maximum) : VSIX_LIMITATIONS.memberOversize(file.path, input.max_member_bytes);
						if (expansion.remaining === 0 && input.max_member_bytes > 0 || declared !== null && declared > allowance) {
							limitations.push(declared !== null && declared > input.max_member_bytes ? VSIX_LIMITATIONS.memberOversize(file.path, input.max_member_bytes) : unread());
						} else {
							try {
								hashed = await readMemberBytes(file.entry, signal, allowance, `Member ${file.path}`, "max_member_bytes");
								expansion.chargeOverCommitting(hashed.length);
							} catch (cause) {
								if (cause instanceof ParseFailureError && cause.failure.kind === "limit" && cause.failure.limit?.name === "max_member_bytes") {
									expansion.chargeOverCommitting(allowance);
									limitations.push(unread());
								} else throw cause;
							}
						}
					} else if (shouldHash && file.encrypted) {
						limitations.push(`Member ${JSON.stringify(file.path)} is encrypted and was not hashed.`);
					}
					if (hashed !== undefined) {
						const magicKind = vsixMemberMagicKind(hashed);
						const resolved = resolveKind(modeExecutable && magicKind === undefined ? "executable" : kind, magicKind);
						kind = resolved.kind;
						classification = resolved.classification;
						contents[index] = {
							...contents[index],
							kind
						};
					} else if (modeExecutable) {
						kind = "executable";
						contents[index] = {
							...contents[index],
							kind
						};
					}
					if (isVsixInterestingMemberKind(kind)) interestingMembers.push({
						path: file.path,
						kind,
						bytes: hashed?.length ?? zipMemberSize(file.entry.uncompressedSize),
						sha256: hashed === undefined ? null : sha256Hex(hashed),
						classification
					});
					kindCounts[kind] += 1;
				}
				const vsixIdentity = vsixParsed?.identity ?? null;
				const packageIdentity = packageParsed?.identity ?? null;
				const vsixEngine = vsixParsed?.engine ?? null;
				const packageEngine = packageParsed?.engine ?? null;
				const mainDeclared = packageParsed?.main ?? null;
				const browserDeclared = packageParsed?.browser ?? null;
				const mainPath = mainDeclared?.kind === "resolved" ? mainDeclared.path : null;
				const mainDirectoryOnly = packageParsed?.mainDirectoryOnly ?? false;
				const browserPath = browserDeclared?.kind === "resolved" ? browserDeclared.path : null;
				let mainDirectoryMain = { kind: "none" };
				const mainManifestMatches = mainPath === null ? [] : files.filter((file) => file.path === `${mainPath}/package.json`);
				const mainManifest = mainManifestMatches.length === 1 ? mainManifestMatches[0] : undefined;
				const directoryLookupApplies = mainPath !== null && (mainDirectoryOnly || !resolveEntryPoint(mainPath, NODE_FILE_CANDIDATES, pathCounts).present);
				if (directoryLookupApplies && mainManifestMatches.length > 0 && (mainManifest === undefined || mainManifest.traverses || mainManifest.encrypted)) {
					mainDirectoryMain = { kind: "unread" };
					limitations.push(VSIX_LIMITATIONS.unreadMainDirectoryPackageJson(`${mainPath}/package.json`));
				} else if (mainManifest !== undefined && mainPath !== null && directoryLookupApplies) {
					let decoded;
					try {
						decoded = await readMemberBytes(mainManifest.entry, signal, input.max_manifest_bytes, `Member ${mainManifest.path}`, "max_manifest_bytes");
					} catch (cause) {
						if (!(cause instanceof ParseFailureError && cause.failure.kind === "limit" && cause.failure.limit?.name === "max_manifest_bytes")) throw cause;
						mainDirectoryMain = { kind: "unread" };
						limitations.push(VSIX_LIMITATIONS.oversizedMainDirectoryPackageJson(mainManifest.path, input.max_manifest_bytes));
					}
					if (decoded !== undefined) {
						examined += decoded.length;
						let text;
						try {
							text = decodeStrictUtf8(decoded, "strip-signature");
						} catch {
							text = undefined;
						}
						mainDirectoryMain = text === undefined ? { kind: "malformed" } : directoryManifestMain(mainPath, text);
						if (mainDirectoryMain.kind === "unread") limitations.push(VSIX_LIMITATIONS.overgrownMainDirectoryPackageJson(mainManifest.path, MAX_INSPECT_VSIX_PACKAGE_MANIFEST_JSON_VALUES));
						if (mainDirectoryMain.kind === "malformed") limitations.push(VSIX_LIMITATIONS.malformedMainDirectoryPackageJson(mainManifest.path));
					}
				}
				const declaredIds = (vsixmanifest, packageJson) => ({
					vsixmanifest,
					package_json: packageJson,
					disagreement: vsixmanifest !== null && packageJson !== null && !sameIdSet(vsixmanifest, packageJson)
				});
				const extensionDependencies = declaredIds(vsixParsed?.extensionDependencies ?? null, packageParsed?.extensionDependencies ?? null);
				const extensionPack = declaredIds(vsixParsed?.extensionPack ?? null, packageParsed?.extensionPack ?? null);
				const mainEntry = mainDeclared === null ? null : mainPath === null ? {
					path: mainDeclared.path,
					present: false
				} : resolveNodeEntryPoint(mainPath, pathCounts, mainDirectoryMain, mainDirectoryOnly);
				const browserSuffix = browserPath !== null && posix.extname(browserPath) === "" ? ".js" : "";
				const browserEntry = browserDeclared === null ? null : browserPath === null ? {
					path: browserDeclared.path,
					present: false
				} : resolveEntryPoint(browserPath, [browserSuffix], pathCounts);
				for (const [entry, nestedPath, suffixes] of [[
					mainPath === null ? null : mainEntry,
					mainDirectoryMain.kind === "main" ? mainDirectoryMain.path : undefined,
					[...mainDirectoryOnly ? [] : NODE_FILE_CANDIDATES, ...directoryMainStopsLookup(mainDirectoryMain) ? [] : NODE_INDEX_CANDIDATES]
				], [
					browserPath === null ? null : browserEntry,
					undefined,
					[browserSuffix]
				]]) {
					if (entry === null || entry.present) continue;
					const backslashPath = entry.path.includes("\\") ? entry.path : nestedPath?.includes("\\") === true ? nestedPath : undefined;
					if (backslashPath !== undefined) limitations.push(VSIX_LIMITATIONS.entryPointBackslash(backslashPath));
					const member = caseOnlyEntryPointMatch(entry.path, suffixes, foldedMemberPaths);
					if (member !== undefined) limitations.push(VSIX_LIMITATIONS.entryPointCaseOnlyMatch(entry.path, member));
				}
				const signatures = {
					p7s: foldedMemberPaths.has("extension.signature.p7s"),
					manifest: foldedMemberPaths.has(".signature.manifest")
				};
				return {
					artifact: {
						path: artifact.path,
						sha256: artifact.sha256,
						bytes: artifact.bytes
					},
					vsix_identity: vsixIdentity,
					package_identity: packageIdentity,
					identity_disagreements: identityDisagreements(vsixIdentity, packageIdentity),
					engine: {
						vsixmanifest: vsixEngine,
						package_json: packageEngine,
						disagreement: vsixEngine !== null && packageEngine !== null && vsixEngine !== packageEngine
					},
					target_platform: vsixIdentity?.target_platform ?? null,
					entry_points: {
						main: mainEntry,
						browser: browserEntry
					},
					activation_events: (packageParsed?.activationEvents ?? []).map((event) => ({
						event,
						eager: vsixActivationIsEager(event)
					})),
					contributes: contributes ?? {
						keys: [],
						commands: [],
						commands_total: 0,
						commands_omitted: 0
					},
					extension_dependencies: extensionDependencies,
					extension_pack: extensionPack,
					extension_kind: (packageParsed?.extensionKind.length ?? 0) > 0 ? packageParsed?.extensionKind ?? [] : vsixParsed?.extensionKind ?? [],
					capabilities: packageParsed?.capabilities ?? {
						untrusted_workspaces: null,
						virtual_workspaces: null
					},
					enabled_api_proposals: packageParsed?.enabledApiProposals ?? [],
					assets: vsixParsed?.assets ?? [],
					signatures,
					contents,
					member_kind_counts: kindCounts,
					interesting_members: interestingMembers,
					duplicate_paths: duplicatePaths,
					vsixmanifest: vsix?.manifest ?? null,
					package_json: packageManifest?.manifest ?? null,
					coverage: {
						status: listing.status,
						entries: contents.length,
						examined_manifest_bytes: examined
					},
					limitations
				};
			} finally {
				await reader.close().catch(() => undefined);
			}
		};
	})))();
}

// dist/vsix/VsixPackageProvider.js
var OPERATION, vsixParseLimit, vsixFailureDialect, vsixFailure, VsixPackageProvider;
function init_VsixPackageProvider() {
	return (init_VsixPackageProvider = __esmMin((() => {
		init_inspectBufferedArtifact();
		init_VsixPackageProviderIdentity();
		init_resources();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		init_analysisErrorCleanup();
		init_providerCleanupError();
		init_parseFailureAnalysisError();
		init_xmlDocument();
		init_analysisErrorCore();
		init_artifactOperationError();
		init_fixedAllowanceRemediation();
		init_vsixPackage$1();
		init_errorMessage();
		init_VsixPackageParser();
		OPERATION = "inspect_vsix_package";
		vsixParseLimit = (cause, input) => {
			if (cause.failure.limit.name === "xml_nodes") return parseLimitConstraint(OPERATION, "memory", cause, {
				path: input.path,
				...fixedAllowanceOptions(`The ${String(cause.failure.limit.maximum)}-node allowance for an extension.vsixmanifest document tree`, "parser", {
					limit: cause.failure.limit.maximum,
					unit: "nodes"
				})
			});
			if (cause.failure.limit.name === "json_values") return parseLimitConstraint(OPERATION, "memory", cause, {
				path: input.path,
				...fixedAllowanceOptions(`The ${String(cause.failure.limit.maximum)}-value allowance for a parsed extension/package.json`, "parser", {
					limit: cause.failure.limit.maximum,
					unit: "values"
				})
			});
			const parameter = Object.keys(VSIX_PACKAGE_BUDGETS).find((name) => name === cause.failure.limit.name);
			return parseLimitConstraint(OPERATION, cause.failure.limit.name === "max_entries" ? "capacity" : "memory", cause, {
				path: input.path,
				retryable: false,
				...parameter === undefined ? { limit: undefined } : { limit: vsixPackageBudgetLimit(parameter, cause.failure.limit.maximum, cause.failure.limit.required) }
			});
		};
		vsixFailureDialect = (input) => ({
			providerId: VSIX_PACKAGE_PROVIDER_IDENTITY.id,
			operation: OPERATION,
			file: {
				path: input.path,
				description: "VS Code extension package",
				retainCompletedIdentity: true,
				fileSize: (cause, details) => artifactFileSizeConstraint(OPERATION, VSIX_PACKAGE_FORMAT, cause, vsixPackageBudgetLimit("max_file_bytes", input.max_file_bytes), details)
			},
			recognise: (raw, details) => {
				const facts = artifactFilePrimaryFacts(raw);
				const { cause, origin } = facts;
				const depth = xmlElementDepthConstraint(OPERATION, input.path, cause);
				if (depth !== undefined) return depth;
				if (isParseLimit(cause, "vsix-package")) return vsixParseLimit(cause, input);
				const formatFailure = parseFailureAnalysisError(OPERATION, input.path, cause);
				if (formatFailure !== undefined) return formatFailure;
				if (origin !== "owned-or-classified" || !(cause instanceof ArtifactReaderFailure)) return undefined;
				if (cause.reason === "limit" && cause.fixedAllowance !== undefined) return fixedCeilingConstraint(OPERATION, cause.boundary ?? "memory", cause.message, cause.fixedAllowance, {
					...details,
					cause
				});
				if (cause.reason === "path") return undefined;
				return projectOwnedArtifactInputFailure(facts, OPERATION, input.path);
			},
			readCleanup: (read, primary) => {
				const cleanup = new ProviderCleanupError(VSIX_PACKAGE_PROVIDER_IDENTITY.id, read.cleanup.resources, { reason: read.cleanup.reason }, {
					cause: read,
					operation: OPERATION
				});
				const error = primary === undefined ? cleanup : analysisErrorWithCleanupFailure(primary, cleanup, OPERATION);
				bindArtifactFileCleanup(read, error);
				return error;
			},
			unclassified: (raw, details) => {
				const { cause, origin } = artifactFilePrimaryFacts(raw);
				return origin === "owned-or-classified" && cause instanceof ArtifactReaderFailure ? translateArtifactFailure(OPERATION, input.path, cause) : new ArtifactOperationError(OPERATION, "io", undefined, errorMessage(cause), {
					...details,
					cause
				});
			}
		});
		vsixFailure = (cause, input, snapshot) => {
			const failure = classifyProviderFailure(cause, vsixFailureDialect(input));
			const observation = completedStableArtifactObservation(cause, input.path, snapshot);
			if (failure.partialObservation === undefined && observation !== undefined) failure.retainPartialObservation(observation);
			return failure;
		};
		VsixPackageProvider = class {
			identity = VSIX_PACKAGE_PROVIDER_IDENTITY;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, VSIX_PACKAGE_PROVIDER_IDENTITY, OPERATION);
			}
			inspect(input, options) {
				return inspectScopedBufferedArtifact(this.#resources, input, options, (bytes, artifact) => parseVsixPackage(bytes, artifact, input, options?.signal), vsixFailure);
			}
		};
	})))();
}

// dist/composition/vsixPackage.js
var createVsixPackageService;
function init_vsixPackage() {
	return (init_vsixPackage = __esmMin((() => {
		init_VsixPackageService();
		init_VsixPackageProvider();
		createVsixPackageService = () => {
			const provider = new VsixPackageProvider();
			return new VsixPackageService(provider);
		};
	})))();
}

// dist/cli/vsixPackageCommands.js
var vsixPackageCommands_exports = /* @__PURE__ */ __exportAll({ registerVsixPackageCommands: () => registerVsixPackageCommands });
var registerVsixPackageCommands;
function init_vsixPackageCommands() {
	return (init_vsixPackageCommands = __esmMin((() => {
		init_vsixPackage();
		init_vsixPackageToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerVsixPackageCommands = (cli, logger) => {
			registerContractCommand(cli, logger, contractNamed(VSIX_PACKAGE_TOOL_CONTRACTS, "inspect_vsix_package"), evidencePath("Inspect VS Code .vsix identity, activation, contributes and ZIP contents without install or network", "Local VS Code .vsix package"), deliverWithService(createVsixPackageService, "rea-vsix-package"));
		};
	})))();
}

export { init_vsixPackageCommands, vsixPackageCommands_exports };