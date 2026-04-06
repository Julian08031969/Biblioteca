// Crie um array chamado minhaMesa y coloque el nome de dos alunos incluido oseu;
// Depois imprimaum mensagem no console do tipo: Meu nome é, meus colegas são:
const minhamesa = ['Julian', 'Pinky', 'Cerebro']
console.log(minhamesa)
// Array
//Uso de pop
minhamesa.pop()
console.log(minhamesa + " com Uso de pop")
// Uso de shift
minhamesa.shift()
//const minhamesa = [ 'Pinky', 'Cerebro']
console.log(minhamesa + " com Uso de shift")

///
minhamesa.unshift('Julian')
console.log("Meu nome é " + minhamesa[0] + " e meus colegas são: " + minhamesa[1] + " e " + minhamesa[2] )