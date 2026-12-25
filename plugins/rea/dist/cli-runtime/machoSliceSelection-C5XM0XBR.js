import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisInputError, AnalysisTargetFailureError, init_analysisErrorCore, init_sha256Hex, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { ARM64_32_HOST_SUBTYPE_PREFERENCE, ARM64_HOST_SUBTYPE_PREFERENCE, X86_64_HOST_SUBTYPE_PREFERENCE, X86_HOST_SUBTYPE_PREFERENCE, init_machoContainer, init_machoCpuIdentity, machoCpuSubtypeBase, machoHostSubtypeRank, readMachoHeaderPrefixFacts } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { MACHO_CPU_TYPES, init_machoTargetSelection, machoSliceFamily, machoSliceNamesSubtypeOnly, machoSliceSubtypeSelector } from "./nativeProviderOutput-DGN_Ep3s.js";
import { init_machoImageSelection, readUniversalMachoImage, readUniversalMachoImageFromReader, readUniversalMachoSlice, validateUniversalMachoSliceFromReader } from "./machoImageSelection-DzQU1e9P.js";

// dist/domain/apple/machoArchitectureSelection.js
var preferredSubtypes, MACHO_ARCHITECTURE_POLICIES, SUBTYPES_BY_NAME, subtypeNamed, codeSignArchitectureName, machoKnownCodeSignSelector, selectPreferredArchitecture, machoToolArchitectureName, architectureBaseName, selectLipoArchitecture;
function init_machoArchitectureSelection() {
	return (init_machoArchitectureSelection = __esmMin((() => {
		init_machoCpuIdentity();
		init_result();
		preferredSubtypes = (order, names) => order.map((subtype) => ({
			subtype,
			name: names[subtype]
		}));
		MACHO_ARCHITECTURE_POLICIES = {
			x86: {
				cpuType: 7,
				subtypes: preferredSubtypes(X86_HOST_SUBTYPE_PREFERENCE, { 3: "i386" })
			},
			x86_64: {
				cpuType: 16777223,
				subtypes: preferredSubtypes(X86_64_HOST_SUBTYPE_PREFERENCE, { 3: "x86_64" })
			},
			arm: {
				cpuType: 12,
				subtypes: [],
				variantName: /^arm$/u
			},
			arm64: {
				cpuType: 16777228,
				subtypes: preferredSubtypes(ARM64_HOST_SUBTYPE_PREFERENCE, {
					0: "arm64",
					2: "arm64e",
					1: "arm64v8"
				}),
				variantName: /^arm64e\.[A-Za-z0-9_]+$/u
			},
			arm64_32: {
				cpuType: 33554444,
				subtypes: preferredSubtypes(ARM64_32_HOST_SUBTYPE_PREFERENCE, { 1: "arm64_32" })
			}
		};
		SUBTYPES_BY_NAME = new Map(Object.values(MACHO_ARCHITECTURE_POLICIES).map((policy) => [policy, new Map(policy.subtypes.map((subtype) => [subtype.name, subtype]))]));
		subtypeNamed = (policy, name) => SUBTYPES_BY_NAME.get(policy)?.get(name);
		codeSignArchitectureName = (cpuType, cpuSubtype) => {
			const capabilities = cpuSubtype >>> 24 & 255;
			const base = machoCpuSubtypeBase(cpuSubtype);
			if (capabilities !== 0 && !(cpuType === 16777228 && base === 2 && (capabilities & 240) === 128) && !(cpuType === 16777223 && base === 3 && capabilities === 128)) return undefined;
			return Object.values(MACHO_ARCHITECTURE_POLICIES).find((policy) => policy.cpuType === cpuType)?.subtypes.find(({ subtype }) => subtype === base)?.name;
		};
		machoKnownCodeSignSelector = (slices, index) => {
			const slice = slices[index];
			if (slice === undefined) return undefined;
			const base = machoCpuSubtypeBase(slice.cpuSubtype);
			return slices.findIndex((other) => other.cpuType === slice.cpuType && machoCpuSubtypeBase(other.cpuSubtype) === base) === index ? codeSignArchitectureName(slice.cpuType, slice.cpuSubtype) : undefined;
		};
		selectPreferredArchitecture = (policy, available) => {
			let selected;
			let bestRank = Number.POSITIVE_INFINITY;
			for (const architecture of available) {
				if (architecture.cpu_type_code !== null && architecture.cpu_type_code !== policy.cpuType) continue;
				const namedSubtype = subtypeNamed(policy, architecture.name);
				const recognizedName = namedSubtype !== undefined || policy.variantName?.test(architecture.name);
				if (!recognizedName && (architecture.cpu_type_code === null || architecture.cpu_subtype_base === null)) continue;
				const subtype = architecture.cpu_subtype_base ?? namedSubtype?.subtype;
				const rank = subtype === undefined ? policy.subtypes.length : machoHostSubtypeRank(policy.cpuType, subtype);
				if (rank >= bestRank) continue;
				selected = architecture;
				bestRank = rank;
			}
			return selected;
		};
		machoToolArchitectureName = (policy, architecture) => {
			const named = subtypeNamed(policy, architecture.name);
			const actual = policy.subtypes.find(({ subtype }) => subtype === architecture.cpu_subtype_base);
			return named !== undefined && actual !== undefined && named !== actual ? actual.name : architecture.name;
		};
		architectureBaseName = (architecture) => architecture.replace(/\.v\d+$/u, "");
		selectLipoArchitecture = (request, available) => {
			const policy = MACHO_ARCHITECTURE_POLICIES[request.architecture];
			const toolName = (record) => policy === undefined ? record.name : machoToolArchitectureName(policy, record);
			const spelled = request.architecture === "x86" ? "i386" : request.architecture;
			const absent = (kind) => err({
				kind,
				message: `lipo did not list ${spelled}; refusing to read another slice`
			});
			const ambiguous = (selector) => err({
				kind: "ambiguous_architecture",
				message: `lipo listed multiple slices addressable as ${selector}; refusing to associate a slice offset with an ambiguous tool selection`
			});
			const admitted = request.mode === "admitted";
			let selected;
			if (admitted || policy === undefined) {
				const matches = available.filter(admitted ? (candidate) => candidate.file_offset === request.slice.offset && (candidate.size === null || candidate.size === request.slice.size) : (candidate) => candidate.name === spelled);
				if (matches.length > 1) return ambiguous(spelled);
				[selected] = matches;
			} else selected = selectPreferredArchitecture(policy, available);
			if (selected === undefined) return absent(admitted ? "admitted_slice_mismatch" : "architecture_not_present");
			const name = toolName(selected);
			if (admitted) return ok({
				architecture: selected,
				toolName: name
			});
			const selector = architectureBaseName(name);
			return available.some((candidate) => candidate !== selected && architectureBaseName(toolName(candidate)) === selector) ? ambiguous(selector) : ok({
				architecture: selected,
				toolName: name
			});
		};
	})))();
}

