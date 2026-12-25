export const viewParentIdentity = (parent, operation) => ({
    parent_evidence_id: parent.evidenceId,
    parent_operation: operation,
    parent_digest: parent.evidenceId.slice(3),
});
