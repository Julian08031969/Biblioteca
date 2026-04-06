// Jogo de adivinação//

const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let numeroAleatorio1 = 0;

numeroAleatorio1 = Math.floor(Math.random() * 10) + 1;

let numeroUsuario = 0
adivinação();

let tentativas = 2
function adivinação() {

    rl.question("Digite um número del 1 al 5 (ou 'não' para adivinar): ", (input) => {
        numeroUsuario = parseFloat(input)
        
        if (numeroUsuario == numeroAleatorio1) {
            console.log("Você acertou");
            rl.close();
            } else {
                console.log(`tente novamente, tentativa: ${tentativas}`);
                tentativas +=1
                adivinação();
            }
        })
    }


/////////
/* function pedirNumero() {

rl.question("Digite um número (ou 'não' para adivinar): ", (entrada) => {
 if (entrada.toLowerCase() === "não" || entrada === "") {
    adivinaNumero();
    rl.close();
    
}

let numero = parseFloat(entrada);
if (!isNaN(numero)) {
    numeros.push(numero);
} else {
    console.log("Digite um numero valido");
}
    pedirNumero();

});

}*/

//let numeroAdivinar = 10;//
///////


console.log('Digite um numero: ');

const numeroAleatorio = Math.random();
// 
console.log('numeroAleatorio', numeroAleatorio);

const numeroMaximo = 5;
console.log('numeroMaximo', numeroMaximo);

const numeroAleatorioInteiro = Math.floor(numeroAleatorio * numeroMaximo) + 1;
console.log('numeroAleatorioInteiro', numeroAleatorioInteiro);

/* Si el numero a divinar es igual al numeroAleatorioInteiro vocẽ ganho
diga este no es el numero
usted acerto el numero */