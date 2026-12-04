import { Router } from 'express';
import * as gamesController from '../controllers/games.controller.js';

const router = Router();

// GET /api/games?q=&sort=rating|newest&genre=&page=   (pública)
router.get('/', gamesController.list);
// GET /api/games/:id   (pública)
router.get('/:id', gamesController.getById);

export default router;
