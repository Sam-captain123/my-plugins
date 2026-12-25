import { PassThrough } from "node:stream";
import { isJSONRPCErrorResponse, isJSONRPCNotification, isJSONRPCRequest, isJSONRPCResultResponse, serializeMessage, } from "@modelcontextprotocol/server";
import { StdioServerTransport, serveStdio, } from "@modelcontextprotocol/server/stdio";
/** Wait budget for admitted requests and output after stdin EOF. */
export const STDIO_EOF_DRAIN_TIMEOUT_MS = 30_000;
/**
 * Stdio transport that drains already-admitted JSON-RPC requests when `stdin`
 * reaches EOF, while still closing immediately on explicit owner `close()`
 * (such as `SIGINT`/`SIGTERM`).
 */
export class DrainingStdioTransport {
    stdin;
    stdout;
    proxyInput = new PassThrough();
    inner;
    drainTimeoutMs;
    onDrainTimeout;
    onDeliveryError;
    pendingWrites = new Set();
    deliveryFailed = false;
    pendingCounts = new Map();
    sendingCounts = new Map();
    activeSends = 0;
    started = false;
    closed = false;
    stdinEnded = false;
    drainTimer;
    onclose;
    onerror;
    onmessage;
    constructor(stdin = process.stdin, stdout = process.stdout, options) {
        this.stdin = stdin;
        this.stdout = stdout;
        this.drainTimeoutMs = options?.drainTimeoutMs ?? STDIO_EOF_DRAIN_TIMEOUT_MS;
        this.onDrainTimeout = options?.onDrainTimeout;
        this.onDeliveryError = options?.onDeliveryError;
        this.inner = new StdioServerTransport(this.proxyInput, stdout, options?.maxBufferSize === undefined
            ? undefined
            : { maxBufferSize: options.maxBufferSize });
    }
    abortWrites(error) {
        for (const settle of this.pendingWrites)
            settle(error);
    }
    failDelivery(error) {
        if (this.closed || this.deliveryFailed)
            return;
        this.deliveryFailed = true;
        this.onDeliveryError?.(error);
        this.onerror?.(error);
        void this.close().catch(() => undefined);
    }
    onStdoutClose = () => {
        if (this.pendingWrites.size > 0)
            this.failDelivery(new Error("MCP stdout closed before write acknowledgement"));
    };
    onStdoutError = (error) => {
        this.failDelivery(error);
    };
    /** Own write settlement: SDK close does not settle a send waiting for drain. */
    writeMessage(message) {
        return new Promise((resolve, reject) => {
            let settled = false;
            const settle = (error) => {
                if (settled)
                    return;
                settled = true;
                this.pendingWrites.delete(settle);
                if (error)
                    reject(error);
                else
                    resolve();
            };
            this.pendingWrites.add(settle);
            try {
                this.stdout.write(serializeMessage(message), (error) => {
                    if (settled)
                        return;
                    settle(error);
                    if (error)
                        this.failDelivery(error);
                });
            }
            catch (cause) {
                const error = cause instanceof Error ? cause : new Error(String(cause));
                settle(error);
                this.failDelivery(error);
            }
        });
    }
    onStdinError = (error) => {
        this.onerror?.(error);
        void this.close().catch(() => undefined);
    };
    onStdinEnd = () => {
        if (this.stdinEnded || this.closed)
            return;
        this.stdinEnded = true;
        // Allow any buffered frames piped to proxyInput to dispatch before checking pendingCounts.
        setImmediate(() => {
            if (this.closed)
                return;
            if (this.pendingCounts.size === 0 && this.activeSends === 0) {
                this.finishDrain();
                return;
            }
            // Keep the timer referenced while draining so a hung unresolved promise
            // cannot let Node exit 0 before the timeout diagnostic runs.
            this.drainTimer = setTimeout(() => {
                if (this.closed)
                    return;
                const remaining = [...this.pendingCounts.values()].reduce((sum, count) => sum + count, 0);
                this.onDrainTimeout?.(remaining);
                void this.close().catch(() => undefined);
            }, this.drainTimeoutMs);
        });
    };
    finishDrain() {
        if (this.closed)
            return;
        if (this.drainTimer !== undefined) {
            clearTimeout(this.drainTimer);
            this.drainTimer = undefined;
        }
        this.proxyInput.end();
    }
    trackPending(id) {
        this.pendingCounts.set(id, (this.pendingCounts.get(id) ?? 0) + 1);
    }
    cancelPending(id) {
        const pending = this.pendingCounts.get(id) ?? 0;
        const sending = this.sendingCounts.get(id) ?? 0;
        if (pending > sending)
            this.settlePending(id);
    }
    settlePending(id) {
        const count = this.pendingCounts.get(id);
        if (count !== undefined) {
            if (count <= 1)
                this.pendingCounts.delete(id);
            else
                this.pendingCounts.set(id, count - 1);
        }
        if (this.stdinEnded &&
            this.pendingCounts.size === 0 &&
            this.activeSends === 0)
            this.finishDrain();
    }
    detachStdin() {
        this.stdin.unpipe(this.proxyInput);
        this.stdin.off("error", this.onStdinError);
        this.stdin.off("end", this.onStdinEnd);
        this.stdin.off("close", this.onStdinEnd);
        if (this.stdin.listenerCount("data") === 0)
            this.stdin.pause();
    }
    async start() {
        if (this.closed)
            throw new Error("MCP stdio transport closed");
        if (this.started)
            throw new Error("DrainingStdioTransport already started");
        this.started = true;
        this.inner.onmessage = (message) => {
            if (isJSONRPCRequest(message)) {
                this.trackPending(message.id);
            }
            else if (isJSONRPCNotification(message) &&
                message.method === "notifications/cancelled") {
                const cancelledId = message.params?.["requestId"];
                if (typeof cancelledId === "string" || typeof cancelledId === "number")
                    this.cancelPending(cancelledId);
            }
            this.onmessage?.(message);
        };
        this.inner.onerror = (error) => {
            this.onerror?.(error);
        };
        this.inner.onclose = () => {
            this.clearClosedState();
            this.onclose?.();
        };
        this.stdout.on("error", this.onStdoutError);
        this.stdout.on("close", this.onStdoutClose);
        try {
            await this.inner.start();
        }
        catch (cause) {
            this.stdout.off("error", this.onStdoutError);
            this.stdout.off("close", this.onStdoutClose);
            throw cause;
        }
        if (this.closed)
            return;
        this.stdin.pipe(this.proxyInput, { end: false });
        this.stdin.on("error", this.onStdinError);
        this.stdin.on("end", this.onStdinEnd);
        this.stdin.on("close", this.onStdinEnd);
        if (this.stdin.readableEnded || this.stdin.destroyed)
            setImmediate(this.onStdinEnd);
    }
    async send(message, _options) {
        if (this.closed)
            throw new Error("MCP stdio transport closed");
        const responseId = (isJSONRPCResultResponse(message) || isJSONRPCErrorResponse(message)) &&
            message.id !== undefined
            ? message.id
            : undefined;
        this.activeSends += 1;
        if (responseId !== undefined)
            this.sendingCounts.set(responseId, (this.sendingCounts.get(responseId) ?? 0) + 1);
        try {
            await this.writeMessage(message);
        }
        finally {
            this.activeSends = Math.max(0, this.activeSends - 1);
            if (responseId !== undefined) {
                const sending = this.sendingCounts.get(responseId);
                if (sending !== undefined) {
                    if (sending <= 1)
                        this.sendingCounts.delete(responseId);
                    else
                        this.sendingCounts.set(responseId, sending - 1);
                }
                this.settlePending(responseId);
            }
            else if (this.stdinEnded &&
                this.pendingCounts.size === 0 &&
                this.activeSends === 0) {
                this.finishDrain();
            }
        }
    }
    clearClosedState() {
        this.closed = true;
        this.abortWrites(new Error("MCP stdio transport closed"));
        // The SDK retains its own guard for errors from already queued writes.
        this.stdout.off("error", this.onStdoutError);
        this.stdout.off("close", this.onStdoutClose);
        if (this.drainTimer !== undefined) {
            clearTimeout(this.drainTimer);
            this.drainTimer = undefined;
        }
        this.detachStdin();
        this.pendingCounts.clear();
        this.sendingCounts.clear();
        this.activeSends = 0;
    }
    async close() {
        if (this.closed)
            return;
        this.clearClosedState();
        this.proxyInput.destroy();
        await this.inner.close();
    }
}
/** Create a stdio server that drains admitted requests on stdin EOF. */
export const createDrainingStdioServe = (onDrainTimeout = (remaining) => {
    process.exitCode = 1;
    process.stderr.write(`MCP stdio drain timed out with ${remaining} unanswered request(s).\n`);
}, onDeliveryError = () => {
    process.exitCode = 1;
}) => (factory, options) => serveStdio(factory, {
    ...options,
    transport: new DrainingStdioTransport(process.stdin, process.stdout, {
        onDrainTimeout,
        onDeliveryError,
    }),
});
