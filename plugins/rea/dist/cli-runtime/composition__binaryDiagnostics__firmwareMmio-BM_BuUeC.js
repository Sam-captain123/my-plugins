import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisInputError, ParseFailureError, compareUnicodeCodePoints, decodeLimit, freezeOwnedJsonSnapshotSteps, init_analysisErrorCore, init_immutableJson, init_parseFailure, init_unicodeCodePointOrder, malformedInput } from "./cliOutput-BEhRRYpR.js";
import { init_binaryContainer, init_partitionPoint, partitionPoint, readUint16At, readUint32At } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, assertArtifactReadActive, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_readStableArtifact, init_resources, readAdmittedRange, readStableArtifact, withStableArtifactHandle } from "./resources-CK9M-Lve.js";
import { init_xmlDocument, xmlChildrenNamed, xmlElementDepthConstraint, xmlFirstChildNamed, xmlFirstChildTrimmedText } from "./xmlDocument-qeqMyXso.js";
import { createImmutableEvidenceSteps, init_evidence } from "./evidence-DV6bNxTV.js";
import { CoverageAccumulator, init_coverageAccumulator, knownCoverage } from "./coverageAccumulator-DgxE2Gj-.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { FIRMWARE_MMIO_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { DEFAULT_MMIO_REPRESENTATION_BYTES, FIRMWARE_MMIO_BUDGETS, firmwareMmioBudgetLimit, firmwareMmioReportSchema, formatHexAddress, init_firmwareMmio as init_firmwareMmio$1, inspectFirmwareMmioInputSchema, isLiteralPoolArchitecture, isMmioRegionKind, mmioAccessCountsMatch, mmioAttributionBasis, stripSvdLeadingZeros } from "./firmwareMmio-DSJeaJSE.js";
import { setImmediate } from "node:timers/promises";
import { createSvdExpansionCharge, init_firmwareSvdXml, readSvdPeripherals } from "./firmwareSvdXml-B3mV7mau.js";
import { EMPTY_SVD_PERIPHERAL_PROFILE, createConstantClassifier, init_firmwareLiteralPoolRegions, parseSvdPeripheralSpansSteps } from "./firmwareLiteralPoolRegions-DM3czeCj.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { fileOffsetRangeLocation, init_artifactRange } from "./artifactRange-Ro2Btpjf.js";
import { firmwareInputFileSizeConstraint, init_FirmwareFailures } from "./FirmwareFailures-C1XjYOgI.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { compareBigInt, init_compareBigInt } from "./compareBigInt-BmPQdatA.js";
import { firmwareSvdEvidenceFields, firmwareSvdXmlInputError, init_firmwareSvdEvidence, init_firmwareSvdXmlInputError } from "./firmwareSvdXmlInputError-VGWhlZmJ.js";

