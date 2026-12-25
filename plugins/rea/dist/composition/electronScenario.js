import { PlaywrightElectronActiveProvider } from "../browser/PlaywrightElectronActiveProvider.js";
export const createElectronScenarioProvider = (environment) => new PlaywrightElectronActiveProvider(environment);
