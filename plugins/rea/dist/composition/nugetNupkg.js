import { NugetNupkgService } from "../application/nuget/NugetNupkgService.js";
import { NugetNupkgProvider } from "../nuget/NugetNupkgProvider.js";
export const createNugetNupkgService = () => {
    const provider = new NugetNupkgProvider();
    return new NugetNupkgService(provider);
};
