import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/ports/ProgressReporter.js
var processTimer, createProgressReporter, silentProgressReporter;
function init_ProgressReporter() {
	return (init_ProgressReporter = __esmMin((() => {
		processTimer = (callback, delayMs) => {
			const timer = setTimeout(callback, delayMs);
			timer.unref();
			return { cancel: () => clearTimeout(timer) };
		};
		createProgressReporter = (sink, options = {}) => {
			const minimumIntervalMs = options.minimumIntervalMs ?? 100;
			const { streamIntervalMs } = options;
			const now = options.now ?? (() => performance.now());
			const schedule = options.schedule ?? processTimer;
			let lastCompleted = -1;
			const lastSentAt = new Map();
			let sequence = 0;
			let waiting;
			let deferredFailure;
			let closed = false;
			const send = async (update, key, at) => {
				waiting?.cancel();
				waiting = undefined;
				lastSentAt.set(key, at);
				sequence += 1;
				await sink({
					...update,
					sequence
				});
			};
			const throwDeferredFailure = () => {
				if (deferredFailure === undefined) return;
				const { cause } = deferredFailure;
				deferredFailure = undefined;
				throw cause;
			};
			return {
				async report(update) {
					throwDeferredFailure();
					if (!Number.isFinite(update.completed) || update.completed < 0) throw new TypeError("Progress completed must be a nonnegative number");
					if (update.total !== null && !Number.isFinite(update.total)) throw new TypeError("Progress total must be finite or null");
					if (update.total !== null && update.total < update.completed) throw new TypeError("Progress total cannot be less than completed");
					if (update.completed < lastCompleted) throw new TypeError("Progress cannot move backwards");
					lastCompleted = update.completed;
					if (closed) return;
					const observedAt = now();
					const streamed = streamIntervalMs !== undefined && update.stream !== undefined;
					const key = streamed ? `stream:${String(update.stream)}` : update.phase;
					const intervalMs = streamed ? streamIntervalMs : minimumIntervalMs;
					const windowEnd = (lastSentAt.get(key) ?? Number.NEGATIVE_INFINITY) + intervalMs;
					if (update.terminal === true || observedAt >= windowEnd) {
						await send(update, key, observedAt);
						return;
					}
					if (!streamed) return;
					waiting?.cancel();
					waiting = schedule(() => {
						waiting = undefined;
						if (closed) return;
						send(update, key, now()).catch((cause) => {
							deferredFailure ??= { cause };
						});
					}, windowEnd - observedAt);
				},
				close() {
					closed = true;
					waiting?.cancel();
					waiting = undefined;
				}
			};
		};
		silentProgressReporter = { report: () => Promise.resolve() };
	})))();
}

export { createProgressReporter, init_ProgressReporter };