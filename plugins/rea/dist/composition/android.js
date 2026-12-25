import { JadxProvider } from "../android/JadxProvider.js";
export const createAndroidAnalysisProvider = (environment = process.env, launcher, settings) => new JadxProvider(environment, launcher, settings);
