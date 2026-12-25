import { incrementCount } from "../domain/valueCounts.js";
import { boundedList } from "../domain/boundedList.js";
import { escapeJsonPointerToken } from "../domain/jsonPointer.js";
import { modelCapacityFailure, rejectModel, } from "./ModelFormat.js";
import { calleeName, exactInt, pickleOpcodeName, } from "./PickleWalker.js";
/**
 * Element sizes of every dtype torch.save serializes: the keys of torch 2.12
 * `torch.storage._dtype_to_storage_type_map()` and `_new_dtypes()`, with each
 * `dtype.itemsize`.
 */
const DTYPE_ITEMSIZES = {
    float64: 8,
    float32: 4,
    float16: 2,
    bfloat16: 2,
    int64: 8,
    int32: 4,
    int16: 2,
    int8: 1,
    uint8: 1,
    bool: 1,
    complex128: 16,
    complex64: 8,
    complex32: 4,
    qint8: 1,
    quint8: 1,
    qint32: 4,
    quint4x2: 1,
    quint2x4: 1,
    uint16: 2,
    uint32: 4,
    uint64: 8,
    float8_e5m2: 1,
    float8_e4m3fn: 1,
    float8_e5m2fnuz: 1,
    float8_e4m3fnuz: 1,
    float8_e8m0fnu: 1,
    float4_e2m1fn_x2: 1,
    bits8: 1,
    bits16: 2,
    bits1x8: 1,
    bits2x4: 1,
    bits4x2: 1,
};
/**
 * The dtype each storage class holds: PyTorch's typed storage classes, and
 * UntypedStorage, whose elements are bytes. torch.save writes dtypes without a
 * typed class through UntypedStorage and `_rebuild_tensor_v3`.
 */
const STORAGE_DTYPES = {
    DoubleStorage: "float64",
    FloatStorage: "float32",
    HalfStorage: "float16",
    BFloat16Storage: "bfloat16",
    LongStorage: "int64",
    IntStorage: "int32",
    ShortStorage: "int16",
    CharStorage: "int8",
    ByteStorage: "uint8",
    BoolStorage: "bool",
    ComplexDoubleStorage: "complex128",
    ComplexFloatStorage: "complex64",
    QInt8Storage: "qint8",
    QUInt8Storage: "quint8",
    QInt32Storage: "qint32",
    QUInt4x2Storage: "quint4x2",
    QUInt2x4Storage: "quint2x4",
    UntypedStorage: "uint8",
};
const elementType = (dtype) => Object.hasOwn(DTYPE_ITEMSIZES, dtype)
    ? { dtype, itemsize: DTYPE_ITEMSIZES[dtype] }
    : undefined;
/** The element type a `torch.<dtype>` global names. */
const dtypeType = (name) => {
    const dtype = /^torch\.([a-z0-9_]+)$/u.exec(name)?.[1];
    return dtype === undefined ? undefined : elementType(dtype);
};
const storageType = (name) => {
    if (name === null)
        return undefined;
    // torch.save names UntypedStorage by its defining module, torch.storage.
    const key = name === "torch.storage.UntypedStorage"
        ? "UntypedStorage"
        : /^torch\.(?:cuda\.)?([A-Za-z0-9_]+)$/u.exec(name)?.[1];
    return key !== undefined && Object.hasOwn(STORAGE_DTYPES, key)
        ? elementType(STORAGE_DTYPES[key])
        : undefined;
};
const REBUILD_TENSOR_V3 = "torch._utils._rebuild_tensor_v3";
const TENSOR_REBUILDERS = new Set([
    REBUILD_TENSOR_V3,
    "torch._utils._rebuild_tensor_v2",
    "torch._utils._rebuild_tensor",
]);
const PARAMETER_REBUILDERS = new Set([
    "torch._utils._rebuild_parameter",
    "torch._utils._rebuild_parameter_with_state",
]);
/**
 * PyTorch's other tensor rebuild functions (torch 2.12
 * `_weights_only_unpickler._tensor_rebuild_functions()` and the tensor
 * attribute wrapper). Their tensors are not read; tensors stored inside them,
 * such as a sparse tensor's indices and values, still are.
 */
