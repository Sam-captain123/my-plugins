import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/domain/binaryGuid.js
var BINARY_GUID_BYTES, formatBinaryGuid;
function init_binaryGuid() {
	return (init_binaryGuid = __esmMin((() => {
		BINARY_GUID_BYTES = 16;
		formatBinaryGuid = (reader, offset) => {
			const guid = reader.range(offset, 16, "GUID");
			const data1 = reader.u32(offset).toString(16).padStart(8, "0");
			const data2 = reader.u16(offset + 4).toString(16).padStart(4, "0");
			const data3 = reader.u16(offset + 6).toString(16).padStart(4, "0");
			const clockSeq = guid.toString("hex", 8, 10);
			const node = guid.toString("hex", 10, 16);
			return `${data1}-${data2}-${data3}-${clockSeq}-${node}`;
		};
	})))();
}

export { formatBinaryGuid, init_binaryGuid };