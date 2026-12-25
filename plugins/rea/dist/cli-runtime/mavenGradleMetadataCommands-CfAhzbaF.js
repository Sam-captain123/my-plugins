import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { ArtifactOperationError, Budget, decodeLimit, errorMessage, init_artifactOperationError, init_budget, init_errorMessage, init_isRecord, init_parseFailure, init_trimEdges, isRecord, malformedInput, trimEdges, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { init_jsonDuplicateMember, parseJsonWithDuplicatePolicy } from "./peSectionHeader-DEa34S86.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactReaderFailure, ArtifactResourceScope, closeArtifactScope, init_ArtifactOperationFailure, init_ArtifactReader, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources, translateArtifactFailure } from "./resources-CK9M-Lve.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { XmlPlistTextDecodeError, decodeXmlPlistText, init_propertyListXmlText } from "./propertyListXmlText-C_SznOZr.js";
import { init_xmlDocument, isXmlElement, iterateXmlChildElements, opensLikeXml, parseTrueFalseText, parseXmlDocumentWithinNodeLimit, xmlChildElements, xmlChildrenNamed, xmlElementDepthConstraint, xmlFirstChildNamed } from "./xmlDocument-qeqMyXso.js";
import { init_recordedTransportUrl, redactRecordedTransportUrl } from "./recordedTransportUrl-BO7KZMBJ.js";
import { artifactFileSizeConstraintFor, init_classifyProviderFailure, init_offlineArtifactFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { init_contractCommandRunners, inspectWithService } from "./contractCommandRunners-BDMjRzE2.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { init_observedFileEvidence, observedWholeFileEvidenceFor } from "./observedFileEvidence-BEFRzJs_.js";
import { init_inspectBufferedArtifact, inspectScopedBufferedArtifact } from "./inspectBufferedArtifact-D7FYung_.js";
import { init_nonBlankString, nonBlankString } from "./nonBlankString-BeJ92yK8.js";
import { MAVEN_GRADLE_METADATA_TOOL_CONTRACTS, MAVEN_GRADLE_REPORT_LIMIT_BOUNDS, init_mavenGradleMetadata as init_mavenGradleMetadata$1, init_mavenGradleMetadataToolContracts, inspectMavenGradleMetadataInputSchema, mavenGradleFileBytesLimit, mavenGradleMetadataSchema, mavenGradleReportLimit, mavenGradleReportLimits, mavenPropertyOccurrences, requestedVersionKind } from "./mavenGradleMetadataToolContracts-DrTZLr8n.js";

// dist/application/java/MavenGradleMetadataService.js
var OPERATION$1, MavenGradleMetadataService, validReport;
function init_MavenGradleMetadataService() {
	return (init_MavenGradleMetadataService = __esmMin((() => {
		init_ArtifactProviderService();
		init_mavenGradleMetadata$1();
		init_AnalysisInput();
		init_observedFileEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_maven_gradle_metadata";
		MavenGradleMetadataService = class extends ArtifactProviderService {
			inspect(rawInput, options) {
				const selectedParameters = callerAnalysisParameters(rawInput);
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectMavenGradleMetadataInputSchema,
					outputSchema: mavenGradleMetadataSchema,
					provider: this.provider,
					invalidOutputMessage: "Maven/Gradle metadata provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: observedWholeFileEvidenceFor(OPERATION$1, selectedParameters)
				}, rawInput, options);
			}
		};
		validReport = (report, input) => {
			if (report.artifact.bytes > input.max_file_bytes) return false;
			if (report.coverage.examined_bytes !== report.artifact.bytes) return false;
			return true;
		};
	})))();
}

