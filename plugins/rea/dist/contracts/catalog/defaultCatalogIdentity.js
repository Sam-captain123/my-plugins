import { RECORDED_DEFAULT_CATALOG_IDENTITY, } from "./recordedCatalogDigests.js";
export const loadDefaultCatalogIdentity = async () => RECORDED_DEFAULT_CATALOG_IDENTITY ??
    (await import("./catalogIdentity.js")).DEFAULT_CATALOG_IDENTITY;
