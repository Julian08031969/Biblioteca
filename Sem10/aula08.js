// Ex 4
// crie um programa que verifique se um numero
// está dentro de um intervalo,
// considerando que ele deve ser maior que 10
// e menor que 50.
// Reposta Ex 4:
let number = 51;
if (number > 10 && number < 50) {
    console.log("esta dentro de intervalo");
}else{
    console.log("esta fora de intervalo");
}
// Ex 5
// Um producto pode ser comprado se estiver disponivel em
//estoque e o cliente tiver saldo suficiente.
// Reposta Ex 5:
let producto = 100
let estoque = 50
let saldo = 60 
if (producto > 100 && estoque < 60) {
    console.log("pode ser comprado");
}else{
    console.log("No pode ser comprado");
}

// Ex 6
// crie um programa que verifique se
//uma pessoa pode votar,
//considerando que ela deve ter 16 anos ou
//mais e titulo de leitor.
// Reposta:
let pessoa = 17 // maior idade > 16 anos
let leitor = 2 // se e leitor 2 sino 1
if (pessoa > 16 || leitor > 1) {
    console.log("Pode votar");
}else{
    console.log("No pode votar");
}