// dist/java/MavenGradleMetadata.errors.js
var MAVEN_GRADLE_METADATA_FORMAT, REPORT_REFUSALS, metadataReportLimit;
function init_MavenGradleMetadata_errors() {
	return (init_MavenGradleMetadata_errors = __esmMin((() => {
		init_parseFailure();
		MAVEN_GRADLE_METADATA_FORMAT = "maven-gradle-metadata";
		REPORT_REFUSALS = {
			repeated_variant_name_chars: (required, limit) => `Gradle module metadata would repeat ${String(required)} characters of variant names across its dependency rows, above the ${String(limit)}-character report allowance.`,
			dependency_rows: (required, limit) => `Metadata declares ${String(required)} dependency and constraint rows, above the ${String(limit)}-row report allowance.`,
			variants: (required, limit) => `Gradle module metadata declares ${String(required)} variants, above the ${String(limit)}-variant report allowance.`,
			rejected_versions: (required, limit) => `Gradle module metadata declares ${String(required)} version rejection entries, above the ${String(limit)}-entry report allowance.`,
			exclusions: (required, limit) => `Metadata declares ${String(required)} dependency exclusions, above the ${String(limit)}-exclusion report allowance.`,
			unresolved_records: (required, limit) => `Metadata needs at least ${String(required)} unresolved reference and coordinate records, above the ${String(limit)}-record report allowance.`,
			xml_nodes: (required, limit) => `Maven POM holds more than ${String(limit)} XML nodes (at least ${String(required)} counted), above the ${String(limit)}-node allowance for its document tree.`
		};
		metadataReportLimit = (allowance, maximum, required) => decodeLimit(MAVEN_GRADLE_METADATA_FORMAT, REPORT_REFUSALS[allowance](required, maximum), {
			name: allowance,
			maximum,
			required
		});
	})))();
}

// dist/java/MavenGradleMetadataProviderIdentity.js
var MAVEN_GRADLE_METADATA_PROVIDER_IDENTITY;
function init_MavenGradleMetadataProviderIdentity() {
	return (init_MavenGradleMetadataProviderIdentity = __esmMin((() => {
		MAVEN_GRADLE_METADATA_PROVIDER_IDENTITY = {
			id: "rea-maven-gradle-metadata",
			name: "REA Maven POM and Gradle module metadata reader",
			version: "1"
		};
	})))();
}

// dist/java/MavenGradleUnresolvedCollector.js
var MavenGradleUnresolvedCollector;
function init_MavenGradleUnresolvedCollector() {
	return (init_MavenGradleUnresolvedCollector = __esmMin((() => {
		init_budget();
		init_mavenGradleMetadata$1();
		init_MavenGradleMetadata_errors();
		MavenGradleUnresolvedCollector = class {
			#records = [];
			#budget;
			constructor(maximum = MAVEN_GRADLE_REPORT_LIMIT_BOUNDS.unresolved_records.default_value) {
				this.#budget = new Budget(maximum);
			}
			#reserve() {
				this.#budget.charge(1, () => metadataReportLimit("unresolved_records", this.#budget.maximum, this.#budget.used + 1));
			}
			properties(fields, owner, index) {
				for (const [field, value] of fields) {
					const seen = new Set();
					for (const reference of mavenPropertyOccurrences(value)) {
						if (seen.has(reference)) continue;
						this.#reserve();
						seen.add(reference);
						this.#records.push({
							kind: "property",
							reference,
							field,
							owner,
							index
						});
					}
				}
			}
			coordinates(coordinates, owner, index, parentPresent) {
				const fields = [
					["group_id", coordinates.group_id],
					["artifact_id", coordinates.artifact_id],
					["version", coordinates.version]
				];
				for (const [field, value] of fields) {
					if (value !== null) {
						this.properties([[field, value]], owner, index);
						continue;
					}
					const inherited = parentPresent && owner === "project" && field !== "artifact_id";
					this.#reserve();
					this.#records.push({
						kind: inherited ? "parent-coordinate" : "missing-coordinate",
						reference: inherited ? `parent.${field}` : `${owner}.${field}`,
						field,
						owner,
						index
					});
				}
			}
			/** Transfer the bounded records into the completed report. */
			finish() {
				return this.#records;
			}
		};
	})))();
}

