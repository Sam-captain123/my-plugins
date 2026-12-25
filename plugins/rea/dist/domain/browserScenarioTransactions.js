import { appendToMapList } from "./appendToMapList.js";
import { incrementCount } from "./valueCounts.js";
/** Index the captured transaction and source-event identities without interpreting content. */
export const indexBrowserScenarioTransactions = (events) => {
    const requestCounts = new Map();
    const responses = new Map();
    const contents = new Map();
    for (const event of events) {
        if (event.kind === "request")
            incrementCount(requestCounts, event.transaction_id);
        else if (event.kind === "response")
            appendToMapList(responses, event.transaction_id, event);
        else if (event.kind === "network-content")
            appendToMapList(contents, event.source_event_sequence, event);
    }
    return { requestCounts, responses, contents };
};
