import { Perfume } from "../Model/Perfume";
import { Repository } from "./Repository";

export class PerfumeRepository implements Repository {
    private listaPerfumes: Perfume[] = [];

    cadastrar(item: Perfume): void {
        this.listaPerfumes.push(item);
    }

    listarTodos(): Perfume[] {
        return this.listaPerfumes;
    }

    buscarPorId(id: number): Perfume | undefined {
        return this.listaPerfumes.find(p => p.id === id);
    }

    atualizar(id: number, item: Perfume): void {
        const index = this.listaPerfumes.findIndex(p => p.id === id);
        if (index !== -1) {
            this.listaPerfumes[index] = item;
        }
    }

    deletar(id: number): void {
        this.listaPerfumes = this.listaPerfumes.filter(p => p.id !== id);
    }
}