// dist/java/MavenGradleMetadataParser.js
var malformedMetadata, unsupportedMetadata, BASE_LIMITATIONS, GRADLE_MODULE_METADATA_VERSION, soleNamed, MAVEN_POM_NAMESPACE_PREFIX, MAVEN_POM_MODEL_VERSIONS, MAVEN_4_MODEL_VERSION, isMavenProjectRoot, admit, mavenText, childText, mavenModelVersion, gradleStringField, gradleModule, emptyGradleVersion, gradleArray, gradleObject, gradleObjects, gradleVersionOf, mavenRows, mavenCoordinates, parseMavenDependencies, parsePom, parseGradleDependency, parseGradle, decodeMetadataText, parseMavenGradleMetadata;
function init_MavenGradleMetadataParser() {
	return (init_MavenGradleMetadataParser = __esmMin((() => {
		init_nonBlankString();
		init_MavenGradleUnresolvedCollector();
		init_budget();
		init_propertyListXmlText();
		init_jsonDuplicateMember();
		init_isRecord();
		init_trimEdges();
		init_parseFailure();
		init_xmlDocument();
		init_mavenGradleMetadata$1();
		init_recordedTransportUrl();
		init_MavenGradleMetadata_errors();
		malformedMetadata = malformedInput.bind(undefined, MAVEN_GRADLE_METADATA_FORMAT);
		unsupportedMetadata = unsupportedInput.bind(undefined, MAVEN_GRADLE_METADATA_FORMAT);
		BASE_LIMITATIONS = ["This workflow reads a Maven POM or Gradle module-metadata document without running Maven or Gradle, resolving a dependency tree, or contacting a repository.", "Requested versions, ranges, and property spellings are recorded as written; interpolation and parent/BOM inheritance are not performed."];
		GRADLE_MODULE_METADATA_VERSION = "1.1";
		soleNamed = (element, local) => {
			const [match, duplicate] = iterateXmlChildElements(element, local, element.namespaceURI ?? "");
			if (duplicate !== undefined) throw malformedMetadata(`Maven POM declares <${local}> more than once in one <${element.localName}>.`);
			return match;
		};
		MAVEN_POM_NAMESPACE_PREFIX = "http://maven.apache.org/POM/";
		MAVEN_POM_MODEL_VERSIONS = ["4.0.0", "4.1.0"];
		MAVEN_4_MODEL_VERSION = "4.1.0";
		isMavenProjectRoot = (root) => {
			if (!isXmlElement(root) || root.localName !== "project") return false;
			if (root.namespaceURI?.startsWith(MAVEN_POM_NAMESPACE_PREFIX) === true) return true;
			return (root.namespaceURI === null || root.namespaceURI === "") && (xmlFirstChildNamed(root, "modelVersion", "") !== undefined || xmlFirstChildNamed(root, "artifactId", "") !== undefined);
		};
		admit = (allowance, limit, required) => {
			if (required > limit) throw metadataReportLimit(allowance, limit, required);
		};
		mavenText = (element) => {
			const parts = [];
			for (let child = element.firstChild; child !== null; child = child.nextSibling) {
				if (isXmlElement(child)) throw malformedMetadata(`Maven POM <${element.tagName}> must contain text without nested elements.`);
				if (child.nodeType === 3 || child.nodeType === 4) parts.push(child.nodeValue ?? "");
			}
			const text = trimEdges(parts.join(""), (character) => character <= " ");
			return text === "" ? null : text;
		};
		childText = (element, local) => {
			const child = soleNamed(element, local);
			return child === undefined ? null : mavenText(child);
		};
		mavenModelVersion = (root) => {
			const namespace = root.namespaceURI ?? "";
			if (!namespace.startsWith(MAVEN_POM_NAMESPACE_PREFIX)) return childText(root, "modelVersion");
			const namespaceVersion = namespace.slice(MAVEN_POM_NAMESPACE_PREFIX.length);
			if (!MAVEN_POM_MODEL_VERSIONS.includes(namespaceVersion)) throw unsupportedMetadata("Maven POM uses a model namespace this reader does not support; it reads the 4.0.0 and 4.1.0 POM models.");
			const declared = childText(root, "modelVersion");
			if (declared !== null && !MAVEN_POM_MODEL_VERSIONS.includes(declared)) throw unsupportedMetadata("Maven POM declares a modelVersion this reader does not support; it reads the 4.0.0 and 4.1.0 POM models.");
			return declared ?? namespaceVersion;
		};
		gradleStringField = (value, field) => {
			if (value === undefined || typeof value === "string") return nonBlankString(value);
			throw malformedMetadata(`Gradle module metadata ${field} is present but is not a string.`);
		};
		gradleModule = (record) => ({
			group_id: gradleStringField(record?.group, "group"),
			artifact_id: gradleStringField(record?.module, "module")
		});
		emptyGradleVersion = {
			requires: null,
			prefers: null,
			strictly: null,
			rejects: []
		};
		gradleArray = (value, field) => {
			if (value === undefined) return [];
			if (Array.isArray(value)) return value;
			throw malformedMetadata(`Gradle module metadata ${field} is present but is not a JSON array.`);
		};
		gradleObject = (value, field) => {
			if (value === undefined) return null;
			if (isRecord(value)) return value;
			throw malformedMetadata(`Gradle module metadata ${field} is present but is not a JSON object.`);
		};
		gradleObjects = (value, field) => gradleArray(value, field).map((entry, index) => {
			if (isRecord(entry)) return entry;
			throw malformedMetadata(`Gradle module metadata ${field}[${String(index)}] is not a JSON object.`);
		});
		gradleVersionOf = (value) => {
			if (value === undefined || typeof value === "string") return {
				...emptyGradleVersion,
				requires: nonBlankString(value)
			};
			if (!isRecord(value)) throw malformedMetadata("Gradle module metadata version is present but is neither a string nor a JSON object.");
			const rejects = gradleArray(value.rejects, "version.rejects").map((entry, index) => {
				const text = nonBlankString(entry);
				if (text !== null) return text;
				throw malformedMetadata(`Gradle module metadata version.rejects[${String(index)}] is not a non-empty string.`);
			});
			return {
				requires: gradleStringField(value.requires, "version.requires"),
				prefers: gradleStringField(value.prefers, "version.prefers"),
				strictly: gradleStringField(value.strictly, "version.strictly"),
				rejects
			};
		};
		mavenRows = (parent, containerName, rowName) => {
			if (parent === undefined) return [];
			const container = soleNamed(parent, containerName);
			return container === undefined ? [] : xmlChildrenNamed(container, rowName, container.namespaceURI ?? "");
		};
		mavenCoordinates = (element) => ({
			group_id: childText(element, "groupId"),
			artifact_id: childText(element, "artifactId"),
			version: childText(element, "version")
		});
		parseMavenDependencies = (elements, origin, unresolved, maven4Model) => elements.map((element, index) => {
			const coordinates = mavenCoordinates(element);
			const type = childText(element, "type");
			const scope = childText(element, "scope");
			const bom_import = origin === "dependencyManagement" && (type === "pom" && scope === "import" || maven4Model && type === "bom");
			const exclusions = mavenRows(element, "exclusions", "exclusion").map((exclusion) => ({
				group_id: childText(exclusion, "groupId"),
				artifact_id: childText(exclusion, "artifactId")
			}));
			const owner = origin === "dependencies" ? "dependency" : "dependency_management";
			unresolved.coordinates(coordinates, owner, index, false);
			const optional_spelling = childText(element, "optional");
			const classifier = childText(element, "classifier");
			unresolved.properties([
				["scope", scope],
				["type", type],
				["classifier", classifier],
				["optional", optional_spelling]
			], owner, index);
			return {
				...coordinates,
				version_kind: requestedVersionKind(coordinates.version, "maven-pom"),
				gradle_version: null,
				scope,
				type,
				optional: parseTrueFalseText(optional_spelling),
				optional_spelling,
				classifier,
				exclusions,
				origin,
				variant: null,
				bom_import,
				platform: false
			};
		});
		parsePom = (xml, limits) => {
			const limitations = [...BASE_LIMITATIONS];
			const parsed = parseXmlDocumentWithinNodeLimit(xml, {
				lineEndings: "normalize",
				maximumNodes: limits.xml_nodes
			});
			if (!parsed.ok && parsed.error.kind === "node-limit") throw metadataReportLimit("xml_nodes", parsed.error.maximum, parsed.error.required);
			if (!parsed.ok && parsed.error.kind === "limit") throw parsed.error;
			if (!parsed.ok) throw parsed.error.kind === "unsupported" ? unsupportedMetadata("Maven POM declares a document type, which is unsupported.") : malformedMetadata("Maven POM is not well-formed XML.");
			const root = parsed.value.documentElement;
			if (!isMavenProjectRoot(root)) throw unsupportedMetadata("Selected XML document is not a Maven project POM.");
			const maven4Model = mavenModelVersion(root) === MAVEN_4_MODEL_VERSION;
			const unresolved = new MavenGradleUnresolvedCollector(limits.unresolved_records);
			const parentElement = soleNamed(root, "parent");
			const parent = parentElement === undefined ? null : {
				...mavenCoordinates(parentElement),
				packaging: null,
				relative_path: childText(parentElement, "relativePath"),
				relative_path_declared: soleNamed(parentElement, "relativePath") !== undefined
			};
			if (parent !== null) unresolved.coordinates(parent, "parent", null, false);
			const coordinates = {
				...mavenCoordinates(root),
				packaging: childText(root, "packaging")
			};
			unresolved.coordinates(coordinates, "project", null, parent !== null);
			unresolved.properties([["packaging", coordinates.packaging]], "project", null);
			const propertiesElement = soleNamed(root, "properties");
			const properties = propertiesElement === undefined ? [] : xmlChildElements(propertiesElement).map((property) => {
				const { url: value, url_credentials_redacted: value_credentials_redacted } = redactRecordedTransportUrl(mavenText(property));
				return {
					name: property.tagName,
					value,
					value_credentials_redacted
				};
			});
			const managedElements = mavenRows(soleNamed(root, "dependencyManagement"), "dependencies", "dependency");
			const dependencyElements = mavenRows(root, "dependencies", "dependency");
			admit("dependency_rows", limits.dependency_rows, managedElements.length + dependencyElements.length);
			admit("exclusions", limits.exclusions, [...managedElements, ...dependencyElements].reduce((count, element) => count + mavenRows(element, "exclusions", "exclusion").length, 0));
			const dependency_management = parseMavenDependencies(managedElements, "dependencyManagement", unresolved, maven4Model);
			const dependencies = parseMavenDependencies(dependencyElements, "dependencies", unresolved, maven4Model);
			if (parent !== null) limitations.push("Parent coordinates are recorded as spelled; the parent POM was not read and inheritance was not applied.");
			if (maven4Model) limitations.push("Maven 4 can infer omitted parent coordinates and, in model version 4.1.0, omitted dependency and managed dependency group IDs and versions from the local project tree; that inference was not applied.");
			if (soleNamed(root, "repositories") !== undefined) limitations.push("Declared repositories are recorded as unread; they were not contacted.");
			if (soleNamed(root, "profiles") !== undefined) limitations.push("POM profiles are present and were not activated; profile-scoped declarations remain unread.");
			if (coordinates.packaging === null) limitations.push("Packaging was not declared; Maven would default to jar, but that default was not applied.");
			return {
				format: "maven-pom",
				coordinates,
				parent,
				properties,
				dependencies,
				dependency_management,
				gradle: null,
				unresolved: unresolved.finish(),
				limitations
			};
		};
		parseGradleDependency = (value, origin, variant, platform, index, unresolved) => {
			if (!isRecord(value)) throw malformedMetadata(`Gradle ${origin === "variant-dependencies" ? "dependency" : "dependency constraint"} ${String(index)} is not a JSON object.`);
			const module = gradleModule(value);
			const gradle_version = gradleVersionOf(value.version);
			const coordinates = {
				...module,
				version: gradle_version.requires ?? gradle_version.strictly ?? gradle_version.prefers
			};
			unresolved.coordinates(coordinates, "variant", index, false);
			const excludes = gradleObjects(value.excludes, "excludes");
			const attributes = gradleObject(value.attributes, "dependency.attributes");
			const category = gradleStringField(attributes?.["org.gradle.category"], "dependency.attributes.org.gradle.category");
			const selectorField = "thirdPartyCompatibility.artifactSelector";
			const selector = origin === "variant-dependencies" ? gradleObject(gradleObject(value.thirdPartyCompatibility, "thirdPartyCompatibility")?.artifactSelector, selectorField) : null;
			const type = gradleStringField(selector?.type, `${selectorField}.type`);
			const classifier = gradleStringField(selector?.classifier, `${selectorField}.classifier`);
			unresolved.properties([["type", type], ["classifier", classifier]], "variant", index);
			return {
				...coordinates,
				version_kind: requestedVersionKind(coordinates.version, "gradle-module"),
				gradle_version,
				scope: null,
				type,
				optional: null,
				optional_spelling: null,
				classifier,
				exclusions: excludes.map(gradleModule),
				origin,
				variant,
				bom_import: false,
				platform,
				...category === null ? {} : { requested_category: category }
			};
		};
		parseGradle = (source, limits) => {
			const json = parseJsonWithDuplicatePolicy(source, "reject");
			if (!json.ok) {
				if (json.duplicate !== undefined) throw malformedMetadata(`Gradle module metadata declares a field more than once in one object (offset ${String(json.duplicate.offset)}).`);
				throw malformedMetadata("Gradle module metadata is not well-formed JSON.", { cause: json.cause });
			}
			const parsed = json.value;
			if (!isRecord(parsed)) throw unsupportedMetadata("Gradle module metadata root must be a JSON object.");
			const format_version = nonBlankString(parsed.formatVersion);
			if (format_version === null) throw unsupportedMetadata("Selected JSON document is not Gradle module metadata (missing a string formatVersion).");
			if (json.firstObjectMember !== "formatVersion") throw malformedMetadata("Gradle module metadata formatVersion must be the first object member.");
			const component = gradleObject(parsed.component, "component");
			const variantsValue = parsed.variants;
			const knownVersion = format_version === GRADLE_MODULE_METADATA_VERSION;
			if (!knownVersion && component === null && !Array.isArray(variantsValue)) throw unsupportedMetadata("Unrecognized Gradle module metadata formatVersion without component or variants.");
			const limitations = [
				...BASE_LIMITATIONS,
				"Gradle variant attributes other than category and usage are not decoded.",
				"available-at coordinates are recorded as spelled; the named module file was not fetched."
			];
			if (!knownVersion) limitations.push(`Recognized fields in this unfamiliar format version were interpreted using Gradle module metadata ${GRADLE_MODULE_METADATA_VERSION}. Version-specific declarations may be unreported.`);
			const unresolved = new MavenGradleUnresolvedCollector(limits.unresolved_records);
			const coordinates = {
				...gradleModule(component),
				version: gradleStringField(component?.version, "component.version"),
				packaging: null
			};
			unresolved.coordinates(coordinates, "project", null, false);
			let componentMetadata;
			if (component !== null) {
				if (component.url === undefined) componentMetadata = null;
				else if (typeof component.url === "string") componentMetadata = redactRecordedTransportUrl(component.url);
				else limitations.push("Gradle component.url is not a string. The component metadata location is unknown.");
			}
			const createdBy = gradleObject(parsed.createdBy, "createdBy");
			const createdGradle = gradleObject(createdBy?.gradle, "createdBy.gradle");
			admit("variants", limits.variants, gradleArray(variantsValue, "variants").length);
			let rowCount = 0;
			const variants = [];
			for (const variant of gradleObjects(variantsValue, "variants")) {
				const rows = [gradleArray(variant.dependencies, "dependencies"), gradleArray(variant.dependencyConstraints, "dependencyConstraints")];
				rowCount += rows[0].length + rows[1].length;
				variants.push({
					variant,
					rows
				});
			}
			admit("dependency_rows", limits.dependency_rows, rowCount);
			let exclusions = 0;
			let rejectedVersions = 0;
			for (const { rows } of variants) for (const collection of rows) for (const row of collection) {
				if (!isRecord(row)) continue;
				exclusions += gradleArray(row.excludes, "excludes").length;
				if (isRecord(row.version)) rejectedVersions += gradleArray(row.version.rejects, "version.rejects").length;
			}
			admit("exclusions", limits.exclusions, exclusions);
			admit("rejected_versions", limits.rejected_versions, rejectedVersions);
			const dependencies = [];
			const dependency_management = [];
			const gradleVariants = [];
			let nextIndex = 0;
			const repeatedVariantNames = new Budget(limits.repeated_variant_name_chars);
			const variantNameIndices = new Map();
			for (const [index, { variant, rows }] of variants.entries()) {
				const declaredName = variant.name;
				if (declaredName !== undefined && typeof declaredName !== "string") throw malformedMetadata(`Gradle module metadata variant.name at index ${String(index)} is not a string.`);
				const name = declaredName === undefined || declaredName === "" ? null : declaredName;
				if (name !== null) {
					const previous = variantNameIndices.get(name);
					if (previous !== undefined) throw malformedMetadata(`Gradle module metadata declares a duplicate variant name at indices ${String(previous)} and ${String(index)}.`);
					variantNameIndices.set(name, index);
				}
				const attributes = gradleObject(variant.attributes, "variant.attributes");
				const category = gradleStringField(attributes?.["org.gradle.category"], "variant.attributes.org.gradle.category");
				const usage = gradleStringField(attributes?.["org.gradle.usage"], "variant.attributes.org.gradle.usage");
				const platform = category === "platform" || category === "enforced-platform";
				const available = gradleObject(variant["available-at"], "available-at");
				const [variantDependencies, constraints] = rows;
				const repeated = (name?.length ?? 0) * (variantDependencies.length + constraints.length);
				repeatedVariantNames.charge(repeated, () => metadataReportLimit("repeated_variant_name_chars", repeatedVariantNames.maximum, repeatedVariantNames.used + repeated));
				const projectRow = (value, origin) => parseGradleDependency(value, origin, name, platform, nextIndex++, unresolved);
				for (const dependency of variantDependencies) dependencies.push(projectRow(dependency, "variant-dependencies"));
				for (const constraint of constraints) dependency_management.push(projectRow(constraint, "variant-constraints"));
				gradleVariants.push({
					name,
					category,
					usage,
					available_at: available === null ? null : {
						...gradleModule(available),
						version: gradleStringField(available.version, "available-at.version"),
						...redactRecordedTransportUrl(gradleStringField(available.url, "available-at.url"))
					},
					dependency_count: variantDependencies.length,
					constraint_count: constraints.length
				});
			}
			return {
				format: "gradle-module",
				coordinates,
				parent: null,
				properties: [],
				dependencies,
				dependency_management,
				gradle: {
					format_version,
					...componentMetadata === undefined ? {} : { component_metadata: componentMetadata },
					created_by_gradle: gradleStringField(createdGradle?.version, "createdBy.gradle.version"),
					variants: gradleVariants
				},
				unresolved: unresolved.finish(),
				limitations
			};
		};
		decodeMetadataText = (bytes) => {
			try {
				return decodeXmlPlistText(bytes, ["iso-8859-1"]);
			} catch (cause) {
				if (!(cause instanceof XmlPlistTextDecodeError)) throw cause;
				if (cause.reason === "unsupported-encoding") throw unsupportedMetadata(cause.message, {
					cause,
					undecodedContent: true
				});
				throw malformedMetadata(cause.reason === "encoding-mismatch" ? "Selected file's XML encoding declaration disagrees with its bytes." : "Selected file is not valid text in its detected encoding.", { cause });
			}
		};
		parseMavenGradleMetadata = (bytes, artifact, limits = mavenGradleReportLimits()) => {
			if (bytes.length !== artifact.bytes) throw malformedMetadata("Selected artifact length disagrees with the retained bytes.");
			if (bytes.length === 0) throw malformedMetadata("Selected file is empty.");
			const source = decodeMetadataText(bytes);
			const trimmed = source.trimStart();
			let report;
			if (trimmed.startsWith("{") || trimmed.startsWith("[")) report = parseGradle(source, limits);
			else if (opensLikeXml(trimmed) || trimmed.startsWith("<")) report = parsePom(source, limits);
			else throw unsupportedMetadata("Selected file is not a Maven POM or Gradle module-metadata document.");
			const { limitations, ...metadata } = report;
			const { path, sha256, bytes: examined_bytes } = artifact;
			return {
				artifact: {
					path,
					sha256,
					bytes: examined_bytes
				},
				...metadata,
				coverage: {
					status: "complete",
					examined_bytes
				},
				limitations
			};
		};
	})))();
}

