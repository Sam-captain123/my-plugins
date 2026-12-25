import { err, ok } from "../result.js";
const runEnd = (run) => run.address + run.length;
/**
 * Merge runs into address-contiguous ranges, never filling gaps. Runs in
 * different address spaces never merge; `space` orders them before address.
 * Overlapping runs must repeat the same bytes, which count as duplicates.
 */
export const mergeArenaRuns = (runs, arena, space = () => 0) => {
    const ordered = [...runs].sort((left, right) => space(left) - space(right) || left.address - right.address);
    const ranges = [];
    let duplicateBytes = 0;
    let first = 0;
    while (first < ordered.length) {
        const head = ordered[first];
        if (head === undefined)
            break;
        let next = first + 1;
        let end = runEnd(head);
        while (next < ordered.length) {
            const candidate = ordered[next];
            if (candidate === undefined ||
                space(candidate) !== space(head) ||
                candidate.address > end)
                break;
            end = Math.max(end, runEnd(candidate));
            next += 1;
        }
        const range = mergeRange(ordered.slice(first, next), head, end, arena);
        if (!range.ok)
            return range;
        ranges.push(range.value.range);
        duplicateBytes += range.value.duplicateBytes;
        first = next;
    }
    return ok({ ranges, duplicateBytes });
};
/** Copy one contiguous group; written addresses always form [start, written). */
const mergeRange = (group, head, end, arena) => {
    const start = head.address;
    const bytes = new Uint8Array(end - start);
    let written = start;
    let duplicateBytes = 0;
    const source = {
        sourceCount: 0,
        firstSource: head.firstSource,
        lastSource: head.lastSource,
    };
    for (const run of group) {
        source.sourceCount += run.sourceCount;
        source.firstSource = Math.min(source.firstSource, run.firstSource);
        source.lastSource = Math.max(source.lastSource, run.lastSource);
        const overlapEnd = Math.min(written, runEnd(run));
        for (let address = run.address; address < overlapEnd; address += 1) {
            const existing = bytes[address - start] ?? 0;
            const incoming = arena[run.offset + address - run.address] ?? 0;
            if (existing !== incoming)
                return err({
                    address,
                    writer: group.find((candidate) => candidate !== run &&
                        candidate.address <= address &&
                        address < runEnd(candidate)) ?? run,
                    run,
                    existing,
                    incoming,
                });
        }
        duplicateBytes += Math.max(overlapEnd - run.address, 0);
        if (runEnd(run) > written) {
            bytes.set(arena.subarray(run.offset + written - run.address, run.offset + run.length), written - start);
            written = runEnd(run);
        }
    }
    return ok({
        range: { start, end: end - 1, bytes, head, ...source },
        duplicateBytes,
    });
};
