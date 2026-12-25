import { Budget } from "../budget.js";
import { decodeLimit, malformedInput } from "../parseFailure.js";
import { err, ok } from "../result.js";
import { parseXmlDocumentWithinNodeLimit, xmlFirstChildNamed, } from "../xmlDocument.js";
import { SVD_PARAMETER_BUDGETS } from "./firmwareSvdBudgets.js";
/** Read the CMSIS-SVD device element under the caller's XML node limit. */
export const readSvdDeviceElement = (xml, maximumNodes, limitLabel = "ceiling") => {
    const parsed = parseXmlDocumentWithinNodeLimit(xml, {
        maximumNodes,
        lineEndings: "normalize",
    });
    if (!parsed.ok) {
        const failure = parsed.error;
        return "kind" in failure && failure.kind === "node-limit"
            ? err(decodeLimit("cmsis-svd", `svd_xml exceeded the ${String(failure.maximum)}-node XML ${limitLabel}`, { name: "max_svd_xml_nodes", maximum: failure.maximum }))
            : err(failure);
    }
    const root = parsed.value.documentElement;
    return root === null || root.localName !== "device"
        ? err(malformedInput("cmsis-svd", "CMSIS-SVD root element must be <device>."))
        : ok(root);
};
/** Select the peripheral declarations and effective expansion allowance. */
export const readSvdPeripherals = (xml, options) => {
    const maxXmlNodes = options?.maxXmlNodes ??
        SVD_PARAMETER_BUDGETS.max_svd_xml_nodes.default_value;
    const maxExpandedChars = options?.maxExpandedChars ??
        SVD_PARAMETER_BUDGETS.max_svd_expanded_chars.default_value;
    const root = readSvdDeviceElement(xml, maxXmlNodes);
    if (!root.ok)
        return root;
    return ok({
        peripheralsEl: xmlFirstChildNamed(root.value, "peripherals"),
        maxExpandedChars,
    });
};
/** Charge materialized CMSIS-SVD metadata against the expansion allowance. */
export const createSvdExpansionCharge = (maximum, detail) => {
    const budget = new Budget(maximum);
    return (chars) => budget.tryCharge(chars)
        ? null
        : decodeLimit("cmsis-svd", detail(), {
            name: "max_svd_expanded_chars",
            maximum,
            required: budget.used + chars,
        });
};
