
//Atividade: //

/*Crie um programa que tenha um menu com as opções de "Cadastrar Alunos" y "Listar Alunos".
- O Aluno deve conter, nome, idade e o nome do curso que esta fazendo. Ao cadastrar um novo inserir
o objeto em um array e voltar para o menu inicial.
- Utilizar console.log.table() para listar os alunos.
- Ter uma opção para encerrar o programa.*/

//REPOSTA//

const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let alunos = [];
let i = 0;

function cadastrarAluno() {
    if (i < 3) {

    rl.question("Nome do aluno: ", (nome) => {
        rl.question("Idade do aluno: ", (idade) => {
            rl.question("Curso do aluno: ", (curso) => {

                let aluno = {
                    nome: nome,
                    idade: idade,
                    curso: curso,
                    };

                    alunos.push(aluno); 
                    i;
                    
                    console.log("\nAluno Cadastrado!\n");

                    cadastrarAluno();
                });
            });
        });
} else {

    
    console.log("\nLista do Alunos: ");

                    for (let j = 0; j < alunos.length; i++) {
                        console.log(`${j + 1}. Nome: ${alunos[j].nome}, Idade: ${alunos[j].idade}, Curso: ${alunos[j].curso}`,
            );
        }
            rl.close();
                   
            }
        }
    


cadastrarAluno();

//REPOSTA NO TERMINAL//*