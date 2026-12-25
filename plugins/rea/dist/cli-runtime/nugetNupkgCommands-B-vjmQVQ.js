import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { ArtifactOperationError, decodeLimit, errorMessage, fixedCeilingConstraint, init_analysisErrorCore, init_artifactOperationError, init_errorMessage, init_parseFailure, malformedInput, unrecognizedInput } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactReaderFailure, ArtifactResourceScope, RandomAccessZipReader, ZIP_READER_OPTIONS, Zip64TailReader, accountZipMemberRegion, assertArtifactReadActive, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactOperationFailure, init_ArtifactReader, init_ArtifactResourceScope, init_RandomAccessZipReader, init_StableArtifactFailure, init_Zip64TailReader, init_ZipArtifactReader, init_boundedZipMember, init_readStableArtifact, init_resources, init_zipMemberRegion, isZipFileEntry, readBoundedZipMember, throwZipPackageFailure, translateArtifactFailure, withStableArtifactHandle, zipDirectoryRecords, zipEntryNameLimitations, zipEntryPath, zipListingCoverage, zipLocalRecord, zipMemberSize } from "./resources-CK9M-Lve.js";
import { addAbortListener } from "node:events";
import { ZipReader } from "@zip.js/zip.js";
import { contractNamed, evidencePath, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { decodeXmlPlistText, init_propertyListXmlText } from "./propertyListXmlText-C_SznOZr.js";
import { init_xmlDocument, isXmlElement, isXmlElementDepthLimit, parseTrueFalseText, parseXmlDocument, xmlChildElements, xmlChildrenNamed, xmlElementDepthConstraint, xmlFirstChildNamed, xmlTrimmedAttribute, xmlTrimmedDirectText } from "./xmlDocument-qeqMyXso.js";
import { hasZipSignature, init_zipPackageFormat } from "./zipPackageFormat-Cm6wJOeF.js";
import { init_recordedTransportUrl, redactRecordedTransportUrl } from "./recordedTransportUrl-BO7KZMBJ.js";
import { artifactFileSizeConstraintFor, init_classifyProviderFailure, init_offlineArtifactFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { deliverWithService, init_contractCommandRunners } from "./contractCommandRunners-BDMjRzE2.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { init_observedFileEvidence, observedFileEvidenceFor } from "./observedFileEvidence-BEFRzJs_.js";
import { NUGET_NUPKG_BUDGETS, NUGET_NUPKG_FORMAT, init_nupkg, inspectNugetNupkgInputSchema, nugetNupkgBudgetLimit, nugetNupkgEntryRole, nugetNupkgLogicalPath, nugetNupkgSchema } from "./nugetNupkgSummarySchema-B8zqN6ug.js";
import { NUGET_NUPKG_TOOL_CONTRACTS, init_nupkgToolContracts } from "./nupkgToolContracts-E3wDUhkA.js";

// dist/application/nuget/NugetNupkgService.js
var OPERATION$1, NugetNupkgService, validReport;
function init_NugetNupkgService() {
	return (init_NugetNupkgService = __esmMin((() => {
		init_ArtifactProviderService();
		init_nupkg();
		init_AnalysisInput();
		init_observedFileEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_nuget_nupkg";
		NugetNupkgService = class extends ArtifactProviderService {
			inspect(rawInput, options) {
				const selectedParameters = callerAnalysisParameters(rawInput);
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectNugetNupkgInputSchema,
					outputSchema: nugetNupkgSchema,
					provider: this.provider,
					invalidOutputMessage: "NuGet nupkg provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: observedFileEvidenceFor(OPERATION$1, selectedParameters)
				}, rawInput, options);
			}
		};
		validReport = (report, input) => {
			if (report.artifact.bytes > input.max_file_bytes || report.coverage.entries > input.max_entries || report.coverage.examined_nuspec_bytes > input.max_nuspec_bytes || (report.nuspec?.bytes ?? 0) > input.max_nuspec_bytes) return false;
			return report.coverage.entries === report.contents.length;
		};
	})))();
}

// dist/nuget/NugetNupkgProviderIdentity.js
var NUGET_NUPKG_PROVIDER_IDENTITY;
function init_NugetNupkgProviderIdentity() {
	return (init_NugetNupkgProviderIdentity = __esmMin((() => {
		NUGET_NUPKG_PROVIDER_IDENTITY = {
			id: "rea-nuget-nupkg",
			name: "REA NuGet nupkg reader",
			version: "1"
		};
	})))();
}

