import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';
import { authRateLimit } from '../middlewares/security.middleware.js';

const router = Router();

router.use(authRateLimit);

// POST /api/auth/register  body: { username, email, password, confirmation }
router.post('/register', authController.register);
// POST /api/auth/login     body: { email, password }
router.post('/login', authController.login);
// POST /api/auth/logout
router.post('/logout', authController.logout);
// GET /api/auth/me         (con sesión)
router.get('/me', requireAuth, authController.getMe);
// PATCH /api/auth/me       body: { nombreCompleto, biografia, fotoPerfil, preferencias }
router.patch('/me', requireAuth, authController.updateMe);

export default router;