// dist/domain/firmware/firmwareLiteralPoolDecoders.js
function* runThumbSinglePassSteps(fileBytes, baseAddress, scanStart, scanEnd, seededPoolBytes) {
	const candidates = new CompactCandidateBuffer();
	const poolBytes = new PoolByteBitset(fileBytes.length);
	if (seededPoolBytes !== undefined) poolBytes.copyFrom(seededPoolBytes);
	let outOfImageTargets = 0;
	let suppressedForwardOverlaps = 0;
	let sawBackwardCandidate = false;
	let off = scanStart;
	let nextYield = scanStart + SCAN_COOPERATIVE_BYTE_STEP;
	while (off + 2 <= scanEnd) {
		if (off >= nextYield) {
			yield "step";
			nextYield = off + SCAN_COOPERATIVE_BYTE_STEP;
		}
		if (poolBytes.overlaps(off, 2)) {
			if (thumbPoolHalfwordLooksLikeLoad(fileBytes, baseAddress, off, scanEnd)) suppressedForwardOverlaps += 1;
			off += 2;
			continue;
		}
		const hw1 = readUint16At(fileBytes, off, true);
		if (hw1 === undefined) break;
		if (hw1 >= 59392) {
			if (off + 4 > scanEnd) break;
			if (poolBytes.overlaps(off, 4)) {
				off += 2;
				continue;
			}
			const hw2 = readUint16At(fileBytes, off + 2, true);
			if (hw2 === undefined) break;
			const poolOff = probeThumb32PoolOffset(fileBytes.length, baseAddress, off, hw1, hw2);
			if (poolOff === "out_of_image") {
				outOfImageTargets += 1;
			} else if (poolOff !== null) {
				if (poolOff >= off + 4) poolBytes.markWord(poolOff);
				else if (poolOff < off) sawBackwardCandidate = true;
				candidates.push(off, 4, poolOff);
			}
			off += 4;
			continue;
		}
		const poolOff16 = probeThumb16PoolOffset(fileBytes.length, baseAddress, off, hw1);
		if (poolOff16 === "out_of_image") {
			outOfImageTargets += 1;
		} else if (poolOff16 !== null) {
			if (poolOff16 >= off + 2) poolBytes.markWord(poolOff16);
			candidates.push(off, 2, poolOff16);
		}
		off += 2;
	}
	return {
		candidates,
		outOfImageTargets,
		suppressedForwardOverlaps,
		sawBackwardCandidate
	};
}
function* collectWithBackwardRescans(runPass, fileBytes, baseAddress, scanStart, scanEnd) {
	let pass = yield* runPass(fileBytes, baseAddress, scanStart, scanEnd);
	if (!pass.sawBackwardCandidate) return pass;
	let seeded = deriveConfirmedBackwardPools(pass.candidates, fileBytes.length);
	if (!seeded.hasAnyBit()) return pass;
	for (let round = 0; round < 2; round += 1) {
		pass = yield* runPass(fileBytes, baseAddress, scanStart, scanEnd, seeded);
		const nextSeed = deriveConfirmedBackwardPools(pass.candidates, fileBytes.length);
		nextSeed.copyFrom(seeded);
		if (nextSeed.equals(seeded)) break;
		seeded = nextSeed;
	}
	return pass;
}
function* collectThumbCandidatesSteps(fileBytes, baseAddress, scanStart, scanEnd) {
	return yield* collectWithBackwardRescans(runThumbSinglePassSteps, fileBytes, baseAddress, scanStart, scanEnd);
}
function* runA32SinglePassSteps(fileBytes, baseAddress, scanStart, scanEnd, seededPoolBytes) {
	const candidates = new CompactCandidateBuffer();
	const poolBytes = new PoolByteBitset(fileBytes.length);
	if (seededPoolBytes !== undefined) poolBytes.copyFrom(seededPoolBytes);
	let outOfImageTargets = 0;
	let suppressedForwardOverlaps = 0;
	let sawBackwardCandidate = false;
	let nextYield = scanStart + SCAN_COOPERATIVE_BYTE_STEP;
	for (let off = scanStart; off + 4 <= scanEnd; off += 4) {
		if (off >= nextYield) {
			yield "step";
			nextYield = off + SCAN_COOPERATIVE_BYTE_STEP;
		}
		const poolOff = probeA32LiteralWord(fileBytes, baseAddress, off);
		if (poolBytes.overlaps(off, 4)) {
			if (poolOff !== null && poolOff !== "out_of_image") {
				suppressedForwardOverlaps += 1;
			}
			continue;
		}
		if (poolOff === "out_of_image") {
			outOfImageTargets += 1;
			continue;
		}
		if (poolOff === null) continue;
		if (poolOff >= off + 4) poolBytes.markWord(poolOff);
		else if (poolOff < off) sawBackwardCandidate = true;
		candidates.push(off, 4, poolOff);
	}
	return {
		candidates,
		outOfImageTargets,
		suppressedForwardOverlaps,
		sawBackwardCandidate
	};
}
function* collectA32CandidatesSteps(fileBytes, baseAddress, scanStart, scanEnd) {
	return yield* collectWithBackwardRescans(runA32SinglePassSteps, fileBytes, baseAddress, scanStart, scanEnd);
}
function* markXtensaRunFullSpansSteps(visited, fileBytes, baseAddress, runStart, runStop, scanEnd) {
	let cursor = runStart;
	let nextYield = runStart + SCAN_COOPERATIVE_BYTE_STEP;
	while (cursor < runStop && cursor + 2 <= scanEnd) {
		if (cursor >= nextYield) {
			yield "step";
			nextYield = cursor + SCAN_COOPERATIVE_BYTE_STEP;
		}
		const step = stepXtensaRaw(fileBytes, baseAddress, cursor, scanEnd);
		if (step.invalidEncoding) break;
		visited.markSpan(cursor, step.insnWidth);
		if (step.nextOff === "stop") break;
		cursor = step.nextOff;
	}
}
function* walkPrimaryXtensaSteps(fileBytes, baseAddress, scanStart, scanEnd) {
	const visited = new PoolByteBitset(fileBytes.length);
	const invalidBytes = new PoolByteBitset(fileBytes.length);
	const accepted = new CompactCandidateBuffer();
	let runStartOff = scanStart;
	let runHasL32r = false;
	let off = scanStart;
	let nextYield = scanStart + SCAN_COOPERATIVE_BYTE_STEP;
	while (off + 2 <= scanEnd) {
		if (off >= nextYield) {
			yield "step";
			nextYield = off + SCAN_COOPERATIVE_BYTE_STEP;
		}
		const poolOff = probeXtensaL32rPoolOffset(fileBytes, baseAddress, off, scanEnd);
		if (poolOff !== null && poolOff !== "out_of_image") {
			accepted.push(off, 3, poolOff);
			runHasL32r = true;
		}
		const step = stepXtensaRaw(fileBytes, baseAddress, off, scanEnd);
		if (step.invalidEncoding) {
			invalidBytes.markByte(off);
			if (runHasL32r) {
				yield* markXtensaRunFullSpansSteps(visited, fileBytes, baseAddress, runStartOff, off, scanEnd);
			}
			runHasL32r = false;
			if (step.nextOff === "stop") {
				runStartOff = scanEnd;
				break;
			}
			off = step.nextOff;
			runStartOff = off;
			continue;
		}
		visited.markByte(off);
		if (step.nextOff === "stop") {
			visited.markSpan(off, step.insnWidth);
			yield* markXtensaRunFullSpansSteps(visited, fileBytes, baseAddress, runStartOff, off, scanEnd);
			runStartOff = scanEnd;
			break;
		}
		off = step.nextOff;
	}
	if (runStartOff < off) {
		yield* markXtensaRunFullSpansSteps(visited, fileBytes, baseAddress, runStartOff, off, scanEnd);
	}
	return {
		visited,
		invalidBytes,
		accepted
	};
}
function* discoverXtensaPoolBytesSteps(fileBytes, baseAddress, scanStart, scanEnd) {
	const { visited, invalidBytes, accepted } = yield* walkPrimaryXtensaSteps(fileBytes, baseAddress, scanStart, scanEnd);
	const primaryAllTargets = new PoolByteBitset(fileBytes.length);
	for (let i = 0; i < accepted.length; i += 1) {
		primaryAllTargets.markWord(accepted.poolOffsetAt(i));
	}
	const protectedPrimarySpans = new PoolByteBitset(fileBytes.length);
	const knownPoolBytes = new PoolByteBitset(fileBytes.length);
	for (let i = 0; i < accepted.length; i += 1) {
		const insnOff = accepted.insnOffsetAt(i);
		const insnSize = accepted.insnSizeAt(i);
		const poolOff = accepted.poolOffsetAt(i);
		knownPoolBytes.markWord(poolOff);
		if (!primaryAllTargets.overlaps(insnOff, insnSize)) {
			protectedPrimarySpans.markSpan(insnOff, insnSize);
		}
	}
	const tracePool = new CompactCandidateBuffer();
	const pendingTraces = [];
	const firstRem = (baseAddress >>> 0) + scanStart & 3;
	const firstAligned = firstRem === 0 ? scanStart : scanStart + (4 - firstRem);
	let nextYield = firstAligned + SCAN_COOPERATIVE_BYTE_STEP;
	for (let alignedOff = firstAligned; alignedOff + 2 <= scanEnd; alignedOff += 4) {
		if (alignedOff >= nextYield) {
			yield "step";
			nextYield = alignedOff + SCAN_COOPERATIVE_BYTE_STEP;
		}
		if (visited.hasByte(alignedOff)) continue;
		const candStart = tracePool.length;
		let validTraceCount = 0;
		let cursor = alignedOff;
		let hitInvalid = false;
		while (cursor + 2 <= scanEnd) {
			const step = stepXtensaRaw(fileBytes, baseAddress, cursor, scanEnd);
			if (step.invalidEncoding) {
				hitInvalid = true;
				break;
			}
			if (visited.overlaps(cursor, step.insnWidth)) break;
			visited.markSpan(cursor, step.insnWidth);
			const poolOff = probeXtensaL32rPoolOffset(fileBytes, baseAddress, cursor, scanEnd);
			if (poolOff !== null && poolOff !== "out_of_image") {
				tracePool.push(cursor, 3, poolOff);
				validTraceCount += 1;
			}
			if (step.nextOff === "stop") break;
			cursor = step.nextOff;
		}
		if (hitInvalid || validTraceCount === 0) continue;
		const nearInvalid = invalidBytes.overlaps(Math.max(scanStart, alignedOff - 4), 8);
		pendingTraces.push({
			alignedOff,
			candStart,
			candEnd: candStart + validTraceCount,
			nearInvalid
		});
	}
	for (const trace of pendingTraces) {
		const precedesKnownPool = alignedPrecededByPool(trace.alignedOff, tracePool, trace.candStart, trace.candEnd, knownPoolBytes);
		if (!trace.nearInvalid && !precedesKnownPool) continue;
		for (let i = trace.candStart; i < trace.candEnd; i += 1) {
			const poolOff = tracePool.poolOffsetAt(i);
			if (protectedPrimarySpans.overlaps(poolOff, 4)) continue;
			accepted.push(tracePool.insnOffsetAt(i), tracePool.insnSizeAt(i), poolOff);
			knownPoolBytes.markWord(poolOff);
		}
	}
	return filterSelfConsistentXtensaPools(accepted, fileBytes.length);
}
function* collectXtensaCandidatesSteps(fileBytes, baseAddress, scanStart, scanEnd) {
	const confirmedPoolBytes = yield* discoverXtensaPoolBytesSteps(fileBytes, baseAddress, scanStart, scanEnd);
	const candidates = new CompactCandidateBuffer();
	let outOfImageTargets = 0;
	let suppressedForwardOverlaps = 0;
	let off = scanStart;
	let nextYield = scanStart + SCAN_COOPERATIVE_BYTE_STEP;
	while (off + 2 <= scanEnd) {
		if (off >= nextYield) {
			yield "step";
			nextYield = off + SCAN_COOPERATIVE_BYTE_STEP;
		}
		if (confirmedPoolBytes.hasByte(off)) {
			const poolEnd = Math.min(scanEnd, nextMappedAlign4Offset(baseAddress, off));
			for (let pos = off; pos + 3 <= poolEnd; pos += 1) {
				const fake = probeXtensaL32rPoolOffset(fileBytes, baseAddress, pos, scanEnd);
				if (fake !== null && fake !== "out_of_image") {
					suppressedForwardOverlaps += 1;
					break;
				}
			}
			off = poolEnd > off ? poolEnd : off + 1;
			continue;
		}
		const b0 = fileBytes[off];
		const op0 = b0 & 15;
		const insnWidth = op0 >= 14 ? 1 : op0 >= 8 ? 2 : 3;
		if (insnWidth > 1 && confirmedPoolBytes.overlaps(off, insnWidth)) {
			off += 1;
			continue;
		}
		const poolOff = probeXtensaL32rPoolOffset(fileBytes, baseAddress, off, scanEnd);
		if (poolOff === "out_of_image") {
			outOfImageTargets += 1;
		} else if (poolOff !== null) {
			candidates.push(off, 3, poolOff);
		}
		const step = stepXtensaRaw(fileBytes, baseAddress, off, scanEnd);
		if (step.nextOff === "stop") break;
		off = step.nextOff;
	}
	return {
		candidates,
		outOfImageTargets,
		suppressedForwardOverlaps
	};
}
var CANDIDATE_CHUNK_SHIFT, CANDIDATE_CHUNK_SIZE, CANDIDATE_CHUNK_MASK, CompactCandidateBuffer, SCAN_COOPERATIVE_BYTE_STEP, PoolByteBitset, ARM_REGISTERS, A32_COND_SUFFIX, resolveBytePoolOffset, resolveWordAlignedPoolOffset, probeThumb32PoolOffset, probeThumb16PoolOffset, thumbPoolHalfwordLooksLikeLoad, deriveConfirmedBackwardPools, probeA32LiteralWord, nextMappedAlign4Offset, probeXtensaL32rPoolOffset, stepXtensaRaw, filterSelfConsistentXtensaPools, alignedPrecededByPool, decodeAdmittedPoolLoad;
function init_firmwareLiteralPoolDecoders() {
	return (init_firmwareLiteralPoolDecoders = __esmMin((() => {
		init_binaryContainer();
		init_firmwareMmio$1();
		CANDIDATE_CHUNK_SHIFT = 10;
		CANDIDATE_CHUNK_SIZE = 1 << CANDIDATE_CHUNK_SHIFT;
		CANDIDATE_CHUNK_MASK = CANDIDATE_CHUNK_SIZE - 1;
		CompactCandidateBuffer = class {
			#insnOffsets = [];
			#poolOffsets = [];
			#insnSizes = [];
			#length = 0;
			get length() {
				return this.#length;
			}
			push(insnOffset, insnSize, poolOffset) {
				const chunkIdx = this.#length >>> CANDIDATE_CHUNK_SHIFT;
				const slotIdx = this.#length & CANDIDATE_CHUNK_MASK;
				if (slotIdx === 0) {
					this.#insnOffsets.push(new Uint32Array(CANDIDATE_CHUNK_SIZE));
					this.#poolOffsets.push(new Uint32Array(CANDIDATE_CHUNK_SIZE));
					this.#insnSizes.push(new Uint8Array(CANDIDATE_CHUNK_SIZE));
				}
				this.#insnOffsets[chunkIdx][slotIdx] = insnOffset;
				this.#poolOffsets[chunkIdx][slotIdx] = poolOffset;
				this.#insnSizes[chunkIdx][slotIdx] = insnSize;
				this.#length += 1;
			}
			insnOffsetAt(index) {
				return this.#insnOffsets[index >>> CANDIDATE_CHUNK_SHIFT][index & CANDIDATE_CHUNK_MASK];
			}
			poolOffsetAt(index) {
				return this.#poolOffsets[index >>> CANDIDATE_CHUNK_SHIFT][index & CANDIDATE_CHUNK_MASK];
			}
			insnSizeAt(index) {
				return this.#insnSizes[index >>> CANDIDATE_CHUNK_SHIFT][index & CANDIDATE_CHUNK_MASK];
			}
		};
		SCAN_COOPERATIVE_BYTE_STEP = 65536;
		PoolByteBitset = class {
			#words;
			#byteLength;
			constructor(byteLength) {
				this.#byteLength = byteLength;
				this.#words = new Uint32Array(byteLength + 31 >>> 5);
			}
			markByte(offset) {
				if (offset < 0 || offset >= this.#byteLength) return;
				this.#words[offset >>> 5] |= 1 << (offset & 31);
			}
			markSpan(offset, size) {
				const end = offset + size;
				for (let pos = offset; pos < end; pos += 1) {
					this.markByte(pos);
				}
			}
			markWord(poolOffset) {
				this.markSpan(poolOffset, 4);
			}
			copyFrom(other) {
				const count = Math.min(this.#words.length, other.#words.length);
				for (let i = 0; i < count; i += 1) {
					this.#words[i] |= other.#words[i];
				}
			}
			equals(other) {
				if (this.#words.length !== other.#words.length) return false;
				for (let i = 0; i < this.#words.length; i += 1) {
					if (this.#words[i] !== other.#words[i]) return false;
				}
				return true;
			}
			hasAnyBit() {
				for (let i = 0; i < this.#words.length; i += 1) {
					if (this.#words[i] !== 0) return true;
				}
				return false;
			}
			hasByte(offset) {
				if (offset < 0 || offset >= this.#byteLength) return false;
				return (this.#words[offset >>> 5] & 1 << (offset & 31)) !== 0;
			}
			overlaps(offset, size) {
				const end = offset + size;
				for (let pos = offset; pos < end; pos += 1) {
					if (this.hasByte(pos)) return true;
				}
				return false;
			}
		};
		ARM_REGISTERS = [
			"r0",
			"r1",
			"r2",
			"r3",
			"r4",
			"r5",
			"r6",
			"r7",
			"r8",
			"r9",
			"r10",
			"r11",
			"r12",
			"sp",
			"lr",
			"pc"
		];
		A32_COND_SUFFIX = [
			"eq",
			"ne",
			"cs",
			"cc",
			"mi",
			"pl",
			"vs",
			"vc",
			"hi",
			"ls",
			"ge",
			"lt",
			"gt",
			"le",
			""
		];
		resolveBytePoolOffset = (fileByteLength, baseAddress, poolAddrBig) => {
			const relBig = poolAddrBig - BigInt(baseAddress >>> 0);
			if (relBig < 0n || relBig + 4n > BigInt(fileByteLength)) return null;
			return Number(relBig);
		};
		resolveWordAlignedPoolOffset = (fileByteLength, baseAddress, poolAddrBig) => {
			if ((poolAddrBig & 3n) !== 0n) return null;
			return resolveBytePoolOffset(fileByteLength, baseAddress, poolAddrBig);
		};
		probeThumb32PoolOffset = (fileByteLength, baseAddress, off, hw1, hw2) => {
			if (hw1 !== 63711 && hw1 !== 63583) return null;
			const uAdd = hw1 === 63711;
			const imm12 = hw2 & 4095;
			const insnAddress = baseAddress + off >>> 0;
			const alignedPc = BigInt(insnAddress) + 4n & ~3n;
			const poolAddrBig = uAdd ? alignedPc + BigInt(imm12) : alignedPc - BigInt(imm12);
			const poolOffset = resolveBytePoolOffset(fileByteLength, baseAddress, poolAddrBig);
			return poolOffset === null ? "out_of_image" : poolOffset;
		};
		probeThumb16PoolOffset = (fileByteLength, baseAddress, off, hw1) => {
			if ((hw1 & 63488) !== 18432) return null;
			const immBytes = (hw1 & 255) * 4;
			const insnAddress = baseAddress + off >>> 0;
			const alignedPc = BigInt(insnAddress) + 4n & ~3n;
			const poolAddrBig = alignedPc + BigInt(immBytes);
			const poolOffset = resolveWordAlignedPoolOffset(fileByteLength, baseAddress, poolAddrBig);
			return poolOffset === null ? "out_of_image" : poolOffset;
		};
		thumbPoolHalfwordLooksLikeLoad = (fileBytes, baseAddress, off, scanEnd) => {
			const hw1 = readUint16At(fileBytes, off, true);
			if (hw1 === undefined) return false;
			if (hw1 >= 59392) {
				if (off + 4 > scanEnd) return false;
				const hw2 = readUint16At(fileBytes, off + 2, true);
				if (hw2 === undefined) return false;
				const pool = probeThumb32PoolOffset(fileBytes.length, baseAddress, off, hw1, hw2);
				return pool !== null && pool !== "out_of_image";
			}
			const pool16 = probeThumb16PoolOffset(fileBytes.length, baseAddress, off, hw1);
			return pool16 !== null && pool16 !== "out_of_image";
		};
		deriveConfirmedBackwardPools = (candidates, byteLength) => {
			const allTargets = new PoolByteBitset(byteLength);
			for (let i = 0; i < candidates.length; i += 1) {
				allTargets.markWord(candidates.poolOffsetAt(i));
			}
			const confirmedBackward = new PoolByteBitset(byteLength);
			for (let i = 0; i < candidates.length; i += 1) {
				const insnOff = candidates.insnOffsetAt(i);
				const insnSize = candidates.insnSizeAt(i);
				const poolOff = candidates.poolOffsetAt(i);
				if (poolOff < insnOff && !allTargets.overlaps(insnOff, insnSize)) {
					confirmedBackward.markWord(poolOff);
				}
			}
			return confirmedBackward;
		};
		probeA32LiteralWord = (fileBytes, baseAddress, off) => {
			const word = readUint32At(fileBytes, off, true);
			if (word === undefined) return null;
			const cond = word >>> 28 & 15;
			if (cond === 15 || (word & 0xf7f0000) !== 85917696) return null;
			const uAdd = (word & 8388608) !== 0;
			const imm12 = word & 4095;
			const insnAddress = baseAddress + off >>> 0;
			const poolAddrBig = BigInt(insnAddress) + 8n + (uAdd ? BigInt(imm12) : -BigInt(imm12));
			const poolOffset = resolveBytePoolOffset(fileBytes.length, baseAddress, poolAddrBig);
			return poolOffset === null ? "out_of_image" : poolOffset;
		};
		nextMappedAlign4Offset = (baseAddress, off) => {
			const rem = (baseAddress >>> 0) + off & 3;
			return off + (4 - rem);
		};
		probeXtensaL32rPoolOffset = (fileBytes, baseAddress, off, scanEnd) => {
			const b0 = fileBytes[off];
			if ((b0 & 15) !== 1 || off + 3 > scanEnd) return null;
			const offset16 = fileBytes[off + 1] | fileBytes[off + 2] << 8;
			const signedWords = offset16 - 65536;
			const insnAddress = baseAddress + off >>> 0;
			const alignedPc = BigInt(insnAddress) + 3n & ~3n;
			const poolAddrBig = alignedPc + BigInt(signedWords) * 4n;
			const poolOffset = resolveWordAlignedPoolOffset(fileBytes.length, baseAddress, poolAddrBig);
			if (poolOffset === null || poolOffset + 4 > off) {
				return "out_of_image";
			}
			return poolOffset;
		};
		stepXtensaRaw = (fileBytes, baseAddress, off, scanEnd) => {
			const b0 = fileBytes[off];
			const op0 = b0 & 15;
			if (op0 >= 14) {
				return {
					insnWidth: 1,
					nextOff: nextMappedAlign4Offset(baseAddress, off),
					invalidEncoding: true
				};
			}
			if (op0 >= 8) {
				return {
					insnWidth: 2,
					nextOff: off + 2,
					invalidEncoding: false
				};
			}
			if (off + 3 > scanEnd) {
				return {
					insnWidth: 3,
					nextOff: "stop",
					invalidEncoding: false
				};
			}
			const b1 = fileBytes[off + 1];
			const b2 = fileBytes[off + 2];
			if (b0 === 0 && b1 === 0 && b2 === 0) {
				return {
					insnWidth: 3,
					nextOff: nextMappedAlign4Offset(baseAddress, off),
					invalidEncoding: true
				};
			}
			return {
				insnWidth: 3,
				nextOff: off + 3,
				invalidEncoding: false
			};
		};
		filterSelfConsistentXtensaPools = (candidates, byteLength) => {
			const allTargets = new PoolByteBitset(byteLength);
			for (let i = 0; i < candidates.length; i += 1) {
				allTargets.markWord(candidates.poolOffsetAt(i));
			}
			const confirmed = new PoolByteBitset(byteLength);
			for (let i = 0; i < candidates.length; i += 1) {
				const insnOff = candidates.insnOffsetAt(i);
				const insnSize = candidates.insnSizeAt(i);
				if (!allTargets.overlaps(insnOff, insnSize)) {
					confirmed.markWord(candidates.poolOffsetAt(i));
				}
			}
			return confirmed;
		};
		alignedPrecededByPool = (alignedOff, tracePool, candStart, candEnd, knownPoolBytes) => {
			if (alignedOff < 4) return false;
			const prevWord = alignedOff - 4;
			if (knownPoolBytes.hasByte(prevWord)) return true;
			for (let i = candStart; i < candEnd; i += 1) {
				if (tracePool.poolOffsetAt(i) === prevWord) return true;
			}
			return false;
		};
		decodeAdmittedPoolLoad = (options) => {
			const { isa, fileBytes, baseAddress, insnOffset, insnSize, poolOffset } = options;
			const insnAddress = baseAddress + insnOffset >>> 0;
			const poolAddress = baseAddress + poolOffset >>> 0;
			const loadedValue = readUint32At(fileBytes, poolOffset, true) ?? 0;
			if (isa === "arm-thumb") {
				const hw1 = readUint16At(fileBytes, insnOffset, true) ?? 0;
				if (insnSize === 4) {
					const hw2 = readUint16At(fileBytes, insnOffset + 2, true) ?? 0;
					const uAdd = hw1 === 63711;
					const rt = hw2 >>> 12 & 15;
					const imm12 = hw2 & 4095;
					const reg = ARM_REGISTERS[rt] ?? `r${String(rt)}`;
					const signedDisp = uAdd ? `#0x${imm12.toString(16)}` : `#-0x${imm12.toString(16)}`;
					return {
						insnOffset,
						insnSize,
						insnAddress,
						mnemonic: "ldr.w",
						targetRegister: reg,
						disassembly: `ldr.w ${reg}, [pc, ${signedDisp}]`,
						poolOffset,
						poolAddress,
						loadedValue
					};
				}
				const rt = hw1 >>> 8 & 7;
				const immBytes = (hw1 & 255) * 4;
				const reg = ARM_REGISTERS[rt] ?? `r${String(rt)}`;
				return {
					insnOffset,
					insnSize,
					insnAddress,
					mnemonic: "ldr",
					targetRegister: reg,
					disassembly: `ldr ${reg}, [pc, #0x${immBytes.toString(16)}]`,
					poolOffset,
					poolAddress,
					loadedValue
				};
			}
			if (isa === "arm-a32") {
				const word = readUint32At(fileBytes, insnOffset, true) ?? 0;
				const cond = word >>> 28 & 15;
				const uAdd = (word & 8388608) !== 0;
				const rd = word >>> 12 & 15;
				const imm12 = word & 4095;
				const reg = ARM_REGISTERS[rd] ?? `r${String(rd)}`;
				const condText = A32_COND_SUFFIX[cond] ?? "";
				const signedDisp = uAdd ? `#0x${imm12.toString(16)}` : `#-0x${imm12.toString(16)}`;
				return {
					insnOffset,
					insnSize,
					insnAddress,
					mnemonic: "ldr",
					targetRegister: reg,
					disassembly: `ldr${condText} ${reg}, [pc, ${signedDisp}]`,
					poolOffset,
					poolAddress,
					loadedValue
				};
			}
			const b0 = fileBytes[insnOffset];
			const at = b0 >>> 4 & 15;
			const reg = `a${String(at)}`;
			return {
				insnOffset,
				insnSize,
				insnAddress,
				mnemonic: "l32r",
				targetRegister: reg,
				disassembly: `l32r ${reg}, ${formatHexAddress(poolAddress)}`,
				poolOffset,
				poolAddress,
				loadedValue
			};
		};
	})))();
}

// dist/domain/firmware/firmwareMmioGroups.js
var DISTINCT_ADDRESS_DISPLAY_COUNT, SAMPLE_ADDRESS_DISPLAY_COUNT, BASE_GROUP_JSON_BYTES, PAGE_MASK, mmioGroupIdentity, MmioGroupIndex, mmioGroupNameBytes, groupAccess, groupBytes, maxUnnamedGroupBytes, buildMmioPeripheralGroups;
function init_firmwareMmioGroups() {
	return (init_firmwareMmioGroups = __esmMin((() => {
		init_compareBigInt();
		init_boundedList();
		init_unicodeCodePointOrder();
		init_firmwareMmio$1();
		DISTINCT_ADDRESS_DISPLAY_COUNT = 16;
		SAMPLE_ADDRESS_DISPLAY_COUNT = 6;
		BASE_GROUP_JSON_BYTES = 320;
		PAGE_MASK = ~4095n;
		mmioGroupIdentity = (access) => {
			if (access.peripheralName !== null && access.peripheralBase !== null) {
				return {
					kind: "svd",
					name: access.peripheralName,
					base: access.peripheralBase
				};
			}
			const page = access.address & PAGE_MASK;
			return access.architecturalBlock === null ? {
				kind: "page",
				base: page,
				regionKind: access.regionKind
			} : {
				kind: "block",
				name: access.architecturalBlock,
				base: page
			};
		};
		MmioGroupIndex = class {
			#named = {
				svd: new Map(),
				block: new Map()
			};
			#pages = new Map();
			get(identity) {
				return identity.kind === "page" ? this.#pages.get(identity.regionKind)?.get(identity.base) : this.#named[identity.kind].get(identity.name);
			}
			set(identity, value) {
				if (identity.kind === "page") {
					let pages = this.#pages.get(identity.regionKind);
					if (pages === undefined) {
						pages = new Map();
						this.#pages.set(identity.regionKind, pages);
					}
					pages.set(identity.base, value);
				} else this.#named[identity.kind].set(identity.name, value);
			}
			values() {
				return [
					...this.#named.svd.values(),
					...this.#named.block.values(),
					...[...this.#pages.values()].flatMap((pages) => [...pages.values()])
				];
			}
		};
		mmioGroupNameBytes = (identity) => identity.kind === "page" ? 0 : Buffer.byteLength(identity.name, "utf8");
		groupAccess = (access) => mmioGroupIdentity({
			address: BigInt(access.address),
			peripheralName: access.peripheral_name,
			peripheralBase: access.peripheral_base === null ? null : BigInt(access.peripheral_base),
			architecturalBlock: access.architectural_block,
			regionKind: access.region_kind
		});
		groupBytes = (nameBytes, shownAddresses, samples, registerNames) => {
			let bytes = BASE_GROUP_JSON_BYTES + nameBytes * 2 + (shownAddresses + samples) * 22;
			for (const name of registerNames) {
				bytes += Buffer.byteLength(name, "utf8") + 3;
			}
			return bytes;
		};
		maxUnnamedGroupBytes = (nameBytes) => groupBytes(nameBytes, DISTINCT_ADDRESS_DISPLAY_COUNT, SAMPLE_ADDRESS_DISPLAY_COUNT, []);
		buildMmioPeripheralGroups = (accesses, charge) => {
			const index = new MmioGroupIndex();
			for (const access of accesses) {
				if (!isMmioRegionKind(access.region_kind)) continue;
				const identity = groupAccess(access);
				let group = index.get(identity);
				if (group === undefined) {
					group = {
						nameBytes: mmioGroupNameBytes(identity),
						baseAddress: identity.base,
						first: access,
						accessCount: 0,
						loadCount: 0,
						storeCount: 0,
						materializationCount: 0,
						addresses: new Set(),
						registerNames: new Set(),
						samples: []
					};
					index.set(identity, group);
				} else if (identity.base < group.baseAddress) {
					group.baseAddress = identity.base;
				}
				group.accessCount += 1;
				if (access.access_kind === "load") group.loadCount += 1;
				else if (access.access_kind === "store") group.storeCount += 1;
				else group.materializationCount += 1;
				group.addresses.add(BigInt(access.address));
				if (access.register_name !== null) {
					group.registerNames.add(access.register_name);
				}
				if (group.samples.length < SAMPLE_ADDRESS_DISPLAY_COUNT) {
					group.samples.push(access.instruction_address);
				}
			}
			const groups = [];
			for (const group of index.values()) {
				const distinct = [...group.addresses].sort(compareBigInt);
				const shown = boundedList(distinct, DISTINCT_ADDRESS_DISPLAY_COUNT).items.map(formatHexAddress);
				const registerNames = [...group.registerNames].sort(compareUnicodeCodePoints);
				charge(groupBytes(group.nameBytes, shown.length, group.samples.length, registerNames));
				groups.push({
					base_address: formatHexAddress(group.baseAddress),
					region_kind: group.first.region_kind,
					basis: mmioAttributionBasis(group.first.region_kind, group.first.region_kind === "svd_peripheral" || group.first.peripheral_name !== null),
					peripheral_name: group.first.peripheral_name,
					architectural_block: group.first.architectural_block,
					access_count: group.accessCount,
					load_count: group.loadCount,
					store_count: group.storeCount,
					materialization_count: group.materializationCount,
					distinct_address_count: distinct.length,
					distinct_addresses: shown,
					register_names: registerNames,
					sample_instruction_addresses: group.samples
				});
			}
			groups.sort((a, b) => b.access_count - a.access_count || compareBigInt(BigInt(a.base_address), BigInt(b.base_address)) || compareUnicodeCodePoints(a.peripheral_name ?? a.architectural_block ?? a.region_kind, b.peripheral_name ?? b.architectural_block ?? b.region_kind));
			return groups;
		};
	})))();
}

// dist/domain/firmware/firmwareLiteralPoolScanner.js
function* filterPoolSlotOverlapsSteps(candidates, fileByteLength) {
	const allTargets = new PoolByteBitset(fileByteLength);
	for (let i = 0; i < candidates.length; i += 1) {
		if (i > 0 && i % CANDIDATE_COOPERATIVE_STEP === 0) yield "step";
		allTargets.markWord(candidates.poolOffsetAt(i));
	}
	const confirmedPoolBytes = new PoolByteBitset(fileByteLength);
	for (let i = 0; i < candidates.length; i += 1) {
		if (i > 0 && i % CANDIDATE_COOPERATIVE_STEP === 0) yield "step";
		const insnOff = candidates.insnOffsetAt(i);
		const insnSize = candidates.insnSizeAt(i);
		if (!allTargets.overlaps(insnOff, insnSize)) {
			confirmedPoolBytes.markWord(candidates.poolOffsetAt(i));
		}
	}
	let retainedCount = 0;
	for (let i = 0; i < candidates.length; i += 1) {
		if (i > 0 && i % CANDIDATE_COOPERATIVE_STEP === 0) yield "step";
		if (!confirmedPoolBytes.overlaps(candidates.insnOffsetAt(i), candidates.insnSizeAt(i))) {
			retainedCount += 1;
		}
	}
	return {
		confirmedPoolBytes,
		retainedCount,
		suppressedCount: candidates.length - retainedCount
	};
}
function* runIsaCandidateScanSteps(isa, fileBytes, baseAddress, range) {
	if (isa === "arm-thumb") {
		return yield* collectThumbCandidatesSteps(fileBytes, baseAddress, range.start, range.end);
	}
	if (isa === "arm-a32") {
		return yield* collectA32CandidatesSteps(fileBytes, baseAddress, range.start, range.end);
	}
	return yield* collectXtensaCandidatesSteps(fileBytes, baseAddress, range.start, range.end);
}
/**
* Measure the UTF-8 bytes of the access rows and anomalies a collection pass
* would emit, plus an upper bound for each peripheral group they form. Name
* byte lengths are computed once per name, not once per access.
*/
function* measureRepresentationBytesSteps(context) {
	const classify = createConstantClassifier({
		isa: context.isa,
		baseAddress: context.baseAddress,
		fileBytes: context.fileBytes.length,
		svdProfile: context.svdProfile
	});
	const nameBytes = new Map();
	const utf8Length = (text) => {
		if (text === null) return 0;
		let bytes = nameBytes.get(text);
		if (bytes === undefined) {
			bytes = Buffer.byteLength(text, "utf8");
			nameBytes.set(text, bytes);
		}
		return bytes;
	};
	const groups = new MmioGroupIndex();
	const ambiguous = new Set();
	let totalBytes = BASE_REPORT_JSON_BYTES;
	let bytesSinceYield = 0;
	for (let i = 0; i < context.candidates.length; i += 1) {
		if (i > 0 && i % CANDIDATE_COOPERATIVE_STEP === 0 || bytesSinceYield >= REPRESENTATION_YIELD_BYTES) {
			bytesSinceYield = 0;
			yield "step";
		}
		const insnOffset = context.candidates.insnOffsetAt(i);
		const insnSize = context.candidates.insnSizeAt(i);
		if (context.confirmedPoolBytes.overlaps(insnOffset, insnSize)) continue;
		const poolOffset = context.candidates.poolOffsetAt(i);
		const loadedValue = readUint32At(context.fileBytes, poolOffset, true) ?? 0;
		const classified = classify(loadedValue);
		const isMmio = isMmioRegionKind(classified.regionKind);
		if (context.mmioOnly && !isMmio) continue;
		let rowBytes = BASE_ACCESS_JSON_BYTES + utf8Length(classified.svdPeripheral) + utf8Length(classified.architecturalBlock);
		if (classified.svdAmbiguous && !ambiguous.has(loadedValue)) {
			ambiguous.add(loadedValue);
			rowBytes += Buffer.byteLength(ambiguousSvdAnomaly$1(loadedValue)) + 8;
		}
		if (isMmio) {
			const identity = classificationGroup(loadedValue, classified);
			if (groups.get(identity) === undefined) {
				groups.set(identity, true);
				rowBytes += maxUnnamedGroupBytes(identity.kind === "page" ? 0 : utf8Length(identity.name));
			}
		}
		totalBytes += rowBytes;
		bytesSinceYield += rowBytes;
	}
	return totalBytes;
}
function* collectAccessesSteps(context) {
	const classify = createConstantClassifier({
		isa: context.isa,
		baseAddress: context.baseAddress,
		fileBytes: context.fileBytes.length,
		svdProfile: context.svdProfile
	});
	const accesses = [];
	const anomalies = [];
	const ambiguous = new Set();
	const distinctSlots = new Set();
	let mmioCount = 0;
	let svdMatchedCount = 0;
	let bytesSinceYield = 0;
	for (let i = 0; i < context.candidates.length; i += 1) {
		if (i > 0 && i % CANDIDATE_COOPERATIVE_STEP === 0 || bytesSinceYield >= REPRESENTATION_YIELD_BYTES) {
			bytesSinceYield = 0;
			yield "step";
		}
		const insnOffset = context.candidates.insnOffsetAt(i);
		const insnSize = context.candidates.insnSizeAt(i);
		if (context.confirmedPoolBytes.overlaps(insnOffset, insnSize)) continue;
		const cand = decodeAdmittedPoolLoad({
			isa: context.isa,
			fileBytes: context.fileBytes,
			baseAddress: context.baseAddress,
			insnOffset,
			insnSize,
			poolOffset: context.candidates.poolOffsetAt(i)
		});
		distinctSlots.add(cand.poolOffset);
		const classified = classify(cand.loadedValue);
		const isMmio = isMmioRegionKind(classified.regionKind);
		if (isMmio) mmioCount += 1;
		if (context.mmioOnly && !isMmio) continue;
		if (classified.svdAmbiguous && !ambiguous.has(cand.loadedValue)) {
			ambiguous.add(cand.loadedValue);
			anomalies.push(ambiguousSvdAnomaly$1(cand.loadedValue));
		}
		bytesSinceYield += BASE_ACCESS_JSON_BYTES + (classified.svdPeripheral?.length ?? 0) + (classified.architecturalBlock?.length ?? 0);
		if (classified.svdPeripheral !== null) svdMatchedCount += 1;
		accesses.push({
			instruction_offset: cand.insnOffset,
			instruction_address: formatHexAddress(cand.insnAddress),
			mnemonic: cand.mnemonic,
			address_register: cand.targetRegister,
			access_kind: "address_materialization",
			access_width_bytes: null,
			address: formatHexAddress(cand.loadedValue),
			physical_address: null,
			region_kind: classified.regionKind,
			architectural_block: classified.architecturalBlock,
			peripheral_name: classified.svdPeripheral,
			peripheral_base: classified.svdPeripheral === null || classified.mmioBaseAddress === null ? null : formatHexAddress(classified.mmioBaseAddress),
			register_offset: classified.svdRegisterOffset,
			register_name: null,
			source: {
				disassembly: cand.disassembly,
				pool_offset: cand.poolOffset,
				pool_address: formatHexAddress(cand.poolAddress)
			}
		});
	}
	return {
		accesses,
		anomalies,
		distinctSlotCount: distinctSlots.size,
		mmioCount,
		svdMatchedCount
	};
}
/** Cooperative generator disassembling PC-relative literal-pool loads and classifying MMIO constants. */
function* scanFirmwareLiteralPoolsSteps(options) {
	const checked = validateLiteralPoolAddressAlignment({
		architecture: options.architecture,
		baseAddressHex: options.baseAddressHex,
		scanOffset: options.scanOffset,
		fileLength: options.fileBytes.length
	});
	if (checked.issues.length > 0 || checked.baseAddress === null) {
		return err({
			kind: "input",
			issues: checked.issues
		});
	}
	const baseAddress = checked.baseAddress;
	const svdProfile = options.svdProfile ?? EMPTY_SVD_PERIPHERAL_PROFILE;
	const availableFromOffset = Math.max(0, options.fileBytes.length - options.scanOffset);
	const scanStart = Math.min(options.scanOffset, options.fileBytes.length);
	const scanEnd = Math.min(options.fileBytes.length, scanStart + options.maxScanBytes);
	const scannedBytes = scanEnd - scanStart;
	const rawScan = yield* runIsaCandidateScanSteps(options.architecture, options.fileBytes, baseAddress, {
		start: scanStart,
		end: scanEnd
	});
	const { confirmedPoolBytes, retainedCount, suppressedCount } = yield* filterPoolSlotOverlapsSteps(rawScan.candidates, options.fileBytes.length);
	const context = {
		candidates: rawScan.candidates,
		confirmedPoolBytes,
		fileBytes: options.fileBytes,
		isa: options.architecture,
		baseAddress,
		svdProfile,
		mmioOnly: options.mmioOnly
	};
	const maxRepresentationBytes = options.maxRepresentationBytes ?? 16777216;
	const requiredRepresentationBytes = yield* measureRepresentationBytesSteps(context);
	if (requiredRepresentationBytes > maxRepresentationBytes) {
		return err(representationLimit$1(requiredRepresentationBytes, maxRepresentationBytes));
	}
	const collected = yield* collectAccessesSteps(context);
	const peripheralGroups = buildMmioPeripheralGroups(collected.accesses, () => undefined);
	const scanTruncated = scannedBytes < availableFromOffset;
	const totalSuppressed = suppressedCount + rawScan.suppressedForwardOverlaps;
	return ok({
		artifact: options.artifact,
		architecture: options.architecture,
		base_address: formatHexAddress(baseAddress),
		mmio_only: options.mmioOnly,
		scan_range: {
			start: scanStart,
			end: scanEnd
		},
		coverage: {
			status: knownCoverage(!scanTruncated, "scan_range truncated by max_scan_bytes"),
			available_from_offset_bytes: availableFromOffset
		},
		decoder: {
			kind: "literal_pool",
			resolved_pool_loads: retainedCount,
			distinct_pool_slots: collected.distinctSlotCount,
			out_of_image_pool_targets: rawScan.outOfImageTargets,
			suppressed_pool_slot_overlaps: totalSuppressed
		},
		counts: {
			candidate_accesses: retainedCount,
			mmio_accesses: collected.mmioCount,
			loads: 0,
			stores: 0,
			address_materializations: collected.accesses.length
		},
		svd_profile: {
			supplied: options.svdSupplied,
			peripheral_count: svdProfile.peripheralCount,
			matched_access_count: collected.svdMatchedCount,
			exact_register_match_count: 0
		},
		accesses: collected.accesses,
		peripheral_groups: peripheralGroups,
		anomalies: collected.anomalies,
		limitations: buildScanLimitations({
			architecture: options.architecture,
			scanTruncated,
			scannedBytes,
			availableFromOffset,
			scanOffset: options.scanOffset,
			maxScanBytes: options.maxScanBytes,
			svdSupplied: options.svdSupplied
		})
	});
}
var CANDIDATE_COOPERATIVE_STEP, BASE_ACCESS_JSON_BYTES, BASE_REPORT_JSON_BYTES, REPRESENTATION_YIELD_BYTES, validateLiteralPoolAddressAlignment, representationLimit$1, ambiguousSvdAnomaly$1, classificationGroup, buildScanLimitations, scanFirmwareLiteralPools;
function init_firmwareLiteralPoolScanner() {
	return (init_firmwareLiteralPoolScanner = __esmMin((() => {
		init_binaryContainer();
		init_coverageAccumulator();
		init_parseFailure();
		init_result();
		init_firmwareLiteralPoolDecoders();
		init_firmwareLiteralPoolRegions();
		init_firmwareMmio$1();
		init_firmwareMmioGroups();
		CANDIDATE_COOPERATIVE_STEP = 16384;
		BASE_ACCESS_JSON_BYTES = 420;
		BASE_REPORT_JSON_BYTES = 1024;
		REPRESENTATION_YIELD_BYTES = 262144;
		validateLiteralPoolAddressAlignment = (params) => {
			const issues = [];
			const parsed = Number.parseInt(params.baseAddressHex.slice(2), 16);
			if (!Number.isSafeInteger(parsed) || parsed < 0 || parsed > 0xffffffff) {
				issues.push({
					path: ["base_address"],
					reason: "out_of_range",
					message: `base_address ${params.baseAddressHex} is outside the 32-bit unsigned address space.`
				});
				return {
					baseAddress: null,
					issues
				};
			}
			if (params.architecture === "arm-thumb") {
				if ((parsed & 1) !== 0) {
					issues.push({
						path: ["base_address"],
						reason: "invalid_value",
						message: "arm-thumb requires a 2-byte aligned base_address."
					});
				}
				if ((params.scanOffset & 1) !== 0) {
					issues.push({
						path: ["scan_offset"],
						reason: "invalid_value",
						message: "arm-thumb requires a 2-byte aligned scan_offset."
					});
				}
			} else if (params.architecture === "arm-a32") {
				if ((parsed & 3) !== 0) {
					issues.push({
						path: ["base_address"],
						reason: "invalid_value",
						message: "arm-a32 requires a 4-byte aligned base_address."
					});
				}
				if ((params.scanOffset & 3) !== 0) {
					issues.push({
						path: ["scan_offset"],
						reason: "invalid_value",
						message: "arm-a32 requires a 4-byte aligned scan_offset."
					});
				}
			}
			if (params.fileLength !== undefined) {
				if (BigInt(parsed) + BigInt(params.fileLength) > 4294967296n) {
					issues.push({
						path: ["base_address"],
						reason: "out_of_range",
						message: `Image of ${String(params.fileLength)} bytes at ${params.baseAddressHex} wraps past the 32-bit address space.`
					});
				}
				if (params.scanOffset > params.fileLength) {
					issues.push({
						path: ["scan_offset"],
						reason: "out_of_range",
						message: `scan_offset ${String(params.scanOffset)} exceeds the ${String(params.fileLength)}-byte firmware size.`
					});
				}
			}
			return {
				baseAddress: parsed,
				issues
			};
		};
		representationLimit$1 = (required, maximum) => decodeLimit("firmware-mmio", `Resolved literal-pool accesses, their attributions, and peripheral groups expand to ${String(required)} UTF-8 representation bytes, exceeding max_representation_bytes (${String(maximum)}).`, {
			name: "max_representation_bytes",
			maximum,
			required
		});
		ambiguousSvdAnomaly$1 = (address) => `Loaded constant ${formatHexAddress(address)} lies in more than one equal-width CMSIS-SVD peripheral; peripheral_name remains null.`;
		classificationGroup = (value, classified) => mmioGroupIdentity({
			address: BigInt(value >>> 0),
			peripheralName: classified.svdPeripheral,
			peripheralBase: classified.svdPeripheral === null || classified.mmioBaseAddress === null ? null : BigInt(classified.mmioBaseAddress),
			architecturalBlock: classified.architecturalBlock,
			regionKind: classified.regionKind
		});
		buildScanLimitations = (params) => {
			const limitations = ["Linear instruction scanning without control-flow recovery may encounter inline non-pool data tables (such as switch jump tables or embedded strings); referenced 32-bit pool slots are suppressed from instruction decoding.", "Each literal-pool load is an address_materialization: the later access through address_register is not traced."];
			if (params.scanTruncated) {
				limitations.push(`Scanned ${String(params.scannedBytes)} of ${String(params.availableFromOffset)} available bytes from scan_offset ${String(params.scanOffset)} (bounded by max_scan_bytes = ${String(params.maxScanBytes)}).`);
			}
			if (!params.svdSupplied) {
				limitations.push(params.architecture === "arm-a32" ? "No svd_xml profile was supplied; arm-a32 targets have SoC-defined memory maps without fixed Cortex-M PPB/peripheral addresses, so constants outside mapped_image remain unclassified." : "No svd_xml profile was supplied; peripheral MMIO regions outside architectural Cortex-M PPB/SCS blocks are grouped by 4 KiB page under address_map_convention.");
			}
			return limitations;
		};
		scanFirmwareLiteralPools = (options) => {
			const steps = scanFirmwareLiteralPoolsSteps(options);
			let next = steps.next();
			while (!next.done) next = steps.next();
			return next.value;
		};
	})))();
}

// dist/application/binaryDiagnostics/FirmwareMmioService.js
var OPERATION$1, validMmioReport, buildEvidenceObservation, FirmwareMmioService;
function init_FirmwareMmioService() {
	return (init_FirmwareMmioService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_artifactRange();
		init_firmwareSvdEvidence();
		init_analysisErrorCore();
		init_evidence();
		init_immutableJson();
		init_firmwareMmio$1();
		init_firmwareLiteralPoolScanner();
		init_result();
		init_AnalysisInput();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_firmware_mmio";
		validMmioReport = (report, input) => report.artifact.bytes <= input.max_file_bytes && report.architecture === input.architecture && report.mmio_only === input.mmio_only && report.scan_range.start === input.scan_offset && report.scan_range.end - report.scan_range.start <= input.max_scan_bytes && report.scan_range.end <= report.artifact.bytes && report.decoder.kind === (isLiteralPoolArchitecture(input.architecture) ? "literal_pool" : "split_immediate") && mmioAccessCountsMatch(report);
		buildEvidenceObservation = (value, selected) => {
			const { parameters, limitations } = firmwareSvdEvidenceFields(selected, value.limitations);
			return {
				operation: OPERATION$1,
				parameters,
				result: value,
				confidence: "derived",
				limitations,
				locations: [{
					kind: "artifact-path",
					path: value.artifact.path
				}, fileOffsetRangeLocation(value.scan_range.start, value.scan_range.end)]
			};
		};
		FirmwareMmioService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				const selectCallerParameters = callerAnalysisParameters(rawInput);
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectFirmwareMmioInputSchema,
					outputSchema: firmwareMmioReportSchema,
					provider: this.provider,
					retainCompletedReport: true,
					invalidOutputMessage: "Firmware MMIO provider returned malformed output or mismatched artifact identity.",
					checkInput: (input) => {
						if (!isLiteralPoolArchitecture(input.architecture)) {
							return ok(undefined);
						}
						const staticCheck = validateLiteralPoolAddressAlignment({
							architecture: input.architecture,
							baseAddressHex: input.base_address,
							scanOffset: input.scan_offset
						});
						return staticCheck.issues.length > 0 ? err(new AnalysisInputError(OPERATION$1, undefined, staticCheck.issues)) : ok(undefined);
					},
					validateReport: reportAtPath(validMmioReport),
					buildEvidence: {
						partialObservation: (report) => report,
						steps: function* (value, identity, parameters) {
							const snapshot = yield* freezeOwnedJsonSnapshotSteps(value);
							return yield* createImmutableEvidenceSteps({
								path: snapshot.artifact.path,
								format: "file",
								sha256: snapshot.artifact.sha256
							}, identity, buildEvidenceObservation(snapshot, selectCallerParameters(parameters)));
						}
					}
				}, rawInput, options);
			}
		};
	})))();
}

