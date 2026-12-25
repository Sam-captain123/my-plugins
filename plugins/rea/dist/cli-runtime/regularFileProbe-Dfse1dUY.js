import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { accessSync, constants, statSync } from "node:fs";

// dist/filesystem/regularFileProbe.js
var isRegularFileSync, isExecutableFileSync;
function init_regularFileProbe() {
	return (init_regularFileProbe = __esmMin((() => {
		isRegularFileSync = (path) => {
			try {
				return statSync(path).isFile();
			} catch {
				return false;
			}
		};
		isExecutableFileSync = (path) => {
			try {
				accessSync(path, constants.X_OK);
			} catch {
				return false;
			}
			return isRegularFileSync(path);
		};
	})))();
}

export { init_regularFileProbe, isExecutableFileSync, isRegularFileSync };