import { Router } from 'express';
import authRoutes from './auth.routes.js';
import gamesRoutes from './games.routes.js';
import libraryRoutes from './library.routes.js';
import collectionsRoutes from './collections.routes.js';
import * as healthController from '../controllers/health.controller.js';
import * as statsController from '../controllers/stats.controller.js';
import * as activityController from '../controllers/activity.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';
import { notFoundHandler } from '../middlewares/error.middleware.js';

const router = Router();

// Públicas
router.get('/health', healthController.check);
router.use('/auth', authRoutes);
router.use('/games', gamesRoutes);

// Con sesión: desde acá todas las rutas piden la cookie de sesión
router.use(requireAuth);
router.use('/library', libraryRoutes);
router.use('/collections', collectionsRoutes);
router.get('/stats', statsController.get);
router.get('/activity', activityController.list);

router.use(notFoundHandler);

export default router;
