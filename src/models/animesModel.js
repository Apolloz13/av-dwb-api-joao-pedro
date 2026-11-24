// "Banco de dados" em memória: some quando o servidor reinicia.
const animes = [];
let proximoId = 1;

export function listar() {
  return animes;
}

export function buscarPorId(id) {
  return animes.find((a) => a.id === id);
}

export function criar(dados) {
  const anime = { id: proximoId++, ...dados };
  animes.push(anime);
  return anime;
}

export function atualizar(id, dados) {
  const anime = buscarPorId(id);
  if (!anime) return null;
  Object.assign(anime, dados);
  return anime;
}

export function excluir(id) {
  const indice = animes.findIndex((a) => a.id === id);
  if (indice === -1) return false;
  animes.splice(indice, 1);
  return true;
}
