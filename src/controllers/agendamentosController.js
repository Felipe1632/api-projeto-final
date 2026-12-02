import { prisma } from '../lib/prisma.js';
import { ErroApi } from '../erros.js';

// GET /api/agendamentos
// Se for BARBEIRO, lista todos os agendamentos. Se for CLIENTE, lista apenas os dele.
export async function listar(req, res) {
  const filtro = req.usuario.perfil === 'BARBEIRO' ? {} : { usuarioId: req.usuario.id };

  const agendamentos = await prisma.agendamento.findMany({
    where: filtro,
    include: {
      servico: { select: { id: true, nome: true, preco: true, duracaoMin: true } },
      usuario: { select: { id: true, nome: true, email: true } },
    },
    orderBy: { dataHora: 'asc' },
  });

  res.json(agendamentos);
}

// POST /api/agendamentos
export async function criar(req, res) {
  const { servicoId, dataHora, observacao } = req.body ?? {};

  if (!servicoId || !dataHora) {
    throw new ErroApi(400, 'Dados inválidos', ['servicoId e dataHora são obrigatórios']);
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

  // Verifica conflito de horário (se já existe corte AGENDADO nesse mesmo horário)
  const conflito = await prisma.agendamento.findFirst({
    where: {
      dataHora: dataAgendamento,
      status: 'AGENDADO',
    },
  });

  if (conflito) {
    throw new ErroApi(409, 'Este horário já está reservado. Escolha outro horário.');
  }

  const agendamento = await prisma.agendamento.create({
    data: {
      servicoId: Number(servicoId),
      usuarioId: req.usuario.id,
      dataHora: dataAgendamento,
      observacao: observacao?.trim() || null,
    },
    include: {
      servico: { select: { id: true, nome: true, preco: true, duracaoMin: true } },
      usuario: { select: { id: true, nome: true, email: true } },
    },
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

  // Cliente só pode cancelar o próprio agendamento; Barbeiro pode alterar qualquer um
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
    include: {
      servico: { select: { id: true, nome: true, preco: true, duracaoMin: true } },
      usuario: { select: { id: true, nome: true, email: true } },
    },
  });

  res.json(atualizado);
}
  export async function listar(req, res) {
    const filtro = req.usuario.perfil === 'BARBEIRO'
      ? { barbeiroId: req.usuario.id }
      : { usuarioId: req.usuario.id };
  
    const agendamentos = await prisma.agendamento.findMany({
      where: filtro,
      include: incluirDetalhes,
      orderBy: { dataHora: 'asc' },
    });
  
    res.json(agendamentos);
  
}