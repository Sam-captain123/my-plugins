/**
 * Operation names of the native observation and inventory families. This
 * module has no imports so that operation registries, including the analysis
 * settings, can name these families without loading their result schemas.
 */
export const NATIVE_PRIMITIVE_OBSERVATION_OPERATIONS = [
    "procedure_address",
    "procedure_callees",
    "procedure_callers",
    "resolve_containing_procedure",
];
export const NATIVE_OBSERVATION_OPERATIONS = [
    ...NATIVE_PRIMITIVE_OBSERVATION_OPERATIONS,
    "get_call_graph",
    "xrefs",
];
/** One operation family shared by view projection and response-budget recovery. */
export const isNativeObservationOperation = (operation) => NATIVE_OBSERVATION_OPERATIONS.some((supported) => supported === operation);
export const NATIVE_INVENTORY_OPERATIONS = [
    "list_procedures",
    "search_procedures",
    "list_strings",
    "search_strings",
    "list_names",
];
export const isNativeInventoryOperation = (operation) => NATIVE_INVENTORY_OPERATIONS.some((supported) => supported === operation);
