import { Router } from 'express';
import { listar, criar, atualizar, excluir } from '../controllers/categoriasController.js';
import { autenticar } from '../middlewares/autenticar.js';

const router = Router();

router.get('/', listar);
router.post('/', autenticar, criar);
router.put('/:id', autenticar, atualizar);
router.delete('/:id', autenticar, excluir);

export default router;