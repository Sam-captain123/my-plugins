import { RustBinaryService } from "../application/rust/RustBinaryService.js";
import { RustBinaryProvider } from "../rust/RustBinaryProvider.js";
export const createRustBinaryService = () => new RustBinaryService(new RustBinaryProvider());
