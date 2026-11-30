import { useState } from 'react';

const VAZIO = {
  titulo: '', genero: '', estudio: '', ano: '',
  episodios: '', nota: '', status: 'quero assistir', sinopse: '',
};

function doAnime(anime) {
  if (!anime) return VAZIO;
  return {
    titulo: anime.titulo ?? '',
    genero: anime.genero ?? '',
    estudio: anime.estudio ?? '',
    ano: String(anime.ano ?? ''),
    episodios: String(anime.episodios ?? ''),
    nota: String(anime.nota ?? ''),
    status: anime.status ?? 'quero assistir',
    sinopse: anime.sinopse ?? '',
  };
}

function montarDados(c) {
  const dados = {
    titulo: c.titulo.trim(),
    genero: c.genero.trim(),
    estudio: c.estudio.trim(),
    status: c.status,
    sinopse: c.sinopse.trim(),
  };
  if (c.ano !== '') dados.ano = Number(c.ano);
  if (c.episodios !== '') dados.episodios = Number(c.episodios);
  if (c.nota !== '') dados.nota = Number(c.nota);
  return dados;
}

export default function AnimeForm({ animeEditando, aoSalvar, aoCancelar }) {
  const [campos, setCampos] = useState(doAnime(animeEditando));
  const [salvando, setSalvando] = useState(false);

  function mudar(e) {
    setCampos({ ...campos, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    setSalvando(true);
    const ok = await aoSalvar(montarDados(campos));
    setSalvando(false);
    if (ok && !animeEditando) setCampos(VAZIO);
  }

  return (
    <form onSubmit={enviar} style={{ display: 'grid', gap: 8, marginBottom: 24 }}>
      <h2>{animeEditando ? `Editando: ${animeEditando.titulo}` : 'Novo anime'}</h2>

      <input name="titulo" placeholder="Título *" value={campos.titulo} onChange={mudar} />
      <input name="genero" placeholder="Gênero *" value={campos.genero} onChange={mudar} />
      <input name="estudio" placeholder="Estúdio" value={campos.estudio} onChange={mudar} />
      <input name="ano" type="number" placeholder="Ano" value={campos.ano} onChange={mudar} />
      <input
        name="episodios" type="number" placeholder="Episódios"
        value={campos.episodios} onChange={mudar}
      />
      <input
        name="nota" type="number" step="0.1" min="0" max="10" placeholder="Nota (0 a 10)"
        value={campos.nota} onChange={mudar}
      />
      <select name="status" value={campos.status} onChange={mudar}>
        <option value="quero assistir">Quero assistir</option>
        <option value="assistindo">Assistindo</option>
        <option value="concluido">Concluído</option>
      </select>
      <textarea name="sinopse" placeholder="Sinopse" value={campos.sinopse} onChange={mudar} />

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" disabled={salvando}>
          {salvando ? 'Salvando...' : animeEditando ? 'Salvar alterações' : 'Cadastrar'}
        </button>
        {animeEditando && (
          <button type="button" onClick={aoCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  );
}