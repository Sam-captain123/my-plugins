import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/application/binaryDiagnostics/artifactRange.js
var fileOffsetRangeLocation, artifactRangeLocation, insideArtifact;
function init_artifactRange() {
	return (init_artifactRange = __esmMin((() => {
		fileOffsetRangeLocation = (start, end) => ({
			kind: "file-offset-range",
			start,
			end
		});
		artifactRangeLocation = ({ offset, bytes }) => fileOffsetRangeLocation(offset, offset + bytes);
		insideArtifact = (fileBytes) => ({ offset, bytes }) => offset <= fileBytes - bytes;
	})))();
}

export { artifactRangeLocation, fileOffsetRangeLocation, init_artifactRange, insideArtifact };