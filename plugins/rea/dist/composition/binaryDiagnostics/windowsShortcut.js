import { WindowsShortcutService } from "../../application/binaryDiagnostics/WindowsShortcutService.js";
import { WindowsShortcutProvider } from "../../native/windows/WindowsShortcutProvider.js";
export const createWindowsShortcutService = () => new WindowsShortcutService(new WindowsShortcutProvider());
