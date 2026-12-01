import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma.js';
import { ErroApi } from '../erros.js';

const publico = { id: true, nome: true, email: true, perfil: true, criadoEm: true };

// POST /api/auth/cadastro
export async function cadastrar(req, res) {
  const { nome, email, senha } = req.body ?? {};
  const erros = [];
  if (typeof nome !== 'string' || nome.trim() === '') erros.push('nome é obrigatório e precisa ser um texto');
  if (typeof email !== 'string' || !email.includes('@')) erros.push('email é obrigatório e precisa ser um e-mail válido');
  if (typeof senha !== 'string' || senha.length < 6) erros.push('senha é obrigatória e precisa ter pelo menos 6 caracteres');
  if (erros.length > 0) {
    throw new ErroApi(400, 'Dados inválidos', erros);
  }

  const senhaHash = await bcrypt.hash(senha, 10);
  const usuario = await prisma.usuario.create({
    data: { nome: nome.trim(), email: email.trim().toLowerCase(), senhaHash },
    select: publico,
  });
  res.status(201).json(usuario);
}

// POST /api/auth/login
export async function login(req, res) {
  const { email, senha } = req.body ?? {};
  if (typeof email !== 'string' || typeof senha !== 'string') {
    throw new ErroApi(400, 'Dados inválidos', ['email e senha são obrigatórios']);
  }

  const usuario = await prisma.usuario.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!usuario || !(await bcrypt.compare(senha, usuario.senhaHash))) {
    throw new ErroApi(401, 'E-mail ou senha inválidos');
  }

  const token = jwt.sign(
    { id: usuario.id, nome: usuario.nome, perfil: usuario.perfil },
    process.env.JWT_SECRET,
    { expiresIn: '8h' },
  );
  res.json({
    token,
    usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil },
  });
}

// GET /api/auth/me
export async function eu(req, res) {
  const usuario = await prisma.usuario.findUnique({ where: { id: req.usuario.id }, select: publico });
  if (!usuario) {
    throw new ErroApi(401, 'Token ausente ou inválido');
  }
  res.json(usuario);
}