class Calculadora {
    static potencia(base, expoente) {
        if (expoente === 0) return 1;

    return base * Calculadora.potencia(base, expoente - 1);
    }
}