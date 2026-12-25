import { digestCanonicalValue } from "../../domain/canonicalDigest.js";
export const electronCallPathId = (filePath, path) => digestCanonicalValue([filePath, path], "Electron call path");
