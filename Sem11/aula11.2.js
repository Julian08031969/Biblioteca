//
const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


rl.question("Escolha uma tabuada: ", (input1) => {
    let tabuada = parseFloat(input1)

    for (let i = 1; i <= 10; i+=1 ) {
        console.log(tabuada * i)
        rl.close();
    }
})