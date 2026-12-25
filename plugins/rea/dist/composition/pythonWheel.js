import { PythonWheelService } from "../application/python/PythonWheelService.js";
import { PythonWheelProvider } from "../python/PythonWheelProvider.js";
/** Compose read-only wheel inspection without installation, execution, or network. */
export const createPythonWheelService = () => {
    const provider = new PythonWheelProvider();
    return new PythonWheelService(provider);
};
