import { prisma } from '../config/prisma.js';

export function listar() {
  return prisma.anime.findMany();
}

export function buscarPorId(id) {
  return prisma.anime.findUnique({ where: { id } });
}

export function criar(dados) {
  return prisma.anime.create({ data: dados });
}

// P2025 = registro não encontrado
export async function atualizar(id, dados) {
  try {
    return await prisma.anime.update({ where: { id }, data: dados });
  } catch (e) {
    if (e.code === 'P2025') return null;
    throw e;
  }
}

export async function excluir(id) {
  try {
    await prisma.anime.delete({ where: { id } });
    return true;
  } catch (e) {
    if (e.code === 'P2025') return false;
    throw e;
  }
}