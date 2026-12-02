import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import categoriasRoutes from './routes/categoriasRoutes.js';
import servicosRoutes from './routes/servicosRoutes.js';
import agendamentosRoutes from './routes/agendamentosRoutes.js';
import usuariosRoutes from './routes/usuariosRoutes.js'
import { ErroApi } from './erros.js';

const app = express();

// Libera o front-end (outro endereço) para chamar a API
app.use(cors({
  origin: ['http://localhost:3000', 'https://barber-hub-green.vercel.app'],
}));
// Permite receber JSON no corpo das requisições (req.body)
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', horario: new Date().toISOString() });
});

app.get('/', (req, res) => {
  res.json({
    nome: 'API Agendamento de Serviços',
    versao: '1.0.0',
    rotas: [
      'POST /api/auth/cadastro',
      'POST /api/auth/login',
      'GET /api/auth/me',
      'GET /api/categorias',
      'POST /api/categorias',
      'GET /api/servicos',
      'GET /api/servicos/:id',
      'POST /api/servicos',
      'PUT /api/servicos/:id',
      'DELETE /api/servicos/:id',
      'GET /api/agendamentos',
      'POST /api/agendamentos',
      'PATCH /api/agendamentos/:id/status',
    ],
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/servicos', servicosRoutes);
app.use('/api/agendamentos', agendamentosRoutes);
app.use('/api/usuarios', usuariosRoutes)

// Rota que não existe: 404 no mesmo formato dos outros erros
app.use((req, res) => {
  res.status(404).json({ erro: `Rota ${req.method} ${req.path} não existe` });
});

// Tratamento de erros: sempre o último app.use. Todo erro sai no mesmo formato.
app.use((erro, req, res, next) => {
  // erros que nós mesmos lançamos com throw new ErroApi(...)
  if (erro instanceof ErroApi) {
    return res.status(erro.status).json({ erro: erro.message, detalhes: erro.detalhes });
  }
  // JSON mal escrito no corpo da requisição
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido no corpo da requisição' });
  }
  // Prisma: valor repetido num campo único (@unique)
  if (erro.code === 'P2002') {
    return res.status(409).json({ erro: 'Já existe um registro com esse valor' });
  }
  console.error(erro);
  res.status(500).json({ erro: 'Erro interno no servidor' });
});

export default app;