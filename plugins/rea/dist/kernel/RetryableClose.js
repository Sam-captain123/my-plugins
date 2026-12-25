/** Share a close attempt and allow another attempt after rejection. */
export class RetryableClose {
    #attempt;
    run(close) {
        return (this.#attempt ??= close().catch((cause) => {
            this.#attempt = undefined;
            throw cause;
        }));
    }
}
