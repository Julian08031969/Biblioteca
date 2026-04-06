//ATIVIDADE 1a:
//Desenvolva um programa que simule o lançamento de um dado. O programa deve perguntar ao usuário qual é o
//número do dado, e em seguida, simular um lançamento com um resultado aleatório, exibindo o resultado.
//Cuidado : não se esqueça de incluir o 1.
//
//RESPOSTA:
//
/* const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Simulador de lançamento de dado");

rl.question("Digite o número de lados do dado: ", function(resposta) {
    let lados = parseInt(resposta);

    if (isNaN(lados) || lados <=0) {
    console.log("Por favor, digite un número maior a zero.");
rl.close
return;
}

let resultado = Math.floor(Math.random() * lados) + 1;
console.log("Resultado do lançamento: ", resultado);
rl.close();

});*/

//RESPOSTA
//Simulador de lançamento de dado
//Digite o número de lados do dado: 4 
//Resultado do lançamento: 2

//////
/*ATIVIDADE 1b:*/
//Crie um programa que permita ao usuário jogar: Pedra, Papel e Tesoura contra o computador.
//O programa deve sortear a escolha do computador  e determinar o vencedor.
//Ideia:

//1. Definir um array opções com Pedra, Papel e Tesoura dentro.
//2. Inicializar escolhaComputador, escolhaUsuario e resultado como strings vazias.
//3. Usar o process.stdin para pegar a escolhaUsuario.
//4. Definir escolhaComputador como uma posição aleatória do vetor opções.
//5. Implementar a lógica:
//5.1. Se escolhaUsuario == escolhaComputador, resultado = Empate.
//5.2. Senão se escolhaUsuario == 'Pedra'&& escolhaComputador == 'Tesoura`|| resultado = 'Você venceu!'
//5.3. Senão resultado = 'Voê perdeuo!'.
//5.3. Finalmente, mostrar usando console.log() a escolha do computador, do usuario e o resultado.
//
//RESPOSTA://
const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Jogo de Pedra, Papel e Tesoura");

let opcoes = ["Pedra", "Papel" , "Tesoura"];

let escolhaUsuario =  "";
let escolhaComputador = "";
let resultado = "";

rl.question("Escolha Pedra, Papel ou Tesoura: ", function(resposta) {
    escolhaUsuario = resposta;

    let indice = Math.floor(Math.random() * opcoes.length);
    escolhaComputador = opcoes[indice];

    if (escolhaUsuario === escolhaComputador) {
        resultado = "Empate";
        }else if (
    (escolhaUsuario === "Pedra" && escolhaComputador === "Tesoura") ||
    (escolhaUsuario === "Papel" && escolhaComputador === "Pedra") ||
    (escolhaUsuario === "Tesoura" && escolhaComputador === "Papel")
        ) {
            resultado = "Você venceu!";
        }else {
            resultado = "Você perdeu!";
        }
    console.log("Sua escolha: ", escolhaUsuario);
    console.log("Escolha do Computador: ", escolhaComputador);
    console.log("Resultado: ", resultado);

    rl.close();
    });
    //////
/*ATIVIDADE 1b:*/