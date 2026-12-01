export default function Mensagem({ tipo, texto }) {
  if (!texto) return null;
  const cor = tipo === 'erro' ? 'crimson' : 'seagreen';
  return <p role="alert" style={{ color: cor, margin: '8px 0' }}>{texto}</p>;
}