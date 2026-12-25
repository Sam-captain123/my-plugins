import { constants } from "node:fs";
import { access, stat } from "node:fs/promises";
import { absoluteCallerPath } from "../filesystem/callerPath.js";
import { posixPathCandidates } from "../process/executableSearch.js";
const isExecutable = async (path) => {
    try {
        await access(path, constants.X_OK);
        return (await stat(path)).isFile();
    }
    catch {
        return false;
    }
};
export function* programCandidates(program, environment, startedIn) {
    if (program.includes("/")) {
        yield {
            path: absoluteCallerPath(program, { cwd: startedIn }),
            fromRelativeEntry: false,
        };
        return;
    }
    if (environment.PATH === undefined)
        return;
    for (const candidate of posixPathCandidates(program, environment.PATH, {
        relativeEntries: "resolve",
        workingDirectory: startedIn,
    }))
        yield {
            path: candidate.path,
            fromRelativeEntry: candidate.relativeEntry,
        };
}
export const resolveProgram = async (program, environment, startedIn) => {
    for (const candidate of programCandidates(program, environment, startedIn))
        if (await isExecutable(candidate.path))
            return candidate;
    return undefined;
};
