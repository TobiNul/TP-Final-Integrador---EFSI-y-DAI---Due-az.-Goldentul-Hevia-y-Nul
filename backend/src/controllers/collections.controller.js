import * as collectionsService from '../services/collections.service.js';

export async function list(req, res) {
  res.json(await collectionsService.list(req.user));
}

export async function create(req, res) {
  res.status(201).json(await collectionsService.create(req.user, req.body));
}

export async function update(req, res) {
  await collectionsService.update(req.user, req.params.id, req.body);
  res.sendStatus(204);
}

export async function remove(req, res) {
  await collectionsService.remove(req.user, req.params.id);
  res.sendStatus(204);
}

export async function addGame(req, res) {
  await collectionsService.addGame(req.user, req.params.id, req.params.gameId);
  res.sendStatus(204);
}

export async function removeGame(req, res) {
  await collectionsService.removeGame(req.user, req.params.id, req.params.gameId);
  res.sendStatus(204);
}
