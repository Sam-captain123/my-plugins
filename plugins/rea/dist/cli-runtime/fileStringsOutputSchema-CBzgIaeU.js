import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { analysisDetailOutputSchemaOf, init_analysisDetail } from "./analysisDetail-BSHvU2Jw.js";
import { byteEntropySchema, byteEntropySummaryViewResultSchema, fileStringsSchema, fileStringsSummaryViewResultSchema, init_byteEntropy, init_byteEntropySummarySchema, init_fileStrings, init_fileStringsSummarySchema } from "./firmwareMmio-DSJeaJSE.js";

// dist/contracts/native/byteEntropyOutputSchema.js
var byteEntropyOutputSchema;
function init_byteEntropyOutputSchema() {
	return (init_byteEntropyOutputSchema = __esmMin((() => {
		init_byteEntropySummarySchema();
		init_byteEntropy();
		init_analysisDetail();
		byteEntropyOutputSchema = analysisDetailOutputSchemaOf(byteEntropySchema, byteEntropySummaryViewResultSchema);
	})))();
}

// dist/contracts/native/fileStringsOutputSchema.js
var fileStringsOutputSchema;
function init_fileStringsOutputSchema() {
	return (init_fileStringsOutputSchema = __esmMin((() => {
		init_fileStringsSummarySchema();
		init_fileStrings();
		init_analysisDetail();
		fileStringsOutputSchema = analysisDetailOutputSchemaOf(fileStringsSchema, fileStringsSummaryViewResultSchema);
	})))();
}

export { byteEntropyOutputSchema, fileStringsOutputSchema, init_byteEntropyOutputSchema, init_fileStringsOutputSchema };