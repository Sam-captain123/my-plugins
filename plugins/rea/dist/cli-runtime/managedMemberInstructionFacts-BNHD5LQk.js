import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/domain/managed/managedMemberInstructionFacts.js
var isManagedMemberReferenceInstruction, isManagedUserStringLoad;
function init_managedMemberInstructionFacts() {
	return (init_managedMemberInstructionFacts = __esmMin((() => {
		isManagedMemberReferenceInstruction = (instruction) => instruction.opcode !== "ldtoken" && instruction.operand !== null && (instruction.operand_kind === "method" || instruction.operand_kind === "field");
		isManagedUserStringLoad = (opcode) => opcode === "ldstr";
	})))();
}

export { init_managedMemberInstructionFacts, isManagedMemberReferenceInstruction, isManagedUserStringLoad };