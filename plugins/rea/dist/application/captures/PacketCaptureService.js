import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectPacketFieldsInputSchema, packetFieldsCatalogSchema, } from "../../domain/captures/packetFields.js";
import { inspectPacketCaptureInputSchema, packetCaptureSchema, } from "../../domain/captures/packetCapture.js";
import { executeRecordingInspection, selectedRecording, } from "../RecordingInspection.js";
export class PacketCaptureService extends ArtifactProviderService {
    inspect(raw, options) {
        return executeRecordingInspection(raw, options, {
            operation: "inspect_packet_capture",
            input: inspectPacketCaptureInputSchema,
            report: packetCaptureSchema,
            run: (input) => this.provider.inspect(input, options),
            subject: selectedRecording,
            invalidOutput: "Capture analyzer returned malformed data or changed the selected artifact identity/options.",
        });
    }
    inspectFields(raw, options) {
        return executeRecordingInspection(raw, options, {
            operation: "inspect_packet_fields",
            input: inspectPacketFieldsInputSchema,
            report: packetFieldsCatalogSchema,
            run: (input) => this.provider.inspectFields(input, options),
            subject: (report) => report.tool,
            invalidOutput: "Field discovery returned malformed data or changed the selected installation/options.",
        });
    }
}
