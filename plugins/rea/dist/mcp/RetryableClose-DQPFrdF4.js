import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";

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

export { init_RetryableClose as n, RetryableClose as t };