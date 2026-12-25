export class AnalysisCleanupRelease {
    #released = false;
    get cleanupReleased() {
        return this.#released;
    }
    bind(error) {
        return error.bindCleanupReleaseClaim(this);
    }
    bindUnowned(error) {
        return error.cleanupIncomplete && !error.hasCleanupOwner
            ? this.bind(error)
            : error;
    }
    confirm() {
        this.#released = true;
    }
}
