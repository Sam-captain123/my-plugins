const targetEventMatches = (event, sessionId) => {
    if (event.registered?.method !== "Target.detachedFromTarget")
        return event.sessionId === sessionId;
    return (sessionId !== undefined && event.registered.payload.sessionId === sessionId);
};
export const onCdpTargetEvent = (connection, sessionId, listener) => connection.onEvent((event) => {
    if (targetEventMatches(event, sessionId))
        listener(event);
});
