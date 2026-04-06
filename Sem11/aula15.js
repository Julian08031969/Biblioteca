/*Crie um programa que receba (via prompt-sync ou stdin) o gênero do filme 
escolhido: "Açao", "Comedia", "Terror" ou "Animação".
Use a estructura switch para imprimir em qual sala o filme passará:
- Ação: "sala 1" 
- Comédia: "Sala 2"
- Terror: "Sala 3"
- Animação: "Sala 4"
- Caso padrão (default): "Geênero não encontrado. Verifique as opções válidas"*/
//
/*REPOSTA:*/
const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let biblioteca = [];

function menu() {
    console.log("\n1 - Adicionar um livro");
    console.log("2 - Buscar");
    console.log("3 - Mostrar");
    console.log("sair");

    rl.question("Escolha uma sala (um número): ", (opcao) => {
        if (opcao == "1") {
            rl.question("Titulo: ", (titulo) => {
                biblioteca.push({
                    titulo: titulo });
                    console.log("livro adionado!");
                    menu();
                });
            }else if (opcao == "2" ) {
                rl.question("Digite Buscar: ", (busca) => {
                    let encontrado = false;
                    for (let livro of biblioteca) {
                        if
                    }
                }
            }
        }
    })
}


//ESPERAR 

let sala = 5;

if (sala <= 0) {
    estado = "Ação";
}else if (sala = 1 && sala >= 2) {
    estado = "Comédia";
}else if (sala >= 2 && sala <= 3) {
    estado = "Terror";
}else if (sala >= 3 && sala <= 4) {
    estado = "Animação";
}else if (sala >= 4 && sala <= 5) {
    estado = "Gênero não encontrado";
}
console.log(estado);