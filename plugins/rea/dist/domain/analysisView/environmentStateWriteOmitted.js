import { succeeded, ownMember, at, isObject, listItems, projectsFields, scalarText, } from "./environmentStateRules.js";
export class OmittedFields {
    retain;
    #omitted = new Map();
    constructor(retain) {
        this.retain = retain;
    }
    check(state, view, record, read, compare) {
        const omitted = lackedFields(state, view, record, read);
        const noted = this.#omitted.get(view.type);
        const loosened = relaxed(view, omitted.length === 0 ? noted : new Set([...(noted ?? []), ...omitted]));
        const outcome = compare(loosened);
        return outcome === undefined ? undefined : { ...outcome, omitted };
    }
    keep(view, outcome) {
        if (view.shape !== "item" && view.shape !== "list")
            return;
        for (const field of outcome.omitted ?? [])
            this.#note(view.type, field);
    }
    view(view) {
        return view.shape === "item" || view.shape === "list"
            ? relaxed(view, this.#omitted.get(view.type))
            : view;
    }
    #note(type, field) {
        let fields = this.#omitted.get(type);
        if (fields === undefined) {
            fields = new Set();
            this.#omitted.set(type, fields);
        }
        if (!fields.has(field)) {
            this.retain(64 + field.length * 2);
            fields.add(field);
        }
    }
}
const lackedFields = (state, view, record, read) => {
    if (!succeeded(record) ||
        read.body === undefined ||
        projectsFields(record.query))
        return [];
    const lacked = new Set();
    for (const entity of heldEntities(state, view, read))
        for (const field of view.required_fields)
            if (!Object.hasOwn(entity, field))
                lacked.add(field);
    return [...lacked];
};
const heldEntities = (state, view, read) => {
    const object = view.shape === "item" ? at(read.body, view.pointer) : null;
    const shown = view.shape === "list"
        ? (listItems(read.body, view.pointer) ?? [])
        : isObject(object) &&
            read.itemId !== undefined &&
            scalarText(ownMember(object, read.idField)) === read.itemId
            ? [object]
            : [];
    return shown.filter((entity) => {
        const id = scalarText(ownMember(entity, read.idField));
        return (id !== undefined &&
            state.entity(view.type, read.collection, id) !== undefined);
    });
};
const relaxed = (view, omitted) => omitted === undefined
    ? view
    : {
        ...view,
        required_fields: view.required_fields.filter((field) => !omitted.has(field)),
    };
