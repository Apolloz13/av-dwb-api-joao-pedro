export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function chamarApi(caminho, { metodo = 'GET', corpo, token } = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    method: metodo,
    headers: {
      ...(corpo ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });

  const dados = resposta.status === 204 ? null : await resposta.json().catch(() => null);
  if (!resposta.ok) {
    const erro = new Error(dados?.erro || 'Erro ao falar com o servidor.');
    erro.status = resposta.status;
    throw erro;
  }
  return dados;
}