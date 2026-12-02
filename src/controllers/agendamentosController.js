import { prisma } from '../lib/prisma.js';
import { ErroApi } from '../erros.js';

const incluirDetalhes = {
  servico: { select: { id: true, nome: true, preco: true, duracaoMin: true } },
  usuario: { select: { id: true, nome: true, email: true } },
  barbeiro: { select: { id: true, nome: true } },
};

// GET /api/agendamentos
export async function listar(req, res) {
  const usuarioAtual = await prisma.usuario.findUnique({
    where: { id: req.usuario.id },
    select: { id: true, perfil: true },
  });

  const filtro = usuarioAtual?.perfil === 'BARBEIRO'
    ? { barbeiroId: req.usuario.id }
    : { usuarioId: req.usuario.id };

  const agendamentos = await prisma.agendamento.findMany({
    where: filtro,
    include: incluirDetalhes,
    orderBy: { dataHora: 'asc' },
  });

  res.json(agendamentos);
}

// POST /api/agendamentos
export async function criar(req, res) {
  const { servicoId, barbeiroId, dataHora, observacao } = req.body ?? {};

  if (!servicoId || !barbeiroId || !dataHora) {
    throw new ErroApi(400, 'Dados inválidos', ['servicoId, barbeiroId e dataHora são obrigatórios']);
  }

  const dataAgendamento = new Date(dataHora);
  if (Number.isNaN(dataAgendamento.getTime())) {
    throw new ErroApi(400, 'Data e hora inválidas');
  }

  if (dataAgendamento <= new Date()) {
    throw new ErroApi(400, 'Escolha uma data e horário no futuro');
  }

  const servico = await prisma.servico.findUnique({ where: { id: Number(servicoId) } });
  if (!servico) {
    throw new ErroApi(404, 'Serviço não encontrado');
  }

  const barbeiro = await prisma.usuario.findFirst({
    where: { id: Number(barbeiroId), perfil: 'BARBEIRO' },
  });
  if (!barbeiro) {
    throw new ErroApi(404, 'Barbeiro não encontrado');
  }

  const conflito = await prisma.agendamento.findFirst({
    where: {
      barbeiroId: Number(barbeiroId),
      dataHora: dataAgendamento,
      status: 'AGENDADO',
    },
  });

  if (conflito) {
    throw new ErroApi(409, `O barbeiro ${barbeiro.nome} já possui um corte nesse horário. Escolha outro horário ou profissional.`);
  }

  const agendamento = await prisma.agendamento.create({
    data: {
      servicoId: Number(servicoId),
      usuarioId: req.usuario.id,
      barbeiroId: Number(barbeiroId),
      dataHora: dataAgendamento,
      observacao: observacao?.trim() || null,
    },
    include: incluirDetalhes,
  });

  res.status(201).json(agendamento);
}

// PATCH /api/agendamentos/:id/status
export async function atualizarStatus(req, res) {
  const id = Number(req.params.id);
  const { status } = req.body ?? {};

  if (!['AGENDADO', 'CONCLUIDO', 'CANCELADO'].includes(status)) {
    throw new ErroApi(400, 'Status inválido. Use AGENDADO, CONCLUIDO ou CANCELADO.');
  }

  const agendamento = await prisma.agendamento.findUnique({ where: { id } });
  if (!agendamento) {
    throw new ErroApi(404, 'Agendamento não encontrado');
  }

  if (req.usuario.perfil === 'BARBEIRO') {
    if (agendamento.barbeiroId !== req.usuario.id) {
      throw new ErroApi(403, 'Este agendamento pertence a outro barbeiro');
    }
  } else {
    if (agendamento.usuarioId !== req.usuario.id) {
      throw new ErroApi(403, 'Você não tem permissão para alterar este agendamento');
    }
    if (status !== 'CANCELADO') {
      throw new ErroApi(403, 'Cliente só pode cancelar o próprio agendamento');
    }
  }

  const atualizado = await prisma.agendamento.update({
    where: { id },
    data: { status },
    include: incluirDetalhes,
  });

  res.json(atualizado);
}