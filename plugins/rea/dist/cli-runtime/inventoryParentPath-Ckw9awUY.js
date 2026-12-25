import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/domain/inventoryParentPath.js
var parentPath;
function init_inventoryParentPath() {
	return (init_inventoryParentPath = __esmMin((() => {
		parentPath = (path) => path.slice(0, Math.max(0, path.lastIndexOf("/")));
	})))();
}

export { init_inventoryParentPath, parentPath };