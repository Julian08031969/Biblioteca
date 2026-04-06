
// criando um objeto. Não corre??
let curso = {};
curso = {
    nomeCurso: 'JavaScript',
    local: 'Lions',
    ano: 2024,
    professores: ['Edson', 'Eduardo', 'Jhon', 'João'],
    materia: {
        modulo1: 'introdução',
        modulo2: 'varioaveis',
        modulo3: 'operadores',
    },
    
    vereficaProfessor: function (professor) {
        if(this.professores.includes(professor) == true) {
            console.log('O professor' + professor + 'professor leciona');
        } else {
            console.log('O professor' + professor + 'não leciona');
        }
    }
}