// dist/firmware/mmio/mmioInspection.js
var OPERATION;
function init_mmioInspection() {
	return (init_mmioInspection = __esmMin((() => {
		OPERATION = "inspect_firmware_mmio";
	})))();
}

// dist/firmware/mmio/literalPoolInspection.js
var drainCooperativeSteps, inspectLiteralPools;
function init_literalPoolInspection() {
	return (init_literalPoolInspection = __esmMin((() => {
		init_analysisErrorCore();
		init_firmwareLiteralPoolRegions();
		init_firmwareLiteralPoolScanner();
		init_result();
		init_resources();
		init_mmioInspection();
		drainCooperativeSteps = async (steps, signal) => {
			let completed = false;
			try {
				assertArtifactReadActive(signal);
				let step = steps.next();
				while (!step.done) {
					assertArtifactReadActive(signal);
					await setImmediate(undefined, signal === undefined ? {} : { signal });
					assertArtifactReadActive(signal);
					step = steps.next();
				}
				completed = true;
				return step.value;
			} catch (cause) {
				assertArtifactReadActive(signal);
				throw cause;
			} finally {
				if (!completed) steps.return(undefined);
			}
		};
		inspectLiteralPools = async (input, options, resources, progress) => {
			assertArtifactReadActive(options?.signal);
			const svdResult = input.svd_xml === undefined ? ok(EMPTY_SVD_PERIPHERAL_PROFILE) : await drainCooperativeSteps(parseSvdPeripheralSpansSteps(input.svd_xml, input.max_svd_xml_nodes), options?.signal);
			if (!svdResult.ok) {
				if (svdResult.error.kind === "limit") throw svdResult.error;
				throw new AnalysisInputError(OPERATION, { cause: svdResult.error }, [{
					path: ["svd_xml"],
					reason: "invalid_format",
					message: svdResult.error.message
				}]);
			}
			const snapshot = await readStableArtifact(input.path, input.max_file_bytes, options?.signal, undefined, resources);
			progress.observed = snapshot;
			assertArtifactReadActive(options?.signal);
			const parsed = await drainCooperativeSteps(scanFirmwareLiteralPoolsSteps({
				artifact: {
					path: input.path,
					sha256: snapshot.sha256,
					bytes: snapshot.bytes.length
				},
				fileBytes: snapshot.bytes,
				architecture: input.architecture,
				baseAddressHex: input.base_address,
				scanOffset: input.scan_offset,
				maxScanBytes: input.max_scan_bytes,
				mmioOnly: input.mmio_only,
				maxRepresentationBytes: input.max_representation_bytes,
				svdSupplied: input.svd_xml !== undefined,
				svdProfile: svdResult.value
			}), options?.signal);
			if (!parsed.ok) {
				if ("kind" in parsed.error && parsed.error.kind === "input") {
					throw new AnalysisInputError(OPERATION, undefined, parsed.error.issues);
				}
				throw parsed.error;
			}
			const report = parsed.value;
			progress.completed = report;
			assertArtifactReadActive(options?.signal);
			return report;
		};
	})))();
}

