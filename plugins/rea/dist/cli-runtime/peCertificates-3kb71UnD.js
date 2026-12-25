import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, digestSchema, init_artifactReportSource, init_coverage, init_digests, init_localPath, init_parameterBudget, knownCoverageStatusSchema, parameterBudgetLimit, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { init_isSafeByteRange, isSafeByteRange } from "./peSectionHeader-DEa34S86.js";
import { init_peHeaderAnomalies, peHeaderAnomaliesSchema } from "./peHeaderAnomalies-B7YGkUjz.js";
import { init_peAddressSpace, peImageBaseSchema } from "./peAddressSpace-CjACc1O0.js";
import { z } from "zod";

// dist/domain/pe/peSecurityDirectory.js
var WIN_CERTIFICATE_HEADER_BYTES, WIN_CERTIFICATE_ALIGNMENT, PE_SECURITY_DIRECTORY_DEFECTS, admitPeSecurityDirectory;
function init_peSecurityDirectory() {
	return (init_peSecurityDirectory = __esmMin((() => {
		init_isSafeByteRange();
		WIN_CERTIFICATE_HEADER_BYTES = 8;
		WIN_CERTIFICATE_ALIGNMENT = 8;
		PE_SECURITY_DIRECTORY_DEFECTS = {
			"empty-or-in-headers": "PE certificate table offset overlaps headers or has zero size.",
			unaligned: "PE certificate table offset must be aligned to eight bytes.",
			"invalid-size": "PE certificate table size must fit a WIN_CERTIFICATE header and be a multiple of eight bytes.",
			"outside-artifact": "PE certificate table range leaves the artifact."
		};
		admitPeSecurityDirectory = (directory, headerSize, fileSize) => {
			if (directory === undefined || directory.address === 0 && directory.size === 0) return { status: "absent" };
			const { address: offset, size } = directory;
			const malformed = (defect) => ({
				status: "malformed",
				defect,
				offset,
				size
			});
			if (size === 0 || offset < headerSize) return malformed("empty-or-in-headers");
			if (offset % 8 !== 0) return malformed("unaligned");
			if (!isSafeByteRange(offset, size) || offset > fileSize - size) return malformed("outside-artifact");
			if (size < 8 || size % 8 !== 0) return malformed("invalid-size");
			return {
				status: "table",
				offset,
				size
			};
		};
	})))();
}

// dist/domain/native/peCertificates.js
var uint, range, MAX_INSPECT_PE_CERTIFICATE_FILE_BYTES, MAX_INSPECT_PE_CERTIFICATE_ENTRIES, entryBudget, peCertificateEntryLimit, PE_CERTIFICATE_TYPES, peCertificateTypeName, inspectPeCertificatesInputSchema, distinguishedNameSchema, x509CertificateSchema, signerInfoSchema, pkcs7Schema, certificateEntrySchema, peCertificatesSchema;
function init_peCertificates() {
	return (init_peCertificates = __esmMin((() => {
		init_parameterBudget();
		init_peHeaderAnomalies();
		init_peAddressSpace();
		init_coverage();
		init_artifactReportSource();
		init_digests();
		init_localPath();
		uint = z.number().int().min(0).max(0xffffffff);
		range = z.strictObject({
			offset: uint,
			bytes: uint
		});
		MAX_INSPECT_PE_CERTIFICATE_FILE_BYTES = 536870912;
		MAX_INSPECT_PE_CERTIFICATE_ENTRIES = 64;
		entryBudget = {
			minimum: 1,
			maximum: 64,
			default_value: 8,
			unit: "count"
		};
		peCertificateEntryLimit = (effectiveValue) => parameterBudgetLimit("max_entries", entryBudget, effectiveValue);
		PE_CERTIFICATE_TYPES = [
			"x509",
			"pkcs7",
			"reserved",
			"ts_stack_signed",
			"unknown"
		];
		peCertificateTypeName = (type) => {
			switch (type) {
				case 1: return "x509";
				case 2: return "pkcs7";
				case 3: return "reserved";
				case 4: return "ts_stack_signed";
				default: return "unknown";
			}
		};
		inspectPeCertificatesInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a PE image"),
			max_file_bytes: z.number().int().min(64).max(MAX_INSPECT_PE_CERTIFICATE_FILE_BYTES).default(67108864).describe("Maximum bytes this reader reads from the artifact: headers, directories and the ranges they reference (default 64 MiB). The file may be larger; its one hashing pass is not counted"),
			max_entries: parameterBudgetSchema(entryBudget).describe("Maximum WIN_CERTIFICATE entries to examine; exceeding the budget fails without partial success")
		});
		distinguishedNameSchema = z.strictObject({
			text: z.string(),
			attributes: z.array(z.strictObject({
				oid: z.string(),
				oid_name: z.string().nullable(),
				value: z.string(),
				rdn_index: uint.optional()
			}))
		});
		x509CertificateSchema = z.strictObject({
			location: range,
			der_sha256: digestSchema,
			serial_hex: z.string().regex(/^[0-9a-f]*$/),
			issuer: distinguishedNameSchema,
			subject: distinguishedNameSchema,
			not_before: z.string(),
			not_after: z.string(),
			signature_algorithm_oid: z.string(),
			signature_algorithm_name: z.string().nullable()
		});
		signerInfoSchema = z.strictObject({
			digest_algorithm_oid: z.string(),
			digest_algorithm_name: z.string().nullable(),
			signature_algorithm_oid: z.string(),
			signature_algorithm_name: z.string().nullable(),
			issuer: distinguishedNameSchema.nullable(),
			serial_hex: z.string().regex(/^[0-9a-f]*$/).nullable(),
			subject_key_identifier_hex: z.string().regex(/^[0-9a-f]*$/).nullable(),
			authenticated_attributes: z.boolean(),
			unsigned_attribute_oids: z.array(z.string()).nullable()
		});
		pkcs7Schema = z.strictObject({
			content_type_oid: z.string(),
			content_type_name: z.string().nullable(),
			digest_algorithm_oids: z.array(z.string()),
			certificates: z.array(x509CertificateSchema),
			signers: z.array(signerInfoSchema)
		});
		certificateEntrySchema = z.strictObject({
			index: uint,
			location: range,
			length: uint,
			revision: uint,
			certificate_type: uint,
			certificate_type_name: z.enum(PE_CERTIFICATE_TYPES),
			payload: z.strictObject({
				location: range,
				bytes: uint,
				sha256: digestSchema
			}),
			pkcs7: pkcs7Schema.nullable()
		});
		peCertificatesSchema = z.strictObject({
			artifact: artifactReportSourceSchema(uint),
			format: z.enum(["pe32", "pe32-plus"]),
			machine: uint,
			image_base: peImageBaseSchema,
			table: z.strictObject({
				location: range,
				data_directory_location: range
			}).nullable(),
			entries: z.array(certificateEntrySchema),
			coverage: z.strictObject({
				status: knownCoverageStatusSchema,
				examined_entries: uint,
				certificates: uint
			}),
			/** Evidence saved before this field existed omits it. */
			header_anomalies: peHeaderAnomaliesSchema.optional(),
			limitations: z.array(z.string())
		});
	})))();
}

export { MAX_INSPECT_PE_CERTIFICATE_FILE_BYTES, PE_SECURITY_DIRECTORY_DEFECTS, admitPeSecurityDirectory, init_peCertificates, init_peSecurityDirectory, inspectPeCertificatesInputSchema, peCertificateEntryLimit, peCertificateTypeName, peCertificatesSchema };