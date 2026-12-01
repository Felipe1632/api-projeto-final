import { prisma } from '../lib/prisma.js';
import { ErroApi } from '../erros.js';

// GET /api/categorias
export async function listar(req, res) {
  const categorias = await prisma.categoria.findMany({
    orderBy: { nome: 'asc' },
  });
  res.json(categorias);
}

// POST /api/categorias
export async function criar(req, res) {
  const { nome } = req.body ?? {};
  if (typeof nome !== 'string' || nome.trim() === '') {
    throw new ErroApi(400, 'O nome da categoria é obrigatório');
  }

  const categoria = await prisma.categoria.create({
    data: { nome: nome.trim() },
  });
  res.status(201).json(categoria);
}

// PUT /api/categorias/:id
export async function atualizar(req, res) {
  const id = Number(req.params.id);
  const { nome } = req.body ?? {};

  if (Number.isNaN(id)) {
    throw new ErroApi(400, 'ID inválido');
  }
  if (typeof nome !== 'string' || nome.trim() === '') {
    throw new ErroApi(400, 'O nome da categoria é obrigatório');
  }

  const existente = await prisma.categoria.findUnique({ where: { id } });
  if (!existente) {
    throw new ErroApi(404, 'Categoria não encontrada');
  }

  const categoria = await prisma.categoria.update({
    where: { id },
    data: { nome: nome.trim() },
  });
  res.json(categoria);
}

// DELETE /api/categorias/:id
export async function excluir(req, res) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    throw new ErroApi(400, 'ID inválido');
  }

  const existente = await prisma.categoria.findUnique({ where: { id } });
  if (!existente) {
    throw new ErroApi(404, 'Categoria não encontrada');
  }

  const totalServicos = await prisma.servico.count({
    where: { categoriaId: id },
  });
  if (totalServicos > 0) {
    throw new ErroApi(409, 'Não é possível excluir uma categoria que possui serviços vinculados.');
  }

  await prisma.categoria.delete({ where: { id } });
  res.status(204).send();
}