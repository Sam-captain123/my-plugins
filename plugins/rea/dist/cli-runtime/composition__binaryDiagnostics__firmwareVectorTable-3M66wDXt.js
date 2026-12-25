import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisInputError, init_analysisErrorCore, init_parseFailure, malformedInput } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, init_appendToMapList, init_binaryContainer, readUint16At, readUint32At } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, assertArtifactReadActive, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_readStableArtifact, init_resources, readAdmittedRange, withStableArtifactHandle } from "./resources-CK9M-Lve.js";
import { init_xmlDocument, xmlChildrenNamed, xmlElementDepthConstraint, xmlFirstChildTrimmedText } from "./xmlDocument-qeqMyXso.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { CoverageAccumulator, init_coverageAccumulator } from "./coverageAccumulator-DgxE2Gj-.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { FIRMWARE_VECTOR_TABLE_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { createSvdExpansionCharge, init_firmwareSvdXml, readSvdPeripherals } from "./firmwareSvdXml-B3mV7mau.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { firmwareVectorBudgetLimit, firmwareVectorTableSchema, hex32, init_firmwareVectorTable as init_firmwareVectorTable$1, inspectFirmwareVectorTableInputSchema, svdInterruptNameFacts, vectorTableCountsMatch } from "./peResourcesSummarySchema-erHcASwn.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { fileOffsetRangeLocation, init_artifactRange } from "./artifactRange-Ro2Btpjf.js";
import { firmwareInputFileSizeConstraint, init_FirmwareFailures } from "./FirmwareFailures-C1XjYOgI.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { firmwareSvdEvidenceFields, firmwareSvdXmlInputError, init_firmwareSvdEvidence, init_firmwareSvdXmlInputError } from "./firmwareSvdXmlInputError-VGWhlZmJ.js";

// dist/application/binaryDiagnostics/FirmwareVectorTableService.js
var OPERATION$1, validVectorReport, FirmwareVectorTableService;
function init_FirmwareVectorTableService() {
	return (init_FirmwareVectorTableService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_artifactRange();
		init_firmwareSvdEvidence();
		init_evidence();
		init_firmwareVectorTable$1();
		init_AnalysisInput();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_firmware_vector_table";
		validVectorReport = (report, input) => {
			if (report.artifact.path !== input.path) return false;
			if (report.artifact.bytes > input.max_file_bytes) return false;
			if (report.architecture !== input.architecture) return false;
			if (report.vector_table_offset !== input.vector_table_offset) return false;
			if (report.examined_entries > input.max_entries) return false;
			if (report.table_file_range.end > report.artifact.bytes) return false;
			if (input.architecture === "riscv" !== (report.riscv_table_shape !== null)) return false;
			if (input.architecture !== "avr" && report.avr_slot_bytes !== null) return false;
			if (input.architecture === "avr" && input.avr_slot_bytes !== undefined && report.avr_slot_bytes !== input.avr_slot_bytes) return false;
			if (input.architecture === "riscv" && report.reset_code_address !== null) return false;
			if (input.architecture !== "riscv" && report.trap_entry_address !== null) return false;
			return vectorTableCountsMatch(report);
		};
		FirmwareVectorTableService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectFirmwareVectorTableInputSchema,
					outputSchema: firmwareVectorTableSchema,
					provider: this.provider,
					retainCompletedReport: true,
					invalidOutputMessage: "Firmware vector table provider returned malformed output or mismatched artifact identity.",
					validateReport: validVectorReport,
					buildEvidence: (value, identity, parameters) => {
						const { parameters: evidenceParams, limitations } = firmwareSvdEvidenceFields(callerAnalysisParameters(rawInput)(parameters), value.limitations);
						return createEvidence({
							path: value.artifact.path,
							format: "file",
							sha256: value.artifact.sha256
						}, identity, {
							operation: OPERATION$1,
							parameters: evidenceParams,
							result: value,
							confidence: "derived",
							limitations,
							locations: [{
								kind: "artifact-path",
								path: value.artifact.path
							}, fileOffsetRangeLocation(value.table_file_range.start, value.table_file_range.end)]
						});
					}
				}, rawInput, options);
			}
		};
	})))();
}

// dist/domain/firmware/firmwareArmArVector.js
var ARM_AR_EXCEPTION_NAMES, ARM_AR_VECTOR_SLOT_COUNT, ARM_AR_VBAR_ALIGNMENT_BYTES, ARM_AR_MAX_SLICE_BYTES, signExtend24, ror32, decodeArmArVectorSlots;
function init_firmwareArmArVector() {
	return (init_firmwareArmArVector = __esmMin((() => {
		init_binaryContainer();
		init_firmwareVectorTable$1();
		ARM_AR_EXCEPTION_NAMES = [
			"Reset",
			"UndefinedInstruction",
			"SupervisorCall",
			"PrefetchAbort",
			"DataAbort",
			"Reserved",
			"IRQ",
			"FIQ"
		];
		ARM_AR_VECTOR_SLOT_COUNT = ARM_AR_EXCEPTION_NAMES.length;
		ARM_AR_VBAR_ALIGNMENT_BYTES = 32;
		ARM_AR_MAX_SLICE_BYTES = (ARM_AR_VECTOR_SLOT_COUNT - 1) * 4 + 8 + 4092 + 4;
		signExtend24 = (value) => (value << 8 >> 8) * 4;
		ror32 = (value, shift) => {
			const s = shift & 31;
			return s === 0 ? value >>> 0 : (value >>> s | value << 32 - s) >>> 0;
		};
		decodeArmArVectorSlots = (options) => {
			const { tableBytes, vectorTableOffset, vtorAddress, anomalies } = options;
			const slotCount = Math.min(options.entryCount, ARM_AR_VECTOR_SLOT_COUNT);
			const slots = [];
			const activeTargets = [];
			const decodedSlotBytes = slotCount * 4;
			let consumedBytes = decodedSlotBytes;
			for (let i = 0; i < slotCount; i += 1) {
				const rel = i * 4;
				const slotAddress = vtorAddress + rel >>> 0;
				const word = readUint32At(tableBytes, rel, true);
				const isReserved = i === 5;
				const name = isReserved ? null : ARM_AR_EXCEPTION_NAMES[i] ?? null;
				const slotMetadata = {
					slot_index: i,
					file_offset: vectorTableOffset + rel,
					slot_address: hex32(slotAddress),
					name,
					name_basis: "architecture_manual"
				};
				if (word === 0 || word === 0xffffffff) {
					slots.push({
						...slotMetadata,
						encoding: "zero_or_erased",
						raw_word: hex32(word),
						decoded_mnemonic: null,
						literal_pool_address: null,
						literal_word: null,
						thumb_interworking: null,
						self_loop: false,
						target_code_address: null
					});
					continue;
				}
				if (isReserved) {
					anomalies.push(`Slot 5 (architecturally reserved on classic ARM, or HypTrap with Virtualization Extensions) holds non-zero word ${hex32(word)}.`);
				}
				if (word >>> 24 === 234) {
					const disp = signExtend24(word & 0xffffff);
					const target = slotAddress + 8 + disp >>> 0;
					const selfLoop = disp === -8;
					if (selfLoop) {
						anomalies.push(`Slot ${String(i)} (${name ?? "Reserved"}) is an infinite self-branch (${hex32(word)} at ${hex32(slotAddress)}).`);
					}
					const targetHex = hex32(target);
					activeTargets.push({
						slotIndex: i,
						address: targetHex
					});
					slots.push({
						...slotMetadata,
						encoding: "b",
						raw_word: hex32(word),
						decoded_mnemonic: `b ${targetHex}`,
						literal_pool_address: null,
						literal_word: null,
						thumb_interworking: false,
						self_loop: selfLoop,
						target_code_address: targetHex
					});
					continue;
				}
				if ((word & 0xff7ff000) >>> 0 === 0xe51ff000) {
					const uAdd = (word & 8388608) !== 0;
					const imm12 = word & 4095;
					const signedDisp = uAdd ? imm12 : -imm12;
					const poolRel = rel + 8 + signedDisp;
					const poolAddressBig = BigInt(slotAddress) + 8n + BigInt(signedDisp);
					const dispText = uAdd ? `#0x${imm12.toString(16)}` : `#-0x${imm12.toString(16)}`;
					const mnemonic = `ldr pc, [pc, ${dispText}]`;
					if (poolAddressBig < 0n || poolAddressBig > 4294967295n || poolRel < 0 || poolRel + 4 > tableBytes.length || (poolRel & 3) !== 0) {
						const poolHex = poolAddressBig >= 0n && poolAddressBig <= 4294967295n ? hex32(Number(poolAddressBig)) : null;
						anomalies.push(`Slot ${String(i)} (${name ?? "Reserved"}) loads PC from ${poolHex ?? "an out-of-range address"}, outside the readable image slice.`);
						slots.push({
							...slotMetadata,
							encoding: "ldr_pc_literal",
							raw_word: hex32(word),
							decoded_mnemonic: mnemonic,
							literal_pool_address: poolHex,
							literal_word: null,
							thumb_interworking: null,
							self_loop: false,
							target_code_address: null
						});
						continue;
					}
					if (poolRel + 4 > consumedBytes) consumedBytes = poolRel + 4;
					const litWord = readUint32At(tableBytes, poolRel, true);
					const poolHex = hex32(Number(poolAddressBig));
					const litHex = hex32(litWord);
					const aligned = (litWord & 3) === 0;
					const odd = (litWord & 1) === 1;
					if (aligned) {
						activeTargets.push({
							slotIndex: i,
							address: litHex
						});
					} else if (odd) {
						if (litWord !== 0xffffffff) anomalies.push(`Slot ${String(i)} (${name ?? "Reserved"}) loads odd destination ${litHex} from ${poolHex} via '${mnemonic}'; ARMv5T-v7 LoadWritePC interworks to Thumb at ${hex32((litWord & ~1) >>> 0)} while ARMv4/v4T LDR pc does not switch state, so thumb_interworking and target_code_address remain null.`);
					} else {
						anomalies.push(`Slot ${String(i)} (${name ?? "Reserved"}) loads unaligned ARM destination ${litHex} from ${poolHex} via '${mnemonic}'; 32-bit A32 instruction fetches require 4-byte alignment, so target_code_address remains null.`);
					}
					slots.push({
						...slotMetadata,
						encoding: "ldr_pc_literal",
						raw_word: hex32(word),
						decoded_mnemonic: mnemonic,
						literal_pool_address: poolHex,
						literal_word: litHex,
						thumb_interworking: odd ? null : false,
						self_loop: aligned && litWord === slotAddress,
						target_code_address: aligned ? litHex : null
					});
					continue;
				}
				if ((word & 0xfff0f000) >>> 0 === 0xe3a0f000) {
					const rot = (word >>> 8 & 15) * 2;
					const imm = ror32(word & 255, rot);
					const immHex = hex32(imm);
					if ((imm & 1) === 1) {
						anomalies.push(`Slot ${String(i)} (${name ?? "Reserved"}) writes odd immediate ${immHex} via 'mov pc, ${immHex}'; ARMv7 A/R ALUWritePC interworks to Thumb at ${hex32((imm & ~1) >>> 0)} while ARMv4-v6 A32 does not switch state, so thumb_interworking and target_code_address remain null.`);
						slots.push({
							...slotMetadata,
							encoding: "mov_pc_imm",
							raw_word: hex32(word),
							decoded_mnemonic: `mov pc, ${immHex}`,
							literal_pool_address: null,
							literal_word: null,
							thumb_interworking: null,
							self_loop: false,
							target_code_address: null
						});
						continue;
					}
					if ((imm & 3) !== 0) {
						anomalies.push(`Slot ${String(i)} (${name ?? "Reserved"}) writes unaligned ARM immediate ${immHex} via 'mov pc, ${immHex}'; 32-bit A32 instruction fetches require 4-byte alignment, so target_code_address remains null.`);
						slots.push({
							...slotMetadata,
							encoding: "mov_pc_imm",
							raw_word: hex32(word),
							decoded_mnemonic: `mov pc, ${immHex}`,
							literal_pool_address: null,
							literal_word: null,
							thumb_interworking: false,
							self_loop: false,
							target_code_address: null
						});
						continue;
					}
					activeTargets.push({
						slotIndex: i,
						address: immHex
					});
					slots.push({
						...slotMetadata,
						encoding: "mov_pc_imm",
						raw_word: hex32(word),
						decoded_mnemonic: `mov pc, ${immHex}`,
						literal_pool_address: null,
						literal_word: null,
						thumb_interworking: false,
						self_loop: imm === slotAddress,
						target_code_address: immHex
					});
					continue;
				}
				if (word === 0xe1b0f00e || (word & 0xfffff000) >>> 0 === 0xe25ef000) {
					const mnemonic = word === 0xe1b0f00e ? "movs pc, lr" : `subs pc, lr, #0x${ror32(word & 255, (word >>> 8 & 15) * 2).toString(16)}`;
					slots.push({
						...slotMetadata,
						encoding: "exception_return",
						raw_word: hex32(word),
						decoded_mnemonic: mnemonic,
						literal_pool_address: null,
						literal_word: null,
						thumb_interworking: null,
						self_loop: false,
						target_code_address: null
					});
					continue;
				}
				slots.push({
					...slotMetadata,
					encoding: "unrecognized",
					raw_word: hex32(word),
					decoded_mnemonic: null,
					literal_pool_address: null,
					literal_word: null,
					thumb_interworking: null,
					self_loop: false,
					target_code_address: null
				});
			}
			return {
				slots,
				activeTargets,
				decodedSlotBytes,
				consumedBytes
			};
		};
	})))();
}

