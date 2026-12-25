import { BeamService } from "../application/erlang/BeamService.js";
import { BeamProvider } from "../erlang/BeamProvider.js";
export const createBeamService = () => new BeamService(new BeamProvider());
