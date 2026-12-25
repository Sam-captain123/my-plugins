import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/contracts/catalog/recordedCatalogDigests.js
var RECORDED_CATALOG_DIGEST_PROFILES, RECORDED_DEFAULT_CATALOG_IDENTITY;
function init_recordedCatalogDigests() {
	return (init_recordedCatalogDigests = __esmMin((() => {
		RECORDED_CATALOG_DIGEST_PROFILES = Object.freeze({
			"off": Object.freeze({
				"tools_sha256": "874ed7bd071851837ced2a47326d4feae70d89a398e7cc1f05a3e6fdab13af45",
				"prompts_sha256": "60078bd8ef8bd152b51440e7579fba2059beec18fec5148dd0ec10ef013213fe",
				"combined_sha256": "a50c4c865b64c20086b3d8fbd7386d051bf2c4946c003bc17ac488365febfc38"
			}),
			"compact": Object.freeze({
				"tools_sha256": "ec1669ea0943f9805158d42b66ea44e5c8ebe1f515d309b74ae08a28a75e0422",
				"prompts_sha256": "60078bd8ef8bd152b51440e7579fba2059beec18fec5148dd0ec10ef013213fe",
				"combined_sha256": "f3cc9b2b5400819ad4bf5e7ff07a73f69336ce3b01b2638b49ea68779af98fd3"
			})
		});
		RECORDED_DEFAULT_CATALOG_IDENTITY = Object.freeze({
			counts: Object.freeze({
				"cli_commands": 231,
				"mcp_tools": 288,
				"mcp_prompts": 6
			}),
			digests: Object.freeze({
				"tools_sha256": "874ed7bd071851837ced2a47326d4feae70d89a398e7cc1f05a3e6fdab13af45",
				"prompts_sha256": "60078bd8ef8bd152b51440e7579fba2059beec18fec5148dd0ec10ef013213fe",
				"combined_sha256": "a50c4c865b64c20086b3d8fbd7386d051bf2c4946c003bc17ac488365febfc38"
			})
		});
	})))();
}

export { RECORDED_CATALOG_DIGEST_PROFILES, RECORDED_DEFAULT_CATALOG_IDENTITY, init_recordedCatalogDigests };