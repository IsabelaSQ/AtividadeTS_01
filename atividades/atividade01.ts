import readlinesync = require ("readline-sync");

let cores = [];

for (let i = 0; i < 5; i++){
    let cor = readlinesync.question("Digite o nome da cor: ");
    cores.push(cor)
}

console.log("Listar todas as cores: ");
for (let cor of cores){
    console.log(cor);
}

console.log("Ordenar as cores: ");
cores.sort();
for (let cor of cores) {
    console.log(cor);
}