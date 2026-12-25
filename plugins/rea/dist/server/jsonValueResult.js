import { ownedJsonValueSchema } from "../domain/jsonValue.js";
import { ok } from "../domain/result.js";
/** Deliver a workflow's typed output as the JSON value its contract declares. */
export const jsonValueResult = (result) => result.ok ? ok(ownedJsonValueSchema.parse(result.value)) : result;
