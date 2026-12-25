import { FlutterBuildProvider } from "../flutter/FlutterBuildProvider.js";
export const createFlutterBuildAnalysisProvider = (environment = process.env, settings) => new FlutterBuildProvider(environment, settings);
