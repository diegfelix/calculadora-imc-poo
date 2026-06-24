const PessoaBase = require ("./PessoaBase");

class Pessoa extends PessoaBase {
    #peso;
    #altura;

    constructor(nome, idade, peso, altura) {
        super(nome, idade);
        this.#peso = peso;
        this.#altura = altura;
    }
    getPeso() {
        return this.#peso;
    }

    getAltura() {
        return this.#altura;
    }

    calcularIMC() {
    return this.getPeso() / (this.getAltura() * this.getAltura());
}

    classificarIMC() {
    const imc = this.calcularIMC();

    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    if (imc < 35) return "Obesidade Grau I";
    if (imc < 40) return "Obesidade Grau II";

    return "Obesidade Grau III";
}

    exibirPerfil() {
        return `${this.nome} - ${this.idade} anos`;
    }
}
module.exports = Pessoa;