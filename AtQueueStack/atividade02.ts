import readlinesync = require ("readline-sync");

let pilha: Array<string> = [];
let opcao = -1;
let nome: string;

while (opcao !== 0) {
    console.log("*********************************");
    console.log("1 - Adicionar Livro na Pilha");
    console.log("2 - Listar todos os Livros");
    console.log("3 - Retirar Livro da pilha");
    console.log("0 - Sair");
    console.log("*********************************");

    opcao = readlinesync.questionInt("Entre com a opcao desejada: ");

    switch (opcao) {
        case 1:
            nome = readlinesync.question("Digite o nome: ");
            pilha.push(nome);
            console.log(pilha);
            console.log("Livro Adicionado!");
            break;
        case 2:
            console.log("Lista de Livros na Pilha: ");
            console.log(pilha);
            break;

        case 3:
            if (pilha.length === 0) {
                console.log("A pilha está vazia!")
            } else {
                pilha.pop();
                console.log (pilha);
                console.log("Um Livro foi retirado da pilha!");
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