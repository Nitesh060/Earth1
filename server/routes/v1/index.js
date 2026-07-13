import { Router } from 'express';
import healthRoutes from './health.routes.js';
import authRoutes from './auth.routes.js';
import farmerRoutes from './farmer.routes.js';
import farmRoutes from './farm.routes.js';

const router = Router();

/**
 * v1 route registry
 * ------------------
 * Every future module mounts its router here, e.g.:
 *   router.use('/loans', loanRoutes)
 */
router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/farmers', farmerRoutes);
router.use('/farms', farmRoutes);

export default router;
