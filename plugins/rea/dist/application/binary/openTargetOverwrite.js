export const overwriteExceptOpenTarget = (overwrite, target) => overwrite && target !== undefined
    ? {
        exceptOpenTarget: target.callerInputPath === undefined
            ? [target.path]
            : [target.path, target.callerInputPath],
    }
    : overwrite;
