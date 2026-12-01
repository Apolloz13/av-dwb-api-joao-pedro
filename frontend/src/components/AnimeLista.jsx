import AnimeItem from './AnimeItem.jsx';

export default function AnimeLista({ animes, aoEditar, aoExcluir }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
      {animes.map((anime) => (
        <AnimeItem
          key={anime.id}
          anime={anime}
          aoEditar={aoEditar}
          aoExcluir={aoExcluir}
        />
      ))}
    </ul>
  );
}