// dist/java/MavenGradleMetadataProvider.js
var OPERATION, MavenGradleMetadataProvider, REPORT_LIMIT_FIELDS, mavenGradleMetadataFailure;
function init_MavenGradleMetadataProvider() {
	return (init_MavenGradleMetadataProvider = __esmMin((() => {
		init_inspectBufferedArtifact();
		init_resources();
		init_parseFailureAnalysisError();
		init_xmlDocument();
		init_errorMessage();
		init_artifactOperationError();
		init_mavenGradleMetadata$1();
		init_MavenGradleMetadata_errors();
		init_MavenGradleMetadataProviderIdentity();
		init_MavenGradleMetadataParser();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		OPERATION = "inspect_maven_gradle_metadata";
		MavenGradleMetadataProvider = class {
			identity = MAVEN_GRADLE_METADATA_PROVIDER_IDENTITY;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, MAVEN_GRADLE_METADATA_PROVIDER_IDENTITY, OPERATION);
			}
			inspect(input, options) {
				return inspectScopedBufferedArtifact(this.#resources, input, options, (bytes, artifact) => parseMavenGradleMetadata(bytes, artifact, mavenGradleReportLimits(input.report_limits)), mavenGradleMetadataFailure);
			}
		};
		REPORT_LIMIT_FIELDS = Object.keys(MAVEN_GRADLE_REPORT_LIMIT_BOUNDS);
		mavenGradleMetadataFailure = (cause, input, snapshot) => {
			return projectOfflineArtifactFailure(cause, {
				operation: OPERATION,
				providerId: MAVEN_GRADLE_METADATA_PROVIDER_IDENTITY.id,
				path: input.path,
				description: "Maven POM or Gradle module metadata",
				recognise: (failure) => {
					const depth = xmlElementDepthConstraint(OPERATION, input.path, failure);
					if (depth !== undefined) return depth;
					if (!isParseLimit(failure, "maven-gradle-metadata")) return undefined;
					const { name, maximum, required } = failure.failure.limit;
					const field = REPORT_LIMIT_FIELDS.find((field) => field === name);
					const baseLimit = field === undefined ? undefined : mavenGradleReportLimit(field, maximum);
					const isEarlyStopCount = field === "xml_nodes" || field === "unresolved_records" || field === "repeated_variant_name_chars";
					const limit = baseLimit === undefined ? undefined : {
						...baseLimit,
						...typeof required === "number" && (!isEarlyStopCount || required > baseLimit.maximum) ? { required_value: required } : {}
					};
					return parseLimitConstraint(OPERATION, "memory", failure, {
						path: input.path,
						retryable: false,
						...limit === undefined ? { limit: undefined } : { limit }
					});
				},
				fileSize: artifactFileSizeConstraintFor(OPERATION, MAVEN_GRADLE_METADATA_FORMAT, () => mavenGradleFileBytesLimit(input.max_file_bytes)),
				unclassified: (failure, origin) => origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure ? translateArtifactFailure(OPERATION, input.path, failure) : new ArtifactOperationError(OPERATION, "io", undefined, errorMessage(failure), { cause: failure })
			}, snapshot);
		};
	})))();
}

