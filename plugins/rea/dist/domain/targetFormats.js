import { ZIP_PACKAGE_FORMATS, } from "./zipPackageFormat.js";
/** Canonical classification of resolved binary targets. */
export const BINARY_TARGET_FORMAT_KINDS = {
    "analysis-database": "database",
    "mach-o": "executable",
    "mach-o-universal": "executable",
    elf: "executable",
    pe: "executable",
    "dos-mz": "executable",
    "dos-com": "executable",
    "raw-binary": "executable",
    "gamecube-dol": "executable",
    ...Object.fromEntries(ZIP_PACKAGE_FORMATS.map((format) => [format, "archive"])),
    asar: "archive",
    ines: "archive",
    "game-boy-rom": "archive",
    "gba-rom": "archive",
    nds: "archive",
    "lua-bytecode": "archive",
    "mega-drive-rom": "archive",
    "n64-rom": "archive",
    "psx-exe": "archive",
    "godot-pck": "archive",
    unityfs: "archive",
    wxapkg: "archive",
    tar: "archive",
    ar: "archive",
    "dotnet-resources": "archive",
    dds: "archive",
    glb: "archive",
    ktx: "archive",
    ktx2: "archive",
    "ogg-opus": "archive",
    "riff-xma2": "archive",
    bink2: "archive",
    "vulkan-pipeline-cache": "archive",
    uimage: "archive",
    nso: "archive",
    nro: "archive",
    "android-boot-image": "archive",
    "android-dtbo": "archive",
    "android-ota-payload": "archive",
    "android-vbmeta": "archive",
    "android-sparse-image": "archive",
    "android-super-image": "archive",
    "ubi-image": "archive",
    romfs: "archive",
    iso9660: "archive",
    "qualcomm-mbn": "archive",
    "apple-img4": "archive",
    "mql-program": "archive",
    dmg: "archive",
    pkg: "archive",
    "intel-hex": "archive",
    srec: "archive",
    "esp-image": "archive",
    uf2: "archive",
    dfuse: "archive",
    "amiga-hunk": "archive",
    bflt: "archive",
    "esp-flash-image": "archive",
    fit: "archive",
    swf: "archive",
    mcuboot: "archive",
    "esp8266-image": "archive",
    "ntfs-mft": "archive",
    "systemd-journal": "archive",
    "auditd-log": "archive",
    "kubernetes-audit-log": "archive",
    plist: "artifact",
    javascript: "artifact",
    uefi: "artifact",
    evtx: "artifact",
    sqlite: "artifact",
    "windows-shortcut": "artifact",
    "python-pyc": "artifact",
    baml: "artifact",
    devicetree: "artifact",
    "esp-nvs": "artifact",
    deb: "artifact",
    "labview-rsrc": "artifact",
    "hermes-bytecode": "artifact",
    "source-map": "artifact",
};
export const BINARY_TARGET_FORMATS = Object.keys(BINARY_TARGET_FORMAT_KINDS);
export const targetFormatsOfKind = (kind) => BINARY_TARGET_FORMATS.filter((format) => BINARY_TARGET_FORMAT_KINDS[format] === kind);
/**
 * Formats for which the caller may select the interpretation explicitly. DOL
 * has no magic, so `gamecube-dol` is never auto-detected; an ESP8266 image
 * shares the 0xE9 magic of ESP32-family images, so `esp8266-image` is never
 * auto-detected.
 */
export const TARGET_FORMAT_HINTS = [
    "dos-com",
    "raw-binary",
    "gamecube-dol",
    "esp-flash-image",
    "esp8266-image",
];
/**
 * Explicit formats that select an archive reading the bytes cannot
 * establish, so artifact inventory reads the root as the caller named it.
 */
export const CALLER_SELECTED_ROOT_FORMATS = [
    "esp8266-image",
];
/** The caller-selected root format a target format names, if any. */
export const callerSelectedRootFormat = (format) => CALLER_SELECTED_ROOT_FORMATS.find((selected) => selected === format);