// dist/domain/firmware/firmwareSvdInterrupts.js
var HEX_IRQ_VALUE, DECIMAL_IRQ_VALUE, parseIrqNumber, parseSvdInterruptMap;
function init_firmwareSvdInterrupts() {
	return (init_firmwareSvdInterrupts = __esmMin((() => {
		init_result();
		init_xmlDocument();
		init_firmwareSvdXml();
		HEX_IRQ_VALUE = /^0[xX][0-9a-fA-F]+$/u;
		DECIMAL_IRQ_VALUE = /^\+?[0-9]+$/u;
		parseIrqNumber = (raw) => {
			const normalized = raw.trim();
			const parsed = HEX_IRQ_VALUE.test(normalized) ? Number.parseInt(normalized.slice(2), 16) : DECIMAL_IRQ_VALUE.test(normalized) ? Number.parseInt(normalized, 10) : Number.NaN;
			return Number.isSafeInteger(parsed) ? parsed : null;
		};
		parseSvdInterruptMap = (svdXml, options) => {
			const parsed = readSvdPeripherals(svdXml, options);
			if (!parsed.ok) return parsed;
			const { peripheralsEl, maxExpandedChars } = parsed.value;
			const skipped = [];
			if (peripheralsEl === undefined) {
				return ok({
					byIrq: new Map(),
					skipped
				});
			}
			const rawByIrq = new Map();
			const boundByPeripheral = new Map();
			const chargeExpandedChars = createSvdExpansionCharge(maxExpandedChars, () => `CMSIS-SVD interrupt metadata expands beyond ${String(maxExpandedChars)} characters`);
			const appendSkipped = (parts) => {
				let messageChars = 0;
				for (const part of parts) messageChars += part.length;
				const limitError = chargeExpandedChars(messageChars);
				if (limitError !== null) return limitError;
				skipped.push(parts.join(""));
				return null;
			};
			for (const [periphIndex, periphEl] of xmlChildrenNamed(peripheralsEl, "peripheral").entries()) {
				const periphName = xmlFirstChildTrimmedText(periphEl, "name");
				const interrupts = xmlChildrenNamed(periphEl, "interrupt");
				if (periphName === null) {
					if (interrupts.length > 0) {
						const skippedError = appendSkipped([
							"CMSIS-SVD peripheral ",
							String(periphIndex),
							" has no <name>; its ",
							String(interrupts.length),
							" interrupt declaration(s) were not bound."
						]);
						if (skippedError !== null) return err(skippedError);
					}
					continue;
				}
				let boundByIrq = boundByPeripheral.get(periphName);
				if (boundByIrq === undefined) {
					boundByIrq = new Map();
					boundByPeripheral.set(periphName, boundByIrq);
				}
				for (const intEl of interrupts) {
					const intName = xmlFirstChildTrimmedText(intEl, "name");
					const valueText = xmlFirstChildTrimmedText(intEl, "value");
					const irqNumber = valueText === null ? null : parseIrqNumber(valueText);
					if (intName === null) {
						const skippedError = valueText === null ? appendSkipped([
							"CMSIS-SVD interrupt of peripheral ",
							periphName,
							" has no <name> and no <value>; it was not bound."
						]) : irqNumber === null ? appendSkipped([
							"CMSIS-SVD interrupt of peripheral ",
							periphName,
							" has no <name> and value \"",
							valueText,
							"\", which is not a non-negative integer; it was not bound."
						]) : appendSkipped([
							"CMSIS-SVD interrupt with <value> \"",
							valueText,
							"\" of peripheral ",
							periphName,
							" has no <name>; it was not bound."
						]);
						if (skippedError !== null) return err(skippedError);
						continue;
					}
					if (irqNumber === null) {
						const skippedError = valueText === null ? appendSkipped([
							"CMSIS-SVD interrupt ",
							intName,
							" of peripheral ",
							periphName,
							" has no <value>; it was not bound."
						]) : appendSkipped([
							"CMSIS-SVD interrupt ",
							intName,
							" of peripheral ",
							periphName,
							" has value \"",
							valueText,
							"\", which is not a non-negative integer; it was not bound."
						]);
						if (skippedError !== null) return err(skippedError);
						continue;
					}
					let boundNames = boundByIrq.get(irqNumber);
					if (boundNames?.has(intName) === true) continue;
					const entryChars = periphName.length + 1 + intName.length;
					const limitError = chargeExpandedChars(entryChars);
					if (limitError !== null) return err(limitError);
					if (boundNames === undefined) {
						boundNames = new Set();
						boundByIrq.set(irqNumber, boundNames);
					}
					boundNames.add(intName);
					let acc = rawByIrq.get(irqNumber);
					if (acc === undefined) {
						acc = { items: [{
							irqNumber,
							interruptName: intName,
							peripheralName: periphName
						}] };
						rawByIrq.set(irqNumber, acc);
					} else {
						acc.items.push({
							irqNumber,
							interruptName: intName,
							peripheralName: periphName
						});
					}
				}
			}
			const lookup = new Map();
			for (const [irqNumber, acc] of rawByIrq.entries()) {
				if (acc.items.length === 1) {
					const only = acc.items[0];
					lookup.set(irqNumber, {
						irqNumber,
						primaryName: only.interruptName,
						primaryPeripheral: only.peripheralName,
						ambiguousNames: []
					});
				} else {
					lookup.set(irqNumber, {
						irqNumber,
						primaryName: null,
						primaryPeripheral: null,
						ambiguousNames: acc.items.map((c) => `${c.peripheralName}:${c.interruptName}`)
					});
				}
			}
			return ok({
				byIrq: lookup,
				skipped
			});
		};
	})))();
}

