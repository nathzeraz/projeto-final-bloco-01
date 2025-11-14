import { Perfume } from "./Perfume";

export class PerfumeFisico extends Perfume {
    constructor(
        id: number,
        nome: string,
        marca: string,
        preco: number,
        public ml: number
    ) {
        super(id, nome, marca, preco);
    }

    visualizar(): void {
        console.log(`
ID: ${this.id}
Nome: ${this.nome}
Marca: ${this.marca}
Preço: R$ ${this.preco.toFixed(2)}
Volume: ${this.ml} ml
        `);
    }
}
