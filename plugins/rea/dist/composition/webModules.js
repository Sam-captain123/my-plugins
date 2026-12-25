import { WebModuleTraceService } from "../application/WebModuleTraceService.js";
import { LocalWebModuleArtifacts } from "../browser/modules/WebModuleArtifacts.js";
import { NativeModuleResolver } from "../browser/modules/NativeModuleResolver.js";
export const createWebModuleTraceService = (environment = process.env) => new WebModuleTraceService(new LocalWebModuleArtifacts(), new NativeModuleResolver(environment));