// dist/domain/firmware/firmwareArmExceptions.js
var ARMV6M_SYSTEM_EXCEPTIONS, ARMV7M_SYSTEM_EXCEPTIONS, ARMV8M_MAINLINE_SYSTEM_EXCEPTIONS, ARM_SYSTEM_EXCEPTIONS, ARM_MIN_VTOR_ALIGNMENT_BYTES;
function init_firmwareArmExceptions() {
	return (init_firmwareArmExceptions = __esmMin((() => {
		ARMV6M_SYSTEM_EXCEPTIONS = {
			1: "Reset",
			2: "NMI",
			3: "HardFault",
			11: "SVCall",
			14: "PendSV",
			15: "SysTick"
		};
		ARMV7M_SYSTEM_EXCEPTIONS = {
			...ARMV6M_SYSTEM_EXCEPTIONS,
			4: "MemManage",
			5: "BusFault",
			6: "UsageFault",
			12: "DebugMonitor"
		};
		ARMV8M_MAINLINE_SYSTEM_EXCEPTIONS = {
			...ARMV7M_SYSTEM_EXCEPTIONS,
			7: "SecureFault"
		};
		ARM_SYSTEM_EXCEPTIONS = {
			"armv6-m": ARMV6M_SYSTEM_EXCEPTIONS,
			"armv7-m": ARMV7M_SYSTEM_EXCEPTIONS,
			"armv7e-m": ARMV7M_SYSTEM_EXCEPTIONS,
			"armv8-m.base": ARMV6M_SYSTEM_EXCEPTIONS,
			"armv8-m.main": ARMV8M_MAINLINE_SYSTEM_EXCEPTIONS,
			"armv8.1-m.main": ARMV8M_MAINLINE_SYSTEM_EXCEPTIONS
		};
		ARM_MIN_VTOR_ALIGNMENT_BYTES = {
			"armv6-m": null,
			"armv7-m": 128,
			"armv7e-m": 128,
			"armv8-m.base": 128,
			"armv8-m.main": 128,
			"armv8.1-m.main": 128
		};
	})))();
}

// dist/domain/firmware/firmwareAvrVector.js
var AVR_PROGRAM_SPACE_END_BYTES, hex16, signExtend12, isAvrJmpPrefix, isAvrRjmp, isAvrReti, isErasedHalfword, detectAvrSlotLayout, avrResetNameFacts, decodeOneAvrRjmpSlot, decodeAvrVectorSlots;
function init_firmwareAvrVector() {
	return (init_firmwareAvrVector = __esmMin((() => {
		init_binaryContainer();
		init_firmwareVectorTable$1();
		AVR_PROGRAM_SPACE_END_BYTES = 8388608;
		hex16 = (value) => `0x${(value & 65535).toString(16).padStart(4, "0")}`;
		signExtend12 = (value) => value << 20 >> 20;
		isAvrJmpPrefix = (hw) => (hw & 65038) === 37900;
		isAvrRjmp = (hw) => (hw & 61440) === 49152;
		isAvrReti = (hw) => hw === 38168;
		isErasedHalfword = (hw) => hw === 0 || hw === 65535;
		detectAvrSlotLayout = (tableBytes, maxEntries = 256) => {
			const usableBytes = tableBytes.length & ~1;
			if (usableBytes < 2) return {
				slotBytes: null,
				inspectedBytes: 0
			};
			const hw0 = readUint16At(tableBytes, 0, true);
			if (isAvrJmpPrefix(hw0)) return {
				slotBytes: 4,
				inspectedBytes: 2
			};
			if (usableBytes < 4) return {
				slotBytes: 2,
				inspectedBytes: 2
			};
			const scanLimit = Math.min(usableBytes, maxEntries * 4);
			let furthestByte = 2;
			for (let off = 0; off + 2 <= scanLimit; off += 4) {
				const evenHw = readUint16At(tableBytes, off, true);
				furthestByte = Math.max(furthestByte, off + 2);
				if (isAvrJmpPrefix(evenHw)) {
					return {
						slotBytes: 4,
						inspectedBytes: furthestByte
					};
				}
				if (off + 4 <= scanLimit) {
					const oddHw = readUint16At(tableBytes, off + 2, true);
					furthestByte = Math.max(furthestByte, off + 4);
					if (!isErasedHalfword(oddHw)) {
						return {
							slotBytes: 2,
							inspectedBytes: furthestByte
						};
					}
				}
			}
			return {
				slotBytes: null,
				inspectedBytes: furthestByte
			};
		};
		avrResetNameFacts = () => ({
			name: "RESET",
			name_basis: "architecture_manual",
			peripheral_name: null,
			ambiguous_profile_names: []
		});
		decodeOneAvrRjmpSlot = (options) => {
			const { slotIndex, fileOffset, slotAddress, irqNumber, nameFacts, rawWords, hw0, anomalies, activeTargets, activeIrqs } = options;
			const wordDisp = signExtend12(hw0 & 4095);
			const byteTarget = slotAddress + 2 + wordDisp * 2;
			if (byteTarget < 0 || byteTarget >= 8388608) {
				const boundReason = byteTarget < 0 ? `uses negative RJMP displacement (${String(wordDisp)} words) wrapping below 0x0` : `uses RJMP displacement (${String(wordDisp)} words) exceeding the 8 MiB AVR program address space (${hex32(AVR_PROGRAM_SPACE_END_BYTES)})`;
				anomalies.push(`Slot ${String(slotIndex)} (${nameFacts.name ?? `IRQ ${String(irqNumber)}`}) ${boundReason}; flash wrap modulus is unknown, so target_code_address is left null.`);
				return {
					slot_index: slotIndex,
					file_offset: fileOffset,
					slot_address: hex32(slotAddress),
					irq_number: irqNumber,
					...nameFacts,
					encoding: "rjmp",
					raw_words: rawWords,
					decoded_mnemonic: `rjmp .${wordDisp >= 0 ? `+${String(wordDisp * 2)}` : String(wordDisp * 2)}`,
					target_code_address: null
				};
			}
			const targetHex = hex32(byteTarget);
			activeTargets.push({
				slotIndex,
				address: targetHex
			});
			if (irqNumber !== null) activeIrqs.push(irqNumber);
			return {
				slot_index: slotIndex,
				file_offset: fileOffset,
				slot_address: hex32(slotAddress),
				irq_number: irqNumber,
				...nameFacts,
				encoding: "rjmp",
				raw_words: rawWords,
				decoded_mnemonic: `rjmp ${targetHex}`,
				target_code_address: targetHex
			};
		};
		decodeAvrVectorSlots = (options) => {
			const { tableBytes, vectorTableOffset, baseAddress, maxEntries, explicitSlotBytes, svdMap, anomalies } = options;
			const tableAddress = baseAddress + vectorTableOffset;
			const detection = explicitSlotBytes !== undefined ? {
				slotBytes: explicitSlotBytes,
				inspectedBytes: 0
			} : detectAvrSlotLayout(tableBytes, maxEntries);
			const slotBytes = detection.slotBytes;
			const slots = [];
			const activeTargets = [];
			const activeIrqs = [];
			if (slotBytes === null) {
				if (tableBytes.length >= 2 && maxEntries >= 1 && tableAddress < 8388608) {
					const hw0 = readUint16At(tableBytes, 0, true);
					const rawWords = [hex16(hw0)];
					const erased = isErasedHalfword(hw0);
					if (!erased && isAvrRjmp(hw0)) {
						slots.push(decodeOneAvrRjmpSlot({
							slotIndex: 0,
							fileOffset: vectorTableOffset,
							slotAddress: tableAddress,
							irqNumber: null,
							nameFacts: avrResetNameFacts(),
							rawWords,
							hw0,
							anomalies,
							activeTargets,
							activeIrqs
						}));
					} else {
						const reti = !erased && isAvrReti(hw0);
						slots.push({
							slot_index: 0,
							file_offset: vectorTableOffset,
							slot_address: hex32(tableAddress),
							irq_number: null,
							...avrResetNameFacts(),
							encoding: erased ? "zero_or_erased" : reti ? "reti" : "unrecognized",
							raw_words: rawWords,
							decoded_mnemonic: reti ? "reti" : null,
							target_code_address: null
						});
					}
				}
				anomalies.push("AVR vector slot width (2 vs 4 bytes) is ambiguous because observed bytes contain neither a 32-bit JMP nor a non-erased odd halfword; pass avr_slot_bytes (2 or 4) to decode interrupt vectors past RESET.");
				const decodedSlotBytes = slots.length * 2;
				return {
					slotBytes: null,
					addressableEntries: slots.length,
					widthAmbiguous: true,
					slots,
					activeTargets,
					activeIrqs,
					decodedSlotBytes,
					consumedBytes: Math.max(decodedSlotBytes, detection.inspectedBytes)
				};
			}
			const addressableEntries = tableAddress >= 8388608 ? 0 : Math.floor((AVR_PROGRAM_SPACE_END_BYTES - tableAddress) / slotBytes);
			const entryCount = Math.min(maxEntries, Math.floor(tableBytes.length / slotBytes), addressableEntries);
			for (let i = 0; i < entryCount; i += 1) {
				const rel = i * slotBytes;
				const slotAddress = tableAddress + rel;
				const hw0 = readUint16At(tableBytes, rel, true);
				const hw1 = slotBytes === 4 ? readUint16At(tableBytes, rel + 2, true) : undefined;
				const rawWords = hw1 === undefined ? [hex16(hw0)] : [hex16(hw0), hex16(hw1)];
				const irqNumber = i === 0 ? null : i - 1;
				const nameFacts = irqNumber === null ? avrResetNameFacts() : svdInterruptNameFacts(svdMap.get(irqNumber));
				const isErased = isErasedHalfword(hw0) && (hw1 === undefined || isErasedHalfword(hw1));
				if (isErased) {
					slots.push({
						slot_index: i,
						file_offset: vectorTableOffset + rel,
						slot_address: hex32(slotAddress),
						irq_number: irqNumber,
						...nameFacts,
						encoding: "zero_or_erased",
						raw_words: rawWords,
						decoded_mnemonic: null,
						target_code_address: null
					});
					continue;
				}
				if (slotBytes === 4 && hw1 !== undefined && isAvrJmpPrefix(hw0)) {
					const wordTarget = (hw0 >>> 4 & 31) << 17 | (hw0 & 1) << 16 | hw1;
					const byteTarget = wordTarget * 2;
					const targetHex = hex32(byteTarget);
					activeTargets.push({
						slotIndex: i,
						address: targetHex
					});
					if (irqNumber !== null) activeIrqs.push(irqNumber);
					slots.push({
						slot_index: i,
						file_offset: vectorTableOffset + rel,
						slot_address: hex32(slotAddress),
						irq_number: irqNumber,
						...nameFacts,
						encoding: "jmp",
						raw_words: rawWords,
						decoded_mnemonic: `jmp ${targetHex}`,
						target_code_address: targetHex
					});
					continue;
				}
				if (isAvrRjmp(hw0) && (hw1 === undefined || isErasedHalfword(hw1))) {
					slots.push(decodeOneAvrRjmpSlot({
						slotIndex: i,
						fileOffset: vectorTableOffset + rel,
						slotAddress,
						irqNumber,
						nameFacts,
						rawWords,
						hw0,
						anomalies,
						activeTargets,
						activeIrqs
					}));
					continue;
				}
				if (isAvrReti(hw0) && (hw1 === undefined || isErasedHalfword(hw1))) {
					slots.push({
						slot_index: i,
						file_offset: vectorTableOffset + rel,
						slot_address: hex32(slotAddress),
						irq_number: irqNumber,
						...nameFacts,
						encoding: "reti",
						raw_words: rawWords,
						decoded_mnemonic: "reti",
						target_code_address: null
					});
					continue;
				}
				slots.push({
					slot_index: i,
					file_offset: vectorTableOffset + rel,
					slot_address: hex32(slotAddress),
					irq_number: irqNumber,
					...nameFacts,
					encoding: "unrecognized",
					raw_words: rawWords,
					decoded_mnemonic: null,
					target_code_address: null
				});
			}
			const decodedSlotBytes = entryCount * slotBytes;
			return {
				slotBytes,
				addressableEntries,
				widthAmbiguous: false,
				slots,
				activeTargets,
				activeIrqs,
				decodedSlotBytes,
				consumedBytes: Math.max(decodedSlotBytes, detection.inspectedBytes)
			};
		};
	})))();
}

