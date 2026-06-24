const readline = require("readline-sync");
const Pessoa = require("./Pessoa");
const Atleta = require("./Atleta");
const SistemaIMC = require("./SistemaIMC");
const sistema = new SistemaIMC();
const EntradaInvalidaException = require("./EntradaInvalidaException");
const FuncaoRecursao = require("./FuncaoRecursao");

let opcao;
let pessoas = [];

do {
    console.log("\n===== SISTEMA IMC =====");
    console.log("1 - Cadastrar Pessoa");
    console.log("2 - Calcular IMC");
    console.log("3 - Cadastrar Atleta");
    console.log("4 - Exibir Histórico");
    console.log("5 - Calcular (Função Recursiva)");
    console.log("0 - Sair");

    opcao = readline.questionInt("Escolha: ");

    if (opcao === 1) {
    try {
        const nome = readline.question("Nome: ");
        const idade = readline.questionInt("Idade: ");
        const peso = readline.questionFloat("Peso: ");
        const altura = readline.questionFloat("Altura: ");

        if (idade <= 0) {
            throw new EntradaInvalidaException(
                "A idade deve ser maior que zero."
            );
        }

        if (peso <= 0) {
            throw new EntradaInvalidaException(
                "O peso deve ser maior que zero."
            );
        }

        if (altura <= 0) {
            throw new EntradaInvalidaException(
                "A altura deve ser maior que zero."
            );
        }

        const pessoa = new Pessoa(nome, idade, peso, altura);

        pessoas.push(pessoa);

        console.log("\nPessoa cadastrada com sucesso!");
        console.log(pessoa.exibirPerfil());

    } catch (erro) {
        console.log("\nErro: " + erro.message);
    }
}

    if (opcao === 2) {
        if (pessoas.length === 0) {
            console.log("\nNenhuma pessoa cadastrada.");
        } else {
            pessoas.forEach((pessoa) => {

            const imc = pessoa.calcularIMC().toFixed(2);
            const classificacao = pessoa.classificarIMC();

            console.log("\n" + pessoa.exibirPerfil());
            console.log("IMC: " + imc);
            console.log("Classificação: " + classificacao);

            const registro =
                `${pessoa.nome} | IMC: ${imc} | ${classificacao}`;

            sistema.historico.adicionar(registro);

        });
    }
}

    if (opcao === 3) {
    try {
        const nome = readline.question("Nome: ");
        const idade = readline.questionInt("Idade: ");
        const peso = readline.questionFloat("Peso: ");
        const altura = readline.questionFloat("Altura: ");
        const modalidade = readline.question("Modalidade: ");

        if (idade <= 0) {
            throw new EntradaInvalidaException("A idade deve ser maior que zero.");
        }

        if (peso <= 0) {
            throw new EntradaInvalidaException("O peso deve ser maior que zero.");
        }

        if (altura <= 0) {
            throw new EntradaInvalidaException("A altura deve ser maior que zero.");
        }

        const atleta = new Atleta(nome, idade, peso, altura, modalidade);
        pessoas.push(atleta);

        console.log("\nAtleta cadastrado com sucesso!");
        console.log(atleta.exibirPerfil());

    } catch (erro) {
        console.log("\nErro: " + erro.message);
    }
}
    if (opcao === 4) {
    console.log("\n===== HISTÓRICO =====");
    sistema.historico.exibir();
}
    if (opcao === 5) {
    const resultado =
        FuncaoRecursao.potencia(2, 3);

    console.log("2 elevado a 3 = " + resultado);
}
    if (opcao === 0) {
        console.log("Programa encerrado.");
}

} while (opcao !== 0);