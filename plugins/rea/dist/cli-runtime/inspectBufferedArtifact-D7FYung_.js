import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_readStableArtifact, init_resources, readStableArtifact } from "./resources-CK9M-Lve.js";

// dist/providers/inspectBufferedArtifact.js
var snapshotIdentity, inspectBufferedArtifact, inspectScopedBufferedArtifact;
function init_inspectBufferedArtifact() {
	return (init_inspectBufferedArtifact = __esmMin((() => {
		init_result();
		init_resources();
		snapshotIdentity = (input, snapshot) => ({
			path: input.path,
			sha256: snapshot.sha256,
			bytes: snapshot.bytes.length
		});
		inspectBufferedArtifact = async (resources, input, options, allowance, decode, failure) => {
			let snapshot;
			try {
				snapshot = await resources.run(() => readStableArtifact(input.path, allowance(input), options?.signal, undefined, resources));
				return ok(decode(snapshot.bytes, snapshotIdentity(input, snapshot), input));
			} catch (cause) {
				return err(failure(cause, input, snapshot));
			}
		};
		inspectScopedBufferedArtifact = async (resources, input, options, decode, failure) => {
			let snapshot;
			try {
				const report = await resources.run(async () => {
					snapshot = await readStableArtifact(input.path, input.max_file_bytes, options?.signal, undefined, resources);
					return decode(snapshot.bytes, snapshotIdentity(input, snapshot), input);
				});
				return ok(report);
			} catch (cause) {
				return err(failure(cause, input, snapshot));
			}
		};
	})))();
}

export { init_inspectBufferedArtifact, inspectBufferedArtifact, inspectScopedBufferedArtifact };