// dist/nuget/NugetNupkgParser.js
var NUPKG_LIMITATIONS, BASE_LIMITATIONS, indexedMetadataText, wrapZipFailure, readMemberBytes, resolvePackageTarget, targetLabel, OPC_RELATIONSHIP_NAMESPACE, NUGET_MANIFEST_RELATIONSHIP, readPackageXmlRoot, opcManifestTargets, parseDependencies, emptyNuspecMetadata, parseNuspecDocument, opcPartNameKey, findNuspec, parseNugetNupkg;
function init_NugetNupkgParser() {
	return (init_NugetNupkgParser = __esmMin((() => {
		init_zipMemberRegion();
		init_parseFailure();
		init_resources();
		init_xmlDocument();
		init_propertyListXmlText();
		init_zipPackageFormat();
		init_nupkg();
		init_recordedTransportUrl();
		NUPKG_LIMITATIONS = {
			memberRoles: "Member roles are derived from NuGet folder conventions in the ZIP names; they are not restore-time asset selection.",
			noNuspec: "No .nuspec was selected.",
			ambiguousRootNuspec: "Multiple root .nuspec members are present; identity was not decoded.",
			malformedNuspec: "The selected .nuspec is not well-formed XML.",
			ungroupedBesideGroups: (count) => `${String(count)} ungrouped <dependency> element(s) beside <group> elements were omitted: NuGet's restore-time NuspecReader reads only the groups when any group is present, and nuget pack refuses this mix.`
		};
		BASE_LIMITATIONS = [
			"This workflow reads the .nupkg ZIP and .nuspec metadata without restoring, executing, or contacting a NuGet feed.",
			NUPKG_LIMITATIONS.memberRoles,
			"Dependency version ranges are recorded as spelled in the .nuspec; restore results are unknown.",
			"Directory ZIP markers are omitted from contents; only file members are listed."
		];
		indexedMetadataText = (metadata, name) => {
			for (const child of xmlChildElements(metadata)) {
				if (child.localName?.toLowerCase() !== name || xmlChildElements(child).length > 0) continue;
				const text = child.textContent ?? "";
				if (!text) continue;
				for (let scope = child; isXmlElement(scope); scope = scope.parentNode) {
					const space = scope.getAttribute("xml:space");
					if (space === "preserve") return text.trim() === "" ? null : text;
					if (space === "default") break;
				}
				if (/[^\t\r\n ]/u.test(text)) return text.trim() || null;
				if (Array.from(child.childNodes).some((node) => node.nodeType === 4 && node.nodeValue)) return null;
			}
			return null;
		};
		wrapZipFailure = (cause, compressionMethod) => throwZipPackageFailure(cause, NUGET_NUPKG_FORMAT, "NuGet package", compressionMethod);
		readMemberBytes = async (entry, signal, maximum, label) => {
			const exceeded = (required) => decodeLimit(NUGET_NUPKG_FORMAT, `${label} exceeds the ${String(maximum)}-byte budget.`, {
				name: "max_nuspec_bytes",
				maximum,
				...required === undefined ? {} : { required }
			});
			try {
				return await readBoundedZipMember(entry, signal, maximum, exceeded);
			} catch (cause) {
				return wrapZipFailure(cause, entry.compressionMethod);
			}
		};
		resolvePackageTarget = (target) => {
			const segments = [];
			for (const segment of target.replaceAll("\\", "/").split("/")) {
				if (segment === "" || segment === ".") continue;
				if (segment === "..") {
					if (segments.pop() === undefined) return undefined;
					continue;
				}
				segments.push(segment);
			}
			return segments.length === 0 ? undefined : segments.join("/");
		};
		targetLabel = (display) => display === null ? "[URL withheld]" : JSON.stringify(display);
		OPC_RELATIONSHIP_NAMESPACE = "http://schemas.openxmlformats.org/package/2006/relationships";
		NUGET_MANIFEST_RELATIONSHIP = "http://schemas.microsoft.com/packaging/2010/07/manifest";
		readPackageXmlRoot = (bytes, limitations, messages) => {
			let xml;
			try {
				xml = decodeXmlPlistText(bytes);
			} catch {
				limitations.push(messages.encoding);
				return undefined;
			}
			const parsed = parseXmlDocument(xml, {
				doctype: "reject",
				lineEndings: "normalize"
			});
			if (parsed.ok) return parsed.value.documentElement;
			if (isXmlElementDepthLimit(parsed.error)) throw parsed.error;
			limitations.push(parsed.error.kind === "unsupported" ? messages.doctype : messages.malformed);
			return undefined;
		};
		opcManifestTargets = (bytes, limitations) => {
			const root = readPackageXmlRoot(bytes, limitations, {
				encoding: "OPC relationships member is not valid UTF-8 or BOM-marked UTF-16 XML text; the .nuspec was selected by ZIP name when possible.",
				doctype: "OPC relationships declare a document type, which is unsupported; the .nuspec was selected by ZIP name when possible.",
				malformed: "OPC relationships are not well-formed XML; the .nuspec was selected by ZIP name when possible."
			});
			if (root === undefined) return [];
			if (!isXmlElement(root) || root.localName !== "Relationships" || root.namespaceURI !== OPC_RELATIONSHIP_NAMESPACE) {
				limitations.push("OPC relationships root is not Relationships in the OPC namespace; the .nuspec was selected by ZIP name when possible.");
				return [];
			}
			const targets = new Map();
			for (const relationship of xmlChildrenNamed(root, "Relationship")) {
				if (relationship.namespaceURI !== OPC_RELATIONSHIP_NAMESPACE) continue;
				const type = xmlTrimmedAttribute(relationship, "Type");
				if (type !== NUGET_MANIFEST_RELATIONSHIP) continue;
				const target = xmlTrimmedAttribute(relationship, "Target");
				if (target === null) continue;
				const displayedTarget = redactRecordedTransportUrl(target).url;
				const mode = relationship.getAttributeNS(null, "TargetMode");
				if (mode === "External") {
					limitations.push(`OPC manifest relationship Target ${targetLabel(displayedTarget)} is external and was not followed.`);
					continue;
				}
				if (mode !== null && mode !== "Internal") {
					limitations.push(`OPC manifest relationship Target ${targetLabel(displayedTarget)} has an invalid TargetMode and was not followed.`);
					continue;
				}
				if (/^[a-z][a-z0-9+.-]*:/iu.test(target) || target.startsWith("//")) {
					limitations.push(`OPC manifest relationship Target ${targetLabel(displayedTarget)} has a URI scheme or authority and was not followed.`);
					continue;
				}
				const logical = resolvePackageTarget(target);
				if (logical === undefined) {
					limitations.push(`OPC manifest relationship Target ${targetLabel(displayedTarget)} leaves the package and was not followed.`);
					continue;
				}
				if (!targets.has(logical)) targets.set(logical, {
					lookup: logical,
					display: displayedTarget
				});
			}
			return [...targets.values()];
		};
		parseDependencies = (metadata, namespace, limitations) => {
			const containers = xmlChildrenNamed(metadata, "dependencies", namespace);
			const groups = containers.flatMap((container) => xmlChildrenNamed(container, "group", namespace));
			const ungrouped = containers.flatMap((container) => xmlChildrenNamed(container, "dependency", namespace));
			const readDependency = (element) => ({
				id: xmlTrimmedAttribute(element, "id"),
				version: xmlTrimmedAttribute(element, "version"),
				include: xmlTrimmedAttribute(element, "include"),
				exclude: xmlTrimmedAttribute(element, "exclude")
			});
			const fromGroup = (element) => ({
				target_framework: xmlTrimmedAttribute(element, "targetFramework"),
				dependencies: xmlChildrenNamed(element, "dependency", namespace).map(readDependency)
			});
			if (groups.length > 0) {
				if (ungrouped.length > 0) limitations.push(NUPKG_LIMITATIONS.ungroupedBesideGroups(ungrouped.length));
				return groups.map(fromGroup);
			}
			if (ungrouped.length === 0) return [];
			return [{
				target_framework: null,
				dependencies: ungrouped.map(readDependency)
			}];
		};
		emptyNuspecMetadata = () => ({
			identity: null,
			license: null,
			repository: null,
			dependency_groups: []
		});
		parseNuspecDocument = (bytes, limitations) => {
			const root = readPackageXmlRoot(bytes, limitations, {
				encoding: "The selected .nuspec is not valid UTF-8 or BOM-marked UTF-16 XML text.",
				doctype: "The selected .nuspec declares a document type, which is unsupported.",
				malformed: NUPKG_LIMITATIONS.malformedNuspec
			});
			if (root === undefined) return emptyNuspecMetadata();
			if (!isXmlElement(root) || root.localName !== "package") {
				limitations.push("The selected .nuspec root element is not package.");
				return emptyNuspecMetadata();
			}
			const metadata = xmlFirstChildNamed(root, "metadata");
			if (metadata === undefined) {
				limitations.push("The selected .nuspec has no metadata element.");
				return emptyNuspecMetadata();
			}
			const metadataNamespace = metadata.lookupNamespaceURI("") ?? "";
			const metadataElement = (local) => xmlFirstChildNamed(metadata, local, metadataNamespace);
			const licenseElement = metadataElement("license");
			const licenseType = licenseElement ? xmlTrimmedAttribute(licenseElement, "type")?.toLowerCase() : undefined;
			const repositoryElement = metadataElement("repository");
			return {
				identity: {
					id: xmlTrimmedDirectText(metadataElement("id")),
					version: xmlTrimmedDirectText(metadataElement("version")),
					authors: indexedMetadataText(metadata, "authors"),
					description: indexedMetadataText(metadata, "description"),
					development_dependency: parseTrueFalseText(xmlTrimmedDirectText(metadataElement("developmentDependency")))
				},
				license: licenseElement === undefined ? null : {
					type: licenseType === "expression" || licenseType === "file" ? licenseType : null,
					value: xmlTrimmedDirectText(licenseElement)
				},
				repository: repositoryElement === undefined ? null : {
					type: xmlTrimmedAttribute(repositoryElement, "type"),
					...redactRecordedTransportUrl(xmlTrimmedAttribute(repositoryElement, "url")),
					commit: xmlTrimmedAttribute(repositoryElement, "commit"),
					branch: xmlTrimmedAttribute(repositoryElement, "branch")
				},
				dependency_groups: parseDependencies(metadata, metadataNamespace, limitations)
			};
		};
		opcPartNameKey = (name) => name.replace(/[A-Z]/gu, (letter) => letter.toLowerCase());
		findNuspec = (files, targets, limitations) => {
			if (targets?.length) {
				const targetKeys = new Set(targets.map(({ lookup }) => opcPartNameKey(lookup)));
				let member;
				for (const file of files) {
					if (!targetKeys.has(opcPartNameKey(file.name))) continue;
					if (member !== undefined) {
						limitations.push("OPC manifest relationships resolve to more than one .nuspec ZIP member; identity was not decoded.");
						return undefined;
					}
					member = file;
				}
				if (member !== undefined) {
					const name = member.name;
					if (!targets.some((target) => target.lookup === name)) limitations.push("The OPC manifest relationship matched a .nuspec member by case-insensitive ZIP name.");
					return {
						member,
						source: "opc-relationship"
					};
				}
				if (targets.length === 1) limitations.push(`OPC manifest relationship Target ${targetLabel(targets[0].display)} is missing from the package; identity was not decoded from that path.`);
			}
			const rootNuspecs = files.filter((file) => !file.name.includes("/") && file.name.toLowerCase().endsWith(".nuspec"));
			if (rootNuspecs.length > 1) {
				limitations.push(NUPKG_LIMITATIONS.ambiguousRootNuspec);
				return undefined;
			}
			const member = rootNuspecs[0];
			if (member !== undefined) return {
				member,
				source: "root-nuspec"
			};
			limitations.push(NUPKG_LIMITATIONS.noNuspec);
			return undefined;
		};
		parseNugetNupkg = async (source, artifact, input, signal) => {
			if (source.size !== artifact.bytes) throw malformedInput(NUGET_NUPKG_FORMAT, "Selected artifact length disagrees with the retained bytes.");
			if (!hasZipSignature(source.prefix)) throw unrecognizedInput(NUGET_NUPKG_FORMAT, "Selected file is not a ZIP archive (NuGet .nupkg).");
			const reader = new ZipReader(new Zip64TailReader(new RandomAccessZipReader(source, artifact.path)), ZIP_READER_OPTIONS);
			const readLocalRange = (at, length) => source.readRange(at, length);
			const limitations = [...BASE_LIMITATIONS];
			const zipAbort = signal === undefined ? undefined : new AbortController();
			const zipSignal = zipAbort?.signal;
			const onAbort = () => zipAbort?.abort(new ArtifactReaderFailure("cancelled", "Artifact read cancelled", { cause: signal?.reason }));
			if (signal?.aborted) onAbort();
			const subscription = signal === undefined || signal.aborted ? undefined : addAbortListener(signal, onAbort);
			try {
				assertArtifactReadActive(signal);
				const entries = [];
				try {
					for await (const { entry, declaredEntries } of zipDirectoryRecords(reader)) {
						assertArtifactReadActive(signal);
						if (entries.length >= input.max_entries) throw decodeLimit(NUGET_NUPKG_FORMAT, `NuGet package ZIP declares ${String(declaredEntries)} entries, above the ${String(input.max_entries)}-entry budget.`, {
							name: "max_entries",
							maximum: input.max_entries,
							required: declaredEntries
						});
						entries.push(entry);
					}
				} catch (cause) {
					return wrapZipFailure(cause);
				}
				assertArtifactReadActive(signal);
				const directoryOffset = reader.directoryOffset;
				const listing = zipListingCoverage(directoryOffset === undefined ? undefined : await accountZipMemberRegion(entries.map(zipLocalRecord), directoryOffset, readLocalRange));
				limitations.push(...listing.limitations);
				const files = [];
				const contents = [];
				for (const entry of entries) {
					if (!isZipFileEntry(entry)) continue;
					const sourceName = zipEntryPath(entry);
					const name = nugetNupkgLogicalPath(sourceName);
					if (name === "") continue;
					for (const limitation of zipEntryNameLimitations(entry)) limitations.push(`ZIP member ${JSON.stringify(sourceName)}: ${limitation}`);
					files.push({
						entry,
						name
					});
					contents.push({
						name: sourceName,
						path: name,
						uncompressed_size: zipMemberSize(entry.uncompressedSize),
						compressed_size: zipMemberSize(entry.compressedSize),
						role: nugetNupkgEntryRole(name),
						encrypted: entry.encrypted === true
					});
				}
				const relsMembers = files.filter((file) => opcPartNameKey(file.name) === "_rels/.rels");
				if (relsMembers.length > 1) limitations.push("More than one ZIP member is the OPC relationships part; relationships were not followed and the .nuspec was selected by ZIP name when possible.");
				const rels = relsMembers.length === 1 ? relsMembers[0] : undefined;
				let relsTargets;
				if (rels?.entry.encrypted) limitations.push("OPC relationships member is encrypted and was not extracted.");
				else if (rels !== undefined) relsTargets = opcManifestTargets(await readMemberBytes(rels.entry, zipSignal, input.max_nuspec_bytes, "OPC relationships member"), limitations);
				const report = (nuspec, metadata = emptyNuspecMetadata()) => ({
					artifact: {
						path: artifact.path,
						sha256: artifact.sha256,
						bytes: artifact.bytes
					},
					...metadata,
					contents,
					nuspec,
					coverage: {
						status: listing.status,
						entries: contents.length,
						examined_nuspec_bytes: nuspec?.bytes ?? 0
					},
					limitations
				});
				const selected = findNuspec(files, relsTargets, limitations);
				if (selected === undefined) return report(null);
				if (selected.member.entry.encrypted) {
					limitations.push(`Selected .nuspec ${JSON.stringify(selected.member.name)} is encrypted and was not extracted.`);
					return report({
						path: selected.member.name,
						bytes: null,
						source: selected.source
					});
				}
				const nuspecBytes = await readMemberBytes(selected.member.entry, zipSignal, input.max_nuspec_bytes, "Selected .nuspec");
				const nuspec = {
					path: selected.member.name,
					bytes: nuspecBytes.length,
					source: selected.source
				};
				const decoded = parseNuspecDocument(nuspecBytes, limitations);
				if (decoded.identity !== null && decoded.identity.id === null && decoded.identity.version === null && decoded.identity.authors === null && decoded.identity.description === null) limitations.push("The selected .nuspec metadata did not include id, version, authors, or description.");
				return report(nuspec, decoded);
			} finally {
				subscription?.[Symbol.dispose]();
				await reader.close().catch(() => undefined);
			}
		};
	})))();
}

