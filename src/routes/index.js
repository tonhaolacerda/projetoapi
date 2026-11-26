// Agrupa todas as rotas da API.
import { Router } from 'express';
import contasRoutes from './contas.routes.js';
import categoriasRoutes from './categorias.routes.js';
import lancamentosRoutes from './lancamentos.routes.js';

const router = Router();

router.use('/contas', contasRoutes);
router.use('/categorias', categoriasRoutes);
router.use('/lancamentos', lancamentosRoutes);

export default router;
