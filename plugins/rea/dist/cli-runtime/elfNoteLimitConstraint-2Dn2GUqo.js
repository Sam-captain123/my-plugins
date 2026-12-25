import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { fixedAllowanceOptions, init_fixedAllowanceRemediation } from "./cliOutput-BEhRRYpR.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { elfReadBudgetLimit, init_elfReadBudgets } from "./peResources-uBUMet7x.js";
import { elfSectionNameBudget, init_elfSectionNameTable } from "./elfSectionNameTable-BmXW7Ggz.js";
import { ELF_NOTE_TEXT_ALLOWANCE, init_ElfNoteParser } from "./ElfNoteParser-wQ9BRNjF.js";

// dist/native/elf/elfNoteLimitConstraint.js
var elfNoteLimitConstraint;
function init_elfNoteLimitConstraint() {
	return (init_elfNoteLimitConstraint = __esmMin((() => {
		init_fixedAllowanceRemediation();
		init_elfReadBudgets();
		init_elfSectionNameTable();
		init_parseFailureAnalysisError();
		init_ElfNoteParser();
		elfNoteLimitConstraint = (operation, failure, input, budgets) => {
			const sectionNameBudget = elfSectionNameBudget(failure);
			if (isParseLimit(failure, "elf") && sectionNameBudget !== undefined) return parseLimitConstraint(operation, "memory", failure, {
				retryable: false,
				limit: elfReadBudgetLimit(budgets, "max_file_bytes", input.max_file_bytes, sectionNameBudget.required)
			});
			if (!isParseLimit(failure, "elf-notes")) return undefined;
			const entryBudget = failure.failure.limit.name === "max_entries";
			return parseLimitConstraint(operation, entryBudget ? "capacity" : "memory", failure, entryBudget ? {
				retryable: false,
				limit: elfReadBudgetLimit(budgets, "max_entries", input.max_entries)
			} : fixedAllowanceOptions(ELF_NOTE_TEXT_ALLOWANCE, "parser", {
				limit: failure.failure.limit.maximum,
				unit: "bytes"
			}));
		};
	})))();
}

export { elfNoteLimitConstraint, init_elfNoteLimitConstraint };