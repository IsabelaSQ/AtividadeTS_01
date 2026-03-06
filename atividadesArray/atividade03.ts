import readlinesync = require ("readline-sync");

const numeros = new Set<number>();

for (let i = 0; i < 10; i++){
    let numero = readlinesync.questionInt("Digite um numero: ");
    numeros.add(numero);
}

console.log("Listar dados do Set:");
for (let numero of numeros){
    console.log(numero);
}