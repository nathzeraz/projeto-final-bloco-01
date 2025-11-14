export interface IRepository<T> {
    cadastrar(item: T): void;
    listar(): T[];
    buscarPorId(id: number): T | undefined;
    atualizar(id: number, item: T): void;
    deletar(id: number): void;
}
