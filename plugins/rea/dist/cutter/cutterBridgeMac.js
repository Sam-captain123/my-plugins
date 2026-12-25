import { createHmac } from "node:crypto";
export const cutterBridgeMac = (token, parts) => {
    const mac = createHmac("sha256", token);
    for (const part of parts)
        mac.update(part);
    return mac.digest();
};
