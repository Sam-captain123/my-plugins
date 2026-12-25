import { ApkSignatureService } from "../application/apkSignature/ApkSignatureService.js";
import { ApkSignatureProvider } from "../apkSignature/ApkSignatureProvider.js";
import { INSPECT_APK_SIGNATURE_CONTRACT } from "../contracts/apkSignature/apkSignatureToolContracts.js";
export const createApkSignatureService = () => new ApkSignatureService(new ApkSignatureProvider());
export const apkSignatureModule = {
    contract: INSPECT_APK_SIGNATURE_CONTRACT,
    create(_environment, injected) {
        const service = injected ?? createApkSignatureService();
        return {
            inspect: service.inspect.bind(service),
            close: service.close.bind(service),
        };
    },
};
