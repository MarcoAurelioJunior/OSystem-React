import { useEffect, useState } from "react";
import OrdemForm from "../components/ordemForm";
import OrdemList from "../components/ordemList";
import type { Cliente } from "../types/Cliente";
import type { OrdemServico } from "../types/OrdemServico";
import { listarClientes, criarCliente } from "../services/clienteService";
import { listarOrdens, criarOrdem } from "../services/ordemServico";

function OrdemPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [ordens, setOrdens] = useState<OrdemServico[]>([]);

  async function carregarDados() {
    setClientes(await listarClientes());
    setOrdens(await listarOrdens());
  }

  async function handleCriarCliente(cliente: Cliente) {
    await criarCliente(cliente);
    await carregarDados();
  }

  async function handleSalvarOrdem(dados: {
    descricao: string;
    status: string;
    valor: number;
    clienteId: number;
  }) {
    await criarOrdem({
      descricao: dados.descricao,
      status: dados.status,
      valor: dados.valor,
      cliente: {
        id: dados.clienteId,
      },
    });

    await carregarDados();
  }

  useEffect(() => {
    carregarDados();
  }, []);

  return (
    <>
      <OrdemForm
        clientes={clientes}
        onCriarCliente={handleCriarCliente}
        onSalvarOrdem={handleSalvarOrdem}
      />

      <OrdemList ordens={ordens} />
    </>
  );
}

export default OrdemPage;