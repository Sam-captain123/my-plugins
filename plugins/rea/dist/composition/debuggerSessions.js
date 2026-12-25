import { GdbSessionManager } from "../gdb/GdbSessionManager.js";
import { RizinDebugSessionManager } from "../rizin/RizinDebugSessionManager.js";
export const createGdbSessionManager = (environment = process.env, options = {}) => new GdbSessionManager({ ...options, environment });
export const createRizinDebugSessionManager = (environment = process.env, options = {}) => new RizinDebugSessionManager(environment, options);
