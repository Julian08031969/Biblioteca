//* Atividade Prática 2: Trabalhando com Booleanos*//
//Tarefa: Ampliar  o scrip anterior para perguntar ao usuário se possui CNH//
//Dependendo da reposta (sim ou não), exibir uma menssagem correspondente.//
/*Aprendizado: Uso de boolenaos, estructuras condicionais (if/else) */
const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite seu nome: ", (input1) => {
 
  rl.question("Digite seu idade: ", (input2) => {

    rl.question("Você tem CNH? ", (input3) => {

        
if (input3 = true){
    input3 = "você pode dirigir meu carro";
}else{
    input3 = "você não pode dirigir meu carro"
}

 console.log((input1), "você tem" , (input2), "anos que ótima idade para aprender!", input3);
 rl.close();
})
  })
  })
// Act.2




