import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_readStableArtifact, init_resources, withStableArtifactHandle } from "./resources-CK9M-Lve.js";

// dist/native/elf/elfArtifactInspection.js
var HEADER_PREFIX_BYTES, readElfArtifact, inspectElfArtifact;
function init_elfArtifactInspection() {
	return (init_elfArtifactInspection = __esmMin((() => {
		init_result();
		init_resources();
		HEADER_PREFIX_BYTES = 4096;
		readElfArtifact = (resources, input, options, observed, parse) => withStableArtifactHandle(input.path, input.max_file_bytes, {
			signal: options?.signal,
			resourceScope: resources,
			retainBytes: (size) => Math.min(size, HEADER_PREFIX_BYTES),
			onIdentity: (identity) => {
				observed.identity = identity;
			},
			onVerifiedResult: (report) => {
				observed.completed = report;
			}
		}, (handle) => parse(handle, {
			path: input.path,
			sha256: handle.sha256,
			bytes: handle.size
		}));
		inspectElfArtifact = async (resources, input, options, parse, failure) => {
			const observed = {};
			try {
				return await resources.run(async () => ok(await readElfArtifact(resources, input, options, observed, parse)));
			} catch (cause) {
				return err(failure(cause, observed));
			}
		};
	})))();
}

export { init_elfArtifactInspection, inspectElfArtifact, readElfArtifact };