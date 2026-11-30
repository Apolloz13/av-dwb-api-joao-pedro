import * as animesModel from '../models/animesModel.js';

const STATUS_VALIDOS = ['assistindo', 'concluido', 'quero assistir'];

// Valida os campos do anime. Retorna uma mensagem de erro ou null.
function validar(dados, parcial = false) {
  const { titulo, genero, ano, episodios, nota, status } = dados;

  if (!parcial && (!titulo || !genero)) return 'Título e gênero são obrigatórios.';
  if (titulo !== undefined && !String(titulo).trim()) return 'O título não pode ser vazio.';
  if (ano !== undefined && (!Number.isInteger(ano) || ano < 1900 || ano > 2100)) return 'Ano inválido.';
  if (episodios !== undefined && (!Number.isInteger(episodios) || episodios < 1)) return 'Número de episódios inválido.';
  if (nota !== undefined && (typeof nota !== 'number' || nota < 0 || nota > 10)) return 'A nota deve estar entre 0 e 10.';
  if (status !== undefined && !STATUS_VALIDOS.includes(status)) return `Status inválido. Use: ${STATUS_VALIDOS.join(', ')}.`;
  return null;
}

function pegarCampos(body) {
  const { titulo, genero, estudio, ano, episodios, nota, status, sinopse, capa } = body;
  const campos = { titulo, genero, estudio, ano, episodios, nota, status, sinopse, capa };
  // remove o que não foi enviado
  return Object.fromEntries(Object.entries(campos).filter(([, v]) => v !== undefined));
}

export async function listar(req, res) {
  res.json(await animesModel.listar());
}

export async function buscar(req, res) {
  const id = Number(req.params.id);
  const anime = Number.isInteger(id) ? await animesModel.buscarPorId(id) : null;
  if (!anime) return res.status(404).json({ erro: 'Anime não encontrado.' });
  res.json(anime);
}

export async function criar(req, res) {
  const dados = pegarCampos(req.body);
  const erro = validar(dados);
  if (erro) return res.status(400).json({ erro });

  const anime = await animesModel.criar({ status: 'quero assistir', ...dados });
  res.status(201).json(anime);
}

export async function atualizar(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(404).json({ erro: 'Anime não encontrado.' });

  const dados = pegarCampos(req.body);
  const erro = validar(dados, true);
  if (erro) return res.status(400).json({ erro });

  const anime = await animesModel.atualizar(id, dados);
  if (!anime) return res.status(404).json({ erro: 'Anime não encontrado.' });
  res.json(anime);
}

export async function excluir(req, res) {
  const id = Number(req.params.id);
  const removido = Number.isInteger(id) ? await animesModel.excluir(id) : false;
  if (!removido) return res.status(404).json({ erro: 'Anime não encontrado.' });
  res.status(204).send();
}