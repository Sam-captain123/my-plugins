import { prefixedCanonicalId } from "../canonicalDigest.js";
import { Kind, TypeInfo, isExecutableDefinitionNode, } from "graphql";
import { appendToMapList } from "../appendToMapList.js";
import { GraphqlInventory, graphqlSource } from "./GraphqlInventory.js";
const reference = (node, parentId, { definitionId, input, inventory, info }) => {
    const field = info?.getFieldDef(), parent = info?.getParentType();
    const position = field?.astNode?.loc?.start;
    const fieldId = position === undefined
        ? undefined
        : inventory.fieldIdsByStart.get(position);
    const source = graphqlSource(input.artifact, "operations", node);
    const state = fieldId !== undefined
        ? "resolved"
        : field != null
            ? "model-only"
            : "unknown";
    const reason = fieldId !== undefined
        ? null
        : field != null
            ? "no-sdl-source"
            : info === undefined
                ? "schema-model-unavailable"
                : parent == null
                    ? "parent-type-unavailable"
                    : "unknown-field";
    return {
        reference_id: prefixedCanonicalId("graphql_reference", source),
        definition_id: definitionId,
        parent_reference_id: parentId,
        field_name: node.name.value,
        response_key: node.alias?.value ?? node.name.value,
        parent_type_name: parent?.name ?? null,
        schema_field_id: fieldId ?? null,
        result_type: field == null ? null : String(field.type),
        state,
        reason,
        source,
    };
};
const spread = (node, parentId, { definitionId, input, inventory, fragments }) => {
    const candidates = fragments.get(node.name.value) ?? [];
    const source = graphqlSource(input.artifact, "operations", node);
    const row = {
        spread_id: prefixedCanonicalId("graphql_spread", source),
        definition_id: definitionId,
        parent_reference_id: parentId,
        name: node.name.value,
        target_definition_id: candidates.length === 1 ? candidates[0].definition_id : null,
        matching_definitions: candidates.length,
        state: candidates.length === 1
            ? "resolved"
            : candidates.length === 0
                ? "missing"
                : "ambiguous",
        source,
    };
    inventory.retain(inventory.spreads, row);
};
function* collectSelections(set, context, parentId) {
    const { info, inventory } = context;
    info?.enter(set);
    try {
        for (const node of set.selections) {
            info?.enter(node);
            try {
                let childParent = parentId;
                if (node.kind === Kind.FIELD) {
                    const row = reference(node, parentId, context);
                    inventory.retain(inventory.references, row);
                    childParent = row.reference_id;
                }
                else if (node.kind === Kind.FRAGMENT_SPREAD) {
                    spread(node, parentId, context);
                }
                if (++context.progress.examined % 128 === 0)
                    yield;
                if (node.kind !== Kind.FRAGMENT_SPREAD &&
                    node.selectionSet !== undefined)
                    yield* collectSelections(node.selectionSet, context, childParent);
            }
            finally {
                info?.leave(node);
            }
        }
    }
    finally {
        info?.leave(set);
    }
}
export function* collectGraphqlOperationFacts(document, input, inventory, model) {
    inventory.operations = "partial";
    const fragments = new Map();
    const owners = [];
    for (const definition of document.definitions) {
        if (!isExecutableDefinitionNode(definition)) {
            inventory.diagnostic("non-operation-definition", "This operation input contains a definition outside operation/fragment interpretation.", "operations", graphqlSource(input.artifact, "operations", definition));
            continue;
        }
        const source = graphqlSource(input.artifact, "operations", definition);
        const row = {
            definition_id: prefixedCanonicalId("graphql_definition", source),
            kind: definition.kind === Kind.FRAGMENT_DEFINITION
                ? "fragment"
                : definition.operation,
            name: definition.name?.value ?? null,
            type_condition: definition.kind === Kind.FRAGMENT_DEFINITION
                ? definition.typeCondition.name.value
                : null,
            source,
        };
        inventory.retain(inventory.definitions, row);
        owners.push([definition, row.definition_id]);
        if (row.kind === "fragment" && row.name !== null)
            appendToMapList(fragments, row.name, row);
        yield;
    }
    const progress = { examined: 0 };
    for (const [definition, definitionId] of owners) {
        const info = model === undefined ? undefined : new TypeInfo(model);
        const context = {
            progress,
            definitionId,
            input,
            inventory,
            info,
            fragments,
        };
        info?.enter(definition);
        try {
            yield* collectSelections(definition.selectionSet, context, null);
        }
        finally {
            info?.leave(definition);
        }
        yield;
    }
    inventory.operations = "complete";
}
