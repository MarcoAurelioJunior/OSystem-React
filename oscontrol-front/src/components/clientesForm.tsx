import { useState } from "react";
import type { Cliente } from "../types/Cliente";

type Props = {
  onClienteCriado: (cliente: Cliente) => void;
};

function ClienteForm({ onClienteCriado }: Props) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");

  function salvar() {
    onClienteCriado({ nome, telefone, email });

    setNome("");
    setTelefone("");
    setEmail("");
  }

  return (
    <div className="inline-card">
      <h3>Novo Cliente</h3>

      <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
      <input placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

      <button onClick={salvar}>Salvar Cliente</button>
    </div>
  );
}

export default ClienteForm;