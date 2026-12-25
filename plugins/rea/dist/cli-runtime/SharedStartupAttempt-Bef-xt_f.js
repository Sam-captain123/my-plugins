import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { OwnerCancellation, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { AbortedWait, init_AbortablePromise, waitForAbortable } from "./AbortablePromise-avMzgOTT.js";

// dist/process/SharedStartupAttempt.js
var SharedStartupAttempt;
function init_SharedStartupAttempt() {
	return (init_SharedStartupAttempt = __esmMin((() => {
		init_analysisErrorCore();
		init_AbortablePromise();
		SharedStartupAttempt = class {
			#controller = new AbortController();
			promise;
			#signal;
			#waiters = 0;
			#settlement = { status: "pending" };
			constructor(start, ownerSignal) {
				this.#signal = ownerSignal === undefined ? this.#controller.signal : AbortSignal.any([ownerSignal, this.#controller.signal]);
				this.promise = start(this.#signal);
				void this.promise.then((value) => {
					this.#settlement = {
						status: "completed",
						value
					};
				}, () => {
					this.#settlement = { status: "rejected" };
				});
			}
			/** Signal consumed by the startup producer, never by an individual waiter. */
			get signal() {
				return this.#signal;
			}
			/** Completion includes the producer's final cleanup, not just its abort. */
			get settled() {
				return this.#settlement.status !== "pending";
			}
			/** Parsed completion facts are owned here, rather than copied into adapters. */
			get settlement() {
				return this.#settlement;
			}
			/**
			* Stop startup when its owning provider closes, regardless of active waits.
			* The reason is distinct from a caller's cancelling its wait.
			*/
			close() {
				if (!this.settled) this.#controller.abort(OwnerCancellation.startupOwnerClosed);
			}
			/** A peer's departure leaves the producer running; final departure joins cleanup. */
			async wait(signal) {
				this.#waiters += 1;
				try {
					const waited = await waitForAbortable(this.promise, signal);
					if (!(waited instanceof AbortedWait)) return {
						status: "completed",
						value: waited
					};
					if (this.#waiters > 1) return {
						status: "cancelled",
						reason: waited.carried
					};
					if (!this.settled) this.#controller.abort(waited.carried);
					return {
						status: "stopped",
						value: await this.promise
					};
				} finally {
					this.#waiters -= 1;
				}
			}
		};
	})))();
}

export { SharedStartupAttempt, init_SharedStartupAttempt };