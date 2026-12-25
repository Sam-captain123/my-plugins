import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { compareManagedMembersRequestSchema, init_managedMemberComparison, init_managedNativeVerificationSchemas, init_managedReconstruction, init_toolOutputSchemaGroups, managedNativeVerificationRequestSchema, managedReconstructionImportRequestSchema, managedWorkflowOutputSchemas } from "./toolOutputSchemaGroups-CgsVBB8R.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { evidenceEffects, init_toolEffects, toolContractMetadata } from "./toolEffects-DgJN0Jho.js";
import { init_toolOutputSchemaPrimitives, requireOutputSchema } from "./toolOutputSchemaPrimitives-koa-iVTT.js";
import { init_managedApplicationGraph, managedApplicationGraphReferenceInputSchema } from "./managedApplicationGraph-Cbi-s57n.js";

// dist/contracts/managed/managedWorkflowExamples.js
var MANAGED_STATIC_EXAMPLE_PROVIDER, NATIVE_EXAMPLE_PROVIDER, managedModuleFacts, emptyManagedMembers, evidence, runtimeMembers, MANAGED_MEMBER_COMPARISON_EXAMPLE, runtimeExampleEvidence, MANAGED_APPLICATION_GRAPH_EXAMPLE, boundaryEvidence, nativeExportEvidence, coverage, MANAGED_RECONSTRUCTION_IMPORT_EXAMPLE, MANAGED_NATIVE_VERIFICATION_EXAMPLE;
function init_managedWorkflowExamples() {
	return (init_managedWorkflowExamples = __esmMin((() => {
		init_targetIdentity();
		init_evidence();
		MANAGED_STATIC_EXAMPLE_PROVIDER = {
			id: "rea-dotnet-static",
			name: "REA managed static analysis provider",
			version: "1"
		};
		NATIVE_EXAMPLE_PROVIDER = {
			id: "native-macos",
			name: "REA native macOS provider",
			version: "1"
		};
		managedModuleFacts = (name, mvid, sha256) => ({
			module: {
				name,
				generation: 0,
				mvid,
				enc_id: null,
				enc_base_id: null,
				token: "0x00000001",
				row_offset: 0
			},
			metadata: {
				status: "complete",
				version: "v4.0.30319",
				table_row_counts: {}
			},
			identity_scope: {
				token_identity: "build-local",
				requires_artifact_sha256: sha256,
				requires_mvid: mvid
			}
		});
		emptyManagedMembers = (sha256, mvid) => ({
			signature_resolution: null,
			assembly: null,
			artifact: {
				path: `/examples/${sha256.slice(0, 8)}.dll`,
				sha256,
				byte_length: 4096,
				format: "pe"
			},
			...managedModuleFacts("Example.dll", mvid, sha256),
			types: [],
			nesting_read: true,
			method_rows: {
				offset: 0,
				count: 0,
				total: 0
			},
			exported_types: [],
			fields: [],
			methods: [],
			member_refs: [],
			call_edges: [],
			field_accesses: [],
			user_strings: {
				state: "complete",
				literals: [],
				issues: []
			},
			selection: null,
			coverage: {
				state: "complete",
				issues: []
			},
			limitations: []
		});
		evidence = (result) => createEvidence(unknownTarget("not-observed"), MANAGED_STATIC_EXAMPLE_PROVIDER, {
			operation: "inspect_managed_members",
			parameters: {},
			result,
			rawResult: null,
			limitations: result.limitations
		});
		runtimeMembers = () => {
			const result = emptyManagedMembers("2".repeat(64), "11112222-3333-4444-9555-666677778888");
			return {
				...result,
				signature_resolution: "type-names-v2",
				method_rows: {
					offset: 0,
					count: 1,
					total: 1
				},
				methods: [{
					token: "0x06000001",
					row_offset: 128,
					declaring_type_token: "0x02000001",
					declaring_type: "Example.Program",
					name: "Main",
					rva: 8192,
					impl_flags: 0,
					flags: 22,
					signature: {
						raw_length: 3,
						raw_sha256: "3".repeat(64),
						resolved_sha256: "3".repeat(64),
						kind: "method",
						parse_status: "decoded",
						calling_convention: "default",
						generic_parameter_count: 0,
						parameter_count: 0,
						return_type: "void",
						parameter_types: [],
						field_type: null,
						issue: null
					},
					body: {
						status: "present",
						header_format: "tiny",
						rva: 8192,
						file_offset: 512,
						max_stack: 8,
						init_locals: false,
						local_var_sig_token: null,
						local_var_signature: null,
						il_size: 1,
						il_sha256: "4".repeat(64),
						normalized_il_sha256: "5".repeat(64),
						instruction_count: 1,
						decoded_instruction_count: 1,
						truncated_instructions: 0,
						opcode_counts: { ret: 1 },
						anchors: [],
						exception_regions: [],
						issue: null
					}
				}]
			};
		};
		MANAGED_MEMBER_COMPARISON_EXAMPLE = {
			left: evidence(emptyManagedMembers("0".repeat(64), "00112233-4455-6677-8899-aabbccddeeff")),
			right: evidence(emptyManagedMembers("1".repeat(64), "ffeeddcc-bbaa-4988-9766-554433221100"))
		};
		runtimeExampleEvidence = evidence(runtimeMembers());
		MANAGED_APPLICATION_GRAPH_EXAMPLE = { managed_members: runtimeExampleEvidence };
		boundaryEvidence = () => {
			const sha256 = "6".repeat(64);
			const result = {
				artifact: {
					path: "/examples/ManagedInterop.exe",
					sha256,
					byte_length: 8192,
					format: "pe"
				},
				...managedModuleFacts("ManagedInterop.exe", "00112233-4455-4677-8899-aabbccddeeff", sha256),
				cli_native: {
					il_only: true,
					requires_32bit: false,
					strong_name_signed: false,
					native_entry_point: false,
					ready_to_run_signature: false,
					managed_native_header_rva: 0,
					managed_native_header_size: 0
				},
				module_refs: [{
					token: "0x1a000001",
					row_offset: 256,
					name: "nativehelper.dll"
				}],
				pinvoke_imports: [{
					token: "0x1c000001",
					row_offset: 288,
					mapping_flags: 0,
					mapping_flags_hex: "0x0000",
					member_token: "0x06000001",
					member_kind: "method",
					member_name: "OpenNative",
					import_name: "open_native",
					import_scope_token: "0x1a000001",
					import_scope_name: "nativehelper.dll",
					no_mangle: true,
					char_set: "not-specified",
					call_convention: "cdecl",
					supports_last_error: false,
					best_fit: "assembly-default",
					throw_on_unmappable_char: "assembly-default",
					verification: "managed-declaration-only"
				}],
				native_implementations: [],
				summary: {
					module_ref_count: 1,
					pinvoke_import_count: 1,
					native_implementation_count: 0,
					ready_to_run: false,
					mixed_mode_or_native_header: false
				},
				coverage: {
					state: "complete",
					issues: []
				},
				limitations: []
			};
			return createEvidence(unknownTarget("not-observed"), MANAGED_STATIC_EXAMPLE_PROVIDER, {
				operation: "inspect_managed_native_boundaries",
				parameters: {},
				result,
				rawResult: null,
				limitations: result.limitations
			});
		};
		nativeExportEvidence = () => {
			const result = {
				format: "mach-o",
				selected_architecture: {
					name: "x86_64",
					container_file_offset: null
				},
				endian: "little",
				word_size: 64,
				file_type: "dylib",
				flags: [],
				uuid: null,
				entrypoints: coverage([]),
				architectures: coverage([]),
				build_metadata: coverage([]),
				load_commands: coverage([]),
				dependencies: coverage([]),
				imports: coverage([]),
				exports: coverage([{
					name: "open_native",
					runtime_name: "open_native",
					address: "0x1000",
					weak: false,
					reexport: false,
					source: "nm"
				}]),
				segments: coverage([]),
				encryption: coverage([]),
				provenance: [],
				limitations: ["Selected Mach-O slice container offset is unknown in this synthetic example."]
			};
			return createEvidence({
				path: "/examples/nativehelper.dll",
				sha256: "7".repeat(64),
				format: "mach-o",
				architecture: "x86_64"
			}, NATIVE_EXAMPLE_PROVIDER, {
				operation: "inspect_macho",
				parameters: {},
				result,
				rawResult: null,
				limitations: result.limitations
			});
		};
		coverage = (items) => ({
			items: [...items],
			total: items.length,
			exhaustive: true,
			limitations: []
		});
		MANAGED_RECONSTRUCTION_IMPORT_EXAMPLE = {
			static_members: runtimeExampleEvidence,
			decompiler: {
				name: "ilspycmd",
				version: "9.1.0.7988",
				family: "ilspy",
				executable_sha256: null,
				options: [
					"--disable-updatecheck",
					"--type",
					"Example.Program"
				]
			},
			methods: [{
				token: "0x06000001",
				signature_sha256: "3".repeat(64),
				normalized_il_sha256: "5".repeat(64),
				reconstruction: {
					kind: "decompiled-csharp",
					language: "csharp",
					text: "internal static void Main() { }",
					source_path: "/examples/Example.Program.cs",
					start_line: 1,
					end_line: 1
				}
			}],
			notes: ["Synthetic example only; decompiler output is imported as inference."]
		};
		MANAGED_NATIVE_VERIFICATION_EXAMPLE = {
			managed_boundaries: boundaryEvidence(),
			native_observations: [nativeExportEvidence()]
		};
	})))();
}

