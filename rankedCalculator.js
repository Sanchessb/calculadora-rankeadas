// Função que calcula o nível do jogador
function calcularRank(vitorias, derrotas) {
    const saldo = vitorias - derrotas;
    let nivel = "";

    // Define o nível com base nas vitórias
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "Imortal";
    }

    return `O Herói tem de saldo de ${saldo} está no nível de ${nivel}`;
}

// Exemplos de uso
console.log(calcularRank(5, 2));    // Ferro
console.log(calcularRank(15, 3));   // Bronze
console.log(calcularRank(45, 10));  // Prata
console.log(calcularRank(70, 15));  // Ouro
console.log(calcularRank(85, 5));   // Diamante
console.log(calcularRank(95, 4));   // Lendário
console.log(calcularRank(120, 10)); // Imortal
