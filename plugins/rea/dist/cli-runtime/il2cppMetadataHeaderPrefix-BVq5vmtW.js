import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { BinaryReader, bufferView, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { IL2CPP_METADATA_MAGIC, init_il2cppMetadata } from "./il2cppMetadata-CgTcrm0f.js";

// dist/domain/il2cpp/il2cppMetadataHeaderPrefix.js
var IL2CPP_METADATA_PREFIX_BYTES, unavailableVersion, observeIl2cppMetadataHeaderPrefix;
function init_il2cppMetadataHeaderPrefix() {
	return (init_il2cppMetadataHeaderPrefix = __esmMin((() => {
		init_binaryContainer();
		init_il2cppMetadata();
		IL2CPP_METADATA_PREFIX_BYTES = 8;
		unavailableVersion = {
			rawVersion: null,
			version: null
		};
		observeIl2cppMetadataHeaderPrefix = (bytes) => {
			if (bytes.byteLength < 4) return {
				kind: "unavailable-magic",
				magic: null,
				...unavailableVersion
			};
			const reader = new BinaryReader(bufferView(bytes), true, "il2cpp-metadata");
			const magic = reader.u32(0);
			if (magic !== 0xfab11baf) return {
				kind: "other-magic",
				magic,
				...unavailableVersion
			};
			const rawVersion = bytes.byteLength < 8 ? null : reader.u32(4);
			return {
				kind: "il2cpp",
				magic,
				rawVersion,
				version: rawVersion === null ? null : rawVersion | 0
			};
		};
	})))();
}

export { init_il2cppMetadataHeaderPrefix, observeIl2cppMetadataHeaderPrefix };