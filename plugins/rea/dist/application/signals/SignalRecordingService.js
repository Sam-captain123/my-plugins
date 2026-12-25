import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectSignalDecodersInputSchema, signalDecodersSchema, } from "../../domain/signals/signalDecoders.js";
import { decodeSignalRecordingInputSchema, signalRecordingSchema, } from "../../domain/signals/signalRecording.js";
import { executeRecordingInspection, selectedRecording, } from "../RecordingInspection.js";
export class SignalRecordingService extends ArtifactProviderService {
    decode(raw, options) {
        return executeRecordingInspection(raw, options, {
            operation: "decode_signal_recording",
            input: decodeSignalRecordingInputSchema,
            report: signalRecordingSchema,
            run: (input) => this.provider.decode(input, options),
            subject: selectedRecording,
            invalidOutput: "Decoder returned malformed data or changed the selected recording identity/options.",
        });
    }
    inspectDecoders(raw, options) {
        return executeRecordingInspection(raw, options, {
            operation: "inspect_signal_decoders",
            input: inspectSignalDecodersInputSchema,
            report: signalDecodersSchema,
            run: (input) => this.provider.inspectDecoders(input, options),
            subject: (report) => report.tool,
            invalidOutput: "Decoder discovery returned malformed data or changed the selected installation/options.",
        });
    }
}
