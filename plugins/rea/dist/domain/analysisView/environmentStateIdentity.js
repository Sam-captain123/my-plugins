import { compositeKey } from "../unicodeCodePointOrder.js";
export const environmentEntityKey = (type, collection, id) => compositeKey([type, collection, id]);
export const environmentCollectionKey = (type, collection) => compositeKey([type, collection]);
