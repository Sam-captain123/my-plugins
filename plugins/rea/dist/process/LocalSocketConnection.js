import { addAbortListener } from "node:events";
import { createConnection } from "node:net";
import { err, ok } from "../domain/result.js";
/** Open one local socket and hand it to the caller only after connection. */
export const connectLocalSocketOnce = (target, signal) => signal.aborted
    ? Promise.resolve(err({ kind: "cancelled", reason: signal.reason }))
    : new Promise((resolve) => {
        let socket;
        try {
            socket =
                "path" in target
                    ? createConnection(target.path)
                    : createConnection({ host: target.host, port: target.port });
        }
        catch (cause) {
            if (!(cause instanceof Error))
                throw cause;
            resolve(err({ kind: "error", cause }));
            return;
        }
        const detach = () => {
            socket.off("connect", onConnect);
            socket.off("error", onError);
            listener[Symbol.dispose]();
        };
        const onConnect = () => {
            detach();
            resolve(ok(socket));
        };
        const onError = (cause) => {
            detach();
            socket.destroy();
            resolve(err({ kind: "error", cause }));
        };
        const onAbort = () => {
            detach();
            socket.destroy();
            resolve(err({ kind: "cancelled", reason: signal.reason }));
        };
        socket.once("connect", onConnect);
        socket.once("error", onError);
        const listener = addAbortListener(signal, onAbort);
        if (signal.aborted)
            onAbort();
    });
