//
const readline = require("readline");
	
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});



//
let age = 5;
if (age <= 18) {
    estado = "Joven";
}else if (age >= 18 && age <= 65) {
    estado = "adult";
}else if (age >= 65 && age <= 100) {
    estado = "viejo";
     
}
console.log(estado)

/*
let  age2 = 10;
let estado2 = "child";
if (age2 > 18){ 
    estado2 = "adul";
}
console.log(estado2)*/

