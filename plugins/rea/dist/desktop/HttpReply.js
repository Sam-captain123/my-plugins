import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
export const awaitHttpReply = (url, init, signal) => new Promise((resolve, reject) => {
    const body = init.body ?? "";
    (url.protocol === "https:" ? httpsRequest : httpRequest)(url, {
        method: init.method,
        headers: {
            ...init.headers,
            "content-length": String(Buffer.byteLength(body)),
        },
        signal,
    }, (message) => resolve({ status: message.statusCode ?? 0, body: message }))
        .on("error", reject)
        .end(body);
});
