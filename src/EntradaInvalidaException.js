class EntradaInvalidaException extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = "EntradaInvalidaException";
    }
}

module.exports = EntradaInvalidaException;