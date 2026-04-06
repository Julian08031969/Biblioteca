const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const provas = []

rl.question("Digite um cor: ", (input1) => {
 const cor1 = (input1);
 provas.push(cor1);

  rl.question("Digite otro cor: ", (input2) => {
 const cor2 = (input2);
 provas.push(cor2);


  console.log(`provas, ${provas}`);
  rl.close();

})
})
//
/*
let lista = {
    l1: " azul ",
    l2: " branco ",
    l3: " preto ",
    l4: " cinza "
}
console.log("cores" + lista.l1 + lista.l2 + lista.l3 + lista.l4);
console.log(lista);*/