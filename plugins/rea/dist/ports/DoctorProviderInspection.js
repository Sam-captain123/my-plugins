/**
 * Settings the macOS Hopper Python probe reads from its environment: HOME
 * selects the user's preferences and DEVELOPER_DIR the active developer
 * directory. Doctor reports the check unknown when a selected client leaves
 * either unresolved, since the probe would otherwise fall back to another
 * value.
 */
export const MAC_HOPPER_PYTHON_SETTINGS = ["HOME", "DEVELOPER_DIR"];