// dist/nuget/NugetNupkgProvider.js
var OPERATION, nupkgFailure, NugetNupkgProvider;
function init_NugetNupkgProvider() {
	return (init_NugetNupkgProvider = __esmMin((() => {
		init_NugetNupkgProviderIdentity();
		init_resources();
		init_parseFailureAnalysisError();
		init_analysisErrorCore();
		init_artifactOperationError();
		init_nupkg();
		init_result();
		init_errorMessage();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		init_xmlDocument();
		init_NugetNupkgParser();
		OPERATION = "inspect_nuget_nupkg";
		nupkgFailure = (cause, input, identity) => {
			return projectOfflineArtifactFailure(cause, {
				providerId: NUGET_NUPKG_PROVIDER_IDENTITY.id,
				operation: OPERATION,
				path: input.path,
				description: "NuGet package",
				recognise: (failure, origin) => {
					const depth = xmlElementDepthConstraint(OPERATION, input.path, failure);
					if (depth !== undefined) return depth;
					if (isParseLimit(failure, "nuget-nupkg")) {
						const parameter = Object.keys(NUGET_NUPKG_BUDGETS).find((name) => name === failure.failure.limit.name);
						return parseLimitConstraint(OPERATION, failure.failure.limit.name === "max_entries" ? "capacity" : "memory", failure, {
							path: input.path,
							retryable: false,
							...parameter === undefined ? { limit: undefined } : { limit: nugetNupkgBudgetLimit(parameter, failure.failure.limit.maximum, failure.failure.limit.required) }
						});
					}
					if (origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure) {
						if (failure.reason === "limit" && failure.fixedAllowance !== undefined) return fixedCeilingConstraint(OPERATION, failure.boundary ?? "memory", failure.message, failure.fixedAllowance, { cause: failure });
						if (failure.reason === "limit" && failure.boundary === "file-size") return undefined;
						if (failure.reason !== "path" && failure.reason !== "integrity" && failure.reason !== "cancelled") return translateArtifactFailure(OPERATION, input.path, failure);
					}
					return undefined;
				},
				fileSize: artifactFileSizeConstraintFor(OPERATION, NUGET_NUPKG_FORMAT, () => nugetNupkgBudgetLimit("max_file_bytes", input.max_file_bytes)),
				unclassified: (failure) => new ArtifactOperationError(OPERATION, "io", undefined, errorMessage(failure), { cause: failure })
			}, identity);
		};
		NugetNupkgProvider = class {
			identity = NUGET_NUPKG_PROVIDER_IDENTITY;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, NUGET_NUPKG_PROVIDER_IDENTITY, OPERATION);
			}
			async inspect(input, options) {
				let identity;
				try {
					return await this.#resources.run(async () => withStableArtifactHandle(input.path, input.max_file_bytes, {
						retainBytes: () => 4,
						signal: options?.signal,
						resourceScope: this.#resources,
						onIdentity: (verified) => {
							identity = verified;
						}
					}, async ({ prefix, size, sha256, readRange }) => ok(await parseNugetNupkg({
						prefix,
						size,
						readRange
					}, {
						path: input.path,
						sha256,
						bytes: size
					}, input, options?.signal))));
				} catch (cause) {
					return err(nupkgFailure(cause, input, identity));
				}
			}
		};
	})))();
}