// dist/domain/firmware/firmwareMmioSynthesisDecoders.js
var MASK_32, MASK_64, MAX_CHAIN_STEPS, signExtend, wrapArch, createTrackedState, advanceTrackedState, ageStates, RISCV_ABI_NAMES, riscvReg, decodeRiscvStream, MIPS_REG_NAMES, mipsReg, decodeMips32Stream, ppcReg, decodePpc32Stream, arm64XReg, decodeArm64Stream, disassembleSplitImmediateStream;
function init_firmwareMmioSynthesisDecoders() {
	return (init_firmwareMmioSynthesisDecoders = __esmMin((() => {
		init_binaryContainer();
		init_firmwareMmio$1();
		MASK_32 = 4294967295n;
		MASK_64 = 18446744073709551615n;
		MAX_CHAIN_STEPS = 4;
		signExtend = (value, bits) => {
			const shift = BigInt(bits - 1);
			const signBit = 1n << shift;
			return (value ^ signBit) - signBit;
		};
		wrapArch = (value, is64) => is64 ? value & MASK_64 : value & MASK_32;
		createTrackedState = (baseValue, highFileOffset, highAddress, mnemonic, opLabel) => ({
			baseValue,
			highFileOffset,
			highAddress,
			rootMnemonic: mnemonic,
			highMnemonic: mnemonic,
			rootOpLabel: opLabel,
			highOpLabel: opLabel,
			chainSteps: 0,
			age: 0
		});
		advanceTrackedState = (tracked, newBaseValue, stepMnemonic, stepOpLabel) => {
			const nextSteps = tracked.chainSteps + 1;
			const highMnemonic = nextSteps <= MAX_CHAIN_STEPS ? `${tracked.highMnemonic}; ${stepMnemonic}` : `${tracked.rootMnemonic}; ...; ${stepMnemonic} (${String(nextSteps)} steps)`;
			const highOpLabel = nextSteps <= MAX_CHAIN_STEPS ? `${tracked.highOpLabel}+${stepOpLabel}` : `${tracked.rootOpLabel}+...+${stepOpLabel}`;
			return {
				baseValue: newBaseValue,
				highFileOffset: tracked.highFileOffset,
				highAddress: tracked.highAddress,
				rootMnemonic: tracked.rootMnemonic,
				highMnemonic,
				rootOpLabel: tracked.rootOpLabel,
				highOpLabel,
				chainSteps: nextSteps,
				age: tracked.age
			};
		};
		ageStates = (states, maxWindow) => {
			for (const [reg, st] of states) {
				if (st.age + 1 > maxWindow) states.delete(reg);
				else states.set(reg, {
					...st,
					age: st.age + 1
				});
			}
		};
		RISCV_ABI_NAMES = [
			"zero",
			"ra",
			"sp",
			"gp",
			"tp",
			"t0",
			"t1",
			"t2",
			"s0",
			"s1",
			"a0",
			"a1",
			"a2",
			"a3",
			"a4",
			"a5",
			"a6",
			"a7",
			"s2",
			"s3",
			"s4",
			"s5",
			"s6",
			"s7",
			"s8",
			"s9",
			"s10",
			"s11",
			"t3",
			"t4",
			"t5",
			"t6"
		];
		riscvReg = (r) => RISCV_ABI_NAMES[r] ?? `x${String(r)}`;
		decodeRiscvStream = (options) => {
			const { bytes, scanOffset, scanStartAddress, is64, maxWindow, emit } = options;
			const maxAddr = is64 ? MASK_64 : MASK_32;
			const states = new Map();
			let decodedInstructions = 0;
			let pos = 0;
			let stoppedByAddressEnd = false;
			while (pos + 2 <= bytes.length) {
				const pc = scanStartAddress + BigInt(pos);
				if (pc > maxAddr - 1n) {
					stoppedByAddressEnd = true;
					break;
				}
				const half = readUint16At(bytes, pos, true);
				const is32Bit = (half & 3) === 3;
				if (is32Bit) {
					if (pos + 4 > bytes.length) break;
					if (pc > maxAddr - 3n) {
						stoppedByAddressEnd = true;
						break;
					}
					const word = readUint32At(bytes, pos, true);
					decodedInstructions += 1;
					ageStates(states, maxWindow);
					const opcode = word & 127;
					const rd = word >>> 7 & 31;
					const funct3 = word >>> 12 & 7;
					const rs1 = word >>> 15 & 31;
					if (opcode === 55 || opcode === 23) {
						const imm20 = word >>> 12 & 0xfffff;
						const shifted = signExtend(BigInt(imm20) << 12n, 32);
						const opName = opcode === 55 ? "lui" : "auipc";
						if (rd !== 0) {
							const baseVal = opcode === 55 ? wrapArch(shifted, is64) : wrapArch(pc + shifted, is64);
							states.set(rd, createTrackedState(baseVal, scanOffset + pos, pc, `${opName} ${riscvReg(rd)}, 0x${imm20.toString(16)}`, opName));
						}
					} else if (opcode === 19 && funct3 === 0) {
						const simm12 = signExtend(BigInt(word >>> 20 & 4095), 12);
						const tracked = states.get(rs1);
						if (tracked !== undefined && rd !== 0) {
							if (simm12 === 0n) {
								states.set(rd, tracked);
							} else {
								const addr = wrapArch(tracked.baseValue + simm12, is64);
								const lowMnemonic = `addi ${riscvReg(rd)}, ${riscvReg(rs1)}, ${String(simm12)}`;
								emit({
									highFileOffset: tracked.highFileOffset,
									highAddress: tracked.highAddress,
									highMnemonic: tracked.highMnemonic,
									lowFileOffset: scanOffset + pos,
									lowAddress: pc,
									lowMnemonic,
									baseRegister: riscvReg(rs1),
									pattern: `${tracked.highOpLabel}+addi`,
									accessKind: "address_materialization",
									accessWidthBytes: null,
									synthesizedAddress: addr
								});
								states.set(rd, advanceTrackedState(tracked, addr, lowMnemonic, "addi"));
							}
						} else if (rd !== 0) {
							states.delete(rd);
						}
					} else if (opcode === 3 || opcode === 35) {
						const isLoad = opcode === 3;
						const names = isLoad ? {
							0: ["lb", 1],
							1: ["lh", 2],
							2: ["lw", 4],
							3: ["ld", 8],
							4: ["lbu", 1],
							5: ["lhu", 2],
							6: ["lwu", 4]
						} : {
							0: ["sb", 1],
							1: ["sh", 2],
							2: ["sw", 4],
							3: ["sd", 8]
						};
						const spec = names[funct3];
						const register = isLoad ? rd : word >>> 20 & 31;
						const immediate = isLoad ? word >>> 20 & 4095 : (word >>> 25 & 127) << 5 | word >>> 7 & 31;
						const simm12 = signExtend(BigInt(immediate), 12);
						const tracked = states.get(rs1);
						if (spec !== undefined && (spec[1] < 8 || is64) && tracked !== undefined) {
							const addr = wrapArch(tracked.baseValue + simm12, is64);
							emit({
								highFileOffset: tracked.highFileOffset,
								highAddress: tracked.highAddress,
								highMnemonic: tracked.highMnemonic,
								lowFileOffset: scanOffset + pos,
								lowAddress: pc,
								lowMnemonic: `${spec[0]} ${riscvReg(register)}, ${String(simm12)}(${riscvReg(rs1)})`,
								baseRegister: riscvReg(rs1),
								pattern: `${tracked.highOpLabel}+${spec[0]}`,
								accessKind: isLoad ? "load" : "store",
								accessWidthBytes: spec[1],
								synthesizedAddress: addr
							});
						}
						if (isLoad && rd !== 0) states.delete(rd);
					} else if (opcode === 99 || opcode === 103 || opcode === 111 || opcode === 115 && funct3 === 0) {
						states.clear();
					} else if (opcode === 7 || opcode === 39 || opcode === 15) {} else if (rd !== 0) {
						states.delete(rd);
					}
					pos += 4;
					continue;
				}
				decodedInstructions += 1;
				ageStates(states, maxWindow);
				if (half === 0 || half === 65535) {
					states.clear();
					pos += 2;
					continue;
				}
				const quad = half & 3;
				const funct3 = half >>> 13 & 7;
				if (quad === 0) {
					const rs1Prime = 8 + (half >>> 7 & 7);
					const rdPrime = 8 + (half >>> 2 & 7);
					if (funct3 === 0) {
						states.delete(rdPrime);
					} else if (funct3 === 2 || funct3 === 6 || is64 && (funct3 === 3 || funct3 === 7)) {
						const isDoubleword = (funct3 & 1) !== 0;
						const uimm = isDoubleword ? (half >>> 5 & 3) << 6 | (half >>> 10 & 7) << 3 : (half >>> 5 & 1) << 6 | (half >>> 10 & 7) << 3 | (half >>> 6 & 1) << 2;
						const tracked = states.get(rs1Prime);
						const isLoad = funct3 < 4;
						if (tracked !== undefined) {
							const addr = wrapArch(tracked.baseValue + BigInt(uimm), is64);
							const mnem = isDoubleword ? isLoad ? "c.ld" : "c.sd" : isLoad ? "c.lw" : "c.sw";
							emit({
								highFileOffset: tracked.highFileOffset,
								highAddress: tracked.highAddress,
								highMnemonic: tracked.highMnemonic,
								lowFileOffset: scanOffset + pos,
								lowAddress: pc,
								lowMnemonic: `${mnem} ${riscvReg(rdPrime)}, ${String(uimm)}(${riscvReg(rs1Prime)})`,
								baseRegister: riscvReg(rs1Prime),
								pattern: `${tracked.highOpLabel}+${mnem}`,
								accessKind: isLoad ? "load" : "store",
								accessWidthBytes: isDoubleword ? 8 : 4,
								synthesizedAddress: addr
							});
						}
						if (isLoad) states.delete(rdPrime);
					} else if (funct3 === 4) {
						states.delete(rdPrime);
					}
				} else if (quad === 1) {
					const rd = half >>> 7 & 31;
					if (funct3 === 0) {
						if (rd !== 0) {
							const nzimm = (half >>> 12 & 1) << 5 | half >>> 2 & 31;
							const simm6 = signExtend(BigInt(nzimm), 6);
							const tracked = states.get(rd);
							if (simm6 === 0n) {} else if (tracked !== undefined) {
								const addr = wrapArch(tracked.baseValue + simm6, is64);
								const lowMnemonic = `c.addi ${riscvReg(rd)}, ${String(simm6)}`;
								emit({
									highFileOffset: tracked.highFileOffset,
									highAddress: tracked.highAddress,
									highMnemonic: tracked.highMnemonic,
									lowFileOffset: scanOffset + pos,
									lowAddress: pc,
									lowMnemonic,
									baseRegister: riscvReg(rd),
									pattern: `${tracked.highOpLabel}+c.addi`,
									accessKind: "address_materialization",
									accessWidthBytes: null,
									synthesizedAddress: addr
								});
								states.set(rd, advanceTrackedState(tracked, addr, lowMnemonic, "c.addi"));
							} else {
								states.delete(rd);
							}
						}
					} else if (funct3 === 1) {
						if (!is64) {
							states.clear();
						} else if (rd !== 0) {
							states.delete(rd);
						}
					} else if (funct3 === 2) {
						if (rd !== 0) states.delete(rd);
					} else if (funct3 === 3) {
						if (rd === 2) {
							states.delete(2);
						} else if (rd !== 0) {
							const nzimm = (half >>> 12 & 1) << 5 | half >>> 2 & 31;
							if (nzimm !== 0) {
								const shifted = signExtend(BigInt(nzimm) << 12n, 18);
								states.set(rd, createTrackedState(wrapArch(shifted, is64), scanOffset + pos, pc, `c.lui ${riscvReg(rd)}, 0x${(nzimm & 63).toString(16)}`, "c.lui"));
							} else {
								states.delete(rd);
							}
						}
					} else if (funct3 === 4) {
						const rdPrime = 8 + (half >>> 7 & 7);
						states.delete(rdPrime);
					} else {
						states.clear();
					}
				} else {
					const rd = half >>> 7 & 31;
					const rs2 = half >>> 2 & 31;
					const bit12 = half >>> 12 & 1;
					if (funct3 === 0) {
						if (rd !== 0) states.delete(rd);
					} else if (funct3 === 2 || is64 && funct3 === 3) {
						if (rd !== 0) states.delete(rd);
					} else if (funct3 === 4) {
						if (rs2 === 0) {
							states.clear();
						} else if (bit12 === 0) {
							if (rd !== 0) {
								const src = states.get(rs2);
								if (src !== undefined) states.set(rd, src);
								else states.delete(rd);
							}
						} else if (rd !== 0) {
							states.delete(rd);
						}
					}
				}
				pos += 2;
			}
			return {
				decodedInstructions,
				consumedBytes: pos,
				stoppedByAddressEnd
			};
		};
		MIPS_REG_NAMES = [
			"zero",
			"at",
			"v0",
			"v1",
			"a0",
			"a1",
			"a2",
			"a3",
			"t0",
			"t1",
			"t2",
			"t3",
			"t4",
			"t5",
			"t6",
			"t7",
			"s0",
			"s1",
			"s2",
			"s3",
			"s4",
			"s5",
			"s6",
			"s7",
			"t8",
			"t9",
			"k0",
			"k1",
			"gp",
			"sp",
			"fp",
			"ra"
		];
		mipsReg = (r) => `$${MIPS_REG_NAMES[r] ?? String(r)}`;
		decodeMips32Stream = (options) => {
			const { bytes, scanOffset, scanStartAddress, littleEndian, maxWindow, emit } = options;
			const states = new Map();
			let decodedInstructions = 0;
			let pos = 0;
			let stoppedByAddressEnd = false;
			let clearAfterDelaySlot = false;
			while (pos + 4 <= bytes.length) {
				const pc = scanStartAddress + BigInt(pos);
				if (pc > MASK_32 - 3n) {
					stoppedByAddressEnd = true;
					break;
				}
				const word = readUint32At(bytes, pos, littleEndian);
				decodedInstructions += 1;
				ageStates(states, maxWindow);
				const delayReset = clearAfterDelaySlot;
				clearAfterDelaySlot = false;
				const op = word >>> 26 & 63;
				const rs = word >>> 21 & 31;
				const rt = word >>> 16 & 31;
				const rd = word >>> 11 & 31;
				const uimm16 = word & 65535;
				const simm16 = signExtend(BigInt(uimm16), 16);
				if (op === 15) {
					if (rs === 0 && rt !== 0) {
						const baseVal = BigInt(uimm16) << 16n & MASK_32;
						states.set(rt, createTrackedState(baseVal, scanOffset + pos, pc, `lui ${mipsReg(rt)}, 0x${uimm16.toString(16)}`, "lui"));
					} else if (rt !== 0) {
						states.delete(rt);
					}
				} else if (op === 13 || op === 9) {
					const tracked = states.get(rs);
					const isOri = op === 13;
					const delta = isOri ? BigInt(uimm16) : simm16;
					if (tracked !== undefined && rt !== 0) {
						if (delta === 0n) {
							states.set(rt, tracked);
						} else {
							const addr = isOri ? (tracked.baseValue | BigInt(uimm16)) & MASK_32 : tracked.baseValue + simm16 & MASK_32;
							const mnem = isOri ? `ori ${mipsReg(rt)}, ${mipsReg(rs)}, 0x${uimm16.toString(16)}` : `addiu ${mipsReg(rt)}, ${mipsReg(rs)}, ${String(simm16)}`;
							const opName = isOri ? "ori" : "addiu";
							emit({
								highFileOffset: tracked.highFileOffset,
								highAddress: tracked.highAddress,
								highMnemonic: tracked.highMnemonic,
								lowFileOffset: scanOffset + pos,
								lowAddress: pc,
								lowMnemonic: mnem,
								baseRegister: mipsReg(rs),
								pattern: `${tracked.highOpLabel}+${opName}`,
								accessKind: "address_materialization",
								accessWidthBytes: null,
								synthesizedAddress: addr
							});
							states.set(rt, advanceTrackedState(tracked, addr, mnem, opName));
						}
					} else if (rt !== 0) {
						states.delete(rt);
					}
				} else if (op === 32 || op === 33 || op === 35 || op === 36 || op === 37 || op === 40 || op === 41 || op === 43) {
					const memSpec = {
						32: [
							"lb",
							"load",
							1
						],
						33: [
							"lh",
							"load",
							2
						],
						35: [
							"lw",
							"load",
							4
						],
						36: [
							"lbu",
							"load",
							1
						],
						37: [
							"lhu",
							"load",
							2
						],
						40: [
							"sb",
							"store",
							1
						],
						41: [
							"sh",
							"store",
							2
						],
						43: [
							"sw",
							"store",
							4
						]
					};
					const spec = memSpec[op];
					const tracked = states.get(rs);
					if (tracked !== undefined) {
						const addr = tracked.baseValue + simm16 & MASK_32;
						emit({
							highFileOffset: tracked.highFileOffset,
							highAddress: tracked.highAddress,
							highMnemonic: tracked.highMnemonic,
							lowFileOffset: scanOffset + pos,
							lowAddress: pc,
							lowMnemonic: `${spec[0]} ${mipsReg(rt)}, ${String(simm16)}(${mipsReg(rs)})`,
							baseRegister: mipsReg(rs),
							pattern: `${tracked.highOpLabel}+${spec[0]}`,
							accessKind: spec[1],
							accessWidthBytes: spec[2],
							synthesizedAddress: addr
						});
					}
					if (spec[1] === "load" && rt !== 0) states.delete(rt);
				} else if (op === 42 || op === 46) {} else if (op === 49 || op === 51 || op === 53 || op === 57 || op === 61) {} else if (op === 0) {
					const funct = word & 63;
					if (funct === 8 || funct === 9) {
						clearAfterDelaySlot = true;
						if (funct === 9 && rd !== 0) states.delete(rd);
					} else if (funct === 12 || funct === 13 || funct >= 48 && funct <= 54) {
						states.clear();
					} else if (word !== 0 && rd !== 0) {
						states.delete(rd);
					}
				} else if (op === 1) {
					if (rt >= 0 && rt <= 3 || rt >= 16 && rt <= 19 || rt === 28 || rt === 29) {
						clearAfterDelaySlot = true;
						if (rt >= 16 && rt <= 19) states.delete(31);
					} else {
						states.clear();
					}
				} else if (op >= 2 && op <= 7 || op >= 20 && op <= 23) {
					clearAfterDelaySlot = true;
					if (op === 3) states.delete(31);
				} else if (op === 16) {
					if (rs >= 16) {
						states.clear();
					} else if ((rs === 0 || rs === 2) && rt !== 0) {
						states.delete(rt);
					}
				} else if (op === 17 || op === 18) {
					if (rs === 8) {
						clearAfterDelaySlot = true;
					} else if ((rs === 0 || rs === 1 || rs === 2 || rs === 3 || rs === 7) && rt !== 0) {
						states.delete(rt);
					}
				} else if (op === 28) {
					if (rd !== 0) states.delete(rd);
				} else if (op === 31) {
					const funct = word & 63;
					if (funct === 32) {
						if (rd !== 0) states.delete(rd);
					} else if (funct === 0 || funct === 4 || funct === 59 || funct >= 16 && funct <= 23 || funct === 25 || funct === 27 || funct === 30 || funct === 35 || funct === 38) {
						if (rt !== 0) states.delete(rt);
					}
				} else if (rt !== 0) {
					states.delete(rt);
				}
				if (delayReset) states.clear();
				pos += 4;
			}
			return {
				decodedInstructions,
				consumedBytes: pos,
				stoppedByAddressEnd
			};
		};
		ppcReg = (r) => `r${String(r)}`;
		decodePpc32Stream = (options) => {
			const { bytes, scanOffset, scanStartAddress, maxWindow, emit } = options;
			const states = new Map();
			let decodedInstructions = 0;
			let pos = 0;
			let stoppedByAddressEnd = false;
			while (pos + 4 <= bytes.length) {
				const pc = scanStartAddress + BigInt(pos);
				if (pc > MASK_32 - 3n) {
					stoppedByAddressEnd = true;
					break;
				}
				const word = readUint32At(bytes, pos, false);
				decodedInstructions += 1;
				ageStates(states, maxWindow);
				const op = word >>> 26 & 63;
				const rD = word >>> 21 & 31;
				const rA = word >>> 16 & 31;
				const uimm16 = word & 65535;
				const simm16 = signExtend(BigInt(uimm16), 16);
				if (op === 15) {
					if (rA === 0) {
						states.set(rD, createTrackedState(BigInt(uimm16) << 16n & MASK_32, scanOffset + pos, pc, `lis ${ppcReg(rD)}, 0x${uimm16.toString(16)}`, "lis"));
					} else {
						states.delete(rD);
					}
				} else if (op === 24) {
					const rS = rD;
					const rDst = rA;
					const tracked = states.get(rS);
					if (tracked !== undefined) {
						if (uimm16 === 0) {
							states.set(rDst, tracked);
						} else {
							const addr = (tracked.baseValue | BigInt(uimm16)) & MASK_32;
							const mnem = `ori ${ppcReg(rDst)}, ${ppcReg(rS)}, 0x${uimm16.toString(16)}`;
							emit({
								highFileOffset: tracked.highFileOffset,
								highAddress: tracked.highAddress,
								highMnemonic: tracked.highMnemonic,
								lowFileOffset: scanOffset + pos,
								lowAddress: pc,
								lowMnemonic: mnem,
								baseRegister: ppcReg(rS),
								pattern: `${tracked.highOpLabel}+ori`,
								accessKind: "address_materialization",
								accessWidthBytes: null,
								synthesizedAddress: addr
							});
							states.set(rDst, advanceTrackedState(tracked, addr, mnem, "ori"));
						}
					} else {
						states.delete(rDst);
					}
				} else if (op === 14) {
					if (rA === 0) {
						states.delete(rD);
					} else {
						const tracked = states.get(rA);
						if (tracked !== undefined) {
							if (simm16 === 0n) {
								states.set(rD, tracked);
							} else {
								const addr = tracked.baseValue + simm16 & MASK_32;
								const mnem = `addi ${ppcReg(rD)}, ${ppcReg(rA)}, ${String(simm16)}`;
								emit({
									highFileOffset: tracked.highFileOffset,
									highAddress: tracked.highAddress,
									highMnemonic: tracked.highMnemonic,
									lowFileOffset: scanOffset + pos,
									lowAddress: pc,
									lowMnemonic: mnem,
									baseRegister: ppcReg(rA),
									pattern: `${tracked.highOpLabel}+addi`,
									accessKind: "address_materialization",
									accessWidthBytes: null,
									synthesizedAddress: addr
								});
								states.set(rD, advanceTrackedState(tracked, addr, mnem, "addi"));
							}
						} else {
							states.delete(rD);
						}
					}
				} else if (op >= 32 && op <= 45) {
					const ppcMem = {
						32: [
							"lwz",
							"load",
							4,
							false
						],
						33: [
							"lwzu",
							"load",
							4,
							true
						],
						34: [
							"lbz",
							"load",
							1,
							false
						],
						35: [
							"lbzu",
							"load",
							1,
							true
						],
						36: [
							"stw",
							"store",
							4,
							false
						],
						37: [
							"stwu",
							"store",
							4,
							true
						],
						38: [
							"stb",
							"store",
							1,
							false
						],
						39: [
							"stbu",
							"store",
							1,
							true
						],
						40: [
							"lhz",
							"load",
							2,
							false
						],
						41: [
							"lhzu",
							"load",
							2,
							true
						],
						42: [
							"lha",
							"load",
							2,
							false
						],
						43: [
							"lhau",
							"load",
							2,
							true
						],
						44: [
							"sth",
							"store",
							2,
							false
						],
						45: [
							"sthu",
							"store",
							2,
							true
						]
					};
					const spec = ppcMem[op];
					if (spec !== undefined) {
						const [mnem, kind, widthBytes, isUpdate] = spec;
						const invalidUpdate = isUpdate && (rA === 0 || kind === "load" && rA === rD);
						if (invalidUpdate) {
							states.delete(rA);
							states.delete(rD);
						} else {
							const tracked = rA !== 0 ? states.get(rA) : undefined;
							if (tracked !== undefined) {
								const addr = tracked.baseValue + simm16 & MASK_32;
								const lowMnemonic = `${mnem} ${ppcReg(rD)}, ${String(simm16)}(${ppcReg(rA)})`;
								emit({
									highFileOffset: tracked.highFileOffset,
									highAddress: tracked.highAddress,
									highMnemonic: tracked.highMnemonic,
									lowFileOffset: scanOffset + pos,
									lowAddress: pc,
									lowMnemonic,
									baseRegister: ppcReg(rA),
									pattern: `${tracked.highOpLabel}+${mnem}`,
									accessKind: kind,
									accessWidthBytes: widthBytes,
									synthesizedAddress: addr
								});
								if (isUpdate) {
									states.set(rA, advanceTrackedState(tracked, addr, lowMnemonic, mnem));
								}
							} else if (isUpdate) {
								states.delete(rA);
							}
							if (kind === "load") {
								states.delete(rD);
							}
						}
					}
				} else if (op === 46) {
					for (let r = rD; r <= 31; r += 1) states.delete(r);
				} else if (op === 47 || op === 10 || op === 11 || op === 48 || op === 50 || op === 52 || op === 54) {} else if (op === 49 || op === 51 || op === 53 || op === 55) {
					states.delete(rA);
				} else if (op >= 20 && op <= 29) {
					states.delete(rA);
				} else if (op === 7 || op === 8 || op === 12 || op === 13) {
					states.delete(rD);
				} else if (op === 16 || op === 17 || op === 18 || op === 19 || op === 3) {
					states.clear();
				} else if (op === 31) {
					const xo10 = word >>> 1 & 1023;
					const rB = word >>> 11 & 31;
					if (xo10 === 4 || xo10 === 68) {
						states.clear();
					} else if (xo10 === 444 && rD === rB && (word & 1) === 0) {
						const src = states.get(rD);
						if (src !== undefined) states.set(rA, src);
						else states.delete(rA);
					} else if (xo10 === 0 || xo10 === 32 || xo10 === 54 || xo10 === 86 || xo10 === 144 || xo10 === 146 || xo10 === 150 || xo10 === 151 || xo10 === 215 || xo10 === 246 || xo10 === 278 || xo10 === 306 || xo10 === 407 || xo10 === 467 || xo10 === 470 || xo10 === 566 || xo10 === 598 || xo10 === 662 || xo10 === 854 || xo10 === 918 || xo10 === 982 || xo10 === 1014) {} else if (xo10 === 24 || xo10 === 26 || xo10 === 27 || xo10 === 28 || xo10 === 58 || xo10 === 60 || xo10 === 122 || xo10 === 124 || xo10 === 183 || xo10 === 184 || xo10 === 247 || xo10 === 284 || xo10 === 316 || xo10 === 378 || xo10 === 412 || xo10 === 439 || xo10 === 444 || xo10 === 476 || xo10 === 508 || xo10 === 536 || xo10 === 539 || xo10 === 567 || xo10 === 631 || xo10 === 695 || xo10 === 759 || xo10 === 792 || xo10 === 794 || xo10 === 824 || xo10 === 826 || xo10 === 827 || xo10 === 922 || xo10 === 954 || xo10 === 986) {
						states.delete(rA);
					} else if (xo10 === 53 || xo10 === 55 || xo10 === 119 || xo10 === 311 || xo10 === 373 || xo10 === 375) {
						states.delete(rD);
						states.delete(rA);
					} else {
						states.delete(rD);
					}
				} else if (op === 58) {
					states.delete(rD);
					if ((word & 3) === 1) states.delete(rA);
				} else if (op === 62) {
					if ((word & 3) === 1) states.delete(rA);
				} else if (op === 59 || op === 63) {} else {
					states.delete(rD);
				}
				pos += 4;
			}
			return {
				decodedInstructions,
				consumedBytes: pos,
				stoppedByAddressEnd
			};
		};
		arm64XReg = (r) => r === 31 ? "xzr" : `x${String(r)}`;
		decodeArm64Stream = (options) => {
			const { bytes, scanOffset, scanStartAddress, maxWindow, emit } = options;
			const states = new Map();
			let decodedInstructions = 0;
			let pos = 0;
			let stoppedByAddressEnd = false;
			while (pos + 4 <= bytes.length) {
				const pc = scanStartAddress + BigInt(pos);
				if (pc > MASK_64 - 3n) {
					stoppedByAddressEnd = true;
					break;
				}
				const word = readUint32At(bytes, pos, true);
				decodedInstructions += 1;
				ageStates(states, maxWindow);
				if ((word & 0x9f000000) >>> 0 === 0x90000000) {
					const rd = word & 31;
					if (rd !== 31) {
						const immlo = word >>> 29 & 3;
						const immhi = word >>> 5 & 524287;
						const imm21 = signExtend(BigInt(immhi << 2 | immlo), 21);
						const page = (pc & ~4095n) + (imm21 << 12n) & MASK_64;
						states.set(rd, createTrackedState(page, scanOffset + pos, pc, `adrp ${arm64XReg(rd)}, ${formatHexAddress(page)}`, "adrp"));
					}
				} else if ((word & 0xff800000) >>> 0 === 0x91000000) {
					const rd = word & 31;
					const rn = word >>> 5 & 31;
					const imm12 = word >>> 10 & 4095;
					const sh = word >>> 22 & 1;
					const delta = BigInt(imm12) << (sh === 1 ? 12n : 0n);
					const tracked = rn !== 31 ? states.get(rn) : undefined;
					if (tracked !== undefined && rd !== 31) {
						if (delta === 0n) {
							states.set(rd, tracked);
						} else {
							const addr = tracked.baseValue + delta & MASK_64;
							const mnem = sh === 1 ? `add ${arm64XReg(rd)}, ${arm64XReg(rn)}, #0x${imm12.toString(16)}, lsl #12` : `add ${arm64XReg(rd)}, ${arm64XReg(rn)}, #0x${imm12.toString(16)}`;
							emit({
								highFileOffset: tracked.highFileOffset,
								highAddress: tracked.highAddress,
								highMnemonic: tracked.highMnemonic,
								lowFileOffset: scanOffset + pos,
								lowAddress: pc,
								lowMnemonic: mnem,
								baseRegister: arm64XReg(rn),
								pattern: `${tracked.highOpLabel}+add`,
								accessKind: "address_materialization",
								accessWidthBytes: null,
								synthesizedAddress: addr
							});
							states.set(rd, advanceTrackedState(tracked, addr, mnem, "add"));
						}
					} else if (rd !== 31) {
						states.delete(rd);
					}
				} else if ((word & 989855744) >>> 0 === 956301312 && (word & 67108864) === 0) {
					const sizeBits = word >>> 30 & 3;
					const opc = word >>> 22 & 3;
					const imm12 = word >>> 10 & 4095;
					const rn = word >>> 5 & 31;
					const rt = word & 31;
					const widthBytes = 1 << sizeBits;
					const byteOffset = BigInt(imm12) * BigInt(widthBytes);
					const isStore = opc === 0;
					const tracked = rn !== 31 ? states.get(rn) : undefined;
					if (tracked !== undefined && !(sizeBits === 3 && opc >= 2)) {
						const mnemBase = isStore ? sizeBits === 0 ? "strb" : sizeBits === 1 ? "strh" : "str" : sizeBits === 0 ? opc >= 2 ? "ldrsb" : "ldrb" : sizeBits === 1 ? opc >= 2 ? "ldrsh" : "ldrh" : opc === 2 ? "ldrsw" : "ldr";
						const regLabel = sizeBits === 3 || !isStore && opc === 2 ? rt === 31 ? "xzr" : `x${String(rt)}` : rt === 31 ? "wzr" : `w${String(rt)}`;
						const addr = tracked.baseValue + byteOffset & MASK_64;
						emit({
							highFileOffset: tracked.highFileOffset,
							highAddress: tracked.highAddress,
							highMnemonic: tracked.highMnemonic,
							lowFileOffset: scanOffset + pos,
							lowAddress: pc,
							lowMnemonic: `${mnemBase} ${regLabel}, [${arm64XReg(rn)}, #0x${byteOffset.toString(16)}]`,
							baseRegister: arm64XReg(rn),
							pattern: `${tracked.highOpLabel}+${mnemBase}`,
							accessKind: isStore ? "store" : "load",
							accessWidthBytes: widthBytes,
							synthesizedAddress: addr
						});
					}
					if (!isStore && rt !== 31) states.delete(rt);
				} else if ((word & 0x7c000000) >>> 0 === 335544320 || (word & 0xff000000) >>> 0 === 0x54000000 || (word & 0x7e000000) >>> 0 === 872415232 || (word & 0x7e000000) >>> 0 === 905969664 || (word & 0xff000000) >>> 0 === 0xd4000000 || (word & 0xfe000000) >>> 0 === 0xd6000000) {
					states.clear();
				} else if ((word & 0xff000000) >>> 0 === 0xd5000000) {
					if ((word & 2097152) !== 0) {
						const rt = word & 31;
						if (rt !== 31) states.delete(rt);
					}
				} else if ((word & 973078528) >>> 0 === 671088640) {
					const isFpSimd = (word & 67108864) !== 0;
					const indexMode = word >>> 23 & 3;
					const isLoad = (word & 4194304) !== 0;
					const rt = word & 31;
					const rn = word >>> 5 & 31;
					const rt2 = word >>> 10 & 31;
					if ((indexMode === 1 || indexMode === 3) && rn !== 31) {
						states.delete(rn);
					}
					if (isLoad && !isFpSimd) {
						if (rt !== 31) states.delete(rt);
						if (rt2 !== 31) states.delete(rt2);
					}
				} else if ((word & 0xa000000) >>> 0 === 0x8000000) {
					const rt = word & 31;
					const rn = word >>> 5 & 31;
					const rt2 = word >>> 10 & 31;
					const rs = word >>> 16 & 31;
					const isFpSimd = (word & 67108864) !== 0;
					const sizeBits = word >>> 30 & 3;
					if ((word & 989855744) >>> 0 === 402653184) {
						if (!isFpSimd && sizeBits !== 3 && rt !== 31) {
							states.delete(rt);
						}
					} else if ((word & 989855744) >>> 0 === 939524096) {
						const bit21 = word >>> 21 & 1;
						const idxMode = word >>> 10 & 3;
						const opc = word >>> 22 & 3;
						if (bit21 === 1 && idxMode === 0) {
							if (!isFpSimd && rt !== 31) states.delete(rt);
						} else {
							const writeback = bit21 === 0 && (idxMode === 1 || idxMode === 3) || bit21 === 1 && idxMode === 3;
							if (writeback && rn !== 31) {
								states.delete(rn);
							}
							const isPrfm = sizeBits === 3 && opc === 2;
							if (opc !== 0 && !isFpSimd && !isPrfm && rt !== 31) {
								states.delete(rt);
							}
						}
					} else if ((word & 0x3f000000) >>> 0 === 0x8000000) {
						const bit31 = word >>> 31 & 1;
						const o2 = word >>> 23 & 1;
						const bit22 = word >>> 22 & 1;
						const o1 = word >>> 21 & 1;
						if (o1 === 1 && o2 === 1) {
							if (rs !== 31) states.delete(rs);
						} else if (o1 === 1 && o2 === 0 && bit31 === 0) {
							if (rs !== 31) states.delete(rs);
							if (rs + 1 < 31) states.delete(rs + 1);
						} else if (o1 === 1 && o2 === 0 && bit31 === 1) {
							if (bit22 === 1) {
								if (rt !== 31) states.delete(rt);
								if (rt2 !== 31) states.delete(rt2);
							} else if (rs !== 31) {
								states.delete(rs);
							}
						} else if (bit22 === 1) {
							if (rt !== 31) states.delete(rt);
						} else if (o2 === 0) {
							if (rs !== 31) states.delete(rs);
						}
					}
				} else {
					const rd = word & 31;
					if (rd !== 31) states.delete(rd);
				}
				pos += 4;
			}
			return {
				decodedInstructions,
				consumedBytes: pos,
				stoppedByAddressEnd
			};
		};
		disassembleSplitImmediateStream = (options) => {
			const { architecture, bytes, scanOffset, scanStartAddress, maxWindowInstructions, onCandidate } = options;
			const candidates = [];
			const emit = onCandidate ?? ((candidate) => {
				candidates.push(candidate);
			});
			const summary = architecture === "riscv32" || architecture === "riscv64" ? decodeRiscvStream({
				bytes,
				scanOffset,
				scanStartAddress,
				is64: architecture === "riscv64",
				maxWindow: maxWindowInstructions,
				emit
			}) : architecture === "mips32le" || architecture === "mips32be" ? decodeMips32Stream({
				bytes,
				scanOffset,
				scanStartAddress,
				littleEndian: architecture === "mips32le",
				maxWindow: maxWindowInstructions,
				emit
			}) : architecture === "ppc32be" ? decodePpc32Stream({
				bytes,
				scanOffset,
				scanStartAddress,
				maxWindow: maxWindowInstructions,
				emit
			}) : decodeArm64Stream({
				bytes,
				scanOffset,
				scanStartAddress,
				maxWindow: maxWindowInstructions,
				emit
			});
			return {
				candidates,
				...summary
			};
		};
	})))();
}