const UNREAD_REBUILDERS = new Set([
    "torch._utils._rebuild_qtensor",
    "torch._utils._rebuild_sparse_tensor",
    "torch._utils._rebuild_nested_tensor",
    "torch._utils._rebuild_meta_tensor_no_storage",
    "torch._utils._rebuild_wrapper_subclass",
    "torch._utils._rebuild_device_tensor_from_cpu_tensor",
    "torch._utils._rebuild_device_tensor_from_numpy",
    "torch._tensor._rebuild_from_type_v2",
]);
/** Globals PyTorch writes as rebuild arguments, besides dtypes and storage classes. */
const REBUILD_ARGUMENTS = new Set([
    "torch.Tensor",
    "torch.serialization._get_layout",
    "torch.per_tensor_affine",
    "torch.per_tensor_symmetric",
    "torch.per_channel_affine",
    "torch.per_channel_symmetric",
    "torch.per_channel_affine_float_qparams",
]);
const ORDERED_DICT = "collections.OrderedDict";
/**
 * Callables PyTorch's own writer emits to rebuild tensors and state dicts.
 * Membership is a familiarity fact for reporting, not a safety verdict.
 */
export const isAllowListedCallable = (name) => name !== null &&
    (name === ORDERED_DICT ||
        name === "torch.Size" ||
        TENSOR_REBUILDERS.has(name) ||
        PARAMETER_REBUILDERS.has(name) ||
        UNREAD_REBUILDERS.has(name) ||
        REBUILD_ARGUMENTS.has(name) ||
        storageType(name) !== undefined ||
        dtypeType(name) !== undefined);
