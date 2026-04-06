// CADASTRO DE FUNCIONARIO //
//
const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let funcionarios = []

function exibirMenu() {
    console.log(`
    Menu:
    1. Cadastrar funcionario
    2. Listar todos los funcionarios
    3. Exibir funcionário com maior salário
    4. sair
    `)
    rl.question('Escolha uma opção: ', (opcao) => {
        switch (opcao) {
            case '1':
                //CadastrarFuncionario()
                break
                case '2':
                    //ListarFuncionarios()
                    break
                    case '3':
                        //ExibirMaiorSalário()
                        break
                        case '4':
                            rl.close()
                            break
                        default:
                            console.log('Opção inválida, tente novamente.')
                            exibirMenu()
                            break                                
                        }
                    })
                }

function cadastrarFuncionario() {
    rl.question('Digite o nome do funcionario: ',(nome) => {
        rl.question('Digite  o cargo do funcionario: ',(cargo) => {
            rl.question('Digite o salario do funcionario: ',(salario) => {
                funcionarios.push({ nome:nome, cargo:cargo, salario:salario})
                console.log("Funcionário cadastrado com sucesso!")
                exibirMenu()
            })
        })
    })
}
function listarFuncionarios() {
    // Se funcionarios estiver vazio, exibir mensagem
    // Senão percorrer o vetor funcionarios, e listar cada funcionario
}
function exibirMaiorSalario() {
        // Se funcionarios estiver vazio, exibir mensagem
        // Senão percorrer o vetor funcionarios, e encontrar o funcionario com maior salario
}