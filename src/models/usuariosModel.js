const usuarios = [];
let proximoId = 1;

export function listar() {
  return usuarios;
}

export function buscarPorEmail(email) {
  return usuarios.find((u) => u.email === email);
}

export function criar(dados) {
  const usuario = { id: proximoId++, ...dados };
  usuarios.push(usuario);
  return usuario;
}
