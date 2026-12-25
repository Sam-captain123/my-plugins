import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";

// dist/cli/cliResources.js
var cliResources_exports = /* @__PURE__ */ __exportAll({
	closeCliResources: () => closeCliResources,
	createCliResourceCloser: () => createCliResourceCloser
});
var closers, ownCliProcessResource, throwCleanupFailures, registerCliScopeCleanup, settleCliResources, closeCliResources, createCliResourceCloser;
function init_cliResources() {
	return (init_cliResources = __esmMin((() => {
		closers = new Map();
		ownCliProcessResource = (name, close) => {
			if (!closers.has(name)) closers.set(name, close);
		};
		throwCleanupFailures = (failures, message) => {
			if (failures.length === 1) throw failures[0];
			if (failures.length > 1) throw new AggregateError(failures, message);
		};
		registerCliScopeCleanup = (name, failureMessage) => {
			const scopes = new Set();
			ownCliProcessResource(name, async () => {
				const failures = [];
				for (const scope of scopes) {
					try {
						await scope.close();
						scopes.delete(scope);
					} catch (cause) {
						failures.push(cause);
					}
				}
				throwCleanupFailures(failures, failureMessage);
			});
			return (scope) => {
				scopes.add(scope);
			};
		};
		settleCliResources = async (owners) => {
			const results = await Promise.allSettled(owners.map((close) => Promise.resolve().then(close)));
			const failures = results.flatMap((result) => result.status === "rejected" ? [result.reason] : []);
			throwCleanupFailures(failures, "CLI resource cleanup failed");
		};
		closeCliResources = () => settleCliResources([...closers.values()]);
		createCliResourceCloser = (...owners) => {
			let closing;
			return () => {
				closing ??= settleCliResources(owners).finally(() => {
					closing = undefined;
				});
				return closing;
			};
		};
	})))();
}

export { cliResources_exports, closeCliResources, init_cliResources, ownCliProcessResource, registerCliScopeCleanup };