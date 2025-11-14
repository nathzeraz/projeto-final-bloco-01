import { Perfume } from "../Model/Perfume";

export interface Repository {
    cadastrar(item: Perfume): void;
    listarTodos(): Perfume[];
    buscarPorId(id: number): Perfume | undefined;
    atualizar(id: number, item: Perfume): void;
    deletar(id: number): void;
}
