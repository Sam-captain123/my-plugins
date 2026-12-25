import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { addAbortListener } from "node:events";
import { cancelledBy, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";

// dist/process/AbortablePromise.js
var AbortedWait, waitForAbortable, waitForRetainedResult, waitForCommandTurn;
function init_AbortablePromise() {
	return (init_AbortablePromise = __esmMin((() => {
		init_analysisErrorCore();
		AbortedWait = class {
			carried;
			constructor(carried) {
				this.carried = carried;
			}
		};
		waitForAbortable = async (pending, signal) => {
			if (signal === undefined) return pending;
			let listener;
			const cancelled = new Promise((resolve) => {
				if (signal.aborted) {
					resolve(new AbortedWait(signal.reason));
					return;
				}
				listener = addAbortListener(signal, () => resolve(new AbortedWait(signal.reason)));
			});
			try {
				return await Promise.race([cancelled, pending]);
			} finally {
				listener?.[Symbol.dispose]();
			}
		};
		waitForRetainedResult = async (pending, signal) => {
			const observed = await waitForAbortable(pending, signal);
			if (observed instanceof AbortedWait || !observed.ok) return observed;
			return signal?.aborted ? new AbortedWait(signal.reason) : observed;
		};
		waitForCommandTurn = async (previous, signal, operation) => {
			const outcome = await waitForAbortable(previous, signal);
			if (outcome instanceof AbortedWait) throw cancelledBy(operation, outcome);
		};
	})))();
}

export { AbortedWait, init_AbortablePromise, waitForAbortable, waitForCommandTurn, waitForRetainedResult };