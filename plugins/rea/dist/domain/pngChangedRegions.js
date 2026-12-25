import { crc32, deflateSync } from "node:zlib";
/**
 * Bytes per grid cell: changed-pixel count and four bounds, 32 bits each,
 * plus the one-byte visited mark and four-byte stack slot of the region walk.
 */
export const CHANGED_REGION_CELL_BYTES = 25;
/** Bytes of raw RGB scanlines for a diff image, before compression. */
export const diffImageRawBytes = (width, height) => height * (1 + width * 3);
/**
 * Groups changed pixels into regions. The image is split into square cells;
 * cells that hold a changed pixel and touch, including diagonally, form one
 * region. Each region's box is the exact bounds of its changed pixels, so
 * nearby glyphs of one changed line of text become one box while separate
 * page elements stay apart.
 */
export class ChangedRegionGrid {
    cellPixels;
    columns;
    rows;
    counts;
    left;
    right;
    top;
    bottom;
    constructor(width, height, cellPixels) {
        this.cellPixels = cellPixels;
        this.columns = Math.ceil(width / cellPixels);
        this.rows = Math.ceil(height / cellPixels);
        const cells = this.columns * this.rows;
        this.counts = new Uint32Array(cells);
        this.left = new Uint32Array(cells);
        this.right = new Uint32Array(cells);
        this.top = new Uint32Array(cells);
        this.bottom = new Uint32Array(cells);
    }
    /** Byte size of the grid for an image, for working-memory admission. */
    static bytesFor(width, height, cellPixels) {
        return (BigInt(Math.ceil(width / cellPixels)) *
            BigInt(Math.ceil(height / cellPixels)) *
            BigInt(CHANGED_REGION_CELL_BYTES));
    }
    record(x, y) {
        const cell = Math.floor(y / this.cellPixels) * this.columns +
            Math.floor(x / this.cellPixels);
        if (this.counts[cell] === 0) {
            this.left[cell] = x;
            this.right[cell] = x;
            this.top[cell] = y;
            this.bottom[cell] = y;
        }
        else {
            // Pixels arrive in row-major order, so top never decreases.
            if (x < this.left[cell])
                this.left[cell] = x;
            if (x > this.right[cell])
                this.right[cell] = x;
            this.bottom[cell] = y;
        }
        this.counts[cell] += 1;
    }
    /**
     * Regions sorted by box area, largest first, keeping at most `limit`. Only
     * the kept regions are stored; the rest are counted.
     */
    regions(limit) {
        const { columns, rows, counts } = this;
        const seen = new Uint8Array(counts.length);
        const stack = new Int32Array(counts.length);
        const kept = new RegionHeap(limit);
        let total = 0;
        for (let start = 0; start < counts.length; start += 1) {
            if (counts[start] === 0 || seen[start] === 1)
                continue;
            let left = Number.MAX_SAFE_INTEGER;
            let top = Number.MAX_SAFE_INTEGER;
            let right = 0;
            let bottom = 0;
            let changed = 0;
            let depth = 0;
            stack[depth++] = start;
            seen[start] = 1;
            while (depth > 0) {
                const cell = stack[--depth];
                changed += counts[cell];
                left = Math.min(left, this.left[cell]);
                right = Math.max(right, this.right[cell]);
                top = Math.min(top, this.top[cell]);
                bottom = Math.max(bottom, this.bottom[cell]);
                const row = Math.floor(cell / columns);
                const column = cell - row * columns;
                for (let dy = -1; dy <= 1; dy += 1) {
                    const nextRow = row + dy;
                    if (nextRow < 0 || nextRow >= rows)
                        continue;
                    for (let dx = -1; dx <= 1; dx += 1) {
                        const nextColumn = column + dx;
                        if (nextColumn < 0 || nextColumn >= columns)
                            continue;
                        const next = nextRow * columns + nextColumn;
                        if (counts[next] === 0 || seen[next] === 1)
                            continue;
                        seen[next] = 1;
                        stack[depth++] = next;
                    }
                }
            }
            total += 1;
            kept.offer({
                x: left,
                y: top,
                width: right - left + 1,
                height: bottom - top + 1,
                changed_pixels: changed,
            });
        }
        const items = kept.sorted();
        return {
            cell_pixels: this.cellPixels,
            total,
            omitted: total - items.length,
            items,
        };
    }
}
/** Negative when `a` ranks before `b`: larger box, then higher, then further left. */
const regionOrder = (a, b) => b.width * b.height - a.width * a.height || a.y - b.y || a.x - b.x;
/** The best `limit` regions seen, with the worst kept one at the root. */
class RegionHeap {
    limit;
    items = [];
    constructor(limit) {
        this.limit = limit;
    }
    offer(region) {
        const { items } = this;
        if (items.length < this.limit) {
            items.push(region);
            let at = items.length - 1;
            while (at > 0) {
                const parent = (at - 1) >> 1;
                if (regionOrder(items[parent], items[at]) >= 0)
                    break;
                [items[parent], items[at]] = [items[at], items[parent]];
                at = parent;
            }
            return;
        }
        if (regionOrder(region, items[0]) >= 0)
            return;
        items[0] = region;
        let at = 0;
        for (;;) {
            const left = 2 * at + 1;
            const right = left + 1;
            let worst = at;
            if (left < items.length && regionOrder(items[left], items[worst]) > 0)
                worst = left;
            if (right < items.length && regionOrder(items[right], items[worst]) > 0)
                worst = right;
            if (worst === at)
                return;
            [items[worst], items[at]] = [items[at], items[worst]];
            at = worst;
        }
    }
    sorted() {
        return [...this.items].sort(regionOrder);
    }
}
/**
 * Writes a diff image: changed pixels in opaque red, unchanged pixels as a
 * light grey copy of the later frame's luminance.
 */
export class DiffImageWriter {
    width;
    height;
    raw;
    constructor(width, height) {
        this.width = width;
        this.height = height;
        // Filter type 0 (None) leads every scanline and stays zero.
        this.raw = Buffer.alloc(diffImageRawBytes(width, height));
    }
    pixel(x, y, changed, after, offset) {
        const at = y * (1 + this.width * 3) + 1 + x * 3;
        if (changed) {
            this.raw[at] = 255;
            return;
        }
        const luminance = (54 * after[offset] +
            183 * after[offset + 1] +
            19 * after[offset + 2]) >>
            8;
        const grey = 191 + (luminance >> 2);
        this.raw[at] = grey;
        this.raw[at + 1] = grey;
        this.raw[at + 2] = grey;
    }
    encode() {
        const header = Buffer.alloc(13);
        header.writeUInt32BE(this.width, 0);
        header.writeUInt32BE(this.height, 4);
        header[8] = 8;
        header[9] = 2;
        return Buffer.concat([
            Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
            chunk("IHDR", header),
            chunk("IDAT", deflateSync(this.raw)),
            chunk("IEND", Buffer.alloc(0)),
        ]);
    }
}
const chunk = (type, data) => {
    const head = Buffer.alloc(8);
    head.writeUInt32BE(data.byteLength, 0);
    head.write(type, 4, "latin1");
    const tail = Buffer.alloc(4);
    tail.writeUInt32BE(crc32(data, crc32(head.subarray(4))), 0);
    return Buffer.concat([head, data, tail]);
};
