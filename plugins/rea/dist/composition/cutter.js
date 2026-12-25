import { CutterBridgeClient } from "../cutter/CutterBridgeClient.js";
import { CutterBridgeService } from "../cutter/CutterBridgeService.js";
export const createCutterBridgeService = (environment = process.env, options = {}) => new CutterBridgeService(new CutterBridgeClient(environment, options));
