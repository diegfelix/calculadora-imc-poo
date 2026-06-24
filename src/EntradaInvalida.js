class EntradaInvalida extends Error {
    constructor(msg) {
        super(msg);
        this.name = "EntradaInvalida";
    }
}

module.exports = EntradaInvalida;