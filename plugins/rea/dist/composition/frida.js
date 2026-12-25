import { FridaInstrumentationManager, } from "../frida/FridaInstrumentationManager.js";
export const createFridaInstrumentationProvider = (options = {}) => new FridaInstrumentationManager(options);
