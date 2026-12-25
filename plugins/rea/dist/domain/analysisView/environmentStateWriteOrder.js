export class ServedOrder {
    #keys = [];
    #known = new Map();
    get keys() {
        return this.#keys;
    }
    reset(keys) {
        this.#keys = [...keys];
    }
    place(key, members, at) {
        const anchor = at < members.length
            ? this.#keys.indexOf(members[at])
            : members.length > 0
                ? this.#keys.indexOf(members.at(-1)) + 1
                : this.#keys.length;
        this.#keys.splice(anchor, 0, key);
    }
    arrange(keys) {
        if (keys.length === 0)
            return;
        const wanted = new Set(keys);
        let next = 0;
        for (let index = 0; index < this.#keys.length; index++) {
            if (wanted.has(this.#keys[index]))
                this.#keys[index] = keys[next++];
        }
    }
    remove(key) {
        const index = this.#keys.indexOf(key);
        if (index !== -1)
            this.#keys.splice(index, 1);
    }
    remember(type, collection) {
        const collections = this.#known.get(type) ?? new Set();
        this.#known.set(type, collections.add(collection));
    }
    known(type) {
        return [...(this.#known.get(type) ?? [])];
    }
}
