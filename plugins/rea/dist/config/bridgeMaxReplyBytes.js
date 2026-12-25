import { positiveDecimalIntegerSchema } from "../domain/positiveDecimalInteger.js";
import { analysisSettingLimit } from "../domain/analysisSettingDefinitions.js";
import { AnalysisResourceConstraintError } from "../domain/analysisErrorCore.js";
import { readRuntimeSetting } from "./runtimeAnalysisSettings.js";
import { DEFAULT_BRIDGE_MAX_REPLY_BYTES, MAXIMUM_BRIDGE_MAX_REPLY_BYTES, MINIMUM_BRIDGE_MAX_REPLY_BYTES, } from "../domain/analysisResourceLimits.js";
export const BRIDGE_MAX_REPLY_BYTES_SETTING = "REA_BRIDGE_MAX_REPLY_BYTES";
export const DEFAULT_BRIDGE_MAX_REPLY = {
    maximumBytes: DEFAULT_BRIDGE_MAX_REPLY_BYTES,
    source: "default",
};
export const admitBridgeReplyLimit = (limit) => readRuntimeSetting(() => ({
    maximumBytes: limit.maximumBytes,
    source: limit.source,
}));
const bridgeMaxReplyBytesConstraint = `${BRIDGE_MAX_REPLY_BYTES_SETTING} must be a positive decimal integer from ${String(MINIMUM_BRIDGE_MAX_REPLY_BYTES)} to ${String(MAXIMUM_BRIDGE_MAX_REPLY_BYTES)} bytes; the default is ${String(DEFAULT_BRIDGE_MAX_REPLY_BYTES)} bytes (256 MiB). A value below ${String(MINIMUM_BRIDGE_MAX_REPLY_BYTES)} bytes cannot carry a bridge handshake or a full inventory page, and a larger value cannot be decoded as one string.`;
export const bridgeMaxReplyBytesSchema = positiveDecimalIntegerSchema(MINIMUM_BRIDGE_MAX_REPLY_BYTES, MAXIMUM_BRIDGE_MAX_REPLY_BYTES, bridgeMaxReplyBytesConstraint);
export const bridgeReplyOversizeError = (peer, limit, observedBytes) => {
    return new AnalysisResourceConstraintError(`${peer.toLowerCase()}_bridge_reply`, "transport", `${peer} bridge reply exceeded the ${String(limit.maximumBytes)}-byte reply limit: one reply line reached ${String(observedBytes)} bytes, and REA stopped reading it and discarded the bridge connection.`, { max_reply_bytes: limit.maximumBytes, observed_bytes: observedBytes }, {
        retryable: false,
        limit: analysisSettingLimit("bridge.max_reply_bytes", limit.maximumBytes, limit.source),
    });
};
