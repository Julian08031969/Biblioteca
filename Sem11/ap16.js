/*Atividade P.16*/
//3 productos//
//nome, preço, e quiantidade em estoque// exibir os productos no terminal//

const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const produtos = []

rl.question("Digite nome do produto: ", (input1) => {
    produtos.push(input1);

  rl.question("Digite preço do produto: ", (input2) => {
    produtos.push(input2);

  rl.question("Digite quantidade em estoque: ", (input3) => {
    produtos.push(input3);

let produto1 = {
    nome: produtos.push(input1),
    preço: produtos.push(input2),
    quantidade:produtos.push(input3)
 }
console.log("Produto 1 " + produto1.nome + " seu preço(R$): " + produto1.preço + " tem em estoque " + produto1.quantidade);
//

rl.close();

})
})
})