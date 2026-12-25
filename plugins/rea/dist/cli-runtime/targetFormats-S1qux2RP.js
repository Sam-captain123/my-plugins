import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { ZIP_PACKAGE_FORMATS, init_zipPackageFormat } from "./zipPackageFormat-Cm6wJOeF.js";

// dist/domain/targetFormats.js
var BINARY_TARGET_FORMAT_KINDS, BINARY_TARGET_FORMATS, targetFormatsOfKind, TARGET_FORMAT_HINTS, CALLER_SELECTED_ROOT_FORMATS, callerSelectedRootFormat;
function init_targetFormats() {
	return (init_targetFormats = __esmMin((() => {
		init_zipPackageFormat();
		BINARY_TARGET_FORMAT_KINDS = {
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
			"source-map": "artifact"
		};
		BINARY_TARGET_FORMATS = Object.keys(BINARY_TARGET_FORMAT_KINDS);
		targetFormatsOfKind = (kind) => BINARY_TARGET_FORMATS.filter((format) => BINARY_TARGET_FORMAT_KINDS[format] === kind);
		TARGET_FORMAT_HINTS = [
			"dos-com",
			"raw-binary",
			"gamecube-dol",
			"esp-flash-image",
			"esp8266-image"
		];
		CALLER_SELECTED_ROOT_FORMATS = ["esp8266-image"];
		callerSelectedRootFormat = (format) => CALLER_SELECTED_ROOT_FORMATS.find((selected) => selected === format);
	})))();
}

export { BINARY_TARGET_FORMATS, BINARY_TARGET_FORMAT_KINDS, CALLER_SELECTED_ROOT_FORMATS, TARGET_FORMAT_HINTS, callerSelectedRootFormat, init_targetFormats, targetFormatsOfKind };