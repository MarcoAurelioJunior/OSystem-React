import { useState } from "react";
import type { Cliente } from "../types/Cliente";
import ClienteForm from "./clientesForm";

type Props = {
  clientes: Cliente[];
  onSalvarOrdem: (dados: {
    descricao: string;
    status: string;
    valor: number;
    clienteId: number;
  }) => void;
  onCriarCliente: (cliente: Cliente) => void;
};

function OrdemForm({ clientes, onSalvarOrdem, onCriarCliente }: Props) {
  const [descricao, setDescricao] = useState("");
  const [status, setStatus] = useState("ABERTA");
  const [valor, setValor] = useState("");
  const [clienteId, setClienteId] = useState("");
  const [novoCliente, setNovoCliente] = useState(false);

  function salvarOrdem() {
    onSalvarOrdem({
      descricao,
      status,
      valor: Number(valor),
      clienteId: Number(clienteId),
    });

    setDescricao("");
    setValor("");
    setClienteId("");
  }

  return (
    <section className="card">
      <h2>Cadastrar Ordem</h2>

      <input placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="ABERTA">Aberta</option>
        <option value="EM_ANDAMENTO">Em andamento</option>
        <option value="FINALIZADA">Finalizada</option>
        <option value="CANCELADA">Cancelada</option>
      </select>

      <input type="number" placeholder="Valor" value={valor} onChange={(e) => setValor(e.target.value)} />

      <select
        value={clienteId}
        onChange={(e) => {
          if (e.target.value === "novo") {
            setNovoCliente(true);
            setClienteId("");
          } else {
            setNovoCliente(false);
            setClienteId(e.target.value);
          }
        }}
      >
        <option value="">Selecione um cliente</option>

        {clientes.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nome}
          </option>
        ))}

        <option value="novo">+ Cadastrar novo cliente</option>
      </select>

      {novoCliente && <ClienteForm onClienteCriado={onCriarCliente} />}

      <button onClick={salvarOrdem}>Salvar Ordem</button>
    </section>
  );
}

export default OrdemForm;