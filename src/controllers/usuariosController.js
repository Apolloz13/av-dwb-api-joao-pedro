import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as usuariosModel from '../models/usuariosModel.js';

export async function cadastrar(req, res) {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha nome, email e senha.' });
  }
  if (!email.includes('@')) {
    return res.status(400).json({ erro: 'Email inválido.' });
  }
  if (senha.length < 6) {
    return res.status(400).json({ erro: 'A senha deve ter ao menos 6 caracteres.' });
  }
  if (await usuariosModel.buscarPorEmail(email)) {
    return res.status(409).json({ erro: 'Email já cadastrado.' });
  }

  const senhaCriptografada = await bcrypt.hash(senha, 10);
  const usuario = await usuariosModel.criar({ nome, email, senha: senhaCriptografada });

  res.status(201).json({ id: usuario.id, nome: usuario.nome, email: usuario.email });
}

export async function login(req, res) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Informe email e senha.' });
  }

  const usuario = await usuariosModel.buscarPorEmail(email);
  const senhaConfere = usuario && (await bcrypt.compare(senha, usuario.senha));
  if (!senhaConfere) {
    return res.status(401).json({ erro: 'Credenciais incorretas.' });
  }

  const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ mensagem: 'Login realizado com sucesso.', token, usuario: { id: usuario.id, nome: usuario.nome } });
}

// Lista usuários SEM a senha (nem a criptografada)
export async function listar(req, res) {
  const lista = (await usuariosModel.listar()).map(({ id, nome, email }) => ({ id, nome, email }));
  res.json(lista);
}