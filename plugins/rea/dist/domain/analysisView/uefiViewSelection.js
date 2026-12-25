import { z } from "zod";
export const exactNames = (schema, what) => z
    .array(schema)
    .min(1)
    .optional()
    .describe(`Exact ${what}; any listed value matches`);
export const pageLimit = (defaultRows) => z.int().positive().max(256).default(defaultRows);
export const matchesName = (names, value) => names === undefined || (value != null && names.includes(value));
