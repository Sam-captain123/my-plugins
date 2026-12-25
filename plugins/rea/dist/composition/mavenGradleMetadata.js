import { MavenGradleMetadataService } from "../application/java/MavenGradleMetadataService.js";
import { MavenGradleMetadataProvider } from "../java/MavenGradleMetadataProvider.js";
export const createMavenGradleMetadataService = () => {
    const provider = new MavenGradleMetadataProvider();
    return new MavenGradleMetadataService(provider);
};
