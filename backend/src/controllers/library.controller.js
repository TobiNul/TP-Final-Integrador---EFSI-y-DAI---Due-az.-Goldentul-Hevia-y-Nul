import * as libraryService from '../services/library.service.js';

export async function list(req, res) {
  res.json(await libraryService.list(req.user));
}

export async function add(req, res) {
  res.status(201).json({ id: await libraryService.add(req.user, req.body.igdbId) });
}

export async function update(req, res) {
  await libraryService.update(req.user, req.params.id, req.body);
  res.sendStatus(204);
}

export async function remove(req, res) {
  await libraryService.remove(req.user, req.params.id);
  res.sendStatus(204);
}
