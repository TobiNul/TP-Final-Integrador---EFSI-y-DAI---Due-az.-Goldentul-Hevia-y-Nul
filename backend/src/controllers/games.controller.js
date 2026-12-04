import * as catalogService from '../services/catalog.service.js';

export async function list(req, res) {
  res.json(await catalogService.games(req.query));
}

export async function getById(req, res) {
  res.json(await catalogService.game(req.params.id));
}
