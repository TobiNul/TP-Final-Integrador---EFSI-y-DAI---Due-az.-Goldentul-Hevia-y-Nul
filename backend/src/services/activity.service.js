import * as activityRepository from '../repositories/activity.repository.js';

export function list(idUsuario) {
  return activityRepository.findRecent(idUsuario, 100);
}
