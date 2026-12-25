import { VsixPackageService } from "../application/vsix/VsixPackageService.js";
import { VsixPackageProvider } from "../vsix/VsixPackageProvider.js";
export const createVsixPackageService = () => {
    const provider = new VsixPackageProvider();
    return new VsixPackageService(provider);
};
