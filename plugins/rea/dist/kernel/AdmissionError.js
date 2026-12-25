/** Preserve a boundary's typed failure code, details, and original cause. */
export class AdmissionError extends Error {
    code;
    detail;
    constructor(code, detail, options) {
        super(code, options);
        this.code = code;
        this.detail = detail;
    }
}