// dist/domain/firmware/firmwareM68kVector.js
var M68K_MAX_ARCHITECTURAL_VECTORS, M68K_FIXED_EXCEPTIONS, decodeM68kSlotIdentity, decodeM68kVectorEntries;
function init_firmwareM68kVector() {
	return (init_firmwareM68kVector = __esmMin((() => {
		init_binaryContainer();
		init_firmwareVectorTable$1();
		M68K_MAX_ARCHITECTURAL_VECTORS = 256;
		M68K_FIXED_EXCEPTIONS = {
			1: "Reset",
			2: "BusError",
			3: "AddressError",
			4: "IllegalInstruction",
			5: "ZeroDivide",
			6: "CHK",
			7: "TRAPV",
			8: "PrivilegeViolation",
			9: "Trace",
			10: "Line1010Emulator",
			11: "Line1111Emulator",
			15: "UninitializedInterrupt",
			24: "SpuriousInterrupt",
			25: "Level1Autovector",
			26: "Level2Autovector",
			27: "Level3Autovector",
			28: "Level4Autovector",
			29: "Level5Autovector",
			30: "Level6Autovector",
			31: "Level7Autovector"
		};
		decodeM68kSlotIdentity = (slotIndex, svdMap) => {
			if (slotIndex === 0) {
				return {
					kind: "initial_stack_pointer",
					vector_number: 0,
					irq_number: null,
					name: "InitialSSP",
					name_basis: "architecture_manual",
					peripheral_name: null,
					ambiguous_profile_names: []
				};
			}
			const fixed = M68K_FIXED_EXCEPTIONS[slotIndex];
			if (fixed !== undefined) {
				return {
					kind: "system_exception",
					vector_number: slotIndex,
					irq_number: null,
					name: fixed,
					name_basis: "architecture_manual",
					peripheral_name: null,
					ambiguous_profile_names: []
				};
			}
			if (slotIndex >= 32 && slotIndex <= 47) {
				return {
					kind: "trap_vector",
					vector_number: slotIndex,
					irq_number: null,
					name: `TRAP${String(slotIndex - 32)}`,
					name_basis: "architecture_manual",
					peripheral_name: null,
					ambiguous_profile_names: []
				};
			}
			if (slotIndex < 64) {
				return {
					kind: "reserved",
					vector_number: slotIndex,
					irq_number: null,
					name: null,
					name_basis: "architecture_manual",
					peripheral_name: null,
					ambiguous_profile_names: []
				};
			}
			const irqNumber = slotIndex - 64;
			return {
				kind: "user_device_vector",
				vector_number: slotIndex,
				irq_number: irqNumber,
				...svdInterruptNameFacts(svdMap.get(irqNumber))
			};
		};
		decodeM68kVectorEntries = (options) => {
			const { tableBytes, vectorTableOffset, vtorAddress, svdMap, anomalies } = options;
			const slotCount = Math.min(options.entryCount, 256);
			const entries = [];
			const activeTargets = [];
			const activeIrqs = [];
			let initialStackPointer = null;
			for (let i = 0; i < slotCount; i += 1) {
				const rel = i * 4;
				const rawWord = readUint32At(tableBytes, rel, false);
				const slotAddress = hex32(vtorAddress + rel >>> 0);
				const identity = decodeM68kSlotIdentity(i, svdMap);
				const word = hex32(rawWord);
				let status;
				let targetAddress = null;
				if (identity.kind === "initial_stack_pointer") {
					status = "stack_pointer";
					initialStackPointer = word;
					if (rawWord === 0 || rawWord === 0xffffffff) {
						anomalies.push(`Slot 0 InitialSSP is ${word}, which is not an initialized supervisor stack pointer.`);
					} else if ((rawWord & 1) === 1) {
						anomalies.push(`Slot 0 InitialSSP ${word} is odd; MC68000 word/long stack pushes fault on odd addresses.`);
					}
				} else if (rawWord === 0) {
					status = "null_entry";
				} else if (rawWord === 0xffffffff) {
					status = "erased_entry";
				} else if (identity.kind === "reserved") {
					status = "nonzero_reserved";
					anomalies.push(`Architecturally reserved M68000 vector ${String(i)} is non-zero (${word}).`);
				} else if ((rawWord & 1) === 1) {
					status = "invalid_odd_code_address";
					targetAddress = word;
					anomalies.push(`Slot ${String(i)} (${identity.name ?? `UserVector ${String(identity.irq_number)}`}) holds odd address ${word}; 68000 instruction fetches must be 2-byte aligned.`);
				} else {
					status = "active";
					targetAddress = word;
					activeTargets.push({
						slotIndex: i,
						address: word
					});
					if (identity.irq_number !== null) activeIrqs.push(identity.irq_number);
				}
				entries.push({
					slot_index: i,
					file_offset: vectorTableOffset + rel,
					slot_address: slotAddress,
					...identity,
					raw_word: word,
					target_code_address: targetAddress,
					status
				});
			}
			return {
				entries,
				activeTargets,
				activeIrqs,
				initialStackPointer
			};
		};
	})))();
}

