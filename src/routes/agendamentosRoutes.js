import { Router } from 'express';
import { autenticar } from '../middlewares/autenticar.js';
import { listar, criar, atualizarStatus } from '../controllers/agendamentosController.js';

const router = Router();

router.get('/', autenticar, listar);
router.post('/', autenticar, criar);
router.patch('/:id/status', autenticar, atualizarStatus);

export default router;