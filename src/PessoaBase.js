class PessoaBase {
    constructor(nome, idade) {
        if(this.constructor === PessoaBase) {
            throw new Error("Não é possível gerar PessoaBase");
        }
        this.nome = nome;
        this.idade = idade;
    }
    exibirPerfil() {
        throw new Error("Método deve ser implementado");
    }
  }

  module.exports = PessoaBase;