const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const tarefas = []

rl.question("Digite sua primeira tarefa: ", (input1) => {
 tarefas.push(input1);

  rl.question("Digite sua segunda tarefa: ", (input2) => {
  tarefas.push(input2);

  rl.question("Digite sua tercera tarefa: ", (input3) => {
  tarefas.push(input3);

   console.log(`Você tem essas tarefas a fazer: ${tarefas}`)
   
   tarefas.pop()
   console.log(`Você realizou a sua ultima tarefa, agora restan: ${tarefas.length} a serem feitas`);

   rl.close();

})
})
})