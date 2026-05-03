import type { OrdemServico } from "../types/OrdemServico";

type Props = {
  ordens: OrdemServico[];
};

function OrdemList({ ordens }: Props) {
  return (
    <section className="card">
      <h2>Lista de Ordens</h2>

      <ul>
        {ordens.map((o) => (
          <li key={o.id}>
            {o.descricao} - {o.status} - R$ {o.valor} - Cliente: {o.cliente?.nome}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default OrdemList;