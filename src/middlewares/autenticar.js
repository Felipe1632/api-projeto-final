import jwt from 'jsonwebtoken';
import { ErroApi } from '../erros.js';

export function autenticar(req, res, next) {
  const [tipo, token] = (req.headers.authorization ?? '').split(' ');
  if (tipo !== 'Bearer' || !token) {
    throw new ErroApi(401, 'Token ausente ou inválido');
  }
  try {
    const dados = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = { id: dados.id, nome: dados.nome, perfil: dados.perfil || 'CLIENTE' };
  } catch {
    throw new ErroApi(401, 'Token ausente ou inválido');
  }
  next();
}

export function apenasBarbeiro(req, res, next) {
  if (req.usuario?.perfil !== 'BARBEIRO') {
    throw new ErroApi(403, 'Acesso restrito ao barbeiro');
  }
  next();
}