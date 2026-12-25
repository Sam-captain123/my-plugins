import { adbHostFileName, } from "./AdbHostFileName.js";
import { collectUnparsedLines, } from "./AdbUnparsedLines.js";
import { ADB_DEVICE_STATES, } from "../domain/adb/adbDeviceAnalysis.js";
import { parseAdbTransportIdentity } from "../domain/adb/adbTransportIdentity.js";
const NO_SERIAL_PLACEHOLDER = "(no serial number)";
const DEVICE_FIELD = /^([a-z_]+):(.*)$/u;
const NO_PERMISSIONS_HELP = /^permissions(?:;|$)/u;
const parseAdbDeviceLine = (line) => {
    const tokens = Array.from(line.matchAll(/\S+/gu));
    if (tokens[0]?.index !== 0)
        return null;
    const fields = new Map();
    let end = tokens.length;
    for (; end > 2; end -= 1) {
        const field = DEVICE_FIELD.exec(tokens[end - 1][0]);
        if (field === null)
            break;
        const [, key, value] = field;
        if (key === "transport_id" && end !== tokens.length)
            continue;
        if (!fields.has(key))
            fields.set(key, value);
    }
    const stateToken = tokens[end - 1];
    const state = end > 1
        ? ADB_DEVICE_STATES.find((name) => name === stateToken[0])
        : undefined;
    if (state !== undefined)
        return {
            serial: line.slice(0, stateToken.index).trimEnd(),
            state,
            fields,
        };
    const noPermissions = tokens.findIndex((token, index) => index > 0 &&
        index + 1 < end &&
        token[0] === "no" &&
        NO_PERMISSIONS_HELP.test(tokens[index + 1][0]));
    return noPermissions === -1
        ? null
        : {
            serial: line.slice(0, tokens[noPermissions].index).trimEnd(),
            state: "no permissions",
            fields,
        };
};
const isAdbMdnsTcpSerial = (serial) => serial.endsWith("._adb._tcp") || serial.endsWith("._adb-tls-connect._tcp");
const normalizeAdbOutputLine = (rawLine) => rawLine.trimEnd();
export const isSuccessfulDaemonStartNotice = (line) => line === "* daemon started successfully" ||
    line === "* daemon started successfully *";
export const hasSuccessfulDaemonStartNotice = (output) => output
    .split(/\r?\n/u)
    .some((rawLine) => isSuccessfulDaemonStartNotice(normalizeAdbOutputLine(rawLine)));
