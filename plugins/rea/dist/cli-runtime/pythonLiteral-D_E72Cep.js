import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/domain/pythonLiteral.js
var pythonLiteral;
function init_pythonLiteral() {
	return (init_pythonLiteral = __esmMin((() => {
		pythonLiteral = (value) => {
			if (value === null) return "None";
			if (typeof value === "boolean") return value ? "True" : "False";
			if (typeof value !== "object") return JSON.stringify(value);
			if (Array.isArray(value)) return `[${value.map(pythonLiteral).join(", ")}]`;
			return `{${Object.entries(value).filter(([, item]) => item !== undefined).map(([key, item]) => `${JSON.stringify(key)}: ${pythonLiteral(item)}`).join(", ")}}`;
		};
	})))();
}

export { init_pythonLiteral, pythonLiteral };