// dist/domain/firmware/firmwareRiscvTrapVector.js
var RISCV_STANDARD_INTERRUPTS, RISCV_LOCAL_INTERRUPT_CAUSE_BASE, signExtend, decodeRiscvJalImm, decodeRiscvCJImm, decodeRiscvSlotInstruction, decodeRiscvVectorSlots;
function init_firmwareRiscvTrapVector() {
	return (init_firmwareRiscvTrapVector = __esmMin((() => {
		init_binaryContainer();
		init_firmwareVectorTable$1();
		RISCV_STANDARD_INTERRUPTS = {
			1: "SupervisorSoftwareInterrupt",
			3: "MachineSoftwareInterrupt",
			5: "SupervisorTimerInterrupt",
			7: "MachineTimerInterrupt",
			9: "SupervisorExternalInterrupt",
			11: "MachineExternalInterrupt"
		};
		RISCV_LOCAL_INTERRUPT_CAUSE_BASE = 16;
		signExtend = (value, bits) => {
			const shift = 32 - bits;
			return value << shift >> shift;
		};
		decodeRiscvJalImm = (insn) => {
			const imm20 = insn >>> 31 & 1;
			const imm10_1 = insn >>> 21 & 1023;
			const imm11 = insn >>> 20 & 1;
			const imm19_12 = insn >>> 12 & 255;
			const raw = imm20 << 20 | imm19_12 << 12 | imm11 << 11 | imm10_1 << 1;
			return signExtend(raw, 21);
		};
		decodeRiscvCJImm = (hw) => {
			const b11 = hw >>> 12 & 1;
			const b4 = hw >>> 11 & 1;
			const b9_8 = hw >>> 9 & 3;
			const b10 = hw >>> 8 & 1;
			const b6 = hw >>> 7 & 1;
			const b7 = hw >>> 6 & 1;
			const b3_1 = hw >>> 3 & 7;
			const b5 = hw >>> 2 & 1;
			const raw = b11 << 11 | b10 << 10 | b9_8 << 8 | b7 << 7 | b6 << 6 | b5 << 5 | b4 << 4 | b3_1 << 1;
			return signExtend(raw, 12);
		};
		decodeRiscvSlotInstruction = (tableBytes, relOffset, slotAddress) => {
			const word = readUint32At(tableBytes, relOffset, true);
			if (word === 0 || word === 0xffffffff) {
				return {
					encoding: "zero_or_erased",
					raw_words: [hex32(word)],
					decoded_mnemonic: null,
					target_code_address: null
				};
			}
			const opcode = word & 127;
			if (opcode === 111) {
				const rd = word >>> 7 & 31;
				const imm = decodeRiscvJalImm(word);
				const target = slotAddress + imm >>> 0;
				return {
					encoding: "jal",
					raw_words: [hex32(word)],
					decoded_mnemonic: `jal x${String(rd)}, ${hex32(target)}`,
					target_code_address: hex32(target)
				};
			}
			if (opcode === 23 && relOffset + 8 <= tableBytes.length && slotAddress + 7 <= 0xffffffff) {
				const word2 = readUint32At(tableBytes, relOffset + 4, true);
				const rd1 = word >>> 7 & 31;
				const rs1 = word2 >>> 15 & 31;
				if ((word2 & 127) === 103 && (word2 >>> 12 & 7) === 0 && rd1 !== 0 && rd1 === rs1) {
					const hi20 = word & 0xfffff000;
					const lo12 = signExtend(word2 >>> 20, 12);
					const target = (slotAddress + hi20 + lo12 & ~1) >>> 0;
					return {
						encoding: "auipc_jalr",
						raw_words: [hex32(word), hex32(word2)],
						decoded_mnemonic: `auipc x${String(rd1)}, ...; jalr ${hex32(target)}`,
						target_code_address: hex32(target)
					};
				}
			}
			const hw = readUint16At(tableBytes, relOffset, true);
			if ((hw & 57347) === 40961) {
				const imm = decodeRiscvCJImm(hw);
				const target = slotAddress + imm >>> 0;
				return {
					encoding: "c_j",
					raw_words: [hex32(hw)],
					decoded_mnemonic: `c.j ${hex32(target)}`,
					target_code_address: hex32(target)
				};
			}
			return {
				encoding: "unrecognized",
				raw_words: [hex32(word)],
				decoded_mnemonic: null,
				target_code_address: null
			};
		};
		decodeRiscvVectorSlots = (options) => {
			const { tableBytes, vectorTableOffset, vtorAddress, entryCount, svdMap } = options;
			const slots = [];
			const activeTargets = [];
			const activeIrqs = [];
			let consumedBytes = 0;
			for (let i = 0; i < entryCount; i += 1) {
				const rel = i * 4;
				const slotAddress = vtorAddress + rel >>> 0;
				const manualName = RISCV_STANDARD_INTERRUPTS[i];
				const isLocalIrq = i >= RISCV_LOCAL_INTERRUPT_CAUSE_BASE;
				const svd = isLocalIrq ? svdMap.get(i) : undefined;
				const nameFacts = manualName !== undefined ? {
					name: manualName,
					name_basis: "architecture_manual",
					peripheral_name: null,
					ambiguous_profile_names: []
				} : svdInterruptNameFacts(svd);
				const decoded = decodeRiscvSlotInstruction(tableBytes, rel, slotAddress);
				const slotEnd = rel + (decoded.encoding === "auipc_jalr" ? 8 : 4);
				if (slotEnd > consumedBytes) consumedBytes = slotEnd;
				if (decoded.target_code_address !== null) {
					activeTargets.push({
						slotIndex: i,
						address: decoded.target_code_address
					});
					if (isLocalIrq) activeIrqs.push(i);
				}
				slots.push({
					slot_index: i,
					file_offset: vectorTableOffset + rel,
					slot_address: hex32(slotAddress),
					cause_code: i,
					...nameFacts,
					...decoded
				});
			}
			return {
				slots,
				activeTargets,
				activeIrqs,
				consumedBytes
			};
		};
	})))();
}

