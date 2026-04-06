// Exercicio 3
let estaChovendo = false
let estaNublado = true
let levarGuardaChuva = estaChovendo || estaNublado
let resultadoNOT = !levarGuardaChuva
console.log("Nao levar Guarda Chuva" + resultadoNOT)
console.log("Debe levar Guarda Chuva" + levarGuardaChuva)

// Exercicio 2
// 1. crie duas variáveis:
// - nota1 com valor 7
// - nota2 com valor 8
// 2. crie uma variáveis chamada aprovado que será true quando:
// - nota1 for maior ou igual a 6
// e
// - nota2 for maior ou igual a 6
// 3. Imprima o resultado no console com console.log(aprovado)
// Dica: use os operadores de comparaçao >, <, >=, <=, junto com operadores lógicos

let nota1 = 7
let nota2 = 8
let aprovado = nota1 >= 6 || nota2 <= 6
console.log ("El resultado es aprovado" + aprovado)
