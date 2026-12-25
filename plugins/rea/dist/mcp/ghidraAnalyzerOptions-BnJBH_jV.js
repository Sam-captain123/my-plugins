import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { i as init_canonicalOrdering, t as compareUtf16Strings } from "./canonicalOrdering-DX_Y2CD_.js";
import { basename, isAbsolute } from "node:path";
import { z } from "zod";

// dist/config/ghidraExistingProject.js
var GHIDRA_PACKED_PROGRAM_RECOVERY, ghidraProjectPathSchema, ghidraProgramNameSchema;
function init_ghidraExistingProject() {
	return (init_ghidraExistingProject = __esmMin((() => {
		GHIDRA_PACKED_PROGRAM_RECOVERY = "A .gzf is a packed program, not a .gpr project. Import it into a new project with Ghidra analyzeHeadless <project-directory> <project-name> -import <file.gzf> -noanalysis; select its .gpr and, if needed, set REA_GHIDRA_PROGRAM_NAME to the imported program name.";
		ghidraProjectPathSchema = z.string().min(1).refine(isAbsolute, "Ghidra project path must be absolute").superRefine((path, context) => {
			if (path.endsWith(".gpr") && basename(path).length > 4) return;
			context.addIssue({
				code: "custom",
				message: path.toLowerCase().endsWith(".gzf") ? GHIDRA_PACKED_PROGRAM_RECOVERY : "Select an expanded .gpr project marker; restore .grez archives first"
			});
		});
		ghidraProgramNameSchema = z.string().min(1).refine((name) => name.trim().length > 0 && !name.startsWith("-") && !/[\\/\0*?]/u.test(name), "Select one exact program name in the project root, without paths, flags or wildcards");
	})))();
}

// dist/config/ghidraDisabledAnalyzers.js
var MAX_GHIDRA_DISABLED_ANALYZER_NAMES, MAX_GHIDRA_DISABLED_ANALYZER_NAME_LENGTH, ghidraAnalyzerNamePattern, ghidraDisabledAnalyzersSchema;
function init_ghidraDisabledAnalyzers() {
	return (init_ghidraDisabledAnalyzers = __esmMin((() => {
		MAX_GHIDRA_DISABLED_ANALYZER_NAMES = 32;
		MAX_GHIDRA_DISABLED_ANALYZER_NAME_LENGTH = 120;
		ghidraAnalyzerNamePattern = /^[A-Za-z0-9][A-Za-z0-9 ._()-]*$/u;
		ghidraDisabledAnalyzersSchema = z.string().transform((value) => value.split(",").map((name) => name.trim()).filter((name) => name.length > 0)).refine((names) => names.length <= 32, `must list at most ${32} analyzer names`).refine((names) => names.every((name) => name.length <= 120), `must keep every analyzer name at most ${120} characters`).refine((names) => names.every((name) => ghidraAnalyzerNamePattern.test(name)), "must be Ghidra analyzer names starting with a letter or digit and containing only letters, digits, spaces, periods, underscores, hyphens, and parentheses").transform((names) => names.length === 0 ? undefined : names);
	})))();
}

// dist/config/ghidraAnalyzerOptions.js
var MAX_GHIDRA_ANALYZER_OPTIONS, MAX_GHIDRA_ANALYZER_OPTION_NAME_LENGTH, MAX_GHIDRA_ANALYZER_OPTION_STRING_LENGTH, ghidraOptionNameSchema, ghidraAnalyzerOptionValueSchema, ghidraAnalyzerOptionsObjectSchema, ghidraAnalyzerOptionsSchema;
function init_ghidraAnalyzerOptions() {
	return (init_ghidraAnalyzerOptions = __esmMin((() => {
		init_canonicalOrdering();
		MAX_GHIDRA_ANALYZER_OPTIONS = 32;
		MAX_GHIDRA_ANALYZER_OPTION_NAME_LENGTH = 120;
		MAX_GHIDRA_ANALYZER_OPTION_STRING_LENGTH = 1024;
		ghidraOptionNameSchema = z.string().min(1).max(120).refine((name) => name.trim() === name && !/\p{Cc}/u.test(name), "must be an exact Ghidra name without leading or trailing whitespace or control characters");
		ghidraAnalyzerOptionValueSchema = z.union([
			z.boolean(),
			z.number().refine((value) => !Number.isInteger(value) || Number.isSafeInteger(value), "must write an integer beyond ±(2^53 - 1) as a decimal string"),
			z.string().max(MAX_GHIDRA_ANALYZER_OPTION_STRING_LENGTH).refine((value) => !value.includes("\0"), "must not contain NUL")
		]);
		ghidraAnalyzerOptionsObjectSchema = z.record(ghidraOptionNameSchema, z.record(ghidraOptionNameSchema, ghidraAnalyzerOptionValueSchema));
		ghidraAnalyzerOptionsSchema = z.string().transform((value, context) => {
			try {
				return JSON.parse(value);
			} catch {
				context.addIssue({
					code: "custom",
					message: "must be a JSON object such as {\"Analyzer Name\":{\"Option Name\":false}}"
				});
				return z.NEVER;
			}
		}).pipe(ghidraAnalyzerOptionsObjectSchema).transform((analyzers) => Object.entries(analyzers).flatMap(([analyzer, options]) => Object.entries(options).map(([option, value]) => ({
			analyzer,
			option,
			value
		}))).sort((left, right) => compareUtf16Strings(left.analyzer, right.analyzer) || compareUtf16Strings(left.option, right.option))).refine((options) => options.length <= 32, `must set at most ${32} analyzer options`).transform((options) => options.length === 0 ? undefined : options);
	})))();
}

export { init_ghidraDisabledAnalyzers as a, init_ghidraExistingProject as c, ghidraDisabledAnalyzersSchema as i, ghidraAnalyzerOptionsSchema as n, ghidraProgramNameSchema as o, init_ghidraAnalyzerOptions as r, ghidraProjectPathSchema as s, ghidraAnalyzerOptionValueSchema as t };