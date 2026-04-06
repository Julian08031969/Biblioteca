// Lista de 3 tarefas
let listaDetarefas = ['acordar', 'tomarBahno', 'comer'];
console.log("Você tem 3 tarefas na sua lista: " + listaDetarefas);

// O usuario concluio a última tarefa do dia:
console.log("Você termino de " + listaDetarefas[2]);

// Se imprime la lista actualizada de tarefas:
listaDetarefas.pop();
console.log("Você tem pendiente las siguientes tarefas "+ listaDetarefas);
