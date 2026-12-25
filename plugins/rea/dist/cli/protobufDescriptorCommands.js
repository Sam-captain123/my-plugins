import { createProtobufDescriptorsService } from "../composition/protobufDescriptors.js";
import { PROTOBUF_DESCRIPTOR_TOOL_CONTRACTS } from "../contracts/managed/protobufDescriptorToolContracts.js";
import { contractNamed, evidencePath } from "./contractCliDescription.js";
import { registerContractCommand } from "./contractCommand.js";
import { deliverWithService } from "./contractCommandRunners.js";
export const registerProtobufDescriptorCommands = (cli, logger) => {
    registerContractCommand(cli, logger, contractNamed(PROTOBUF_DESCRIPTOR_TOOL_CONTRACTS, "recover_protobuf_descriptors"), evidencePath("Recover protobuf FileDescriptorProtos and a FileDescriptorSet from a managed assembly without loading it", "Local managed PE assembly"), deliverWithService(createProtobufDescriptorsService, "rea-protobuf-descriptors"));
};
