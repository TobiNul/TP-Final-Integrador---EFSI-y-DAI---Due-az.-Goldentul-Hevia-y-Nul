import { Router } from 'express';
import * as collectionsController from '../controllers/collections.controller.js';

const router = Router();

// GET /api/collections
router.get('/', collectionsController.list);
// POST /api/collections         body: { nombre, descripcion }
router.post('/', collectionsController.create);
// PATCH /api/collections/:id    body: { nombre, descripcion }
router.patch('/:id', collectionsController.update);
// DELETE /api/collections/:id
router.delete('/:id', collectionsController.remove);
// PUT /api/collections/:id/games/:gameId
router.put('/:id/games/:gameId', collectionsController.addGame);
// DELETE /api/collections/:id/games/:gameId
router.delete('/:id/games/:gameId', collectionsController.removeGame);

export default router;
