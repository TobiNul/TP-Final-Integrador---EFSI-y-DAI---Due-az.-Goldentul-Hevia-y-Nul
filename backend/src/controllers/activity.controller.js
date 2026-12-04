import * as activityService from '../services/activity.service.js';

export async function list(req, res) {
  res.json(await activityService.list(req.user));
}
