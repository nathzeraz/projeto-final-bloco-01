import { Perfume } from "./Perfume";

export class PerfumeFisico extends Perfume {
    descricao(): void {
        console.log(`ID: ${this.id} | Nome: ${this.nome} | Marca: ${this.marca} | Preço: R$${this.preco.toFixed(2)}`);
    }
}