// dist/domain/firmware/firmwareSvdPeripherals.js
var HEX_UINT, DEC_UINT, MAX_UINT64, MAX_ADDR_SPACE_END, MAX_HEX_SIGNIFICANT_DIGITS, MAX_DEC_SIGNIFICANT_DIGITS, MAX_SKIPPED_DIAGNOSTICS, DEFAULT_UNDECLARED_SPAN, CHAR_COST_PER_EXPANDED_INTERVAL, MATCH_CACHE_CAPACITY, MATCH_CACHE_MAX_REF_WEIGHT, intervalIndexCache, parseBigUint, coalesceAddressBlocks, buildSvdIntervalIndex, parseSvdPeripheralMap, matchSvdAddress;
function init_firmwareSvdPeripherals() {
	return (init_firmwareSvdPeripherals = __esmMin((() => {
		init_parseFailure();
		init_result();
		init_xmlDocument();
		init_firmwareSvdXml();
		init_firmwareMmio$1();
		init_partitionPoint();
		HEX_UINT = /^0x([0-9a-fA-F]+)$/u;
		DEC_UINT = /^([0-9]+)$/u;
		MAX_UINT64 = 18446744073709551615n;
		MAX_ADDR_SPACE_END = 18446744073709551616n;
		MAX_HEX_SIGNIFICANT_DIGITS = 17;
		MAX_DEC_SIGNIFICANT_DIGITS = 20;
		MAX_SKIPPED_DIAGNOSTICS = 32;
		DEFAULT_UNDECLARED_SPAN = 4096n;
		CHAR_COST_PER_EXPANDED_INTERVAL = 16;
		MATCH_CACHE_CAPACITY = 4096;
		MATCH_CACHE_MAX_REF_WEIGHT = 16384;
		intervalIndexCache = new WeakMap();
		parseBigUint = (text, maxAllowed = MAX_UINT64) => {
			if (text === null) return null;
			const trimmed = text.trim();
			const hexMatch = HEX_UINT.exec(trimmed);
			if (hexMatch !== null) {
				const sig = stripSvdLeadingZeros(hexMatch[1]);
				if (sig.length > MAX_HEX_SIGNIFICANT_DIGITS) return null;
				const value = BigInt(`0x${sig}`);
				return value <= maxAllowed ? value : null;
			}
			const decMatch = DEC_UINT.exec(trimmed);
			if (decMatch !== null) {
				const sig = stripSvdLeadingZeros(decMatch[1]);
				if (sig.length > MAX_DEC_SIGNIFICANT_DIGITS) return null;
				const value = BigInt(sig);
				return value <= maxAllowed ? value : null;
			}
			return null;
		};
		coalesceAddressBlocks = (blocks) => {
			if (blocks.length <= 1) return blocks;
			blocks.sort((a, b) => a.offset < b.offset ? -1 : a.offset > b.offset ? 1 : 0);
			const merged = [];
			for (const b of blocks) {
				const prev = merged[merged.length - 1];
				if (prev !== undefined && b.offset <= prev.offset + prev.size) {
					const prevEnd = prev.offset + prev.size;
					const curEnd = b.offset + b.size;
					if (curEnd > prevEnd) {
						merged[merged.length - 1] = {
							offset: prev.offset,
							size: curEnd - prev.offset
						};
					}
				} else {
					merged.push(b);
				}
			}
			return merged;
		};
		buildSvdIntervalIndex = (peripherals) => {
			const cached = intervalIndexCache.get(peripherals);
			if (cached !== undefined) return cached;
			const sortedByNameIndices = Array.from({ length: peripherals.length }, (_, idx) => idx).sort((ia, ib) => {
				const na = peripherals[ia].name;
				const nb = peripherals[ib].name;
				return na < nb ? -1 : na > nb ? 1 : 0;
			});
			const nameRankByOrder = new Uint32Array(peripherals.length);
			for (let rank = 0; rank < sortedByNameIndices.length; rank += 1) {
				nameRankByOrder[sortedByNameIndices[rank]] = rank;
			}
			const indexed = [];
			for (let order = 0; order < peripherals.length; order += 1) {
				const peripheral = peripherals[order];
				const nameRank = nameRankByOrder[order];
				for (const block of peripheral.addressBlocks) {
					if (block.size <= 0n) continue;
					const start = peripheral.baseAddress + block.offset;
					if (start >= MAX_ADDR_SPACE_END) continue;
					const rawEnd = start + block.size;
					const end = rawEnd > MAX_ADDR_SPACE_END ? MAX_ADDR_SPACE_END : rawEnd;
					indexed.push({
						start,
						end,
						prefixMaxEnd: 0n,
						order,
						nameRank,
						peripheral
					});
				}
			}
			indexed.sort((a, b) => {
				if (a.start !== b.start) return a.start < b.start ? -1 : 1;
				if (a.order !== b.order) return a.order - b.order;
				return a.end < b.end ? -1 : a.end > b.end ? 1 : 0;
			});
			let runningMaxEnd = 0n;
			for (const item of indexed) {
				if (item.end > runningMaxEnd) runningMaxEnd = item.end;
				item.prefixMaxEnd = runningMaxEnd;
			}
			const built = {
				intervals: indexed,
				matchCache: new Map(),
				cachedRefWeight: 0,
				lastAmbiguousSpan: null
			};
			intervalIndexCache.set(peripherals, built);
			return built;
		};
		parseSvdPeripheralMap = (svdXml, options) => {
			const parsed = readSvdPeripherals(svdXml, options);
			if (!parsed.ok) return parsed;
			const { peripheralsEl, maxExpandedChars } = parsed.value;
			const skipped = [];
			if (peripheralsEl === undefined) {
				const empty = [];
				buildSvdIntervalIndex(empty);
				return ok({
					peripherals: empty,
					skipped
				});
			}
			const chargeExpandedChars = createSvdExpansionCharge(maxExpandedChars, () => `CMSIS-SVD peripheral, address-block, and register expansion exceeded max_svd_expanded_chars (${String(maxExpandedChars)}).`);
			const rawPeripherals = [];
			const byName = new Map();
			for (const pEl of xmlChildrenNamed(peripheralsEl, "peripheral")) {
				const pName = xmlFirstChildTrimmedText(pEl, "name");
				const base = parseBigUint(xmlFirstChildTrimmedText(pEl, "baseAddress"));
				if (pName !== null) {
					const limitErr = chargeExpandedChars(pName.length);
					if (limitErr !== null) return err(limitErr);
				}
				if (pName === null || base === null) {
					if (skipped.length < MAX_SKIPPED_DIAGNOSTICS) {
						skipped.push(`Skipped CMSIS-SVD <peripheral> (${pName ?? "unnamed"}) without a valid non-negative <baseAddress>.`);
					}
					continue;
				}
				if (byName.has(pName)) {
					return err(malformedInput("cmsis-svd", `Duplicate CMSIS-SVD <peripheral> name ${pName}.`));
				}
				const blockEls = xmlChildrenNamed(pEl, "addressBlock");
				let ownAddressBlocks = null;
				if (blockEls.length > 0) {
					const rawBlocks = [];
					for (const ab of blockEls) {
						const rawOffText = xmlFirstChildTrimmedText(ab, "offset");
						const abOff = rawOffText === null ? 0n : parseBigUint(rawOffText);
						const abSize = parseBigUint(xmlFirstChildTrimmedText(ab, "size"), MAX_ADDR_SPACE_END);
						if (abOff === null || abSize === null || abSize <= 0n || abOff + abSize > MAX_ADDR_SPACE_END) {
							if (skipped.length < MAX_SKIPPED_DIAGNOSTICS) {
								skipped.push(`Skipped <addressBlock> in ${pName} with invalid or out-of-64-bit-range <offset>/<size>.`);
							}
							continue;
						}
						const limitErr = chargeExpandedChars(CHAR_COST_PER_EXPANDED_INTERVAL);
						if (limitErr !== null) return err(limitErr);
						rawBlocks.push({
							offset: abOff,
							size: abSize
						});
					}
					ownAddressBlocks = coalesceAddressBlocks(rawBlocks);
				}
				const ownRegisters = new Map();
				let ownMaxRegEnd = 4n;
				const regsEl = xmlFirstChildNamed(pEl, "registers");
				if (regsEl !== undefined) {
					for (const rEl of xmlChildrenNamed(regsEl, "register")) {
						const rName = xmlFirstChildTrimmedText(rEl, "name");
						const rOff = parseBigUint(xmlFirstChildTrimmedText(rEl, "addressOffset"));
						const rSize = parseBigUint(xmlFirstChildTrimmedText(rEl, "size"));
						const sizeBits = rSize !== null && rSize <= 64n ? Number(rSize) : null;
						const byteWidth = BigInt(Math.max(1, (sizeBits ?? 32) >> 3));
						if (rName === null || rOff === null || rOff + byteWidth > MAX_ADDR_SPACE_END) {
							if (skipped.length < MAX_SKIPPED_DIAGNOSTICS) {
								skipped.push(`Skipped <register> (${rName ?? "unnamed"}) in ${pName} without a valid <addressOffset>.`);
							}
							continue;
						}
						const limitErr = chargeExpandedChars(pName.length + rName.length + 1);
						if (limitErr !== null) return err(limitErr);
						if (rOff + byteWidth > ownMaxRegEnd) ownMaxRegEnd = rOff + byteWidth;
						const prior = ownRegisters.get(rOff);
						if (prior !== undefined && prior.name !== rName) {
							ownRegisters.set(rOff, {
								name: null,
								sizeBits
							});
						} else if (prior === undefined) {
							ownRegisters.set(rOff, {
								name: rName,
								sizeBits
							});
						}
					}
				}
				const derivedAttr = pEl.getAttribute("derivedFrom");
				const entry = {
					name: pName,
					derivedFrom: derivedAttr !== null && derivedAttr.trim().length > 0 ? derivedAttr.trim() : null,
					baseAddress: base,
					ownAddressBlocks,
					ownRegisters,
					ownMaxRegEnd
				};
				rawPeripherals.push(entry);
				byName.set(pName, entry);
			}
			const resolvedByName = new Map();
			const resolvePeripheralIteratively = (start) => {
				const already = resolvedByName.get(start.name);
				if (already !== undefined) return ok(already);
				const chain = [];
				const inChain = new Set();
				let cursor = start;
				while (cursor !== undefined && !resolvedByName.has(cursor.name)) {
					if (inChain.has(cursor.name)) {
						return err(malformedInput("cmsis-svd", `CMSIS-SVD derivedFrom inheritance cycle detected at <peripheral> ${cursor.name}.`));
					}
					inChain.add(cursor.name);
					chain.push(cursor);
					if (cursor.derivedFrom === null) break;
					const nextParent = byName.get(cursor.derivedFrom);
					if (nextParent === undefined) {
						return err(malformedInput("cmsis-svd", `CMSIS-SVD <peripheral> ${cursor.name} references missing derivedFrom peripheral ${cursor.derivedFrom}.`));
					}
					cursor = nextParent;
				}
				for (let idx = chain.length - 1; idx >= 0; idx -= 1) {
					const node = chain[idx];
					if (node.derivedFrom === null) {
						resolvedByName.set(node.name, {
							addressBlocks: node.ownAddressBlocks,
							registers: node.ownRegisters,
							maxRegEnd: node.ownMaxRegEnd
						});
						continue;
					}
					const parent = resolvedByName.get(node.derivedFrom);
					const addressBlocks = node.ownAddressBlocks !== null ? node.ownAddressBlocks : parent.addressBlocks;
					if (node.ownRegisters.size === 0) {
						resolvedByName.set(node.name, {
							addressBlocks,
							registers: parent.registers,
							maxRegEnd: parent.maxRegEnd
						});
						continue;
					}
					if (parent.registers.size === 0) {
						resolvedByName.set(node.name, {
							addressBlocks,
							registers: node.ownRegisters,
							maxRegEnd: node.ownMaxRegEnd
						});
						continue;
					}
					let inheritedChars = 0;
					for (const [off, reg] of parent.registers) {
						if (!node.ownRegisters.has(off)) {
							inheritedChars += node.name.length + (reg.name?.length ?? 0) + 1;
						}
					}
					if (inheritedChars > 0) {
						const limitErr = chargeExpandedChars(inheritedChars);
						if (limitErr !== null) return err(limitErr);
					}
					const merged = new Map(parent.registers);
					for (const [off, reg] of node.ownRegisters) {
						merged.set(off, reg);
					}
					const maxRegEnd = node.ownMaxRegEnd > parent.maxRegEnd ? node.ownMaxRegEnd : parent.maxRegEnd;
					resolvedByName.set(node.name, {
						addressBlocks,
						registers: merged,
						maxRegEnd
					});
				}
				return ok(resolvedByName.get(start.name));
			};
			const peripherals = [];
			for (const raw of rawPeripherals) {
				const resolved = resolvePeripheralIteratively(raw);
				if (!resolved.ok) return resolved;
				const { addressBlocks, registers, maxRegEnd } = resolved.value;
				const effectiveBlocks = addressBlocks !== null ? addressBlocks : [{
					offset: 0n,
					size: maxRegEnd > DEFAULT_UNDECLARED_SPAN ? maxRegEnd : DEFAULT_UNDECLARED_SPAN
				}];
				if (raw.ownAddressBlocks === null && effectiveBlocks.length > 0) {
					const intervalErr = chargeExpandedChars(effectiveBlocks.length * CHAR_COST_PER_EXPANDED_INTERVAL);
					if (intervalErr !== null) return err(intervalErr);
				}
				peripherals.push({
					name: raw.name,
					baseAddress: raw.baseAddress,
					addressBlocks: effectiveBlocks,
					registers
				});
			}
			peripherals.sort((a, b) => a.baseAddress < b.baseAddress ? -1 : a.baseAddress > b.baseAddress ? 1 : 0);
			buildSvdIntervalIndex(peripherals);
			return ok({
				peripherals,
				skipped
			});
		};
		matchSvdAddress = (peripherals, address) => {
			if (peripherals.length === 0) return null;
			const index = buildSvdIntervalIndex(peripherals);
			const { intervals, matchCache } = index;
			if (intervals.length === 0) return null;
			if (index.lastAmbiguousSpan !== null && address >= index.lastAmbiguousSpan.start && address < index.lastAmbiguousSpan.end) {
				return index.lastAmbiguousSpan.match;
			}
			if (matchCache.has(address)) {
				return matchCache.get(address) ?? null;
			}
			const remember = (result) => {
				const weight = 1 + (result?.candidatePeripherals.length ?? 0);
				if (weight > MATCH_CACHE_MAX_REF_WEIGHT) {
					return result;
				}
				if (matchCache.size >= MATCH_CACHE_CAPACITY || index.cachedRefWeight + weight > MATCH_CACHE_MAX_REF_WEIGHT) {
					matchCache.clear();
					index.cachedRefWeight = 0;
				}
				matchCache.set(address, result);
				index.cachedRefWeight += weight;
				return result;
			};
			const candidateIdx = partitionPoint(intervals.length, (mid) => intervals[mid].start <= address) - 1;
			if (candidateIdx < 0) return remember(null);
			let spanStart = 0n;
			let spanEnd = candidateIdx + 1 < intervals.length ? intervals[candidateIdx + 1].start : MAX_ADDR_SPACE_END;
			const matchedByRank = new Map();
			for (let i = candidateIdx; i >= 0; i -= 1) {
				const cur = intervals[i];
				if (cur.prefixMaxEnd <= address) {
					if (cur.prefixMaxEnd > spanStart) spanStart = cur.prefixMaxEnd;
					break;
				}
				if (address < cur.end) {
					if (cur.start > spanStart) spanStart = cur.start;
					if (cur.end < spanEnd) spanEnd = cur.end;
					matchedByRank.set(cur.nameRank, cur.peripheral);
				} else if (cur.end > spanStart) {
					spanStart = cur.end;
				}
			}
			if (matchedByRank.size === 0) return remember(null);
			if (matchedByRank.size > 1) {
				const sortedRanks = [...matchedByRank.keys()].sort((a, b) => a - b);
				const ambiguousMatch = {
					ambiguous: true,
					candidatePeripherals: sortedRanks.map((rank) => matchedByRank.get(rank).name),
					peripheralName: null,
					peripheralBase: null,
					registerOffset: null,
					registerName: null
				};
				index.lastAmbiguousSpan = {
					start: spanStart,
					end: spanEnd,
					match: ambiguousMatch
				};
				return remember(ambiguousMatch);
			}
			const [only] = matchedByRank.values();
			const offset = address - only.baseAddress;
			const exact = only.registers.get(offset);
			return remember({
				ambiguous: false,
				candidatePeripherals: [],
				peripheralName: only.name,
				peripheralBase: only.baseAddress,
				registerOffset: offset,
				registerName: exact?.name ?? null
			});
		};
	})))();
}

