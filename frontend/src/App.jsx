import { useState } from 'react';
import Login from './components/Login.jsx';
import Catalogo from './components/Catalogo.jsx';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [usuario, setUsuario] = useState(
    JSON.parse(localStorage.getItem('usuario') || 'null')
  );
  const [aviso, setAviso] = useState('');

  function entrar(novoToken, novoUsuario) {
    localStorage.setItem('token', novoToken);
    localStorage.setItem('usuario', JSON.stringify(novoUsuario));
    setToken(novoToken);
    setUsuario(novoUsuario);
    setAviso('');
  }

  function sair() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setToken(null);
    setUsuario(null);
  }

  function sessaoExpirada() {
    sair();
    setAviso('Sessão expirada. Faça login novamente.');
  }

  if (!token) return <Login aoEntrar={entrar} aviso={aviso} />;

  return (
    <main style={{ maxWidth: 800, margin: '40px auto', padding: 16 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1>Catálogo de animes</h1>
        <div>
          Olá, {usuario?.nome} <button onClick={sair}>Sair</button>
        </div>
      </header>
      <Catalogo token={token} aoSessaoExpirar={sessaoExpirada} />
    </main>
  );
}