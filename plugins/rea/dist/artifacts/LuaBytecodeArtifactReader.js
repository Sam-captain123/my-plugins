import { LUA_BYTECODE_DEPTH_LIMIT, LUA_BYTECODE_FILE_BYTES_LIMIT, LUA_BYTECODE_MAX_BYTES, LUA_BYTECODE_MAX_DEPTH, LUA_BYTECODE_MAX_PATH_BYTES, LUA_BYTECODE_MAX_PROTOTYPES, LUA_BYTECODE_PATH_BYTES_LIMIT, LUA_BYTECODE_PROTOTYPE_LIMIT, parseLuaBytecode, } from "../domain/luaBytecode.js";
import { ParseFailureError } from "../domain/parseFailure.js";
import { artifactFixedLimitFailure, artifactParseFailure, } from "../resources/index.js";
import { createExactArtifactRead } from "./ArtifactFileRange.js";
import { PositionalArtifactReader, budgetedPositionalEntries, } from "./PositionalArtifactReader.js";
export class LuaBytecodeArtifactReader extends PositionalArtifactReader {
    expandedBytes;
    format = "lua-bytecode";
    constructor(path, admitted, expandedBytes) {
        super(path, "Lua bytecode chunk", admitted);
        this.expandedBytes = expandedBytes;
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const fileSize = initial.size;
        if (fileSize > LUA_BYTECODE_MAX_BYTES)
            throw artifactFixedLimitFailure({
                name: "The Lua bytecode chunk byte ceiling",
                kind: "input",
                limit: LUA_BYTECODE_MAX_BYTES,
                unit: "bytes",
            }, `the chunk is ${String(fileSize)} bytes, exceeding the fixed ${String(LUA_BYTECODE_MAX_BYTES)}-byte ceiling`, "file-size");
        const read = createExactArtifactRead(this.format, handle, fileSize, signal);
        let layout;
        try {
            layout = parseLuaBytecode(await read(0, fileSize));
        }
        catch (cause) {
            if (cause instanceof ParseFailureError) {
                if (cause.failure.kind === "limit") {
                    const { name, maximum } = cause.failure.limit;
                    if (name === LUA_BYTECODE_FILE_BYTES_LIMIT)
                        throw artifactFixedLimitFailure({
                            name: "The Lua bytecode chunk byte ceiling",
                            kind: "input",
                            limit: maximum,
                            unit: "bytes",
                        }, cause.message, "file-size", { cause });
                    if (name === LUA_BYTECODE_PROTOTYPE_LIMIT)
                        throw artifactFixedLimitFailure({
                            name: "The Lua chunk prototype allowance",
                            kind: "parser",
                            limit: maximum,
                            unit: "count",
                        }, cause.message, "capacity", { cause });
                    if (name === LUA_BYTECODE_DEPTH_LIMIT)
                        throw artifactFixedLimitFailure({
                            name: "The Lua chunk prototype nesting allowance",
                            kind: "parser",
                            limit: maximum,
                            unit: "levels",
                        }, cause.message, "capacity", { cause });
                    if (name === LUA_BYTECODE_PATH_BYTES_LIMIT)
                        throw artifactFixedLimitFailure({
                            name: "The Lua chunk prototype path allowance",
                            kind: "parser",
                            limit: LUA_BYTECODE_MAX_PATH_BYTES,
                            unit: "bytes",
                        }, cause.message, "memory", { cause });
                }
                throw artifactParseFailure(cause, signal);
            }
            throw cause;
        }
        this.assertOpen(signal);
        return budgetedPositionalEntries(layout, this.format, fileSize, this.expandedBytes);
    }
}