// dist/domain/firmware/firmwareVectorTableParser.js
var POINTER_TABLE_REQUIRED_LEADING_SLOTS, ARM_EXTERNAL_IRQ_BASE, WORD_BYTES, ADDRESS_SPACE_END, decodeArmSlotIdentity, decodeArmWordStatus, collectSharedHandlers, summarizeSvdBindings, emptySlotCollections, decodeArmVectorEntries, minimumVectorTableBytes, finalizeTableHeader, buildRiscvVectorReport, buildArmArVectorReport, buildAvrVectorReport, buildM68kVectorReport, buildArmVectorReport, parseFirmwareVectorTable;
function init_firmwareVectorTableParser() {
	return (init_firmwareVectorTableParser = __esmMin((() => {
		init_appendToMapList();
		init_binaryContainer();
		init_coverageAccumulator();
		init_parseFailure();
		init_result();
		init_firmwareArmArVector();
		init_firmwareArmExceptions();
		init_firmwareAvrVector();
		init_firmwareM68kVector();
		init_firmwareRiscvTrapVector();
		init_firmwareVectorTable$1();
		POINTER_TABLE_REQUIRED_LEADING_SLOTS = 2;
		ARM_EXTERNAL_IRQ_BASE = 16;
		WORD_BYTES = 4;
		ADDRESS_SPACE_END = 4294967296;
		decodeArmSlotIdentity = (slotIndex, architecture, svdMap) => {
			if (slotIndex === 0) {
				return {
					kind: "initial_stack_pointer",
					exception_number: null,
					irq_number: null,
					name: "InitialSP",
					name_basis: "architecture_manual",
					peripheral_name: null,
					ambiguous_profile_names: []
				};
			}
			if (slotIndex < ARM_EXTERNAL_IRQ_BASE) {
				const manualName = ARM_SYSTEM_EXCEPTIONS[architecture][slotIndex];
				if (manualName !== undefined) {
					return {
						kind: "system_exception",
						exception_number: slotIndex,
						irq_number: null,
						name: manualName,
						name_basis: "architecture_manual",
						peripheral_name: null,
						ambiguous_profile_names: []
					};
				}
				return {
					kind: "reserved",
					exception_number: slotIndex,
					irq_number: null,
					name: null,
					name_basis: "architecture_manual",
					peripheral_name: null,
					ambiguous_profile_names: []
				};
			}
			const irqNumber = slotIndex - ARM_EXTERNAL_IRQ_BASE;
			return {
				kind: "external_irq",
				exception_number: slotIndex,
				irq_number: irqNumber,
				...svdInterruptNameFacts(svdMap.get(irqNumber))
			};
		};
		decodeArmWordStatus = (kind, rawWord) => {
			if (kind === "initial_stack_pointer") {
				return {
					target_code_address: null,
					thumb_bit_set: null,
					status: "stack_pointer"
				};
			}
			if (rawWord === 0) {
				return {
					target_code_address: null,
					thumb_bit_set: null,
					status: "null_entry"
				};
			}
			if (rawWord === 0xffffffff) {
				return {
					target_code_address: null,
					thumb_bit_set: null,
					status: "erased_entry"
				};
			}
			if (kind === "reserved") {
				return {
					target_code_address: null,
					thumb_bit_set: (rawWord & 1) === 1,
					status: "nonzero_reserved"
				};
			}
			const thumbBit = (rawWord & 1) === 1;
			if (!thumbBit) {
				return {
					target_code_address: hex32(rawWord),
					thumb_bit_set: false,
					status: "invalid_even_thumb_address"
				};
			}
			return {
				target_code_address: hex32((rawWord & ~1) >>> 0),
				thumb_bit_set: true,
				status: "active"
			};
		};
		collectSharedHandlers = (targets) => {
			const byAddr = new Map();
			for (const item of targets) appendToMapList(byAddr, item.address, item.slotIndex);
			const groups = [];
			for (const [target_code_address, slot_indices] of byAddr) {
				if (slot_indices.length >= 2) {
					groups.push({
						target_code_address,
						slot_count: slot_indices.length,
						slot_indices
					});
				}
			}
			groups.sort((a, b) => b.slot_count - a.slot_count);
			return groups;
		};
		summarizeSvdBindings = (options, activeIrqNumbers) => {
			const { svdSupplied: supplied, svdMap } = options;
			const summary = {
				supplied,
				mapped_irq_count: 0,
				ambiguous_irq_count: 0,
				unmapped_active_irq_count: supplied ? 0 : activeIrqNumbers.length
			};
			if (!supplied) return summary;
			for (const irq of activeIrqNumbers) {
				const hit = svdMap.get(irq);
				if (hit === undefined) summary.unmapped_active_irq_count += 1;
				else if (hit.primaryName !== null) summary.mapped_irq_count += 1;
				else summary.ambiguous_irq_count += 1;
			}
			return summary;
		};
		emptySlotCollections = () => ({
			avr_slot_bytes: null,
			arm_entries: [],
			active_arm_entry_count: 0,
			arm_ar_slots: [],
			recognized_arm_ar_slot_count: 0,
			riscv_slots: [],
			recognized_riscv_slot_count: 0,
			avr_slots: [],
			recognized_avr_slot_count: 0,
			m68k_entries: [],
			active_m68k_entry_count: 0
		});
		decodeArmVectorEntries = (options, architecture, vtorAddress, entryCount, anomalies) => {
			const entries = [];
			const activeTargets = [];
			const activeIrqs = [];
			for (let i = 0; i < entryCount; i += 1) {
				const rel = i * WORD_BYTES;
				const rawWord = readUint32At(options.tableBytes, rel, true);
				const identity = decodeArmSlotIdentity(i, architecture, options.svdMap);
				const wordStatus = decodeArmWordStatus(identity.kind, rawWord);
				const slotAddress = hex32(vtorAddress + rel);
				if (wordStatus.status === "invalid_even_thumb_address") {
					anomalies.push(`Slot ${String(i)} (${identity.name ?? `IRQ ${String(identity.irq_number)}`}) holds even address ${hex32(rawWord)} without Thumb bit 0 set.`);
				} else if (wordStatus.status === "nonzero_reserved") {
					anomalies.push(`Architecturally reserved slot ${String(i)} is non-zero (${hex32(rawWord)}).`);
				}
				if (wordStatus.status === "active" && wordStatus.target_code_address !== null) {
					activeTargets.push({
						slotIndex: i,
						address: wordStatus.target_code_address
					});
					if (identity.irq_number !== null) activeIrqs.push(identity.irq_number);
				}
				entries.push({
					slot_index: i,
					file_offset: options.vectorTableOffset + rel,
					slot_address: slotAddress,
					...identity,
					raw_word: hex32(rawWord),
					...wordStatus
				});
			}
			return {
				entries,
				activeTargets,
				activeIrqs
			};
		};
		minimumVectorTableBytes = (architecture) => {
			if (architecture === "avr") return 2;
			if (architecture === "riscv" || architecture === "arm-a-r") return WORD_BYTES;
			return POINTER_TABLE_REQUIRED_LEADING_SLOTS * WORD_BYTES;
		};
		finalizeTableHeader = (input) => {
			const { options, baseAddress, vtorUnsigned, entryCount, addressableEntries, limitations, consumedBytes, vtorAligned, slotWidthLabel = "32-bit", customCapReason, decodedSlotBytes = consumedBytes, architecturalTableBytes } = input;
			const availableFromOffset = options.artifact.bytes - options.vectorTableOffset;
			const effectiveTableBytes = architecturalTableBytes === undefined ? availableFromOffset : Math.min(availableFromOffset, architecturalTableBytes);
			const hasUndecodedSlots = decodedSlotBytes < effectiveTableBytes;
			const omissionStart = hasUndecodedSlots ? decodedSlotBytes : consumedBytes;
			const omissionEnd = hasUndecodedSlots ? effectiveTableBytes : availableFromOffset;
			const coverageAcc = new CoverageAccumulator().recordComplete();
			let omission = customCapReason;
			if (omission === undefined && omissionStart < omissionEnd) {
				const afterSlotsOffset = options.vectorTableOffset + omissionStart;
				omission = entryCount === addressableEntries && entryCount < options.maxEntries ? `Decoded ${String(entryCount)} slots (${String(consumedBytes)} bytes); later slots would lie past the end of the ${options.architecture === "avr" ? "AVR program" : "32-bit"} address space and were not interpreted.` : entryCount < options.maxEntries ? `Decoded ${String(entryCount)} slots (${String(consumedBytes)} bytes); ${String(omissionEnd - omissionStart)} trailing byte(s) past offset ${String(afterSlotsOffset)} do not form a complete ${slotWidthLabel} slot.` : consumedBytes > omissionStart ? `Decoded ${String(entryCount)} slot(s) (${String(omissionStart)} slot bytes; ${String(consumedBytes)} bytes examined) up to max_entries; ${String(omissionEnd - omissionStart)} vector-table byte(s) past offset ${String(afterSlotsOffset)} were not decoded as vector slots.` : `Decoded ${String(entryCount)} slots (${String(consumedBytes)} bytes) up to max_entries; bytes past offset ${String(afterSlotsOffset)} were not interpreted as vector slots.`;
			}
			if (omission !== undefined) {
				coverageAcc.recordOmission(omission);
				limitations.push(omission);
			}
			return {
				...emptySlotCollections(),
				artifact: options.artifact,
				architecture: options.architecture,
				base_address: hex32(baseAddress),
				vector_table_offset: options.vectorTableOffset,
				vector_table_address: hex32(vtorUnsigned),
				vtor_aligned: vtorAligned,
				examined_entries: entryCount,
				table_file_range: {
					start: options.vectorTableOffset,
					end: options.vectorTableOffset + consumedBytes
				},
				coverage: {
					status: coverageAcc.finalizeKnown(),
					examined_bytes: consumedBytes,
					available_from_offset_bytes: availableFromOffset
				},
				initial_stack_pointer: null,
				reset_code_address: null,
				trap_entry_address: null,
				riscv_table_shape: null
			};
		};
		buildRiscvVectorReport = (ctx) => {
			const { options, vtorUnsigned, entryCount, limitations } = ctx;
			if ((vtorUnsigned & 3) !== 0) {
				ctx.anomalies.push(`Trap table address ${hex32(vtorUnsigned)} is not 4-byte aligned as required by RISC-V mtvec.BASE.`);
			}
			const { slots, activeTargets, activeIrqs, consumedBytes } = decodeRiscvVectorSlots({
				tableBytes: options.tableBytes,
				vectorTableOffset: options.vectorTableOffset,
				vtorAddress: vtorUnsigned,
				entryCount,
				svdMap: options.svdMap
			});
			const header = finalizeTableHeader({
				...ctx,
				consumedBytes,
				vtorAligned: null
			});
			limitations.push("RISC-V mtvec Direct vs Vectored dispatch is controlled at runtime by mtvec.MODE; static slot decoding reports jump-stub structure without proving runtime CSR state. In vectored mode slot 0 also receives every synchronous exception.", "A CLIC table (mtvec.MODE 0b11 with mtvt) holds handler addresses, not jump instructions, so its slots decode as unrecognized.");
			if (options.svdSupplied) limitations.push("CMSIS-SVD interrupt values are bound to RISC-V slots as mcause codes 16 and up; a platform whose SVD numbers its interrupts differently binds the wrong names.");
			const recognizedSlots = activeTargets.length;
			const shape = recognizedSlots >= 2 ? "vectored_jumps" : recognizedSlots === 1 ? "single_entry_or_inline" : "empty_or_unrecognized";
			return {
				...header,
				trap_entry_address: slots[0]?.target_code_address ?? null,
				riscv_table_shape: shape,
				riscv_slots: slots,
				recognized_riscv_slot_count: recognizedSlots,
				shared_handler_groups: collectSharedHandlers(activeTargets),
				svd_interrupts: summarizeSvdBindings(options, activeIrqs),
				anomalies: ctx.anomalies,
				limitations
			};
		};
		buildArmArVectorReport = (ctx) => {
			const { options, vtorUnsigned, anomalies, limitations } = ctx;
			const cappedEntries = Math.min(ctx.entryCount, ARM_AR_VECTOR_SLOT_COUNT);
			const vbarAligned = vtorUnsigned % 32 === 0;
			if (!vbarAligned) {
				anomalies.push(`Vector table address ${hex32(vtorUnsigned)} is not ${String(32)}-byte aligned as required by ARMv7-A/R VBAR.`);
			}
			const { slots, activeTargets, decodedSlotBytes, consumedBytes } = decodeArmArVectorSlots({
				tableBytes: options.tableBytes,
				vectorTableOffset: options.vectorTableOffset,
				vtorAddress: vtorUnsigned,
				entryCount: cappedEntries,
				anomalies
			});
			const availableFromOffset = options.artifact.bytes - options.vectorTableOffset;
			const customCap = cappedEntries === ARM_AR_VECTOR_SLOT_COUNT && consumedBytes < availableFromOffset && options.maxEntries > ARM_AR_VECTOR_SLOT_COUNT ? `Decoded the ${String(ARM_AR_VECTOR_SLOT_COUNT)} architectural ARM A/R exception slots (examining ${String(consumedBytes)} bytes including referenced literal-pool words); bytes past offset ${String(options.vectorTableOffset + consumedBytes)} are outside the 8-slot exception table.` : undefined;
			const header = finalizeTableHeader({
				...ctx,
				entryCount: cappedEntries,
				consumedBytes,
				vtorAligned: vbarAligned,
				...customCap === undefined ? {} : { customCapReason: customCap },
				decodedSlotBytes,
				architecturalTableBytes: ARM_AR_VECTOR_SLOT_COUNT * WORD_BYTES
			});
			limitations.push("ARM A/R exception vectors decode A32 instructions at the 8 architectural slots (0x00..0x1c); external IRQ peripheral dispatch occurs inside the IRQ/FIQ handler through an interrupt controller (such as GIC or VIC), not in separate vector-table slots.", "vtor_aligned checks 32-byte ARMv7-A/R VBAR alignment; cores without Security/VBAR extensions fix vectors at 0x00000000 or HIVECS 0xffff0000.");
			if (options.svdSupplied) {
				limitations.push("CMSIS-SVD peripheral interrupts are not bound directly to the 8 ARM A/R architectural exception slots because IRQ/FIQ dispatch is mediated by the interrupt controller.");
			}
			return {
				...header,
				reset_code_address: slots[0]?.target_code_address ?? null,
				arm_ar_slots: slots,
				recognized_arm_ar_slot_count: activeTargets.length,
				shared_handler_groups: collectSharedHandlers(activeTargets),
				svd_interrupts: summarizeSvdBindings(options, []),
				anomalies,
				limitations
			};
		};
		buildAvrVectorReport = (options, baseAddress, vtorUnsigned) => {
			const anomalies = [...options.svdSkipped];
			const limitations = [];
			if ((vtorUnsigned & 1) !== 0) {
				anomalies.push(`AVR vector table byte address ${hex32(vtorUnsigned)} is odd; AVR program flash instructions are 2-byte word aligned.`);
			}
			const decoded = decodeAvrVectorSlots({
				tableBytes: options.tableBytes,
				vectorTableOffset: options.vectorTableOffset,
				baseAddress,
				maxEntries: options.maxEntries,
				...options.avrSlotBytes === undefined ? {} : { explicitSlotBytes: options.avrSlotBytes },
				svdMap: options.svdMap,
				anomalies
			});
			const availableFromOffset = options.artifact.bytes - options.vectorTableOffset;
			const trailingSlotBytes = availableFromOffset - decoded.decodedSlotBytes;
			const truncatedTrailingSlot = decoded.slotBytes !== null && trailingSlotBytes > 0 && trailingSlotBytes < decoded.slotBytes && decoded.slots.length < options.maxEntries && decoded.slots.length < decoded.addressableEntries;
			if (truncatedTrailingSlot && decoded.slotBytes !== null) {
				anomalies.push(`Trailing ${String(trailingSlotBytes)} byte(s) at file offset ${String(options.vectorTableOffset + decoded.decodedSlotBytes)} form an incomplete ${String(decoded.slotBytes)}-byte AVR vector slot (truncated before full instruction).`);
			}
			const partialSlotReason = decoded.widthAmbiguous ? "AVR vector slot width (2 vs 4 bytes) is not established by observed bytes past RESET; pass avr_slot_bytes (2 or 4) to decode subsequent interrupt slots." : truncatedTrailingSlot && decoded.slotBytes !== null ? `Trailing ${String(trailingSlotBytes)} byte(s) at offset ${String(options.vectorTableOffset + decoded.decodedSlotBytes)} are shorter than one ${String(decoded.slotBytes)}-byte AVR vector slot and could not be decoded as a complete vector instruction.` : undefined;
			const header = finalizeTableHeader({
				options,
				baseAddress,
				vtorUnsigned,
				entryCount: decoded.slots.length,
				addressableEntries: decoded.addressableEntries,
				limitations,
				consumedBytes: decoded.consumedBytes,
				vtorAligned: null,
				slotWidthLabel: decoded.slotBytes === null ? "AVR" : `${String(decoded.slotBytes * 8)}-bit`,
				...partialSlotReason === undefined ? {} : { customCapReason: partialSlotReason },
				decodedSlotBytes: decoded.decodedSlotBytes
			});
			if (decoded.slotBytes !== null) {
				limitations.push(`AVR vector slot width (${String(decoded.slotBytes)} bytes) is ${options.avrSlotBytes !== undefined ? "selected by avr_slot_bytes" : "derived from observed vector instructions"}; devices lack an in-band vector-count header, so trailing startup code after the last interrupt vector may decode as unrecognized or jump slots unless max_entries bounds the table.`);
			}
			if (!options.svdSupplied) {
				limitations.push("No svd_xml profile was supplied; AVR interrupt slots after RESET (index >= 1) keep name: null.");
			}
			return {
				...header,
				reset_code_address: decoded.slots[0]?.target_code_address ?? null,
				avr_slot_bytes: decoded.slotBytes,
				avr_slots: decoded.slots,
				recognized_avr_slot_count: decoded.activeTargets.length,
				shared_handler_groups: collectSharedHandlers(decoded.activeTargets),
				svd_interrupts: summarizeSvdBindings(options, decoded.activeIrqs),
				anomalies,
				limitations
			};
		};
		buildM68kVectorReport = (ctx) => {
			const { options, vtorUnsigned, anomalies, limitations } = ctx;
			const cappedEntries = Math.min(ctx.entryCount, 256);
			if ((vtorUnsigned & 1) !== 0) {
				anomalies.push(`M68000 vector table address ${hex32(vtorUnsigned)} is odd; 68000 longword vector fetches require even word alignment.`);
			}
			const decoded = decodeM68kVectorEntries({
				tableBytes: options.tableBytes,
				vectorTableOffset: options.vectorTableOffset,
				vtorAddress: vtorUnsigned,
				entryCount: cappedEntries,
				svdMap: options.svdMap,
				anomalies
			});
			const consumedBytes = decoded.entries.length * WORD_BYTES;
			const availableFromOffset = options.artifact.bytes - options.vectorTableOffset;
			const customCap = cappedEntries === 256 && consumedBytes < availableFromOffset && options.maxEntries > 256 ? `Decoded all ${String(256)} architectural M68000 exception vectors (1024 bytes); bytes past offset ${String(options.vectorTableOffset + consumedBytes)} lie outside the 1024-byte vector table.` : undefined;
			const header = finalizeTableHeader({
				...ctx,
				entryCount: decoded.entries.length,
				consumedBytes,
				vtorAligned: null,
				...customCap === undefined ? {} : { customCapReason: customCap },
				architecturalTableBytes: 256 * WORD_BYTES
			});
			limitations.push("M68000 exception vectors are decoded as 32-bit big-endian addresses without masking to the 24-bit MC68000 external address bus; 68010+ VBR relocation and 68881/68851 coprocessor vectors (slots 48..63) are not distinguished from base M68000 reserved slots.");
			if (!options.svdSupplied) {
				limitations.push("No svd_xml profile was supplied; user device interrupt vectors (slots 64..255) preserve observed handler addresses with name: null.");
			}
			const resetEntry = decoded.entries[1];
			return {
				...header,
				initial_stack_pointer: decoded.initialStackPointer,
				reset_code_address: resetEntry?.status === "active" ? resetEntry.target_code_address : null,
				m68k_entries: decoded.entries,
				active_m68k_entry_count: decoded.activeTargets.length,
				shared_handler_groups: collectSharedHandlers(decoded.activeTargets),
				svd_interrupts: summarizeSvdBindings(options, decoded.activeIrqs),
				anomalies,
				limitations
			};
		};
		buildArmVectorReport = (ctx, architecture) => {
			const { options, vtorUnsigned, entryCount, anomalies } = ctx;
			const consumedBytes = entryCount * WORD_BYTES;
			const minimumAlignment = ARM_MIN_VTOR_ALIGNMENT_BYTES[architecture];
			const vtorAligned = minimumAlignment === null ? null : vtorUnsigned % minimumAlignment === 0;
			const header = finalizeTableHeader({
				...ctx,
				consumedBytes,
				vtorAligned
			});
			if (vtorAligned === false) {
				anomalies.push(`Vector table address ${hex32(vtorUnsigned)} is not ${String(minimumAlignment)}-byte aligned, the minimum ${architecture} VTOR alignment.`);
			}
			ctx.limitations.push(minimumAlignment === null ? "ARMv6-M VTOR is optional and its alignment is implementation-defined, so vtor_aligned is unknown; without VTOR the table must be at address 0." : "VTOR also requires alignment to the next power of two of the implemented exception count, which the image does not record; vtor_aligned checks only the 128-byte minimum.");
			if (architecture === "armv8-m.main" || architecture === "armv8.1-m.main") ctx.limitations.push("Slot 7 is named SecureFault, which exists only when the Security Extension is implemented; otherwise it is reserved.");
			if (!options.svdSupplied) {
				ctx.limitations.push("No svd_xml profile was supplied; external IRQ slots (index >= 16) preserve observed handler addresses with name: null.");
			}
			const { entries, activeTargets, activeIrqs } = decodeArmVectorEntries(options, architecture, vtorUnsigned, entryCount, anomalies);
			const initialSpWord = entryCount > 0 ? readUint32At(options.tableBytes, 0, true) : null;
			const resetEntry = entries[1];
			if (initialSpWord === 0 || initialSpWord === 0xffffffff) {
				anomalies.push(`Slot 0 InitialSP is ${hex32(initialSpWord)}, which is not an initialized stack pointer.`);
			} else if (initialSpWord !== null && (initialSpWord & 3) !== 0) {
				anomalies.push(`Slot 0 InitialSP ${hex32(initialSpWord)} is not word-aligned; the processor ignores its low two bits.`);
			}
			return {
				...header,
				initial_stack_pointer: initialSpWord === null ? null : hex32(initialSpWord),
				reset_code_address: resetEntry?.status === "active" ? resetEntry.target_code_address : null,
				arm_entries: entries,
				active_arm_entry_count: activeTargets.length,
				shared_handler_groups: collectSharedHandlers(activeTargets),
				svd_interrupts: summarizeSvdBindings(options, activeIrqs),
				anomalies,
				limitations: ctx.limitations
			};
		};
		parseFirmwareVectorTable = (options) => {
			const { artifact, architecture, vectorTableOffset, maxEntries, tableBytes } = options;
			const baseAddress = Number.parseInt(options.baseAddressHex.slice(2), 16) >>> 0;
			const minimumBytes = minimumVectorTableBytes(architecture);
			if (vectorTableOffset >= artifact.bytes || artifact.bytes - vectorTableOffset < minimumBytes) {
				return err(malformedInput("firmware-vector-table", `vector_table_offset ${String(vectorTableOffset)} leaves fewer than ${String(minimumBytes)} bytes in the ${String(artifact.bytes)}-byte image.`));
			}
			const vtorUnsigned = baseAddress + vectorTableOffset;
			if (vtorUnsigned > 0xffffffff) {
				return err(malformedInput("firmware-vector-table", "base_address + vector_table_offset overflows the 32-bit address space."));
			}
			if (architecture === "avr") {
				if (vtorUnsigned >= 8388608) {
					return err(malformedInput("firmware-vector-table", `AVR vector table address ${hex32(vtorUnsigned)} exceeds the 22-bit word (8 MiB byte) AVR program address space.`));
				}
				return ok(buildAvrVectorReport(options, baseAddress, vtorUnsigned));
			}
			const addressableEntries = Math.floor((ADDRESS_SPACE_END - vtorUnsigned) / WORD_BYTES);
			const entryCount = Math.min(maxEntries, Math.floor(tableBytes.length / WORD_BYTES), addressableEntries);
			const ctx = {
				options,
				baseAddress,
				vtorUnsigned,
				entryCount,
				addressableEntries,
				limitations: [],
				anomalies: [...options.svdSkipped]
			};
			if (architecture === "riscv") return ok(buildRiscvVectorReport(ctx));
			if (architecture === "arm-a-r") return ok(buildArmArVectorReport(ctx));
			if (architecture === "m68k") return ok(buildM68kVectorReport(ctx));
			return ok(buildArmVectorReport(ctx, architecture));
		};
	})))();
}

