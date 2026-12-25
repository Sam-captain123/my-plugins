import { n as __exportAll, t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { McpServer } from "@modelcontextprotocol/server";

// dist/server/RequestTrackingMcpServer.js
var RequestTrackingMcpServer_exports = /* @__PURE__ */ __exportAll({ RequestTrackingMcpServer: () => RequestTrackingMcpServer });
var RequestTrackingMcpServer;
function init_RequestTrackingMcpServer() {
	return (init_RequestTrackingMcpServer = __esmMin((() => {
		RequestTrackingMcpServer = class extends McpServer {
			#calls = new Set();
			#drains = new Set();
			#tracking = false;
			/** HTTP sessions share resources across transports; stdio keeps the SDK's original behavior. */
			enableRequestTracking() {
				this.#tracking = true;
			}
			registerTool(name, config, callback) {
				const tracked = config.inputSchema === undefined ? (context) => this.runRequest(context.mcpReq.signal, () => callback(context)) : (args, context) => this.runRequest(context.mcpReq.signal, () => callback(args, context));
				return super.registerTool(name, config, tracked);
			}
			/** Retain HTTP dispatch, tool and completion work under the HTTP owner's shared drain. */
			runRequest(signal, callback) {
				if (!this.#tracking) return callback();
				const call = Promise.resolve().then(() => {
					signal?.throwIfAborted();
					return callback();
				});
				this.#calls.add(call);
				return call.finally(() => {
					this.#calls.delete(call);
					if (this.#calls.size === 0 && this.#drains.size > 0) {
						queueMicrotask(() => {
							if (this.#calls.size === 0) for (const wake of this.#drains) wake();
						});
					}
				});
			}
			/** Wait for running handlers, including their finally blocks; a timeout retains ownership. */
			async drainRequests(timeoutMs) {
				if (this.#calls.size === 0) return true;
				return new Promise((resolve) => {
					let timer;
					const finish = (drained) => {
						this.#drains.delete(wake);
						clearTimeout(timer);
						resolve(drained);
					};
					const wake = () => finish(true);
					this.#drains.add(wake);
					if (timeoutMs !== undefined) timer = setTimeout(() => finish(false), timeoutMs);
				});
			}
		};
	})))();
}

export { RequestTrackingMcpServer_exports as n, init_RequestTrackingMcpServer as r, RequestTrackingMcpServer as t };