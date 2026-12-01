import { useState } from 'react';
import { chamarApi } from '../api.js';
import Mensagem from './Mensagem.jsx';

export default function Login({ aoEntrar, aviso }) {
  const [modo, setModo] = useState('login'); // 'login' ou 'cadastro'
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    setSucesso('');
    setCarregando(true);
    try {
      if (modo === 'cadastro') {
        await chamarApi('/usuarios', { metodo: 'POST', corpo: { nome, email, senha } });
        setSucesso('Cadastro realizado! Agora faça login.');
        setModo('login');
        setSenha('');
      } else {
        const dados = await chamarApi('/login', { metodo: 'POST', corpo: { email, senha } });
        aoEntrar(dados.token, dados.usuario);
      }
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  function alternarModo() {
    setModo(modo === 'login' ? 'cadastro' : 'login');
    setErro('');
    setSucesso('');
  }

  return (
    <main style={{ maxWidth: 360, margin: '60px auto', padding: 16 }}>
      <h1>{modo === 'login' ? 'Entrar' : 'Criar conta'}</h1>

      <form onSubmit={enviar} style={{ display: 'grid', gap: 12 }}>
        {modo === 'cadastro' && (
          <input
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        )}
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha (mínimo 6 caracteres)"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <Mensagem tipo="erro" texto={aviso || erro} />
        <Mensagem tipo="sucesso" texto={sucesso} />

        <button type="submit" disabled={carregando}>
          {carregando ? 'Carregando...' : modo === 'login' ? 'Entrar' : 'Cadastrar'}
        </button>
      </form>

      <p>
        {modo === 'login' ? 'Não tem conta?' : 'Já tem conta?'}{' '}
        <button type="button" onClick={alternarModo}>
          {modo === 'login' ? 'Criar conta' : 'Entrar'}
        </button>
      </p>
    </main>
  );
}