const NAMED_LIMIT = 8;
/** The first groups with their first site, and how many more pickle.callables lists. */
const listedGroups = (groups, label) => {
    const shown = boundedList(groups, NAMED_LIMIT);
    const listed = shown.items
        .map((group) => `${label(group)} (stream ${String(group.first_stream)}, offset ${String(group.first_offset)})`)
        .join(", ");
    return shown.omitted > 0
        ? `${listed}, and ${String(shown.omitted)} more listed in pickle.callables`
        : listed;
};
/** What loading would import or call, by how the stream states each callable. */
const callableLimitations = (groups) => {
    const limitations = [];
    const foreign = groups.filter((group) => group.name !== null && !group.allow_listed);
    if (foreign.length > 0)
        limitations.push(`Loading this file with an unrestricted unpickler would import or call ${String(foreign.length)} callable(s) outside the tensor-rebuild allow-list: ${listedGroups(foreign, (group) => String(group.name))}. REA recorded these references without importing or calling them.`);
    const extensions = groups.filter((group) => group.extension_code !== undefined);
    if (extensions.length > 0)
        limitations.push(`The pickle states ${String(extensions.length)} callable(s) by copyreg extension code instead of by name: ${listedGroups(extensions, (group) => `code ${String(group.extension_code)}`)}. An unpickler looks each code up in its own process's copyreg extension registry, then imports and calls the callable registered there, or refuses the file when the code is unregistered; the file does not say which callable that is.`);
    return limitations;
};
/** Aggregate walked streams into reported pickle facts. */
export const pickleFacts = (streams, budget) => {
    const opcodes = new Map();
    const references = [];
    // Group by how the stream states the callable: a name, an extension code, or neither.
    const callables = new Map();
    streams.forEach(({ walker }, stream) => {
        for (const [code, count] of walker.opcodes)
            opcodes.set(code, (opcodes.get(code) ?? 0) + count);
        for (const reference of walker.references) {
            const charge = 96 +
                2 * (reference.name?.length ?? 0) +
                (reference.extensionCode === null ? 0 : 32);
            budget.charge(charge);
            const allow_listed = isAllowListedCallable(reference.name);
            const extension = reference.extensionCode === null
                ? {}
                : { extension_code: reference.extensionCode };
            references.push({
                index: references.length,
                stream,
                offset: reference.offset,
                opcode: reference.opcode,
                name: reference.name,
                ...extension,
                allow_listed,
            });
            const key = reference.name !== null
                ? `name:${reference.name}`
                : reference.extensionCode !== null
                    ? `extension:${String(reference.extensionCode)}`
                    : "unstated";
            const group = callables.get(key);
            if (group === undefined) {
                budget.charge(charge);
                callables.set(key, {
                    name: reference.name,
                    ...extension,
                    allow_listed,
                    references: 1,
                    first_stream: stream,
                    first_offset: reference.offset,
                });
            }
            else
                group.references++;
        }
    });
    const limitations = [
        "Pickle values were modeled statically: no module was imported, no callable was run and no object was constructed. The allow-list marks callables PyTorch writes to rebuild tensors and state dicts; it is not a safety verdict.",
        ...callableLimitations([...callables.values()]),
    ];
    for (const [index, { walker }] of streams.entries())
        if (walker.trailingValues > 0)
            limitations.push(`Pickle stream ${String(index)} left ${String(walker.trailingValues)} value(s) on the stack at STOP; an unpickler ignores them.`);
    return {
        facts: {
            streams: streams.map(({ walker, role, length }, index) => ({
                index,
                role,
                member: walker.site.member,
                file_offset: walker.site.fileOffset,
                length,
                protocol: walker.protocol,
                opcode_count: walker.opcodeCount,
                persistent_ids: walker.persistentIds,
                trailing_values: walker.trailingValues,
            })),
            opcodes: [...opcodes]
                .sort(([left], [right]) => left - right)
                .map(([code, count]) => ({
                opcode: pickleOpcodeName(code),
                code,
                count,
            })),
            references,
            callables: [...callables.values()],
        },
        limitations,
    };
};
const text = (node) => node?.kind === "str" ? node.value : undefined;
const tupleItems = (node) => node?.kind === "tuple" ? node.items : undefined;
// Checked shape/stride tuples are shared: a memoized tuple reached by many
// rebuild calls is converted once, not copied per call.
const countsCache = new WeakMap();
const counts = (node) => {
    if (node === undefined)
        return undefined;
    const cached = countsCache.get(node);
    if (cached !== undefined || countsCache.has(node))
        return cached;
    const items = tupleItems(node);
    const values = items?.map(exactInt);
    const result = values !== undefined &&
        values.every((value) => value !== undefined && value >= 0n)
        ? values
        : undefined;
    countsCache.set(node, result);
    return result;
};
export const storageReference = (node) => {
    if (node.kind !== "persistent")
        return undefined;
    const items = tupleItems(node.pid);
    if (items === undefined || text(items[0]) !== "storage")
        return undefined;
    const key = text(items[2]);
    if (key === undefined)
        return undefined;
    const type = items[1];
    const elements = exactInt(items[4]);
    return {
        key,
        storageType: type === undefined ? null : calleeName(type),
        location: text(items[3]) ?? null,
        elementCount: elements !== undefined && elements >= 0n ? elements : null,
    };
};
/** Read the rebuild call a node states; parameter wrappers unwrap iteratively. */
const readTensor = (node, memo) => {
    if (node.kind !== "call")
        return undefined;
    // Collect a wrapper chain first, so a deep chain neither recurses nor repeats work.
    const wrappers = [];
    let current = node;
    let reading;
    for (;;) {
        if (memo.has(current)) {
            reading = memo.get(current);
            break;
        }
        if (current.kind !== "call") {
            reading = wrappers.length === 0 ? undefined : "uninterpretable";
            break;
        }
        const name = calleeName(current.callable);
        const args = tupleItems(current.args);
        if (name !== null && PARAMETER_REBUILDERS.has(name)) {
            const data = args?.[0];
            wrappers.push(current);
            if (data === undefined) {
                reading = "uninterpretable";
                break;
            }
            current = data;
            continue;
        }
        if (name === null || !TENSOR_REBUILDERS.has(name)) {
            reading = wrappers.length === 0 ? undefined : "uninterpretable";
            memo.set(current, undefined);
            break;
        }
        reading = rebuildCall(current, args, name);
        memo.set(current, reading);
        break;
    }
    // A non-tensor reached through a wrapper is not a tensor of that wrapper.
    if (reading === undefined && wrappers.length > 0)
        reading = "uninterpretable";
    for (let index = wrappers.length - 1; index >= 0; index--) {
        const wrapper = wrappers[index];
        reading =
            reading === undefined || reading === "uninterpretable"
                ? "uninterpretable"
                : { ...reading, call: wrapper };
        memo.set(wrapper, reading);
    }
    return reading;
};
const rebuildCall = (call, args, rebuilder) => {
    const storage = args?.[0] === undefined ? undefined : storageReference(args[0]);
    const storageOffset = exactInt(args?.[1]);
    const shape = counts(args?.[2]);
    const stride = counts(args?.[3]);
    // _rebuild_tensor_v3(storage, offset, size, stride, requires_grad, hooks, dtype, ...)
    const dtype = rebuilder !== REBUILD_TENSOR_V3
        ? null
        : args?.[6] === undefined
            ? undefined
            : (calleeName(args[6]) ?? undefined);
    if (storage === undefined ||
        storageOffset === undefined ||
        storageOffset < 0n ||
        shape === undefined ||
        stride === undefined ||
        shape.length !== stride.length ||
        dtype === undefined)
        return "uninterpretable";
    return { call, storage, storageOffset, shape, stride, dtype };
};
const keyLabel = (key) => key.kind === "str"
    ? key.value
    : key.kind === "int" && key.value !== null
        ? key.value.toString()
        : null;
