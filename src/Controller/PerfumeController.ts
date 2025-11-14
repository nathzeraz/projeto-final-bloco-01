import { PerfumeFisico } from "../Model/PerfumeFisico";

export class PerfumeController {
    private perfumes: PerfumeFisico[] = [];

    // Cadastrar novo perfume
    cadastrar(perfume: PerfumeFisico): void {
        this.perfumes.push(perfume);
        console.log("\nPerfume cadastrado com sucesso!");
    }

    // Listar todos os perfumes
    listarTodos(): void {
        if (this.perfumes.length === 0) {
            console.log("\nNenhum perfume cadastrado!");
        } else {
            console.log("\nLista de Perfumes:");
            this.perfumes.forEach(perfume => perfume.descricao());
        }
    }

    // Buscar perfume por ID
    buscarPorId(id: number): void {
        const perfume = this.perfumes.find(p => p.id === id);
        if (!perfume) {
            console.log(`\nPerfume com ID ${id} não encontrado!`);
        } else {
            console.log("\nPerfume encontrado:");
            perfume.descricao();
        }
    }

    // Atualizar perfume por ID
    atualizar(id: number, novoPerfume: PerfumeFisico): void {
        const index = this.perfumes.findIndex(p => p.id === id);
        if (index === -1) {
            console.log(`\nPerfume com ID ${id} não encontrado!`);
        } else {
            this.perfumes[index] = novoPerfume;
            console.log("\nPerfume atualizado com sucesso!");
        }
    }

    // Deletar perfume por ID
    deletar(id: number): void {
        const index = this.perfumes.findIndex(p => p.id === id);
        if (index === -1) {
            console.log(`\nPerfume com ID ${id} não encontrado!`);
        } else {
            this.perfumes.splice(index, 1);
            console.log("\nPerfume deletado com sucesso!");
        }
    }

    // Gera um ID automático
   gerarId(): number {
    const ultimo = this.perfumes[this.perfumes.length - 1];
    return ultimo ? ultimo.id + 1 : 1;
    }
}
