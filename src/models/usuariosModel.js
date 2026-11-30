import { prisma } from '../config/prisma.js';

export function listar() {
  return prisma.usuario.findMany();
}

export function buscarPorEmail(email) {
  return prisma.usuario.findUnique({ where: { email } });
}

export function criar(dados) {
  return prisma.usuario.create({ data: dados });
}