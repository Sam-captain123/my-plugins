import { AsyncLocalStorage } from "node:async_hooks";
import { selectedWebNetworkCaptureBudgets, } from "../../domain/webNetworkCapture.js";
const accepted = new AsyncLocalStorage();
const defaults = Object.freeze(selectedWebNetworkCaptureBudgets({}));
export const withCaptureBudgets = (budgets, run) => accepted.run(Object.freeze({ ...budgets }), run);
export const captureBudgets = () => accepted.getStore() ?? defaults;
