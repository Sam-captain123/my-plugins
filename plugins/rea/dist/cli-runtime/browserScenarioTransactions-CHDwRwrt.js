import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { appendToMapList, init_appendToMapList } from "./peSectionHeader-DEa34S86.js";
import { incrementCount, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";

// dist/domain/browserScenarioTransactions.js
var indexBrowserScenarioTransactions;
function init_browserScenarioTransactions() {
	return (init_browserScenarioTransactions = __esmMin((() => {
		init_appendToMapList();
		init_valueCounts();
		indexBrowserScenarioTransactions = (events) => {
			const requestCounts = new Map();
			const responses = new Map();
			const contents = new Map();
			for (const event of events) {
				if (event.kind === "request") incrementCount(requestCounts, event.transaction_id);
				else if (event.kind === "response") appendToMapList(responses, event.transaction_id, event);
				else if (event.kind === "network-content") appendToMapList(contents, event.source_event_sequence, event);
			}
			return {
				requestCounts,
				responses,
				contents
			};
		};
	})))();
}

export { indexBrowserScenarioTransactions, init_browserScenarioTransactions };