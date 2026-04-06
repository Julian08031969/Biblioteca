/* Atividade Prática 1: Ler e Exibir Informações do Usuário*/
// digite seu nome// // digite seu idade// // nome, você tem 20 anos, que ótima idade para aprender!

const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite seu nome: ", (input1) => {
 
  rl.question("Digite seu idade: ", (input2) => {

 console.log((input1), "você tem" , (input2), "anos que ótima idade para aprender!");
 rl.close();
  })
  })
