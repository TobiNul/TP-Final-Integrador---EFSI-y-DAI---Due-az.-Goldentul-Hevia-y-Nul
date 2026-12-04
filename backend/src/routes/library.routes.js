import { Router } from 'express';
import * as libraryController from '../controllers/library.controller.js';

const router = Router();

// GET /api/library
router.get('/', libraryController.list);
// POST /api/library        body: { igdbId }
router.post('/', libraryController.add);
// PATCH /api/library/:id   body: { estado, esFavorito, puntuacion, resena, horas }
router.patch('/:id', libraryController.update);
// DELETE /api/library/:id
router.delete('/:id', libraryController.remove);

export default router;