// dist/domain/firmware/firmwareMmioSynthesisParser.js
var minimumMmioInstructionAlignment, maxArchAddress, mipsPhysicalAddress, classifyAddressRegion, AMBIGUOUS_CANDIDATE_DISPLAY_COUNT, ambiguousSvdAnomaly, representationLimit, validateScanSelection, parseFirmwareMmioSynthesis;
function init_firmwareMmioSynthesisParser() {
	return (init_firmwareMmioSynthesisParser = __esmMin((() => {
		init_boundedList();
		init_coverageAccumulator();
		init_parseFailure();
		init_result();
		init_firmwareMmio$1();
		init_firmwareMmioGroups();
		init_firmwareMmioSynthesisDecoders();
		init_firmwareSvdPeripherals();
		minimumMmioInstructionAlignment = (architecture) => architecture === "riscv32" || architecture === "riscv64" ? 2 : 4;
		maxArchAddress = (architecture) => architecture === "riscv64" || architecture === "arm64" ? 18446744073709551615n : 4294967295n;
		mipsPhysicalAddress = (architecture, virtualAddr) => {
			if (architecture !== "mips32le" && architecture !== "mips32be") return null;
			if (virtualAddr >= 2684354560n && virtualAddr <= 3221225471n) {
				return virtualAddr - 2684354560n;
			}
			if (virtualAddr >= 2147483648n && virtualAddr <= 2684354559n) {
				return virtualAddr - 2147483648n;
			}
			return null;
		};
		classifyAddressRegion = (architecture, synthesizedAddress, options) => {
			if (options.hasSvdMatch) return "svd_peripheral";
			if (synthesizedAddress >= options.imageStart && synthesizedAddress < options.imageEnd) {
				return "mapped_image";
			}
			if (architecture === "mips32le" || architecture === "mips32be") {
				if (synthesizedAddress >= 2684354560n && synthesizedAddress <= 3221225471n && !(synthesizedAddress >= 3217031168n && synthesizedAddress <= 3221225471n)) {
					return "mips_kseg1_mmio";
				}
				return "other";
			}
			if (architecture === "riscv32" || architecture === "riscv64") {
				if (synthesizedAddress >= 33554432n && synthesizedAddress < 50331648n || synthesizedAddress >= 201326592n && synthesizedAddress < 268435456n || synthesizedAddress >= 268435456n && synthesizedAddress < 402653184n || synthesizedAddress >= 1073741824n && synthesizedAddress < 1074266112n || synthesizedAddress >= 1342177280n && synthesizedAddress < 1342701568n || synthesizedAddress >= 1610612736n && synthesizedAddress < 1611661312n || synthesizedAddress >= 3758096384n && synthesizedAddress < 3759144960n) {
					return "architectural_mmio";
				}
				return "other";
			}
			if (architecture === "ppc32be") {
				if (synthesizedAddress >= 3286237184n && synthesizedAddress <= 3288334335n || synthesizedAddress >= 3758096384n && synthesizedAddress <= 4293918719n) {
					return "architectural_mmio";
				}
				return "other";
			}
			const imageInHighWindow = options.imageStart < 4294967296n && options.imageEnd > 4026531840n;
			if (synthesizedAddress >= 134217728n && synthesizedAddress < 1073741824n || synthesizedAddress >= 4026531840n && synthesizedAddress < 4294967296n && !(imageInHighWindow && synthesizedAddress >= options.imageStart)) {
				return "architectural_mmio";
			}
			return "other";
		};
		AMBIGUOUS_CANDIDATE_DISPLAY_COUNT = 8;
		ambiguousSvdAnomaly = (address, candidates) => {
			const shown = boundedList(candidates, AMBIGUOUS_CANDIDATE_DISPLAY_COUNT);
			const more = shown.omitted > 0 ? `, and ${String(shown.omitted)} more` : "";
			return `Synthesized address ${address} matches ${String(candidates.length)} CMSIS-SVD peripherals (${shown.items.join(", ")}${more}); peripheral_name and register_name remain null.`;
		};
		representationLimit = (required, maximum) => decodeLimit("firmware-mmio", `Synthesized MMIO report representation exceeded max_representation_bytes (${String(maximum)}).`, {
			name: "max_representation_bytes",
			maximum,
			required
		});
		validateScanSelection = (options) => {
			const { artifact, architecture, scanOffset } = options;
			const minAlign = minimumMmioInstructionAlignment(architecture);
			const maxAddress = maxArchAddress(architecture);
			let baseAddress;
			try {
				baseAddress = BigInt(options.baseAddressHex);
			} catch {
				return err(malformedInput("firmware-mmio", `Invalid hex base_address ${options.baseAddressHex}.`));
			}
			if (baseAddress < 0n || baseAddress > maxAddress) {
				return err(malformedInput("firmware-mmio", `base_address ${options.baseAddressHex} exceeds the ${architecture} address space.`));
			}
			if (scanOffset % minAlign !== 0) {
				return err(malformedInput("firmware-mmio", `scan_offset ${String(scanOffset)} must be ${String(minAlign)}-byte aligned for ${architecture}.`));
			}
			if (scanOffset >= artifact.bytes || artifact.bytes - scanOffset < minAlign) {
				return err(malformedInput("firmware-mmio", `scan_offset ${String(scanOffset)} leaves fewer than ${String(minAlign)} bytes in the ${String(artifact.bytes)}-byte image.`));
			}
			if (baseAddress + BigInt(scanOffset) > maxAddress - BigInt(minAlign - 1)) {
				return err(malformedInput("firmware-mmio", "base_address + scan_offset overflows the architectural address space."));
			}
			return ok(baseAddress);
		};
		parseFirmwareMmioSynthesis = (options) => {
			const { artifact, architecture, scanOffset, maxScanBytes, maxWindowInstructions, mmioOnly, scanBytes, svdSupplied, svdPeripherals, svdSkipped } = options;
			const validated = validateScanSelection(options);
			if (!validated.ok) return validated;
			const baseAddress = validated.value;
			const minAlign = minimumMmioInstructionAlignment(architecture);
			const scanStartAddress = baseAddress + BigInt(scanOffset);
			const maxRepresentationBytes = options.maxRepresentationBytes ?? 16777216;
			let representationBytes = 1024 + Buffer.byteLength(artifact.path, "utf8");
			const chargeRepresentation = (delta) => {
				const next = representationBytes + delta;
				if (next > maxRepresentationBytes) {
					throw representationLimit(next, maxRepresentationBytes);
				}
				representationBytes = next;
			};
			try {
				const anomalies = [];
				for (const skippedMsg of svdSkipped) {
					chargeRepresentation(Buffer.byteLength(skippedMsg, "utf8") + 8);
					anomalies.push(skippedMsg);
				}
				const limitations = [];
				if ((baseAddress & BigInt(minAlign - 1)) !== 0n) {
					const alignMsg = `base_address ${formatHexAddress(baseAddress)} is not ${String(minAlign)}-byte instruction aligned for ${architecture}.`;
					chargeRepresentation(Buffer.byteLength(alignMsg, "utf8") + 8);
					anomalies.push(alignMsg);
				}
				const boundedSlice = scanBytes.length > maxScanBytes ? scanBytes.subarray(0, maxScanBytes) : scanBytes;
				const accesses = [];
				const recordedAmbiguousSvd = new Set();
				let candidateCount = 0;
				let mmioCount = 0;
				let loadCount = 0;
				let storeCount = 0;
				let matCount = 0;
				let svdMatched = 0;
				let svdExactReg = 0;
				const imageStart = baseAddress;
				const imageEnd = baseAddress + BigInt(artifact.bytes);
				const decoded = disassembleSplitImmediateStream({
					architecture,
					bytes: boundedSlice,
					scanOffset,
					scanStartAddress,
					maxWindowInstructions,
					onCandidate: (cand) => {
						candidateCount += 1;
						const phys = mipsPhysicalAddress(architecture, cand.synthesizedAddress);
						const svdHit = svdPeripherals.length > 0 ? matchSvdAddress(svdPeripherals, cand.synthesizedAddress) ?? (phys !== null ? matchSvdAddress(svdPeripherals, phys) : null) : null;
						const regionKind = classifyAddressRegion(architecture, cand.synthesizedAddress, {
							hasSvdMatch: svdHit !== null,
							imageStart,
							imageEnd
						});
						const isMmio = isMmioRegionKind(regionKind);
						if (isMmio) mmioCount += 1;
						if (mmioOnly && !isMmio) return;
						const synthHex = formatHexAddress(cand.synthesizedAddress);
						const resolved = svdHit !== null && !svdHit.ambiguous ? svdHit : null;
						if (svdHit !== null && svdHit.ambiguous) {
							if (!recordedAmbiguousSvd.has(cand.synthesizedAddress)) {
								recordedAmbiguousSvd.add(cand.synthesizedAddress);
								const message = ambiguousSvdAnomaly(synthHex, svdHit.candidatePeripherals);
								chargeRepresentation(Buffer.byteLength(message, "utf8") + 8);
								anomalies.push(message);
							}
						} else if (resolved !== null) {
							svdMatched += 1;
							if (resolved.registerName !== null) svdExactReg += 1;
						}
						const peripheralName = resolved?.peripheralName ?? null;
						const registerName = resolved?.registerName ?? null;
						chargeRepresentation(420 + cand.highMnemonic.length + cand.lowMnemonic.length + cand.pattern.length + Buffer.byteLength(peripheralName ?? "", "utf8") + Buffer.byteLength(registerName ?? "", "utf8"));
						if (cand.accessKind === "load") loadCount += 1;
						else if (cand.accessKind === "store") storeCount += 1;
						else matCount += 1;
						accesses.push({
							instruction_offset: cand.lowFileOffset,
							instruction_address: formatHexAddress(cand.lowAddress),
							mnemonic: cand.lowMnemonic,
							address_register: cand.baseRegister,
							access_kind: cand.accessKind,
							access_width_bytes: cand.accessWidthBytes,
							address: synthHex,
							physical_address: phys !== null ? formatHexAddress(phys) : null,
							region_kind: regionKind,
							architectural_block: null,
							peripheral_name: peripheralName,
							peripheral_base: resolved === null ? null : formatHexAddress(resolved.peripheralBase),
							register_offset: resolved === null ? null : formatHexAddress(resolved.registerOffset),
							register_name: registerName,
							source: {
								pattern: cand.pattern,
								high_offset: cand.highFileOffset,
								high_address: formatHexAddress(cand.highAddress),
								high_mnemonic: cand.highMnemonic
							}
						});
					}
				});
				const availableFromOffset = artifact.bytes - scanOffset;
				const coverageAcc = new CoverageAccumulator().recordComplete();
				if (decoded.consumedBytes < availableFromOffset) {
					const afterOffset = scanOffset + decoded.consumedBytes;
					const reason = decoded.stoppedByAddressEnd ? `Scanned ${String(decoded.consumedBytes)} bytes (${String(decoded.decodedInstructions)} instructions); later bytes would cross the end of the ${architecture} address space.` : boundedSlice.length < availableFromOffset ? `Scanned ${String(decoded.consumedBytes)} bytes within max_scan_bytes (${String(maxScanBytes)}); ${String(availableFromOffset - decoded.consumedBytes)} trailing byte(s) past offset ${String(afterOffset)} were not disassembled.` : `Scanned ${String(decoded.consumedBytes)} bytes; ${String(availableFromOffset - decoded.consumedBytes)} trailing byte(s) at end of file past offset ${String(afterOffset)} do not form a complete instruction.`;
					coverageAcc.recordOmission(reason);
					limitations.push(reason);
				}
				limitations.push("Linear split-immediate disassembly tracks forward register high-half state within max_window_instructions and clears tracking at branches; embedded data pools in code sections, indirect pointer tables, and DMA descriptors are not reconstructed as control-flow graphs.");
				if (!svdSupplied) {
					limitations.push("No svd_xml profile was supplied; MMIO classification relies on architectural peripheral address apertures rather than vendor peripheral declarations, and peripheral_name/register_name remain null.");
				}
				const peripheralGroups = buildMmioPeripheralGroups(accesses, chargeRepresentation);
				return ok({
					artifact,
					architecture,
					base_address: formatHexAddress(baseAddress),
					mmio_only: mmioOnly,
					scan_range: {
						start: scanOffset,
						end: scanOffset + decoded.consumedBytes
					},
					coverage: {
						status: coverageAcc.finalizeKnown(),
						available_from_offset_bytes: availableFromOffset
					},
					decoder: {
						kind: "split_immediate",
						decoded_instructions: decoded.decodedInstructions,
						max_window_instructions: maxWindowInstructions
					},
					counts: {
						candidate_accesses: candidateCount,
						mmio_accesses: mmioCount,
						loads: loadCount,
						stores: storeCount,
						address_materializations: matCount
					},
					svd_profile: {
						supplied: svdSupplied,
						peripheral_count: svdPeripherals.length,
						matched_access_count: svdMatched,
						exact_register_match_count: svdExactReg
					},
					accesses,
					peripheral_groups: peripheralGroups,
					anomalies,
					limitations
				});
			} catch (cause) {
				if (cause instanceof ParseFailureError && cause.failure.kind === "limit") {
					return err(cause);
				}
				throw cause;
			}
		};
	})))();
}

