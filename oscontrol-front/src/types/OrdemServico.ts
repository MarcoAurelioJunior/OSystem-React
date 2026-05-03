import type { Cliente } from "./Cliente";

export type OrdemServico = {
  id?: number;
  descricao: string;
  status: string;
  valor: number;
  cliente: Cliente;
};