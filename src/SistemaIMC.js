const Historico = require("./Historico");

class SistemaIMC {
    constructor() {
        this.historico = new Historico();
        this.pessoas = [];
    }
}

module.exports = SistemaIMC;