import { completeSemanticSteps } from "./javascriptSemanticTraversal.js";
import * as t from "@babel/types";
import { stringValue, unwrapJavaScriptExpression, } from "./javascriptAstValues.js";
import { isUnmodifiedGlobalReference } from "./javascriptSemanticGlobalReference.js";
import { isIntrinsicInstanceMethodCall } from "./javascriptSemanticIntrinsicInstances.js";
export const isFetchCall = (node, bindings) => (t.isCallExpression(node) || t.isOptionalCallExpression(node)) &&
    isUnmodifiedGlobalReference(node.callee, bindings, "fetch");
/** Read a `new Request(literal)` input's source literal without constructing it. */
export const literalRequestConstructorUrl = (input, bindings) => {
    const target = unwrapJavaScriptExpression(input).node;
    if (t.isNewExpression(target) &&
        isUnmodifiedGlobalReference(target.callee, bindings, "Request"))
        return stringValue(target.arguments[0]);
    return undefined;
};
/** Read a proven Fetch Request input's source literal without constructing it. */
export const literalFetchRequestConstructorUrl = (call, input, bindings) => isFetchCall(call, bindings)
    ? literalRequestConstructorUrl(input, bindings)
    : undefined;
/** Browser request identity requires an intact intrinsic, not a method spelling. */
export const isBrowserNetworkRequest = (node, bindings) => isFetchCall(node, bindings) ||
    (t.isNewExpression(node) &&
        (isUnmodifiedGlobalReference(node.callee, bindings, "WebSocket") ||
            isUnmodifiedGlobalReference(node.callee, bindings, "EventSource"))) ||
    ((t.isCallExpression(node) || t.isOptionalCallExpression(node)) &&
        isUnmodifiedGlobalReference(node.callee, bindings, [
            "navigator",
            "sendBeacon",
        ]));
const isXhrOpenRequest = (node, bindings, index) => (t.isCallExpression(node) || t.isOptionalCallExpression(node)) &&
    isIntrinsicInstanceMethodCall(node, bindings, { constructor: "XMLHttpRequest", methods: ["open"] }, index);
/** Resolve once through the shared mutation index when lexical proof needs it. */
export const createXhrOpenRequestQuery = (index) => (node) => {
    const proof = isXhrOpenRequest(node, index.bindings);
    if (proof !== undefined)
        return proof;
    completeSemanticSteps(index.indexMemberMutationFactsSteps());
    return isXhrOpenRequest(node, index.bindings, index) === true;
};
export const isNetworkRequestSpelling = (name) => name === "fetch" ||
    name === "WebSocket" ||
    name === "EventSource" ||
    name === "sendBeacon" ||
    name === "window.fetch" ||
    name === "globalThis.fetch" ||
    name === "self.fetch" ||
    name === "navigator.sendBeacon";
