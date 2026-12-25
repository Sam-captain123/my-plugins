import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { compareUnicodeCodePoints, init_unicodeCodePointOrder } from "./cliOutput-BEhRRYpR.js";

// dist/application/SourceLimitations.js
var sourceLimitationKey, sourceLimitationGroupKey, renderSourceLimitations;
function init_SourceLimitations() {
	return (init_SourceLimitations = __esmMin((() => {
		init_unicodeCodePointOrder();
		sourceLimitationKey = ({ provider, operation, limitation }) => JSON.stringify([
			provider.id,
			provider.name,
			provider.version,
			operation,
			limitation
		]);
		sourceLimitationGroupKey = ({ provider, limitation }) => JSON.stringify([
			provider.id,
			provider.name,
			provider.version,
			limitation
		]);
		renderSourceLimitations = (limitations) => {
			const groups = new Map();
			for (const { provider, operation, limitation } of limitations) {
				const key = sourceLimitationGroupKey({
					provider,
					limitation
				});
				const group = groups.get(key) ?? {
					provider,
					limitation,
					operations: new Set()
				};
				group.operations.add(operation);
				groups.set(key, group);
			}
			return [...groups.values()].map(({ provider, limitation, operations }) => {
				const version = provider.version === null ? "" : ` ${provider.version}`;
				const operationList = [...operations].sort(compareUnicodeCodePoints);
				return `${provider.name} (${provider.id}${version}) ${operationList.join(", ")}: ${limitation}`;
			}).sort(compareUnicodeCodePoints);
		};
	})))();
}

export { init_SourceLimitations, renderSourceLimitations, sourceLimitationGroupKey, sourceLimitationKey };