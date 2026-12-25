import { ParseFailureError } from "../../domain/parseFailure.js";
export const CAPTURE_FORMAT = "web-network-capture";
export const CAPTURE_LIMITS = {
    "nesting-depth": {
        parameter: "max_nesting_depth",
        unit: "nesting levels",
        reply: "input-limit",
        expected: "maximum_capture_nesting",
    },
    "parser-nodes": {
        parameter: null,
        unit: "parser nodes",
        reply: null,
        expected: "maximum_parser_nodes",
    },
    "expanded-input": {
        parameter: "max_input_bytes",
        unit: "bytes",
        reply: "expanded-limit",
        expected: "maximum_expanded_capture_bytes",
    },
    "zip-member-count": {
        parameter: null,
        unit: "count",
        reply: "member-count",
        expected: "maximum_member_count",
    },
    "protobuf-body": {
        parameter: "max_input_bytes",
        unit: "bytes",
        reply: null,
        expected: "maximum_protobuf_body_bytes",
    },
    "protobuf-decoding": {
        parameter: "max_reply_bytes",
        unit: "bytes",
        reply: null,
        expected: "maximum_encoded_capture_bytes",
    },
};
const CAPTURE_REPLY_LIMITS = Object.keys(CAPTURE_LIMITS).filter((name) => CAPTURE_LIMITS[name].reply !== null &&
    CAPTURE_LIMITS[name].parameter !== null);
export const captureLimitForReply = (reason) => CAPTURE_REPLY_LIMITS.find((name) => CAPTURE_LIMITS[name].reply === reason);
export class CaptureFormatError extends ParseFailureError {
    constructor(kind, message, pointer = "", cause) {
        const field = pointer === "" ? {} : { field: pointer };
        super(kind === "malformed"
            ? { kind, format: CAPTURE_FORMAT, detail: message, ...field }
            : kind === "unsupported"
                ? {
                    kind,
                    format: CAPTURE_FORMAT,
                    detail: message,
                    undecodedContent: false,
                    ...field,
                }
                : {
                    kind: "limit",
                    format: CAPTURE_FORMAT,
                    detail: message,
                    limit: "fixedAllowance" in kind
                        ? {
                            name: kind.fixedAllowance.name,
                            maximum: kind.fixedAllowance.limit,
                        }
                        : { name: kind.name, maximum: kind.maximum },
                    ...field,
                }, cause === undefined ? undefined : { cause });
        this.name = "CaptureFormatError";
        this.ceiling =
            typeof kind === "object" && "fixedAllowance" in kind ? kind : undefined;
    }
    ceiling;
    get pointer() {
        return this.failure.field ?? "";
    }
    get limit() {
        return this.failure.kind === "limit" && this.ceiling === undefined
            ? {
                name: this.failure.limit.name,
                maximum: this.failure.limit.maximum,
            }
            : undefined;
    }
    get replyReason() {
        if (this.ceiling !== undefined)
            return "fixed-limit";
        const { limit } = this;
        if (limit === undefined)
            return this.failure.kind === "unsupported" ? "unsupported" : "malformed";
        return CAPTURE_LIMITS[limit.name].reply ?? "decoder";
    }
}
