import * as readlinesync from "readline-sync";

export function menu() {

    let opcao: number;

    while (true) {

        console.clear();
        console.log("===========================================");
        console.log("          E-COMMERCE PERFUMARIA NANATZ     ");
        console.log("===========================================");
        console.log("      1 - Cadastrar Perfume                ");
        console.log("      2 - Listar Perfumes                  ");
        console.log("      3 - Buscar Perfume por ID            ");
        console.log("      4 - Atualizar Perfume                ");
        console.log("      5 - Deletar Perfume                  ");
        console.log("      0 - Sair                             ");
        console.log("===========================================");

        opcao = readlinesync.questionInt("Digite uma opção: ");

        if (opcao === 0) {
            console.log("\nEncerrando o sistema... Até mais!");
            break;
        }

        switch (opcao) {
            case 1:
                console.log("\nFuncionalidade de CADASTRAR perfume (Etapa 2).");
                keyPress();
                break;

            case 2:
                console.log("\nFuncionalidade de LISTAR perfumes (Etapa 2).");
                keyPress();
                break;

            case 3:
                console.log("\nFuncionalidade de BUSCAR perfume por ID (Etapa 2).");
                keyPress();
                break;

            case 4:
                console.log("\nFuncionalidade de ATUALIZAR perfume (Etapa 2).");
                keyPress();
                break;

            case 5:
                console.log("\nFuncionalidade de DELETAR perfume (Etapa 2).");
                keyPress();
                break;

            default:
                console.log("\nOpção inválida!");
                keyPress();
        }
    }
}

function keyPress(): void {
    console.log("\nPressione ENTER para continuar.");
    readlinesync.prompt();
}
