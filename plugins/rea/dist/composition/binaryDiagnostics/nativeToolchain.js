import { NativeToolchainService } from "../../application/binaryDiagnostics/NativeToolchainService.js";
import { NativeToolchainProvider } from "../../native/toolchain/NativeToolchainProvider.js";
export const createNativeToolchainService = () => new NativeToolchainService(new NativeToolchainProvider());
