import { NativeInitializersService } from "../../application/binaryDiagnostics/NativeInitializersService.js";
import { NativeInitializersProvider } from "../../native/initializers/NativeInitializersProvider.js";
export const createNativeInitializersService = () => new NativeInitializersService(new NativeInitializersProvider());
