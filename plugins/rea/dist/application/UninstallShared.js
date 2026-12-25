export const item = (name, status, detail) => ({ name, status, detail });
export const aggregateUninstallStatus = (actions) => actions.reduce((selected, action) => uninstallStatusPriority(action.status) > uninstallStatusPriority(selected)
    ? action.status
    : selected, "skipped");
const uninstallStatusPriority = (status) => {
    switch (status) {
        case "failed":
            return 3;
        case "removed":
            return 2;
        case "retained":
            return 1;
        case "skipped":
            return 0;
        default: {
            const exhaustive = status;
            throw new TypeError(`Unhandled uninstall item status: ${String(exhaustive)}`);
        }
    }
};
