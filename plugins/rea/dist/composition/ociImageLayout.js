import { OciImageLayoutService } from "../application/oci/OciImageLayoutService.js";
import { OciImageLayoutProvider } from "../oci/OciImageLayoutProvider.js";
export const createOciImageLayoutService = () => {
    const provider = new OciImageLayoutProvider();
    return new OciImageLayoutService(provider);
};