// dist/composition/mavenGradleMetadata.js
var createMavenGradleMetadataService;
function init_mavenGradleMetadata() {
	return (init_mavenGradleMetadata = __esmMin((() => {
		init_MavenGradleMetadataService();
		init_MavenGradleMetadataProvider();
		createMavenGradleMetadataService = () => {
			const provider = new MavenGradleMetadataProvider();
			return new MavenGradleMetadataService(provider);
		};
	})))();
}

// dist/cli/mavenGradleMetadataCommands.js
var mavenGradleMetadataCommands_exports = /* @__PURE__ */ __exportAll({ registerMavenGradleMetadataCommands: () => registerMavenGradleMetadataCommands });
var registerMavenGradleMetadataCommands;
function init_mavenGradleMetadataCommands() {
	return (init_mavenGradleMetadataCommands = __esmMin((() => {
		init_mavenGradleMetadata();
		init_mavenGradleMetadataToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerMavenGradleMetadataCommands = (cli, logger) => {
			registerContractCommand(cli, logger, contractNamed(MAVEN_GRADLE_METADATA_TOOL_CONTRACTS, "inspect_maven_gradle_metadata"), {
				description: "Inspect a Maven POM or Gradle module-metadata document without running Maven or Gradle",
				positionals: ["path"],
				callerPaths: ["path"],
				jsonText: ["report_limits"],
				fields: { path: { description: "Local Maven pom.xml or Gradle .module metadata file" } }
			}, inspectWithService(createMavenGradleMetadataService, "rea-maven-gradle-metadata"));
		};
	})))();
}

export { init_mavenGradleMetadataCommands, mavenGradleMetadataCommands_exports };