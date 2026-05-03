const BASE_URL = import.meta.env.VITE_API_URL;

const API_URL = `${BASE_URL}/clientes`;

export async function listarClientes() {
  const response = await fetch(API_URL);
  return response.json();
}

export async function criarCliente(cliente: {
  nome: string;
  telefone: string;
  email: string;
}) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  });

  return response.json();
}