// dist/firmware/vectorTable/FirmwareVectorTableProvider.js
var OPERATION, FORMAT, addressOverflowInputError, vectorOffsetRangeError, FirmwareVectorTableProvider, vectorTableFailure;
function init_FirmwareVectorTableProvider() {
	return (init_FirmwareVectorTableProvider = __esmMin((() => {
		init_FirmwareFailures();
		init_firmwareSvdXmlInputError();
		init_analysisErrorCore();
		init_parseFailureAnalysisError();
		init_resources();
		init_firmwareVectorTable$1();
		init_firmwareArmArVector();
		init_firmwareSvdInterrupts();
		init_xmlDocument();
		init_firmwareVectorTableParser();
		init_investigationProviders();
		init_result();
		init_classifyProviderFailure();
		OPERATION = "inspect_firmware_vector_table";
		FORMAT = "firmware-vector-table";
		addressOverflowInputError = (input, baseAddress) => {
			const offsetAlignment = input.architecture === "avr" ? 2 : 4;
			const maxOffset = Math.floor((0xffffffff - baseAddress) / offsetAlignment) * offsetAlignment;
			const message = `base_address (${input.base_address}) + vector_table_offset (${String(input.vector_table_offset)}) overflows the 32-bit address space.`;
			return new AnalysisInputError(OPERATION, {
				conformsToInputContract: true,
				userMessage: `Invalid address selection for ${OPERATION}: ${message}`,
				remediationAction: "Reduce base_address or vector_table_offset so base_address + vector_table_offset fits within 0x0..0xffffffff, then retry.",
				related: { parameters: ["base_address", "vector_table_offset"] }
			}, [{
				path: ["vector_table_offset"],
				reason: "out_of_range",
				message,
				maximum: maxOffset,
				observed: {
					base_address: input.base_address,
					vector_table_offset: input.vector_table_offset
				}
			}]);
		};
		vectorOffsetRangeError = (input, fileBytes, minimumBytes) => {
			const offsetAlignment = input.architecture === "avr" ? 2 : 4;
			const maxOffset = fileBytes >= minimumBytes ? Math.floor((fileBytes - minimumBytes) / offsetAlignment) * offsetAlignment : null;
			const message = input.vector_table_offset >= fileBytes ? `Selected vector_table_offset (${String(input.vector_table_offset)}) starts at or beyond the end of the ${String(fileBytes)}-byte file.` : `Selected vector_table_offset (${String(input.vector_table_offset)}) leaves ${String(fileBytes - input.vector_table_offset)} byte(s) in the ${String(fileBytes)}-byte file; ${input.architecture} requires at least ${String(minimumBytes)} bytes.`;
			return new AnalysisInputError(OPERATION, {
				conformsToInputContract: true,
				userMessage: `Invalid vector_table_offset for ${OPERATION}: ${message}`,
				remediationAction: maxOffset !== null ? `Pass a ${String(offsetAlignment)}-byte aligned vector_table_offset between 0 and ${String(maxOffset)} for this ${String(fileBytes)}-byte file, then retry.` : `The ${String(fileBytes)}-byte file at ${input.path} is smaller than the ${String(minimumBytes)}-byte minimum ${input.architecture} vector table; select the complete firmware image or verify architecture.`,
				related: { parameters: ["vector_table_offset"] }
			}, [{
				path: ["vector_table_offset"],
				reason: "out_of_range",
				message,
				...maxOffset === null ? {} : { maximum: maxOffset },
				observed: {
					vector_table_offset: input.vector_table_offset,
					file_bytes: fileBytes,
					required_table_bytes: minimumBytes
				}
			}]);
		};
		FirmwareVectorTableProvider = class {
			identity = FIRMWARE_VECTOR_TABLE_PROVIDER;
			#resources = new ArtifactResourceScope();
			#fileSystem;
			constructor(options) {
				this.#fileSystem = options?.fileSystem;
			}
			close() {
				return closeArtifactScope(this.#resources, FIRMWARE_VECTOR_TABLE_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				let completed;
				let observed;
				const maxSliceBytes = input.architecture === "arm-a-r" ? ARM_AR_MAX_SLICE_BYTES : input.max_entries * 4 + 4;
				const minimumBytes = minimumVectorTableBytes(input.architecture);
				const baseAddress = Number.parseInt(input.base_address.slice(2), 16) >>> 0;
				try {
					return await this.#resources.run(async () => {
						assertArtifactReadActive(options?.signal);
						if (input.architecture !== "avr" && input.avr_slot_bytes !== undefined) {
							throw new AnalysisInputError(OPERATION, {
								conformsToInputContract: true,
								userMessage: `Invalid avr_slot_bytes for ${OPERATION}: avr_slot_bytes applies only when architecture is avr (received architecture ${input.architecture}).`,
								remediationAction: "Omit avr_slot_bytes for non-AVR architectures, or set architecture to avr.",
								related: { parameters: ["avr_slot_bytes", "architecture"] }
							}, [{
								path: ["avr_slot_bytes"],
								reason: "invalid_format",
								message: "avr_slot_bytes applies only when architecture is avr.",
								observed: {
									architecture: input.architecture,
									avr_slot_bytes: input.avr_slot_bytes
								}
							}]);
						}
						if (input.architecture !== "avr" && input.vector_table_offset % 4 !== 0) {
							throw new AnalysisInputError(OPERATION, {
								conformsToInputContract: true,
								userMessage: `Invalid vector_table_offset for ${OPERATION}: ${input.architecture} vector slots are 32-bit words and require a 4-byte aligned vector_table_offset (received ${String(input.vector_table_offset)}).`,
								remediationAction: "Pass a 4-byte aligned vector_table_offset for 32-bit vector tables, or select architecture avr for 2-byte aligned AVR vector tables.",
								related: { parameters: ["vector_table_offset", "architecture"] }
							}, [{
								path: ["vector_table_offset"],
								reason: "invalid_format",
								message: `${input.architecture} requires a 4-byte aligned vector_table_offset.`,
								observed: {
									architecture: input.architecture,
									vector_table_offset: input.vector_table_offset
								}
							}]);
						}
						const svdResult = input.svd_xml === undefined ? ok({
							byIrq: new Map(),
							skipped: []
						}) : parseSvdInterruptMap(input.svd_xml, {
							maxXmlNodes: input.max_svd_xml_nodes,
							maxExpandedChars: input.max_svd_expanded_chars
						});
						if (!svdResult.ok) {
							if (svdResult.error.kind === "limit") throw svdResult.error;
							throw firmwareSvdXmlInputError(OPERATION, svdResult.error, "decode vector slots");
						}
						if (baseAddress + input.vector_table_offset > 0xffffffff) {
							throw addressOverflowInputError(input, baseAddress);
						}
						const report = await withStableArtifactHandle(input.path, input.max_file_bytes, {
							signal: options?.signal,
							...this.#fileSystem === undefined ? {} : { fileSystem: this.#fileSystem },
							resourceScope: this.#resources,
							retainBytes: (size) => input.vector_table_offset === 0 ? Math.min(size, maxSliceBytes) : 0,
							onIdentity: (identity) => {
								observed = identity;
							},
							onVerifiedResult: (value) => {
								completed = value;
							}
						}, async (handle) => {
							assertArtifactReadActive(options?.signal);
							if (input.vector_table_offset > 0 && handle.size - input.vector_table_offset < minimumBytes) {
								throw vectorOffsetRangeError(input, handle.size, minimumBytes);
							}
							let tableSlice;
							if (input.vector_table_offset === 0) {
								tableSlice = handle.prefix;
							} else {
								const sliceLength = Math.min(handle.size - input.vector_table_offset, maxSliceBytes);
								tableSlice = await readAdmittedRange(FORMAT, handle, input.vector_table_offset, sliceLength);
							}
							assertArtifactReadActive(options?.signal);
							const parsed = parseFirmwareVectorTable({
								artifact: {
									path: input.path,
									sha256: handle.sha256,
									bytes: handle.size
								},
								architecture: input.architecture,
								baseAddressHex: input.base_address,
								vectorTableOffset: input.vector_table_offset,
								...input.avr_slot_bytes === 2 || input.avr_slot_bytes === 4 ? { avrSlotBytes: input.avr_slot_bytes } : {},
								maxEntries: input.max_entries,
								tableBytes: tableSlice,
								svdSupplied: input.svd_xml !== undefined,
								svdMap: svdResult.value.byIrq,
								svdSkipped: svdResult.value.skipped
							});
							if (!parsed.ok) throw parsed.error;
							return parsed.value;
						});
						return ok(report);
					});
				} catch (cause) {
					return err(vectorTableFailure(cause, input, observed, completed));
				}
			}
		};
		vectorTableFailure = (cause, input, observed, completed) => {
			return projectOfflineArtifactFailure(cause, {
				providerId: FIRMWARE_VECTOR_TABLE_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "firmware vector table",
				fallbackMessage: "Firmware vector table inspection failed.",
				recognise: (failure) => {
					const depth = xmlElementDepthConstraint(OPERATION, undefined, failure);
					if (depth !== undefined) return depth;
					if (isParseLimit(failure, "cmsis-svd")) {
						const { name, maximum } = failure.failure.limit;
						if (name === "max_svd_expanded_chars") {
							return parseLimitConstraint(OPERATION, "memory", failure, {
								retryable: false,
								limit: firmwareVectorBudgetLimit("max_svd_expanded_chars", maximum)
							});
						}
						return parseLimitConstraint(OPERATION, "capacity", failure, {
							retryable: false,
							limit: firmwareVectorBudgetLimit("max_svd_xml_nodes", maximum)
						});
					}
					return undefined;
				},
				fileSize: (failure) => firmwareInputFileSizeConstraint(OPERATION, FORMAT, failure, firmwareVectorBudgetLimit("max_file_bytes", input.max_file_bytes))
			}, observed, completed);
		};
	})))();
}

// dist/composition/binaryDiagnostics/firmwareVectorTable.js
var createFirmwareVectorTableService;
function init_firmwareVectorTable() {
	return (init_firmwareVectorTable = __esmMin((() => {
		init_FirmwareVectorTableService();
		init_FirmwareVectorTableProvider();
		createFirmwareVectorTableService = () => new FirmwareVectorTableService(new FirmwareVectorTableProvider());
	})))();
}

init_firmwareVectorTable();
export { createFirmwareVectorTableService };