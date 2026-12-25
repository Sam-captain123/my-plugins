export const notExecutedActionError = (stoppedBy) => stoppedBy === "failed"
    ? "not executed after an earlier action failure"
    : "not executed after scenario request cancellation";
