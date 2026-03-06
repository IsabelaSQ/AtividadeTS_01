import readlinesync = require ("readline-sync");


let fila: Array<string> = [];
let opcao = -1;
let nome: string;

while (opcao !== 0) {
    console.log("************************************");
    console.log("1 - Adicionar cliente na fila")
    console.log("2 - Listar todos os clientes")
    console.log("3 - Retirar Cliente da Fila")
    console.log("0 - Sair")
    console.log("************************************");

opcao = readlinesync.questionInt("Entre com a opcao desejada: ");

 switch (opcao) {
    case 1:
        nome = readlinesync.question("Digite o nome: ");
        fila.push(nome);
        console.log(fila);
        console.log("Cliente adicionado!");
        break;

    case 2:
        console.log("Lista de Clientes na fila: ");
        for(let cliente of fila){
            console.log(cliente);
        }
        break;
    case 3:
        if (fila.length === 0) {
        console.log("A fila está vazia!")
    } else {
        fila.shift();
        console.log (fila);
    }
    break;

    case 0:
        console.log("Programa finalizado!");
        break;
    
    default:
        console.log("Opcao invalida!");
        break;
 }
}