import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/kernel/SerialTaskQueue.js
var SerialTaskQueue;
function init_SerialTaskQueue() {
	return (init_SerialTaskQueue = __esmMin((() => {
		SerialTaskQueue = class {
			#tail = Promise.resolve();
			run(operation) {
				const call = this.#tail.then(operation, operation);
				this.#tail = call.then(() => undefined, () => undefined);
				return call;
			}
			/** Wait for the tasks already queued. */
			drain() {
				return this.#tail;
			}
			/** Reserve a turn for a caller that owns its wait and release. */
			reserveTurn() {
				const predecessor = this.#tail;
				let releaseTurn;
				const released = new Promise((resolve) => {
					releaseTurn = resolve;
				});
				this.#tail = predecessor.then(() => released);
				return {
					predecessor,
					releaseTurn
				};
			}
		};
	})))();
}

export { SerialTaskQueue, init_SerialTaskQueue };