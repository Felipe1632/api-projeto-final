// Routes de servicos: ler é livre; cadastrar, alterar e excluir exigem login.
import { autenticar, apenasBarbeiro } from '../middlewares/autenticar.js';
import { Router } from 'express';
import { listar, buscarPorId, criar, atualizar, excluir } from '../controllers/servicosController.js';
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get('/', listar);
router.get('/:id', buscarPorId);
router.post('/', autenticar, apenasBarbeiro, criar);
router.put('/:id', autenticar, apenasBarbeiro, atualizar);
router.delete('/:id', autenticar, apenasBarbeiro, excluir);

export default router;