import { xmlChildElements } from "../../domain/xmlDocument.js";
export const childElements = (element, tagName) => {
    const children = xmlChildElements(element);
    return tagName === undefined
        ? children
        : children.filter((child) => child.tagName === tagName);
};
export const childElement = (element, tagName) => childElements(element, tagName)[0];
export const childText = (element, tagName) => childElement(element, tagName)?.textContent ?? undefined;
export const attributeOf = (element, name) => {
    const value = element.getAttribute(name);
    return value === "" ? null : value;
};