// dist/domain/apple/machoSliceSelection.js
/**
* A universal Mach-O needs the caller's architecture. A family name selects
* the family's only slice; when several slices share the family, the value
* must name one slice's subtype exactly, and no slice is chosen by
* preference. Any other file is returned whole and rejects an architecture
* rather than ignoring it.
*/
function* selectArchitectureSliceSteps(fat, architecture, input) {
	const field = input.architectureField;
	const spelled = (value) => input.spelling[value] ?? value;
	if (fat === null) return architecture === undefined ? ok({
		slice: null,
		limitations: []
	}) : err({
		kind: "architecture_not_present",
		message: `${field} ${spelled(architecture)} was selected, but the file is not a universal Mach-O; omit ${field}.`
	});
	const available = () => fat.slices.map(({ cpuType, cpuSubtype }) => cpuName(cpuType, cpuSubtype)).join(", ");
	if (architecture === undefined) return err({
		kind: "ambiguous_architecture",
		message: `Universal Mach-O holds ${available()}; select one architecture.`
	});
	const sameFamily = fat.slices.filter(({ cpuType }) => cpuType === MACHO_CPU_TYPES[machoSliceFamily(architecture)]);
	const matches = addressedSlices(sameFamily, architecture);
	const [slice] = matches;
	const alternatives = familyValues(architecture).flatMap((value) => {
		if (value === architecture || input.spelling[value] === undefined) return [];
		const [declared, competing] = addressedSlices(sameFamily, value);
		return declared === undefined || competing !== undefined ? [] : [{
			value,
			declared
		}];
	});
	if (slice === undefined || matches.length > 1) {
		const choices = [];
		for (const { value, declared } of alternatives) if ((yield declared).ok) choices.push(value);
		const select = choices.length === 0 ? "" : ` Select ${field} ${choices.map(spelled).join(" or ")}.`;
		return err({
			kind: matches.length > 1 ? "ambiguous_architecture" : "architecture_not_present",
			message: sameFamily.length === 0 ? `Universal Mach-O holds ${available()}, not ${spelled(architecture)}.${select}` : matches.length === 0 && namesSubtype(architecture) ? `Universal Mach-O holds ${available()}; no slice has the ${spelled(architecture)} subtype.${select}` : `Universal Mach-O holds several ${spelled(architecture)} slices (${available()}); no slice was selected.${select}`
		});
	}
	const unread = [];
	for (const other of sameFamily) {
		if (other === slice) continue;
		const place = `${cpuName(other.cpuType, other.cpuSubtype)} at file offset ${String(other.offset)}`;
		const read = yield other;
		if (!read.ok) {
			unread.push(`${place} (unverified: ${read.error.message}; no ${field} value reads it)`);
			continue;
		}
		const selector = alternatives.find(({ declared }) => declared === other)?.value;
		unread.push(`${place} (${selector === undefined ? `no ${field} value selects it` : `${field} ${spelled(selector)} selects it`})`);
	}
	return ok({
		slice,
		limitations: unread.length === 0 ? [] : [`Only the selected ${spelled(architecture)} slice (${cpuName(slice.cpuType, slice.cpuSubtype)} at file offset ${String(slice.offset)}) was read; this universal Mach-O also holds ${unread.join(", ")}.`]
	});
}
var cpuName, SHARED_SLICE_SELECTION_INPUT, selectionError, namesSubtype, familyValues, addressedSlices, selectMachoSlice, selectAdmittedSlice, fatSliceIdentity, selectedFatImage, selectArchitectureSlice, sliceByteSource, requireSelectedNativeImageFromReader, requireSelectedNativeImage;
function init_machoSliceSelection() {
	return (init_machoSliceSelection = __esmMin((() => {
		init_machoImageSelection();
		init_machoContainer();
		init_machoTargetSelection();
		init_analysisErrorCore();
		init_result();
		init_machoArchitectureSelection();
		init_sha256Hex();
		cpuName = (cpuType, cpuSubtype) => {
			const name = Object.entries(MACHO_CPU_TYPES).find(([, type]) => type === cpuType)?.[0];
			const subtype = `0x${cpuSubtype.toString(16)}`;
			return name === undefined ? `cpu type 0x${cpuType.toString(16)} subtype ${subtype}` : `${name} (subtype ${subtype})`;
		};
		SHARED_SLICE_SELECTION_INPUT = {
			architectureField: "architecture",
			spelling: {
				x86: "x86",
				x86_64: "x86_64",
				arm: "arm",
				arm64: "arm64",
				arm64e: "arm64e",
				"arm64e.x1": "arm64e.x1"
			}
		};
		selectionError = (operation, path, failure, input) => {
			if (failure.kind !== "target") return new AnalysisInputError(operation, {
				userMessage: failure.message,
				remediationAction: failure.kind === "ambiguous_architecture" ? `Retry with ${input.architectureField} set to one of the architectures this file lists.` : `Retry with ${input.architectureField} naming a slice this file contains, or omit it for a file that is not a universal Mach-O.`,
				conformsToInputContract: true
			}, [{
				path: [input.architectureField],
				reason: "invalid_value",
				message: failure.message
			}]);
			return new AnalysisTargetFailureError(operation, path, failure.failure);
		};
		namesSubtype = (architecture) => architecture === "arm64" || architecture === "x86_64" || machoSliceNamesSubtypeOnly(architecture);
		familyValues = (architecture) => machoSliceFamily(architecture) === "arm64" ? [
			"arm64",
			"arm64e",
			"arm64e.x1"
		] : [architecture];
		addressedSlices = (family, architecture) => !machoSliceNamesSubtypeOnly(architecture) && family.length === 1 ? family : family.filter((slice) => machoSliceSubtypeSelector(slice.cpuType, slice.cpuSubtype) === architecture);
		selectMachoSlice = (bytes, request) => {
			const container = readUniversalMachoImage(bytes);
			if (!container.ok) return container;
			return request.mode === "admitted" ? selectAdmittedSlice(bytes, container.value, request) : selectArchitectureSlice(bytes, container.value, request.architecture, request.input ?? SHARED_SLICE_SELECTION_INPUT);
		};
		selectAdmittedSlice = (bytes, fat, { architecture, slice: admitted }) => {
			const cpuType = MACHO_ARCHITECTURE_POLICIES[architecture]?.cpuType;
			if (fat === null && admitted !== undefined) return err({
				kind: "admitted_slice_mismatch",
				message: "Admission bound a universal slice, but the file is not a universal Mach-O"
			});
			if (fat === null) {
				const { identity, format } = readMachoHeaderPrefixFacts(bytes);
				if (identity !== null && format !== null && bytes.length >= format.headerSize && !(format.wide && !format.littleEndian) && identity.cpuType !== cpuType) return err({
					kind: "architecture_not_present",
					message: `Mach-O CPU type does not match requested architecture ${architecture}`
				});
				return ok({
					bytes,
					fileOffset: 0,
					selection: null,
					limitations: []
				});
			}
			if (cpuType === undefined) return err({
				kind: "architecture_not_present",
				message: `Universal Mach-O metadata does not read architecture ${architecture}`
			});
			if (admitted === undefined) return err({
				kind: "admitted_slice_mismatch",
				message: "Universal Mach-O metadata needs the admitted slice"
			});
			const declared = fat.slices.find(({ offset, size }) => offset === admitted.offset && size === admitted.size);
			if (declared === undefined) return err({
				kind: "admitted_slice_mismatch",
				message: "Admitted FAT slice is not declared"
			});
			if (declared.cpuType !== cpuType) return err({
				kind: "admitted_slice_mismatch",
				message: "Admitted FAT slice does not match the requested architecture"
			});
			return selectedFatImage(bytes, fat, declared, []);
		};
		fatSliceIdentity = (slice, tableBytes) => ({
			kind: "macho-selected-image-v1",
			container: "fat",
			offset: slice.offset,
			byte_length: slice.size,
			cpu_type: slice.cpuType,
			cpu_subtype: slice.cpuSubtype,
			container_table_sha256: sha256Hex(tableBytes)
		});
		selectedFatImage = (bytes, fat, slice, limitations) => {
			const selected = readUniversalMachoSlice(bytes, fat, slice);
			if (!selected.ok) return selected;
			return ok({
				bytes: selected.value,
				fileOffset: slice.offset,
				selection: fatSliceIdentity(slice, bytes.subarray(0, fat.tableEnd)),
				limitations
			});
		};
		selectArchitectureSlice = (bytes, fat, architecture, input) => {
			const steps = selectArchitectureSliceSteps(fat, architecture, input);
			let next = steps.next();
			while (!next.done) next = steps.next(readUniversalMachoSlice(bytes, fat, next.value));
			if (!next.value.ok) return next.value;
			const { slice, limitations } = next.value.value;
			return slice === null ? ok({
				bytes,
				fileOffset: 0,
				selection: null,
				limitations
			}) : selectedFatImage(bytes, fat, slice, limitations);
		};
		sliceByteSource = (source, sliceOffset, sliceSize) => ({
			size: sliceSize,
			...source.prefix !== undefined && sliceOffset < source.prefix.length ? { prefix: source.prefix.subarray(sliceOffset, Math.min(source.prefix.length, sliceOffset + sliceSize)) } : {},
			readRange: (offset, length) => {
				if (offset < 0 || length <= 0 || offset >= sliceSize) return Promise.resolve(Buffer.alloc(0));
				const clamped = Math.min(length, sliceSize - offset);
				return source.readRange(sliceOffset + offset, clamped);
			}
		});
		requireSelectedNativeImageFromReader = async (operation, path, source, architecture, input = SHARED_SLICE_SELECTION_INPUT) => {
			const failSelection = (failure) => {
				throw selectionError(operation, path, failure, input);
			};
			const container = await readUniversalMachoImageFromReader(source);
			if (!container.ok) return failSelection(container.error);
			const parsed = container.value;
			const steps = selectArchitectureSliceSteps(parsed?.header ?? null, architecture, input);
			let next = steps.next();
			while (!next.done) next = steps.next(await validateUniversalMachoSliceFromReader(source, parsed.header, next.value));
			if (!next.value.ok) return failSelection(next.value.error);
			const { slice, limitations } = next.value.value;
			if (slice === null || parsed === null) return {
				source,
				fileOffset: 0,
				selection: null,
				limitations
			};
			const { header: fat, tableBytes } = parsed;
			const validated = await validateUniversalMachoSliceFromReader(source, fat, slice);
			if (!validated.ok) return failSelection(validated.error);
			return {
				source: sliceByteSource(source, slice.offset, slice.size),
				fileOffset: slice.offset,
				selection: fatSliceIdentity(slice, tableBytes),
				limitations
			};
		};
		requireSelectedNativeImage = (operation, path, bytes, architecture, input = SHARED_SLICE_SELECTION_INPUT) => {
			const selected = selectMachoSlice(bytes, {
				mode: "architecture",
				architecture,
				input
			});
			if (selected.ok) return selected.value;
			throw selectionError(operation, path, selected.error, input);
		};
	})))();
}

export { architectureBaseName, init_machoArchitectureSelection, init_machoSliceSelection, machoKnownCodeSignSelector, requireSelectedNativeImage, requireSelectedNativeImageFromReader, selectLipoArchitecture, selectMachoSlice };