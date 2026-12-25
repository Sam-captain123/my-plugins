import { LabviewArtifactService } from "../application/labview/LabviewArtifactService.js";
import { LabviewArtifactProvider } from "../labview/LabviewArtifactProvider.js";
export const createLabviewArtifactService = (resources) => new LabviewArtifactService(new LabviewArtifactProvider(resources));
