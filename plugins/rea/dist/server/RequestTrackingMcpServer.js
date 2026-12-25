import { McpServer, } from "@modelcontextprotocol/server";
/** Tracks tools automatically; other resource-using MCP callbacks use runRequest. */
export class RequestTrackingMcpServer extends McpServer {
    #calls = new Set();
    #drains = new Set();
    #tracking = false;
    /** HTTP sessions share resources across transports; stdio keeps the SDK's original behavior. */
    enableRequestTracking() {
        this.#tracking = true;
    }
    registerTool(name, config, callback) {
        // The SDK calls a schema-less callback with context alone, and a schema'd
        // callback with (validated input, context). Narrow its conditional type at
        // the same inputSchema discriminant used by the SDK.
        const tracked = config.inputSchema === undefined
            ? (context) => this.runRequest(context.mcpReq.signal, () => callback(context))
            : (args, context) => this.runRequest(context.mcpReq.signal, () => callback(args, context));
        return super.registerTool(name, config, tracked);
    }
    /** Retain HTTP dispatch, tool and completion work under the HTTP owner's shared drain. */
    runRequest(signal, callback) {
        if (!this.#tracking)
            return callback();
        // SDK validation can finish after its transport closed. Such a callback
        // must never start work against the next session's shared resources.
        const call = Promise.resolve().then(() => {
            signal?.throwIfAborted();
            return callback();
        });
        this.#calls.add(call);
        return call.finally(() => {
            this.#calls.delete(call);
            if (this.#calls.size === 0 && this.#drains.size > 0) {
                // Recheck after already queued continuations can register nested work.
                queueMicrotask(() => {
                    if (this.#calls.size === 0)
                        for (const wake of this.#drains)
                            wake();
                });
            }
        });
    }
    /** Wait for running handlers, including their finally blocks; a timeout retains ownership. */
    async drainRequests(timeoutMs) {
        if (this.#calls.size === 0)
            return true;
        // A timed-out session can retry while the same handler is still running.
        // Keep only live waiters, without attaching reactions to the handler on each retry.
        return new Promise((resolve) => {
            let timer;
            const finish = (drained) => {
                this.#drains.delete(wake);
                clearTimeout(timer);
                resolve(drained);
            };
            const wake = () => finish(true);
            this.#drains.add(wake);
            if (timeoutMs !== undefined)
                timer = setTimeout(() => finish(false), timeoutMs);
        });
    }
}