export const isDaemonStartingNotice = (line) => /^\* daemon not running(?:; starting now at [^\r\n]*|\. starting it now on port \d+ \*)$/u.test(line);
export const hasOnlySuccessfulAdbStartupNotices = (output) => {
    let started = false;
    for (let offset = 0; offset < output.length;) {
        const newline = output.indexOf("\n", offset);
        const line = normalizeAdbOutputLine(output.slice(offset, newline === -1 ? output.length : newline));
        if (isSuccessfulDaemonStartNotice(line))
            started = true;
        else if (isDaemonStartingNotice(line))
            started = false;
        else
            return false;
        offset = newline === -1 ? output.length : newline + 1;
    }
    return started;
};
export const parseAdbDevicesOutput = (stdout, stderr = "") => {
    const devices = [];
    const unparsed = collectUnparsedLines();
    let daemonStarted = false;
    for (const rawLine of stdout.split(/\r?\n/u)) {
        const line = normalizeAdbOutputLine(rawLine);
        if (isSuccessfulDaemonStartNotice(line)) {
            daemonStarted = true;
            continue;
        }
        if (line === "" || line.startsWith("List of devices attached"))
            continue;
        if (line.startsWith("* daemon"))
            continue;
        const parsed = parseAdbDeviceLine(line);
        if (parsed === null) {
            if (rawLine.trim() !== "")
                unparsed.add(rawLine);
            continue;
        }
        const { state, fields } = parsed;
        const serial = parsed.serial === NO_SERIAL_PLACEHOLDER ? null : parsed.serial;
        const field = (key) => {
            const value = fields.get(key);
            return value === undefined || value === "" ? null : value;
        };
        const usb = field("usb");
        const transportIdentity = parseAdbTransportIdentity(fields.get("transport_id") ?? null, rawLine);
        const isEmulator = serial !== null && /^emulator-\d+$/u.test(serial);
        const kind = isEmulator
            ? "emulator"
            : usb !== null
                ? "physical"
                : "unknown";
        devices.push({
            serial,
            state,
            transport: usb !== null
                ? "usb"
                : isEmulator ||
                    (serial !== null &&
                        (serial.includes(":") || isAdbMdnsTcpSerial(serial)))
                    ? "tcp"
                    : "unknown",
            product: field("product"),
            model: field("model"),
            device: field("device"),
            transport_identity: transportIdentity,
            kind,
            kind_basis: kind === "emulator"
                ? "emulator_serial_prefix"
                : kind === "physical"
                    ? "usb_transport"
                    : "none",
        });
    }
    if (!daemonStarted && stderr !== "") {
        daemonStarted = hasSuccessfulDaemonStartNotice(stderr);
    }
    return { devices, unparsedLines: unparsed.facts(), daemonStarted };
};
const DEVICE_PROPERTY_WHITELIST = [
    "ro.build.version.release",
    "ro.build.version.sdk",
    "ro.build.version.security_patch",
    "ro.build.id",
    "ro.build.fingerprint",
    "ro.build.characteristics",
    "ro.debuggable",
    "ro.kernel.qemu",
    "ro.product.brand",
    "ro.product.device",
    "ro.product.manufacturer",
    "ro.product.model",
    "ro.product.cpu.abilist",
];
export const parseGetpropOutput = (stdout) => {
    const values = new Map();
    for (const rawLine of stdout.split(/\r?\n/u)) {
        const match = /^\[([^\]]+)\]:\s*\[(.*)\]$/u.exec(rawLine.trim());
        if (match === null)
            continue;
        values.set(match[1], match[2]);
    }
    const properties = DEVICE_PROPERTY_WHITELIST.flatMap((name) => {
        const value = values.get(name);
        return value === undefined
            ? []
            : [{ name, value }];
    });
    const qemu = values.get("ro.kernel.qemu");
    return {
        properties,
        emulatorObserved: qemu === undefined ? null : qemu === "1",
    };
};
const PACKAGE_LINE = /^package:(.+)=([^\s=]+)$/u;
export const parsePackageListOutput = (stdout) => {
    const packages = [];
    const unparsed = collectUnparsedLines();
    for (const rawLine of stdout.split(/\r?\n/u)) {
        const line = rawLine.trim();
        if (line === "")
            continue;
        const match = PACKAGE_LINE.exec(line);
        if (match === null) {
            unparsed.add(rawLine);
            continue;
        }
        packages.push({
            package_name: match[2],
            base_apk_device_path: match[1],
        });
    }
    return { packages, unparsedLines: unparsed.facts() };
};
export const displayDevicePath = (devicePath) => {
    let excerpt = "";
    let count = 0;
    for (const character of devicePath) {
        if (count === 160)
            break;
        excerpt += character;
        count += 1;
    }
    const quoted = JSON.stringify(excerpt).replace(/[\p{C}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/gu, (character) => character === " "
        ? character
        : `\\u{${character.codePointAt(0).toString(16).toUpperCase()}}`);
    return excerpt.length === devicePath.length ? quoted : `${quoted} (excerpt)`;
};
export const parsePmPathOutput = (stdout, platform) => {
    const paths = [];
    const rejectedPaths = [];
    const unparsed = collectUnparsedLines();
    for (const rawLine of stdout.split(/\r?\n/u)) {
        if (rawLine === "")
            continue;
        const match = /^package:(.*)$/u.exec(rawLine);
        if (match === null) {
            unparsed.add(rawLine);
            continue;
        }
        const devicePath = match[1];
        const validated = adbHostFileName(devicePath, platform);
        if (!validated.ok) {
            rejectedPaths.push({
                device_path: devicePath,
                reason: validated.reason,
            });
            continue;
        }
        const fileName = validated.fileName;
        paths.push({
            device_path: devicePath,
            file_name: fileName,
            role: fileName === "base.apk"
                ? "base"
                : fileName.startsWith("split_") && fileName.endsWith(".apk")
                    ? "split"
                    : "unknown",
        });
    }
    return { paths, rejectedPaths, unparsedLines: unparsed.facts() };
};
