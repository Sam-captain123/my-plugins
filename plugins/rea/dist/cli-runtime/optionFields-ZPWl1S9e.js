import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";

// dist/cli/optionFields.js
var optionFlagName, optionKeysByFlag, declaredOptionType, isCountOption;
function init_optionFields() {
	return (init_optionFields = __esmMin((() => {
		optionFlagName = (key) => key === "evidence_output" ? key : key.replaceAll("_", "-").replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`);
		optionKeysByFlag = (keys) => {
			const flags = new Map(keys.map((key) => [optionFlagName(key), key]));
			for (const key of keys) if (key.includes("_") && !flags.has(key)) flags.set(key, key);
			return flags;
		};
		declaredOptionType = (field) => {
			let current = field;
			for (let inner = Reflect.get(current.def, "innerType"); inner instanceof z.ZodType; inner = Reflect.get(current.def, "innerType")) current = inner;
			return current;
		};
		isCountOption = (field) => field.meta()?.count === true;
	})))();
}

export { declaredOptionType, init_optionFields, isCountOption, optionFlagName, optionKeysByFlag };