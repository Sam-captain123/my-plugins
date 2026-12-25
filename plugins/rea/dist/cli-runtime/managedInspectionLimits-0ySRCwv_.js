import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { init_parameterBudget, parameterBudgetLimitFor } from "./cliOutput-BEhRRYpR.js";

// dist/domain/managed/managedInspectionLimits.js
var DEFAULT_MANAGED_SNAPSHOT_BYTES, DEFAULT_MANAGED_REPRESENTATION_BYTES, managedByteBounds, managedByteLimit, managedRepresentationLimit, managedSnapshotLimit, managedByteBudgetSchema, managedInspectionBudgetShape;
function init_managedInspectionLimits() {
	return (init_managedInspectionLimits = __esmMin((() => {
		init_parameterBudget();
		DEFAULT_MANAGED_SNAPSHOT_BYTES = 128 * 1024 * 1024;
		DEFAULT_MANAGED_REPRESENTATION_BYTES = 64 * 1024 * 1024;
		managedByteBounds = {
			unit: "bytes",
			minimum: 1,
			maximum: Number.MAX_SAFE_INTEGER
		};
		managedByteLimit = parameterBudgetLimitFor({
			max_metadata_representation_bytes: {
				...managedByteBounds,
				default_value: DEFAULT_MANAGED_REPRESENTATION_BYTES
			},
			max_snapshot_bytes: {
				...managedByteBounds,
				default_value: DEFAULT_MANAGED_SNAPSHOT_BYTES
			}
		});
		managedRepresentationLimit = (maximumBytes) => managedByteLimit("max_metadata_representation_bytes", maximumBytes);
		managedSnapshotLimit = (effectiveValue) => managedByteLimit("max_snapshot_bytes", effectiveValue);
		managedByteBudgetSchema = z.int().positive().optional();
		managedInspectionBudgetShape = {
			max_snapshot_bytes: managedByteBudgetSchema.describe(`Maximum eagerly retained PE snapshot bytes; omitted means ${String(DEFAULT_MANAGED_SNAPSHOT_BYTES)}. Raise for the next call to admit the same larger complete file; no restart. This does not raise metadata representation or host memory.`),
			max_metadata_representation_bytes: managedByteBudgetSchema.describe(`Maximum accounted metadata, CIL and projected JSON bytes; omitted means ${String(DEFAULT_MANAGED_REPRESENTATION_BYTES)}. Raise for the next call after resource-limit coverage, or select fewer type_names for member inspection. No restart; snapshot, transport and host memory limits remain independent.`)
		};
	})))();
}

export { DEFAULT_MANAGED_REPRESENTATION_BYTES, DEFAULT_MANAGED_SNAPSHOT_BYTES, init_managedInspectionLimits, managedInspectionBudgetShape, managedRepresentationLimit, managedSnapshotLimit };