import { X509Certificate } from "node:crypto";
import { sha256Hex } from "../kernel/sha256Hex.js";
const attempt = (read) => {
    try {
        return read();
    }
    catch {
        return null;
    }
};
export const certificateFacts = (der) => {
    const cert = attempt(() => {
        const pem = `-----BEGIN CERTIFICATE-----\n${Buffer.from(der).toString("base64")}\n-----END CERTIFICATE-----\n`;
        const parsed = new X509Certificate(pem);
        return parsed.raw.equals(Buffer.from(der)) ? parsed : null;
    });
    return {
        sha256_fingerprint: sha256Hex(der),
        subject: cert?.subject ?? null,
        issuer: cert?.issuer ?? null,
        serial_number: cert?.serialNumber ?? null,
        not_before: cert ? attempt(() => cert.validFromDate.toISOString()) : null,
        not_after: cert ? attempt(() => cert.validToDate.toISOString()) : null,
        public_key_algorithm: cert
            ? attempt(() => cert.publicKey.asymmetricKeyType ?? null)
            : null,
    };
};
/**
 * Serialized bytes per DER byte of a distinguished name. RFC 2253 escapes a
 * byte as `\XX` or `\"`, which JSON-escapes to 4 bytes (measured with the
 * platform parser); the serial's hex is 2 bytes per DER byte, and the
 * subject, issuer and serial are disjoint parts of the DER.
 */
const DN_EXPANSION = 4;
export const certificateBytes = (der) => 256 + DN_EXPANSION * (der?.length ?? 0);
export const certificateSummaryBytes = (der) => 128 + DN_EXPANSION * der.length;
export const jsonStringBytes = (text) => 2 + 6 * text.length;
