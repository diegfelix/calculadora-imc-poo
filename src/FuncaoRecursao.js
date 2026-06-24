class FuncaoRecursao {
    static potencia(base, expoente) {
        if (expoente === 0) {
            return 1;
        }

        return base * FuncaoRecursao.potencia(base, expoente - 1);
    }
}

module.exports = FuncaoRecursao;