import { EvmInterfaceService } from "../application/evm/EvmInterfaceService.js";
import { EvmoleInterfaceProvider } from "../evm/EvmoleInterfaceProvider.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { INSPECT_EVM_INTERFACE_CONTRACT } from "../contracts/evm/evmToolContracts.js";
export const createEvmInterfaceService = (environment = process.env, host = HOST_PLATFORM) => new EvmInterfaceService(new EvmoleInterfaceProvider(environment, undefined, undefined, host));
export const evmInterfaceModule = {
    contract: INSPECT_EVM_INTERFACE_CONTRACT,
    create: createEvmInterfaceService,
};
