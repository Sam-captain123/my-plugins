import { chmodSync, lstatSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { preserveCurrentRecoveryBackup, } from "./SetupRecoveryBackup.js";
import { err, ok } from "../domain/result.js";
import { reportedSystemCode } from "../kernel/reportedSystemCode.js";
import { errorMessage } from "../kernel/errorMessage.js";
const restrictExistingBackup = (backupPath) => {
    let existing;
    try {
        existing = lstatSync(backupPath);
    }
    catch (cause) {
        if (reportedSystemCode(cause) === "ENOENT")
            return ok(undefined);
        return err({
            kind: "unreadable",
            path: backupPath,
            detail: `The existing client configuration backup could not be checked: ${errorMessage(cause)}`,
        });
    }
    if (!existing.isFile())
        return err({
            kind: "occupied",
            path: backupPath,
            detail: "The existing client configuration backup is not a regular file.",
        });
    try {
        chmodSync(backupPath, 0o600);
    }
    catch (cause) {
        return err({
            kind: "unreadable",
            path: backupPath,
            detail: `The existing client configuration backup permissions could not be secured: ${errorMessage(cause)}`,
        });
    }
    return ok(undefined);
};
const copyPrivateBackup = async (sourcePath, backupPath) => {
    await writeFile(backupPath, await readFile(sourcePath), {
        flag: "wx",
        mode: 0o600,
    });
};
export const preservePrivateRecoveryBackup = async (firstBackupPath, source, original, resources) => {
    const firstRestricted = restrictExistingBackup(firstBackupPath);
    if (!firstRestricted.ok)
        return firstRestricted;
    const preserved = await preserveCurrentRecoveryBackup(firstBackupPath, source, original, {
        copy: copyPrivateBackup,
        ...(resources === undefined ? {} : { resources }),
    });
    if (!preserved.ok)
        return preserved;
    const selectedRestricted = restrictExistingBackup(preserved.value);
    if (!selectedRestricted.ok)
        return selectedRestricted;
    return ok(preserved.value);
};
export const writeClientRegistrationBackup = (settingsPath, settingsText) => preservePrivateRecoveryBackup(`${settingsPath}.rea.backup`, settingsPath, settingsText);
