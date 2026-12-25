import { isParam, normalizedPath, pathSegmentMatches, segmentsOf, } from "./environmentStateRules.js";
import { collectionTarget, documentTarget, entityTarget, heldCollection, itemTarget, } from "./environmentStateWriteChecks.js";
import { prefixRelated } from "./environmentStateWriteRules.js";
export class WriteTaint {
    types;
    documents;
    state;
    #prefixes = [];
    #targets = new Set();
    #entities = new Set();
    #collections = new Map();
    constructor(types, documents, state) {
        this.types = types;
        this.documents = documents;
        this.state = state;
    }
    write(path) {
        const segments = segmentsOf(path);
        for (const type of this.types) {
            if (!prefixRelated(type, path))
                continue;
            const depth = segmentsOf(type).length;
            const written = `/${segments.slice(0, depth).join("/")}`;
            const collection = () => collectionTarget(type, heldCollection(this.state, type, written));
            if (segments.length > depth) {
                const item = itemTarget(this.state, type, {
                    path: `${written}/${segments[depth]}`,
                });
                if (this.state.entity(type, item.collection, item.id) !== undefined)
                    this.#entities.add(entityTarget(type, item.collection, item.id));
                else
                    this.#collections.set(collection(), new Set());
            }
            else if (segments.length === depth)
                this.#targets.add(collection());
            else
                this.#prefixes.push(normalizedPath(path));
        }
        for (const [tool, documentPath] of this.documents)
            if (prefixRelated(documentPath, path))
                this.#targets.add(documentTarget(tool));
    }
    fail(target) {
        this.#targets.add(target);
    }
    tainted(target) {
        return this.#targets.has(target);
    }
    under(collection) {
        const concrete = segmentsOf(collection);
        return this.#prefixes.some((prefix) => segmentsOf(prefix).every((segment, index) => isParam(segment) ||
            pathSegmentMatches(concrete[index] ?? "", segment)));
    }
    unknown(type, collection, id) {
        const target = entityTarget(type, collection, id);
        const seen = this.#collections.get(collectionTarget(type, collection));
        return (this.#entities.has(target) || (seen !== undefined && !seen.has(target)));
    }
    blocksList(type, collection, ids) {
        return (this.#collections.has(collectionTarget(type, collection)) ||
            ids.some((id) => this.#entities.has(entityTarget(type, collection, id))));
    }
    known(type, collection, id) {
        const target = entityTarget(type, collection, id);
        this.#entities.delete(target);
        this.#collections.get(collectionTarget(type, collection))?.add(target);
    }
}
