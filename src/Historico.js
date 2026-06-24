class Historico {
    constructor() {
        this.registros = [];
}

    adicionar(texto) {
        this.registros.push(texto);
}

    exibir() {
        this.registros.forEach(item => {
            console.log(item);
        });
    }
}

module.exports = Historico;