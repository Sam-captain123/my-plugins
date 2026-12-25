import { AnalysisInputError, cancelledBy, } from "../../domain/analysisErrorCore.js";
import { err, ok } from "../../domain/result.js";
import { unknownComputer, } from "./DesktopBuildComputers.js";
export class DesktopBuildSteps {
    computers;
    constructor(computers) {
        this.computers = computers;
    }
    async startCapture(input, signal) {
        const steps = this.computers.steps(input.computer_id);
        if (steps === undefined)
            return err(unknownComputer("start_build_capture"));
        return steps.turns.run("start_build_capture", signal, async (turn) => {
            const { computer_id: _id, ...launch } = input;
            const started = await steps.capture.start(launch, turn);
            if (!started.ok)
                return started;
            const shot = await steps.computer
                .callTool("computer_screenshot", {}, turn)
                .catch(() => undefined);
            if (turn.aborted) {
                steps.capture.abandon();
                return err(cancelledBy("start_build_capture", turn));
            }
            return ok({
                value: {
                    computer_id: input.computer_id,
                    ...started.value,
                    screenshot: shot === undefined || shot.isError ? null : shot.structured,
                },
                content: shot === undefined || shot.isError ? [] : shot.content,
            });
        });
    }
    markCheckpoint(input, signal) {
        return this.#on(input.computer_id, "mark_build_checkpoint", signal, async (steps, turn) => {
            const taken = await steps.capture.mark(input.name, turn);
            return taken.ok ? ok({ checkpoint: taken.value }) : taken;
        });
    }
    stopCapture(input, signal) {
        return this.#on(input.computer_id, "stop_build_capture", signal, (steps, turn) => steps.capture.stop(turn));
    }
    exportEnvironment(input, signal) {
        const { computer_id: id, ...request } = input;
        return this.#on(id, "export_build_environment", signal, (steps, turn) => steps.capture.export(request, turn));
    }
    recordConsent(input, signal) {
        const { computer_id: id, ...consent } = input;
        return this.#on(id, "record_build_consent", signal, (steps) => Promise.resolve(ok(steps.capture.recordConsent(consent))));
    }
    checkTask(input, signal, progress) {
        const { computer_id: id, ...request } = input;
        return this.#on(id, "check_build_task", signal, (steps, turn) => steps.witness.check(request, turn, progress));
    }
    async #on(id, operation, signal, run) {
        const steps = this.computers.steps(id);
        if (steps === undefined)
            return err(unknownComputer(operation));
        const result = await steps.turns.run(operation, signal, (turn) => run(steps, turn));
        return result.ok ? ok({ computer_id: id, ...result.value }) : result;
    }
}
