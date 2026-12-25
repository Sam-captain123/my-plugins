export class UnknownPlistScalar {
    element;
    rawLiteral;
    reason;
    constructor(element, rawLiteral, reason) {
        this.element = element;
        this.rawLiteral = rawLiteral;
        this.reason = reason;
    }
}