// dist/composition/nugetNupkg.js
var createNugetNupkgService;
function init_nugetNupkg() {
	return (init_nugetNupkg = __esmMin((() => {
		init_NugetNupkgService();
		init_NugetNupkgProvider();
		createNugetNupkgService = () => {
			const provider = new NugetNupkgProvider();
			return new NugetNupkgService(provider);
		};
	})))();
}

// dist/cli/nugetNupkgCommands.js
var nugetNupkgCommands_exports = /* @__PURE__ */ __exportAll({ registerNugetNupkgCommands: () => registerNugetNupkgCommands });
var registerNugetNupkgCommands;
function init_nugetNupkgCommands() {
	return (init_nugetNupkgCommands = __esmMin((() => {
		init_nugetNupkg();
		init_nupkgToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerNugetNupkgCommands = (cli, logger) => {
			registerContractCommand(cli, logger, contractNamed(NUGET_NUPKG_TOOL_CONTRACTS, "inspect_nuget_nupkg"), evidencePath("Inspect NuGet .nupkg identity, dependency groups and ZIP contents without restore or network", "Local NuGet .nupkg package"), deliverWithService(createNugetNupkgService, "rea-nuget-nupkg"));
		};
	})))();
}

export { init_nugetNupkgCommands, nugetNupkgCommands_exports };