/** Children that may hold tensors, labelled when the container states an exact key or index. */
const children = (node) => {
    switch (node.kind) {
        case "dict":
            return node.entries.map(([key, value]) => [value, keyLabel(key)]);
        case "list":
        case "tuple":
            return node.items.map((item, index) => [item, String(index)]);
        case "set":
            return node.items.map((item) => [item, null]);
        case "call": {
            // The walker owns constructor entries and later SETITEMS replacements.
            const keyed = node.mapping && node.items.length === 0;
            return [
                ...(keyed ? [] : [[node.args, null]]),
                ...node.items.map((item) => [item, null]),
                ...node.entries.map(([key, value]) => [
                    value,
                    keyed ? keyLabel(key) : null,
                ]),
                ...node.states.map((state) => [state, null]),
            ];
        }
        default:
            return [];
    }
};
/**
 * Find tensors reachable from the root and name those with one unshared key
 * path. Every node is expanded and resolved once, and names are charged to
 * the report budget before they are built, so work stays linear in the stream.
 */
export const placeTensors = (root, budget) => {
    const indegree = new Map();
    const parents = new Map();
    const readings = new Map();
    const found = [];
    let uninterpretable = 0;
    const unread = new Map();
    const expanded = new Set([root]);
    const pending = [root];
    while (pending.length > 0) {
        const node = pending.pop();
        const reading = readTensor(node, readings);
        if (reading === "uninterpretable") {
            uninterpretable++;
            continue;
        }
        if (reading !== undefined) {
            found.push(reading);
            continue;
        }
        const callee = node.kind === "call" ? calleeName(node.callable) : null;
        if (callee !== null && UNREAD_REBUILDERS.has(callee))
            unread.set(callee, (unread.get(callee) ?? 0) + 1);
        for (const [child, label] of children(node)) {
            indegree.set(child, (indegree.get(child) ?? 0) + 1);
            if (!parents.has(child))
                parents.set(child, { parent: node, label });
            if (!expanded.has(child)) {
                expanded.add(child);
                pending.push(child);
            }
        }
    }
    const states = new Map([
        [root, { named: (indegree.get(root) ?? 0) === 0, length: -1 }],
    ]);
    const resolve = (start) => {
        const chain = [];
        let current = start;
        let state;
        for (;;) {
            state = states.get(current);
            if (state !== undefined)
                break;
            const edge = parents.get(current);
            if (edge === undefined ||
                edge.label === null ||
                (indegree.get(current) ?? 0) !== 1) {
                state = { named: false, length: 0 };
                states.set(current, state);
                break;
            }
            chain.push(current);
            current = edge.parent;
        }
        for (let index = chain.length - 1; index >= 0; index--) {
            const node = chain[index];
            const label = parents.get(node).label;
            state = state.named
                ? { named: true, length: state.length + 1 + label.length }
                : { named: false, length: 0 };
            states.set(node, state);
        }
        return state;
    };
    found.sort((left, right) => left.call.offset - right.call.offset);
    const tensors = found.map((tensor) => {
        if (tensor.call === root)
            return { tensor, path: undefined };
        const state = resolve(tensor.call);
        if (!state.named)
            return { tensor, path: undefined };
        // The name and its JSON pointer are retained; charge both before building them.
        budget.charge(4 * state.length);
        const path = [];
        for (let current = tensor.call; current !== root;) {
            const edge = parents.get(current);
            path.push(edge.label);
            current = edge.parent;
        }
        path.reverse();
        return { tensor, path };
    });
    return { tensors, uninterpretable, unread };
};
const safe = (value, what) => {
    if (value > BigInt(Number.MAX_SAFE_INTEGER))
        throw modelCapacityFailure("exact-offset", `PyTorch ${what} exceeds exact host offset precision`);
    return Number(value);
};
/** Storage rows for every storage persistent ID, in first-reference order. */
export const storageRows = (references, record, budget) => {
    const rows = new Map();
    for (const reference of references) {
        const { key, storageType: type, location, elementCount } = reference;
        if (rows.has(key))
            continue;
        budget.charge(256 + 2 * (key.length + (type?.length ?? 0)));
        const known = storageType(type);
        const source = record(key);
        const byteLength = known === undefined || elementCount === null
            ? null
            : safe(elementCount * BigInt(known.itemsize), "storage length");
        const recordBytes = source?.recordBytes ?? null;
        const consistent = byteLength !== null &&
            ((recordBytes !== null && recordBytes === byteLength) ||
                (source?.declaredElements != null &&
                    source.declaredElements === elementCount));
        rows.set(key, {
            index: rows.size,
            key,
            storage_type: type,
            dtype: known?.dtype ?? null,
            location,
            element_count: elementCount?.toString() ?? null,
            byte_length: byteLength,
            record: source?.record ?? null,
            record_bytes: recordBytes,
            file_offset: source?.fileOffset ?? null,
            validation: consistent ? "consistent" : "unknown",
        });
    }
    return rows;
};
/** Tensor rows with derived extents; extents past their declared storage are malformed. */
/**
 * Product of shape dimensions, stopping as soon as it exceeds `cap` so an
 * adversarial shape cannot force an unbounded BigInt. Returns null on excess.
 */
