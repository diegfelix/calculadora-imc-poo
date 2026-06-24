const Pessoa = require("./Pessoa");

class Atleta extends Pessoa {
    constructor(nome, idade, peso, altura, modalidade) {
        super(nome, idade, peso, altura);
        this.modalidade = modalidade;
    }

    classificarIMC() {
        const imc = this.calcularIMC();

        if (imc < 20) return "Abaixo do ideal para atleta";
        if (imc < 27) return "Ideal para atleta";

        return "Acima do ideal para atleta";
    }

    exibirPerfil() {
        return `${this.nome} - ${this.idade} anos - ${this.modalidade}`;
    }
}

module.exports = Atleta;