import * as readlinesync from "readline-sync";
import { PerfumeController } from "./Controller/PerfumeController";
import { PerfumeFisico } from "./Model/PerfumeFisico";

const colors = {
    fg: {
        purple: "\x1b[35m",
        green: "\x1b[32m",
        red: "\x1b[31m",
        yellow: "\x1b[33m",
        blue: "\x1b[34m",
        reset: "\x1b[0m"
    },
    bg: {
        black: "\x1b[40m"
    }
};

export function menu() {
    const controller = new PerfumeController();
    let opcao: number;

    while (true) {
        console.clear();
        console.log(colors.bg.black + colors.fg.purple);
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
        console.log(colors.fg.reset);

        opcao = readlinesync.questionInt("Digite uma opcao: ");

        if (opcao === 0) {
            console.log("\nEncerrando o sistema... bye bye!");
            break;
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.yellow + "\nCadastro de Perfume" + colors.fg.reset);
                const nome = readlinesync.question("Nome do perfume: ");
                const marca = readlinesync.question("Marca: ");
                const preco = readlinesync.questionFloat("Preco: R$ ");

                const novoPerfume = new PerfumeFisico(controller.gerarId(), nome, marca, preco);
                controller.cadastrar(novoPerfume);
                console.log(colors.fg.green + "\nPerfume cadastrado com sucesso!" + colors.fg.reset);
                keyPress();
                break;

            case 2:
                console.log(colors.fg.blue + "\nLista de Perfumes:" + colors.fg.reset);
                controller.listarTodos();
                keyPress();
                break;

            case 3:
                const idBusca = readlinesync.questionInt("Digite o ID do perfume: ");
                controller.buscarPorId(idBusca);
                keyPress();
                break;

            case 4:
                const idAtualizar = readlinesync.questionInt("ID do perfume a atualizar: ");
                const novoNome = readlinesync.question("Novo nome: ");
                const novaMarca = readlinesync.question("Nova marca: ");
                const novoPreco = readlinesync.questionFloat("Novo preco: R$ ");
                const perfumeAtualizado = new PerfumeFisico(idAtualizar, novoNome, novaMarca, novoPreco);
                controller.atualizar(idAtualizar, perfumeAtualizado);
                keyPress();
                break;

            case 5:
                const idDeletar = readlinesync.questionInt("ID do perfume a deletar: ");
                controller.deletar(idDeletar);
                keyPress();
                break;

            default:
                console.log(colors.fg.red + "\nOpcao invalida!" + colors.fg.reset);
                keyPress();
        }
    }
}

function keyPress(): void {
    console.log("\nPressione ENTER para continuar.");
    readlinesync.prompt();
}

menu();
