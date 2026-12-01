import { autenticar, apenasBarbeiro } from '../middlewares/autenticar.js';
import { Router } from 'express';
import { listar, criar, atualizar, excluir } from '../controllers/categoriasController.js';
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get('/', listar);
router.post('/', autenticar, apenasBarbeiro, criar);
router.put('/:id', autenticar, apenasBarbeiro, atualizar);
router.delete('/:id', autenticar, apenasBarbeiro, excluir);

export default router;