// dist/firmware/mmio/splitImmediateInspection.js
var FORMAT$1, alignmentInputError, addressRangeInputError, scanOffsetRangeError, inspectSplitImmediate;
function init_splitImmediateInspection() {
	return (init_splitImmediateInspection = __esmMin((() => {
		init_firmwareSvdXmlInputError();
		init_firmwareMmioSynthesisParser();
		init_firmwareSvdPeripherals();
		init_analysisErrorCore();
		init_result();
		init_resources();
		init_mmioInspection();
		FORMAT$1 = "firmware-mmio";
		alignmentInputError = (input, minAlign) => {
			const message = `scan_offset (${String(input.scan_offset)}) must be ${String(minAlign)}-byte aligned for ${input.architecture}.`;
			return new AnalysisInputError(OPERATION, {
				conformsToInputContract: true,
				userMessage: `Invalid scan_offset for ${OPERATION}: ${message}`,
				remediationAction: `Pass a ${String(minAlign)}-byte aligned scan_offset for ${input.architecture}, then retry.`,
				related: { parameters: ["scan_offset"] }
			}, [{
				path: ["scan_offset"],
				reason: "invalid_format",
				message,
				observed: {
					scan_offset: input.scan_offset,
					architecture: input.architecture,
					required_alignment_bytes: minAlign
				}
			}]);
		};
		addressRangeInputError = (input, baseAddress, maxAddress, minAlign) => {
			const baseExceeds = baseAddress > maxAddress;
			const message = baseExceeds ? `base_address (${input.base_address}) exceeds the ${input.architecture} address space (0x0..0x${maxAddress.toString(16)}).` : `base_address (${input.base_address}) + scan_offset (${String(input.scan_offset)}) overflows the ${input.architecture} address space.`;
			const field = baseExceeds ? "base_address" : "scan_offset";
			return new AnalysisInputError(OPERATION, {
				conformsToInputContract: true,
				userMessage: `Invalid address selection for ${OPERATION}: ${message}`,
				remediationAction: `Reduce base_address or scan_offset so at least one ${String(minAlign)}-byte instruction fits within 0x0..0x${maxAddress.toString(16)}, then retry.`,
				related: { parameters: ["base_address", "scan_offset"] }
			}, [{
				path: [field],
				reason: "out_of_range",
				message,
				observed: {
					base_address: input.base_address,
					scan_offset: input.scan_offset,
					architecture: input.architecture
				}
			}]);
		};
		scanOffsetRangeError = (input, fileBytes, minAlign) => {
			const maxOffset = fileBytes >= minAlign ? Math.floor((fileBytes - minAlign) / minAlign) * minAlign : null;
			const message = input.scan_offset >= fileBytes ? `Selected scan_offset (${String(input.scan_offset)}) starts at or beyond the end of the ${String(fileBytes)}-byte file.` : `Selected scan_offset (${String(input.scan_offset)}) leaves ${String(fileBytes - input.scan_offset)} byte(s) in the ${String(fileBytes)}-byte file; ${input.architecture} requires at least ${String(minAlign)} bytes.`;
			return new AnalysisInputError(OPERATION, {
				conformsToInputContract: true,
				userMessage: `Invalid scan_offset for ${OPERATION}: ${message}`,
				remediationAction: maxOffset !== null ? `Pass a ${String(minAlign)}-byte aligned scan_offset between 0 and ${String(maxOffset)} for this ${String(fileBytes)}-byte file, then retry.` : `The ${String(fileBytes)}-byte file at ${input.path} is smaller than one ${String(minAlign)}-byte ${input.architecture} instruction; select the complete firmware image or verify architecture.`,
				related: { parameters: ["scan_offset"] }
			}, [{
				path: ["scan_offset"],
				reason: "out_of_range",
				message,
				...maxOffset === null ? {} : { maximum: maxOffset },
				observed: {
					scan_offset: input.scan_offset,
					file_bytes: fileBytes,
					required_instruction_bytes: minAlign
				}
			}]);
		};
		inspectSplitImmediate = async (input, options, resources, fileSystem, progress) => {
			const minAlign = minimumMmioInstructionAlignment(input.architecture);
			const maxAddress = maxArchAddress(input.architecture);
			const baseAddress = BigInt(input.base_address);
			assertArtifactReadActive(options?.signal);
			if (input.scan_offset % minAlign !== 0) {
				throw alignmentInputError(input, minAlign);
			}
			const svdResult = input.svd_xml === undefined ? ok({
				peripherals: [],
				skipped: []
			}) : parseSvdPeripheralMap(input.svd_xml, {
				maxXmlNodes: input.max_svd_xml_nodes,
				maxExpandedChars: input.max_svd_expanded_chars
			});
			if (!svdResult.ok) {
				if (svdResult.error.kind === "limit") throw svdResult.error;
				throw firmwareSvdXmlInputError(OPERATION, svdResult.error, "disassemble split-immediate accesses");
			}
			if (baseAddress > maxAddress || baseAddress + BigInt(input.scan_offset) > maxAddress - BigInt(minAlign - 1)) {
				throw addressRangeInputError(input, baseAddress, maxAddress, minAlign);
			}
			return withStableArtifactHandle(input.path, input.max_file_bytes, {
				signal: options?.signal,
				...fileSystem === undefined ? {} : { fileSystem },
				resourceScope: resources,
				retainBytes: (size) => input.scan_offset === 0 ? Math.min(size, input.max_scan_bytes) : 0,
				onIdentity: (identity) => {
					progress.observed = identity;
				},
				onVerifiedResult: (value) => {
					progress.completed = value;
				}
			}, async (handle) => {
				assertArtifactReadActive(options?.signal);
				if (handle.size - input.scan_offset < minAlign && input.scan_offset > 0) {
					throw scanOffsetRangeError(input, handle.size, minAlign);
				}
				const scanSlice = input.scan_offset === 0 ? handle.prefix : await readAdmittedRange(FORMAT$1, handle, input.scan_offset, Math.min(handle.size - input.scan_offset, input.max_scan_bytes));
				assertArtifactReadActive(options?.signal);
				const parsed = parseFirmwareMmioSynthesis({
					artifact: {
						path: input.path,
						sha256: handle.sha256,
						bytes: handle.size
					},
					architecture: input.architecture,
					baseAddressHex: input.base_address,
					scanOffset: input.scan_offset,
					maxScanBytes: input.max_scan_bytes,
					maxWindowInstructions: input.max_window_instructions,
					maxRepresentationBytes: input.max_representation_bytes,
					mmioOnly: input.mmio_only,
					scanBytes: scanSlice,
					svdSupplied: input.svd_xml !== undefined,
					svdPeripherals: svdResult.value.peripherals,
					svdSkipped: svdResult.value.skipped
				});
				if (!parsed.ok) throw parsed.error;
				return parsed.value;
			});
		};
	})))();
}