const boundedProduct = (values, cap) => {
    let product = 1n;
    for (const value of values) {
        if (value === 0n)
            return 0n;
        if (product > cap / value)
            return null;
        product *= value;
    }
    return product;
};
export const tensorRows = (tensors, storages, budget) => {
    let unnamed = 0;
    const countsByName = new Map();
    const rows = tensors.map(({ tensor, path }, index) => {
        const storage = storages.get(tensor.storage.key);
        const stored = storageType(storage.storage_type);
        const known = tensor.dtype === null ? stored : dtypeType(tensor.dtype);
        const elements = storage.element_count === null ? null : BigInt(storage.element_count);
        // Storage capacity in the tensor's own elements. A _rebuild_tensor_v3
        // tensor views its storage's bytes as elements of the dtype it states.
        let capacity = null;
        let extent = "";
        if (elements !== null && tensor.dtype === null) {
            capacity = elements;
            extent = `${String(elements)}-element storage`;
        }
        else if (elements !== null &&
            stored !== undefined &&
            known !== undefined) {
            const bytes = elements * BigInt(stored.itemsize);
            capacity = bytes / BigInt(known.itemsize);
            extent = `${String(bytes)}-byte storage`;
        }
        // The logical element count is bounded on its own: a view may address
        // fewer elements than it declares (stride 0, or a zero dimension), so
        // only the addressed span is compared with the storage below.
        const numel = boundedProduct(tensor.shape, BigInt(Number.MAX_SAFE_INTEGER));
        if (numel === null)
            throw modelCapacityFailure("exact-offset", "PyTorch tensor element count exceeds exact host offset precision");
        let span = 0n;
        if (numel !== 0n) {
            // span = 1 + sum((size - 1) * stride); accumulate with the same cap.
            span = 1n;
            const spanCap = capacity ?? BigInt(Number.MAX_SAFE_INTEGER);
            for (let axis = 0; axis < tensor.shape.length; axis++) {
                const term = (tensor.shape[axis] - 1n) * tensor.stride[axis];
                if (term > spanCap - span) {
                    if (capacity !== null)
                        rejectModel(`PyTorch tensor ${path?.join(".") ?? `#${String(index)}`} extends past its ${extent} ${storage.key}`, { offset: tensor.call.offset });
                    throw modelCapacityFailure("exact-offset", "PyTorch tensor span exceeds exact host offset precision");
                }
                span += term;
            }
        }
        if (capacity !== null &&
            numel !== 0n &&
            tensor.storageOffset + span > capacity)
            rejectModel(`PyTorch tensor ${path?.join(".") ?? `#${String(index)}`} extends past its ${extent} ${storage.key}`, { offset: tensor.call.offset });
        if (elements === null &&
            numel !== 0n &&
            known !== undefined &&
            storage.record_bytes !== null &&
            tensor.storageOffset + span >
                BigInt(storage.record_bytes) / BigInt(known.itemsize))
            rejectModel(`PyTorch tensor ${path?.join(".") ?? `#${String(index)}`} extends past its ${String(storage.record_bytes)}-byte storage record ${storage.key}`, { offset: tensor.call.offset });
        const itemsize = known === undefined ? null : BigInt(known.itemsize);
        const dataOffset = itemsize === null
            ? null
            : safe(tensor.storageOffset * itemsize, "tensor offset");
        const name = path?.join(".") ?? `#${String(index)}`;
        budget.charge(256 + 2 * name.length + 24 * tensor.shape.length);
        incrementCount(countsByName, name);
        if (path === undefined)
            unnamed++;
        return {
            index,
            name,
            type: tensor.dtype === null
                ? (storage.dtype ?? storage.storage_type ?? "unknown")
                : (known?.dtype ?? tensor.dtype),
            type_id: null,
            shape: tensor.shape.map(String),
            data_offset: dataOffset,
            file_offset: storage.file_offset === null || dataOffset === null
                ? null
                : storage.file_offset + dataOffset,
            byte_length: itemsize === null ? null : safe(span * itemsize, "tensor length"),
            parameter_count: numel.toString(),
            byte_length_state: itemsize === null ? "unknown" : "derived",
            // A consistent storage checks a tensor's extent only when its element
            // size is known; a _rebuild_tensor_v3 dtype REA does not know leaves it unchecked.
            storage_validation: known !== undefined && storage.validation === "consistent"
                ? "consistent"
                : "unknown",
            source_offset: tensor.call.offset,
            source_length: 1,
            json_pointer: path === undefined
                ? null
                : `/${path.map(escapeJsonPointerToken).join("/")}`,
        };
    });
    // Keep names used once; colliding paths take a free #index fallback.
    const used = new Set();
    for (const [name, count] of countsByName)
        if (count === 1)
            used.add(name);
    for (const row of rows) {
        if (row.json_pointer === null || (countsByName.get(row.name) ?? 0) === 1)
            continue;
        let candidate = `#${String(row.index)}`;
        while (used.has(candidate))
            candidate = `#${candidate}`;
        used.add(candidate);
        row.name = candidate;
        row.json_pointer = null;
        unnamed++;
    }
    return { rows, unnamed };
};
export const STORAGE_ITEMSIZE = (type) => storageType(type)?.itemsize ?? null;
