import { useEffect, useState } from 'react';
import { chamarApi } from '../api.js';
import AnimeForm from './AnimeForm.jsx';
import AnimeLista from './AnimeLista.jsx';
import Mensagem from './Mensagem.jsx';

export default function Catalogo({ token, aoSessaoExpirar }) {
  const [animes, setAnimes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [editando, setEditando] = useState(null);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  function tratarErro(err) {
    if (err.status === 401) {
      aoSessaoExpirar();
      return;
    }
    setErro(err.message);
  }

  async function carregar() {
    try {
      setAnimes(await chamarApi('/animes', { token }));
    } catch (err) {
      tratarErro(err);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dados) {
    setErro('');
    setSucesso('');
    try {
      if (editando) {
        await chamarApi(`/animes/${editando.id}`, { metodo: 'PUT', corpo: dados, token });
        setSucesso('Anime atualizado com sucesso!');
      } else {
        await chamarApi('/animes', { metodo: 'POST', corpo: dados, token });
        setSucesso('Anime cadastrado com sucesso!');
      }
      setEditando(null);
      await carregar();
      return true;
    } catch (err) {
      tratarErro(err);
      return false;
    }
  }

  async function excluir(anime) {
    if (!window.confirm(`Excluir "${anime.titulo}"?`)) return;
    setErro('');
    setSucesso('');
    try {
      await chamarApi(`/animes/${anime.id}`, { metodo: 'DELETE', token });
      setSucesso('Anime excluído com sucesso!');
      if (editando?.id === anime.id) setEditando(null);
      await carregar();
    } catch (err) {
      tratarErro(err);
    }
  }

  return (
    <section>
      <Mensagem tipo="erro" texto={erro} />
      <Mensagem tipo="sucesso" texto={sucesso} />

      <AnimeForm
        key={editando?.id ?? 'novo'}
        animeEditando={editando}
        aoSalvar={salvar}
        aoCancelar={() => setEditando(null)}
      />

      <h2>Meus animes</h2>
      {carregando && <p>Carregando...</p>}
      {!carregando && animes.length === 0 && <p>Nenhum anime cadastrado ainda.</p>}
      {!carregando && animes.length > 0 && (
        <AnimeLista
          animes={animes}
          aoEditar={(anime) => {
            setEditando(anime);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aoExcluir={excluir}
        />
      )}
    </section>
  );
}