// dist/contracts/managed/managedWorkflowToolContracts.js
var comparisonOutputSchema, reconstructionOutputSchema, nativeVerificationOutputSchema, managedApplicationGraphOutputSchema, MANAGED_WORKFLOW_TOOL_CONTRACTS;
function init_managedWorkflowToolContracts() {
	return (init_managedWorkflowToolContracts = __esmMin((() => {
		init_toolOutputSchemaPrimitives();
		init_managedApplicationGraph();
		init_managedMemberComparison();
		init_managedNativeVerificationSchemas();
		init_managedReconstruction();
		init_toolOutputSchemaGroups();
		init_managedWorkflowExamples();
		init_toolEffects();
		comparisonOutputSchema = requireOutputSchema(managedWorkflowOutputSchemas, "compare_managed_members");
		reconstructionOutputSchema = requireOutputSchema(managedWorkflowOutputSchemas, "import_managed_reconstruction");
		nativeVerificationOutputSchema = requireOutputSchema(managedWorkflowOutputSchemas, "verify_managed_native_boundaries");
		managedApplicationGraphOutputSchema = requireOutputSchema(managedWorkflowOutputSchemas, "project_managed_application_graph");
		MANAGED_WORKFLOW_TOOL_CONTRACTS = [
			{
				name: "compare_managed_members",
				cli: true,
				...toolContractMetadata("compare_managed_members", evidenceEffects),
				description: "Compare two authenticated inspect_managed_members Evidence records, inline or retained, using unique exact type/name/signature/CIL or decoded structural matches. Names alone never establish correspondence; undecoded signatures, unresolved declaring types and ambiguous candidates remain unknown rather than added/removed. Structural cross-name matching cannot consume a member whose own type/name counterpart remains unpaired. Matched methods compare aligned call-site shapes and observed target names; unaligned or missing facts stay unknown. Tokens remain local to each artifact SHA-256/MVID; tuple hashes do not remap them. Static call names do not prove overload identity or runtime dispatch.",
				kind: "application",
				inputSchema: compareManagedMembersRequestSchema,
				outputSchema: comparisonOutputSchema,
				examples: [{
					title: "Compare two managed member observations",
					input: { ...MANAGED_MEMBER_COMPARISON_EXAMPLE }
				}]
			},
			{
				name: "verify_managed_native_boundaries",
				cli: true,
				...toolContractMetadata("verify_managed_native_boundaries", evidenceEffects),
				description: "Verify managed P/Invoke/native-boundary declarations against authenticated native export or function Evidence, with inline or exact retained sources, without executing managed code or translating managed metadata tokens into native addresses. The workflow preserves declaration-only, verified, inferred, contradicted, and unresolved states; a name candidate with missing managed or native module identity remains unresolved with its candidate evidence retained.",
				kind: "application",
				inputSchema: managedNativeVerificationRequestSchema,
				outputSchema: nativeVerificationOutputSchema,
				examples: [{
					title: "Verify a managed P/Invoke declaration against native Evidence",
					input: { ...MANAGED_NATIVE_VERIFICATION_EXAMPLE }
				}]
			},
			{
				name: "import_managed_reconstruction",
				cli: true,
				...toolContractMetadata("import_managed_reconstruction", evidenceEffects),
				description: "Import decompiler-produced managed reconstruction against authenticated inspect_managed_members Evidence supplied inline or by exact retained reference. The workflow locks each method to artifact SHA-256, MVID, metadata token, signature hash, and the limited decoded-IL tuple hash, records the decompiler identity and options, and marks C# or pseudocode as analyst inference rather than canonical byte observation.",
				kind: "application",
				inputSchema: managedReconstructionImportRequestSchema,
				outputSchema: reconstructionOutputSchema,
				examples: [{
					title: "Import a decompiler reconstruction for one managed method",
					input: { ...MANAGED_RECONSTRUCTION_IMPORT_EXAMPLE }
				}]
			},
			{
				name: "project_managed_application_graph",
				cli: true,
				...toolContractMetadata("project_managed_application_graph", evidenceEffects),
				description: "Project authenticated managed artifact, member, and native-boundary Evidence, supplied inline or by exact retained reference, into the provider-neutral application graph without executing managed code, loading assemblies, or translating managed metadata tokens to native addresses. The graph preserves managed static observations as managed-specific nodes linked to source Evidence, with in-module calls and field-access edges; other call and field-access sites are counted in limitations.",
				kind: "application",
				inputSchema: managedApplicationGraphReferenceInputSchema,
				outputSchema: managedApplicationGraphOutputSchema,
				examples: [{
					title: "Project static managed observations into an application graph",
					input: { ...MANAGED_APPLICATION_GRAPH_EXAMPLE }
				}]
			}
		];
	})))();
}

export { MANAGED_WORKFLOW_TOOL_CONTRACTS, init_managedWorkflowToolContracts };