const BASE_URL = import.meta.env.VITE_API_URL;

const API_URL = `${BASE_URL}/ordemServico`;

export async function listarOrdens() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function criarOrdem(ordem: any) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ordem),
  });

  return res.json();
}