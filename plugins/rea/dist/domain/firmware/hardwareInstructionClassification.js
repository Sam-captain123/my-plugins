/** Project a control instruction without a separate target. */
export const untargetedControl = (mnemonic, category, description) => ({
    mnemonic,
    category,
    direction: "control",
    target: null,
    target_description: description,
    target_basis: "not_applicable",
});
