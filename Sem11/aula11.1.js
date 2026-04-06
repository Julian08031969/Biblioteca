for (let i = 0; i <= 5; i++) {
    console.log(i)
}
///
for (let i = 3; i <= 5; i +=1) {
    console.log(i)
}
//
for (let i = 3; i <= 5; i +=1) {
    console.log(i + " segundo for")
}
//
let horas = 11
while (horas < 12) {
    console.log("Bom dia")
    horas ++
}
/////
do{
    console.log("Bom dia")
    horas = horas + 1
}while(horas < 12)
///

let horasArr = [11, 12, 13]
horasArr.forEach((element) => console.log(element))


