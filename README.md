# Calculadora de Partidas Rankeadas

Projeto desenvolvido como prática do curso da DIO para aplicar conceitos de JavaScript e consolidar aprendizado em programação básica e lógica de programação.

---

## Descrição

Este projeto simula uma **calculadora de partidas rankeadas** para um jogador de um jogo fictício. A partir da quantidade de vitórias e derrotas informadas, o programa calcula o saldo de partidas e determina o **nível do jogador**, de acordo com a faixa de vitórias:

- Ferro: < 10 vitórias  
- Bronze: 11 a 20 vitórias  
- Prata: 21 a 50 vitórias  
- Ouro: 51 a 80 vitórias  
- Diamante: 81 a 90 vitórias  
- Lendário: 91 a 100 vitórias  
- Imortal: ≥ 101 vitórias  

O projeto permite praticar **variáveis, operadores, estruturas condicionais, funções e laços de repetição** de forma prática e aplicada.

---

## Como funciona e como foi desenvolvido

1. **Criação da função principal**:  
   A função recebe dois parâmetros: `vitorias` e `derrotas`. Ela calcula o saldo subtraindo derrotas de vitórias.

2. **Estruturas de decisão (if/else)**:  
   Foram utilizadas para verificar em qual faixa de vitórias o jogador se encontra e, assim, determinar o nível correspondente.

3. **Retorno da mensagem formatada**:  
   A função retorna uma string explicando o saldo de vitórias do jogador e seu nível, seguindo o padrão:  
   `"O Herói tem de saldo de {saldoVitorias} está no nível de {nivel}"`.

4. **Execução prática**:  
   - O arquivo `rankedCalculator.js` foi criado.  
   - A função foi chamada com exemplos de vitórias e derrotas para testar diferentes cenários.  
   - O resultado é exibido no terminal usando `console.log`.

---

## Como usar

1. Clonar o repositório ou baixar os arquivos.  
2. Abrir o projeto no VSCode (ou outro editor de código).  
3. No terminal, executar o comando:  

```bash
node rankedCalculator.js

Aprendizado e prática!

Com este projeto, pratiquei:

Variáveis: armazenando vitórias, derrotas e saldo.

Operadores: realizando cálculos matemáticos.

Estruturas de decisão: definindo o nível do jogador de acordo com as regras.

Funções: criando uma função reutilizável para calcular o saldo e retornar a mensagem.

Laços de repetição (quando necessário para futuras evoluções do projeto).

Este projeto é uma excelente prática de lógica de programação aplicada e pode ser expandido para incluir mais funcionalidades, como múltiplos jogadores, histórico de partidas ou integração com interfaces de usuário.
