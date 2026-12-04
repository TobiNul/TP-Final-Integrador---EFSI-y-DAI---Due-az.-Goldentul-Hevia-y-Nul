import * as statsService from '../services/stats.service.js';

export async function get(req, res) {
  res.json(await statsService.getStats(req.user));
}
