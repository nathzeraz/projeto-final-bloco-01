export abstract class Perfume {
    constructor(
        public id: number,
        public nome: string,
        public marca: string,
        public preco: number
    ) {}

    abstract visualizar(): void;
}
