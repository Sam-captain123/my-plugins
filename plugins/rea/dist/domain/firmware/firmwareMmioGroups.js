import { compareBigInt as compareBigints } from "../compareBigInt.js";
import { boundedList } from "../boundedList.js";
import { compareUnicodeCodePoints } from "../unicodeCodePointOrder.js";
import { formatHexAddress, isMmioRegionKind, mmioAttributionBasis, } from "./firmwareMmio.js";
const DISTINCT_ADDRESS_DISPLAY_COUNT = 16;
const SAMPLE_ADDRESS_DISPLAY_COUNT = 6;
const BASE_GROUP_JSON_BYTES = 320;
const PAGE_MASK = ~0xfffn;
export const mmioGroupIdentity = (access) => {
    if (access.peripheralName !== null && access.peripheralBase !== null) {
        return {
            kind: "svd",
            name: access.peripheralName,
            base: access.peripheralBase,
        };
    }
    const page = access.address & PAGE_MASK;
    return access.architecturalBlock === null
        ? { kind: "page", base: page, regionKind: access.regionKind }
        : { kind: "block", name: access.architecturalBlock, base: page };
};
/**
 * Groups keyed by identity without building a string key per access, so a
 * long peripheral name is hashed once per string rather than copied per access.
 */
export class MmioGroupIndex {
    #named = { svd: new Map(), block: new Map() };
    #pages = new Map();
    get(identity) {
        return identity.kind === "page"
            ? this.#pages.get(identity.regionKind)?.get(identity.base)
            : this.#named[identity.kind].get(identity.name);
    }
    set(identity, value) {
        if (identity.kind === "page") {
            let pages = this.#pages.get(identity.regionKind);
            if (pages === undefined) {
                pages = new Map();
                this.#pages.set(identity.regionKind, pages);
            }
            pages.set(identity.base, value);
        }
        else
            this.#named[identity.kind].set(identity.name, value);
    }
    values() {
        return [
            ...this.#named.svd.values(),
            ...this.#named.block.values(),
            ...[...this.#pages.values()].flatMap((pages) => [...pages.values()]),
        ];
    }
}
/** UTF-8 bytes of the identifying name a group repeats in its row. */
export const mmioGroupNameBytes = (identity) => identity.kind === "page" ? 0 : Buffer.byteLength(identity.name, "utf8");
const groupAccess = (access) => mmioGroupIdentity({
    address: BigInt(access.address),
    peripheralName: access.peripheral_name,
    peripheralBase: access.peripheral_base === null ? null : BigInt(access.peripheral_base),
    architecturalBlock: access.architectural_block,
    regionKind: access.region_kind,
});
const groupBytes = (nameBytes, shownAddresses, samples, registerNames) => {
    let bytes = BASE_GROUP_JSON_BYTES + nameBytes * 2 + (shownAddresses + samples) * 22;
    for (const name of registerNames) {
        bytes += Buffer.byteLength(name, "utf8") + 3;
    }
    return bytes;
};
/** Upper bound of one group's representation bytes when no register names are bound. */
export const maxUnnamedGroupBytes = (nameBytes) => groupBytes(nameBytes, DISTINCT_ADDRESS_DISPLAY_COUNT, SAMPLE_ADDRESS_DISPLAY_COUNT, []);
/**
 * Group MMIO accesses by CMSIS-SVD peripheral, architectural block, or 4 KiB
 * page. `charge` receives each group's estimated UTF-8 representation bytes.
 */
export const buildMmioPeripheralGroups = (accesses, charge) => {
    const index = new MmioGroupIndex();
    for (const access of accesses) {
        if (!isMmioRegionKind(access.region_kind))
            continue;
        const identity = groupAccess(access);
        let group = index.get(identity);
        if (group === undefined) {
            group = {
                nameBytes: mmioGroupNameBytes(identity),
                baseAddress: identity.base,
                first: access,
                accessCount: 0,
                loadCount: 0,
                storeCount: 0,
                materializationCount: 0,
                addresses: new Set(),
                registerNames: new Set(),
                samples: [],
            };
            index.set(identity, group);
        }
        else if (identity.base < group.baseAddress) {
            group.baseAddress = identity.base;
        }
        group.accessCount += 1;
        if (access.access_kind === "load")
            group.loadCount += 1;
        else if (access.access_kind === "store")
            group.storeCount += 1;
        else
            group.materializationCount += 1;
        group.addresses.add(BigInt(access.address));
        if (access.register_name !== null) {
            group.registerNames.add(access.register_name);
        }
        if (group.samples.length < SAMPLE_ADDRESS_DISPLAY_COUNT) {
            group.samples.push(access.instruction_address);
        }
    }
    const groups = [];
    for (const group of index.values()) {
        const distinct = [...group.addresses].sort(compareBigints);
        const shown = boundedList(distinct, DISTINCT_ADDRESS_DISPLAY_COUNT).items.map(formatHexAddress);
        const registerNames = [...group.registerNames].sort(compareUnicodeCodePoints);
        charge(groupBytes(group.nameBytes, shown.length, group.samples.length, registerNames));
        groups.push({
            base_address: formatHexAddress(group.baseAddress),
            region_kind: group.first.region_kind,
            basis: mmioAttributionBasis(group.first.region_kind, group.first.region_kind === "svd_peripheral" ||
                group.first.peripheral_name !== null),
            peripheral_name: group.first.peripheral_name,
            architectural_block: group.first.architectural_block,
            access_count: group.accessCount,
            load_count: group.loadCount,
            store_count: group.storeCount,
            materialization_count: group.materializationCount,
            distinct_address_count: distinct.length,
            distinct_addresses: shown,
            register_names: registerNames,
            sample_instruction_addresses: group.samples,
        });
    }
    groups.sort((a, b) => b.access_count - a.access_count ||
        compareBigints(BigInt(a.base_address), BigInt(b.base_address)) ||
        compareUnicodeCodePoints(a.peripheral_name ?? a.architectural_block ?? a.region_kind, b.peripheral_name ?? b.architectural_block ?? b.region_kind));
    return groups;
};
