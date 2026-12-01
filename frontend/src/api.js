export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function chamarApi(caminho, { metodo = 'GET', corpo, token } = {}) {
  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      method: metodo,
      headers: {
        ...(corpo ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    const erro = new Error('Não foi possível conectar à API. Verifique se o servidor está rodando.');
    erro.status = 0;
    throw erro;
  }

  const dados = resposta.status === 204 ? null : await resposta.json().catch(() => null);
  if (!resposta.ok) {
    const erro = new Error(dados?.erro || 'Erro ao falar com o servidor.');
    erro.status = resposta.status;
    throw erro;
  }
  return dados;
}