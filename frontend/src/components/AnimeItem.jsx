export default function AnimeItem({ anime, aoEditar, aoExcluir }) {
  return (
    <li style={{ border: '1px solid #ccc', padding: 12 }}>
      <strong>{anime.titulo}</strong> ({anime.ano ?? 's/ ano'})
      <div>
        {anime.genero} · {anime.estudio || 'estúdio não informado'} ·{' '}
        {anime.episodios ?? '?'} ep. · nota {anime.nota ?? '-'} · {anime.status}
      </div>
      {anime.sinopse && <p style={{ margin: '8px 0' }}>{anime.sinopse}</p>}
      <button onClick={() => aoEditar(anime)}>Editar</button>{' '}
      <button onClick={() => aoExcluir(anime)}>Excluir</button>
    </li>
  );
}