// dist/firmware/mmio/FirmwareMmioProvider.js
var FORMAT, FirmwareMmioProvider, budgetLimit, mmioFailure;
function init_FirmwareMmioProvider() {
	return (init_FirmwareMmioProvider = __esmMin((() => {
		init_FirmwareFailures();
		init_parseFailureAnalysisError();
		init_firmwareMmio$1();
		init_investigationProviders();
		init_result();
		init_xmlDocument();
		init_classifyProviderFailure();
		init_resources();
		init_literalPoolInspection();
		init_mmioInspection();
		init_splitImmediateInspection();
		FORMAT = "firmware-mmio";
		FirmwareMmioProvider = class {
			identity = FIRMWARE_MMIO_PROVIDER;
			#resources = new ArtifactResourceScope();
			#fileSystem;
			constructor(options) {
				this.#fileSystem = options?.fileSystem;
			}
			close() {
				return closeArtifactScope(this.#resources, FIRMWARE_MMIO_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				const progress = {};
				const { architecture } = input;
				try {
					return await this.#resources.run(async () => ok(isLiteralPoolArchitecture(architecture) ? await inspectLiteralPools({
						...input,
						architecture
					}, options, this.#resources, progress) : await inspectSplitImmediate({
						...input,
						architecture
					}, options, this.#resources, this.#fileSystem, progress)));
				} catch (cause) {
					return err(mmioFailure(cause, input, progress));
				}
			}
		};
		budgetLimit = (parameter, effectiveValue, required) => ({
			...firmwareMmioBudgetLimit(parameter, effectiveValue),
			...typeof required === "number" && required <= FIRMWARE_MMIO_BUDGETS[parameter].maximum ? { required_value: required } : {}
		});
		mmioFailure = (cause, input, progress) => {
			return projectOfflineArtifactFailure(cause, {
				providerId: FIRMWARE_MMIO_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "firmware MMIO instruction stream",
				fallbackMessage: "Firmware MMIO inspection failed.",
				recognise: (failure) => {
					const depth = xmlElementDepthConstraint(OPERATION, undefined, failure);
					if (depth !== undefined) return depth;
					if (isParseLimit(failure, "cmsis-svd")) {
						const { name, required } = failure.failure.limit;
						if (name === "max_svd_expanded_chars") {
							return parseLimitConstraint(OPERATION, "memory", failure, {
								retryable: false,
								limit: budgetLimit("max_svd_expanded_chars", input.max_svd_expanded_chars, required)
							});
						}
						return parseLimitConstraint(OPERATION, "capacity", failure, {
							retryable: false,
							limit: budgetLimit("max_svd_xml_nodes", input.max_svd_xml_nodes, required)
						});
					}
					if (isParseLimit(failure, FORMAT)) {
						return parseLimitConstraint(OPERATION, "memory", failure, {
							retryable: false,
							limit: budgetLimit("max_representation_bytes", input.max_representation_bytes, failure.failure.limit.required)
						});
					}
					return undefined;
				},
				fileSize: (failure) => firmwareInputFileSizeConstraint(OPERATION, FORMAT, failure, firmwareMmioBudgetLimit("max_file_bytes", input.max_file_bytes), FIRMWARE_MMIO_BUDGETS.max_file_bytes.maximum)
			}, progress.observed, progress.completed);
		};
	})))();
}

// dist/composition/binaryDiagnostics/firmwareMmio.js
var createFirmwareMmioService;
function init_firmwareMmio() {
	return (init_firmwareMmio = __esmMin((() => {
		init_FirmwareMmioService();
		init_FirmwareMmioProvider();
		createFirmwareMmioService = () => new FirmwareMmioService(new FirmwareMmioProvider());
	})))();
}

init_firmwareMmio();
export { createFirmwareMmioService };