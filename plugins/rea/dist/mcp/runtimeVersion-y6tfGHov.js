import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { satisfies } from "semver";

// dist/domain/runtimeVersion.js
var SUPPORTED_NODE_VERSION_RANGE, SUPPORTED_NODE_VERSION_PROSE, supportsNodeVersion, reportedRuntimeVersion, javaScriptRuntime, supportsJavaScriptRuntime;
function init_runtimeVersion() {
	return (init_runtimeVersion = __esmMin((() => {
		SUPPORTED_NODE_VERSION_RANGE = "^22.23.4 || ^24.22.1 || >=26.12.1";
		SUPPORTED_NODE_VERSION_PROSE = "Node.js 22.x (>=22.23.4), 24.x (>=24.22.1), or 26.12.1+";
		supportsNodeVersion = (version) => satisfies(version, SUPPORTED_NODE_VERSION_RANGE);
		reportedRuntimeVersion = (runtime) => {
			const { id, version } = runtime;
			if (id === "node") return {
				id,
				version
			};
			return {
				id,
				version,
				node_compatibility_version: runtime.nodeCompatibilityVersion
			};
		};
		javaScriptRuntime = (versions) => versions.bun === undefined ? {
			id: "node",
			version: versions.node
		} : {
			id: "bun",
			version: versions.bun,
			nodeCompatibilityVersion: versions.node
		};
		supportsJavaScriptRuntime = (runtime) => supportsNodeVersion(runtime.id === "node" ? runtime.version : runtime.nodeCompatibilityVersion);
	})))();
}

export { supportsJavaScriptRuntime as a, reportedRuntimeVersion as i, init_runtimeVersion as n, javaScriptRuntime as r, SUPPORTED_NODE_VERSION_RANGE as t };