import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/kernel/RetryableClose.js
var RetryableClose;
function init_RetryableClose() {
	return (init_RetryableClose = __esmMin((() => {
		RetryableClose = class {
			#attempt;
			run(close) {
				return this.#attempt ??= close().catch((cause) => {
					this.#attempt = undefined;
					throw cause;
				});
			}
		};
	})))();
}

export { RetryableClose, init_RetryableClose };