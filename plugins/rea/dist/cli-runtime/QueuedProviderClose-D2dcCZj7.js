import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { RetryableClose, init_RetryableClose } from "./RetryableClose-3p7-ikbE.js";
import { SerialTaskQueue, init_SerialTaskQueue } from "./SerialTaskQueue-DQBWRcv6.js";

// dist/providers/QueuedProviderClose.js
var QueuedProviderClose;
function init_QueuedProviderClose() {
	return (init_QueuedProviderClose = __esmMin((() => {
		init_RetryableClose();
		init_SerialTaskQueue();
		QueuedProviderClose = class {
			#queue = new SerialTaskQueue();
			#requested = false;
			#closeAttempt = new RetryableClose();
			/** Admission stays closed even when cleanup needs another attempt. */
			get requested() {
				return this.#requested;
			}
			/** Serialize work and check admission both before and after the wait. */
			run(operation, onClosed) {
				if (this.#requested) return Promise.resolve(onClosed());
				return this.#queue.run(() => this.#requested ? onClosed() : operation());
			}
			/** Reserve a turn for a caller that must wait with its own cancellation policy. */
			reserveTurn() {
				return this.#queue.reserveTurn();
			}
			close(cleanup) {
				this.#requested = true;
				return this.#closeAttempt.run(() => this.#queue.drain().then(async () => {
					const failure = await cleanup();
					if (failure !== undefined) throw failure;
				}));
			}
		};
	})))();
}

export { QueuedProviderClose, init_QueuedProviderClose };