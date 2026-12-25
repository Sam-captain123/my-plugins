const NPX_CACHE_KEY_HEX_DIGITS = 16;
const HEX_DIGITS = /^[a-f0-9]+$/u;
export const hexDigits = (segment, width) => segment !== undefined && segment.length === width && HEX_DIGITS.test(segment);
export const segmentAt = (segments, index) => (index >= 0 ? segments[index] : undefined);
export const packageRunnerSegments = (path, platform) => (platform === "win32" ? path.replace(/\\/gu, "/").toLowerCase() : path)
    .split("/")
    .filter((segment) => segment.length > 0);
export const npxCache = (segments, modules) => segmentAt(segments, modules - 2) === "_npx" &&
    hexDigits(segmentAt(segments, modules - 1), NPX_CACHE_KEY_HEX_DIGITS);
