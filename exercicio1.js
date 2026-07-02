// Array fornecido com o faturamento dos últimos 7 dias
let faturamento = [1200, 850, 980, 1500, 760, 1320, 910];

// ===== PARTE 1 - Conhecendo os dados =====
console.log("===== PARTE 1: Conhecendo os dados =====");

// 1. Exibir todos os valores armazenados (um por um, com o dia correspondente)
console.log("Valores de faturamento registrados:");
for (let i = 0; i < faturamento.length; i++) {
  console.log("Dia " + (i + 1) + ": R$ " + faturamento[i]);
}

// 2. Informar quantos dias de vendas foram registrados
console.log("\nDias de vendas registrados:", faturamento.length);

// 3. Exibir o faturamento do primeiro dia
console.log("Faturamento do primeiro dia: R$", faturamento[0]);

// 4. Exibir o faturamento do último dia
console.log("Faturamento do último dia: R$", faturamento[faturamento.length - 1]);


// ===== PARTE 2 - Calculando o faturamento =====
console.log("\n===== PARTE 2: Calculando o faturamento =====");

let total = 0;
for (let i = 0; i < faturamento.length; i++) {
  total += faturamento[i];
}

let media = total / faturamento.length;

console.log("Faturamento total da semana: R$", total);
console.log("Média de vendas: R$", media.toFixed(2));


// ===== PARTE 3 - Maior e menor faturamento (sem Math.max/min) =====
console.log("\n===== PARTE 3: Maior e menor faturamento =====");

let maior = faturamento[0];
let menor = faturamento[0];

for (let i = 1; i < faturamento.length; i++) {
  if (faturamento[i] > maior) {
    maior = faturamento[i];
  }
  if (faturamento[i] < menor) {
    menor = faturamento[i];
  }
}

console.log("Maior faturamento da semana: R$", maior);
console.log("Menor faturamento da semana: R$", menor);


// ===== PARTE 4 - Vendas acima da média =====
console.log("\n===== PARTE 4: Vendas acima da média =====");

let acimaDaMedia = [];

for (let i = 0; i < faturamento.length; i++) {
  if (faturamento[i] > media) {
    acimaDaMedia.push(faturamento[i]);
  }
}

console.log("Valores acima da média:", acimaDaMedia);