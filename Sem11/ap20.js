//crie um programa que verifique se um numero
// está dentro de um intervalo,
// considerando que ele deve ser maior que 10
// e menor que 50.
// Reposta Ex 4:
const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let numeros = [];

function solitarNum() {
    rl.question("Digite numero (ou 'não' para calcular): ", (input) => {

        if (input.toLowerCase() === "não" || input === " ") {
            calcularMedia();
            rl.close();
            return;
        }

        let numero = parseFloat(input);
        if (!isNaN(numero)) {numeros.push(numero);
        } else {
            console.log("Digite uno valido");
        }
        solitarNum();
    });
}
function calcularMedia() {
    if (numeros.length > 0) {
        let soma = 0;
        for (let n of numeros) {
            soma += n;
        }
        let media = soma / numeros.length;
        console.log(`\ncant numeros: [${numeros}]`);
        console.log(`Media es: ${media.toFixed()}`);
    } else {
        console.log("No hay numero");
    }
}
solitarNum();

//
/*
let nota1 = 7
let nota2 = 8
let nota3 = 8
let nota4 = 7
let media = nota1 + nota2 + nota3 + nota4 / 4

function = aprobado ();

if (media >= 7 && media = 7) {
    console.log("esta aprovado");
}else{
    console.log("não esta");
}

console.log(aprobado);
*/
