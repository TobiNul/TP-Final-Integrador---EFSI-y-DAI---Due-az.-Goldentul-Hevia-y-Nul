import * as authService from '../services/auth.service.js';
import { cookieName, cookieOptions } from '../utils/cookies.js';

// Firma el token, lo guarda en una cookie httpOnly y devuelve el usuario
function sendSession(res, user) {
  res.cookie(cookieName, authService.createToken(user.idUsuario), cookieOptions()).json(user);
}

export async function register(req, res) {
  const user = await authService.register(req.body);
  res.status(201);
  sendSession(res, user);
}

export async function login(req, res) {
  sendSession(res, await authService.login(req.body));
}

export function logout(_req, res) {
  res.clearCookie(cookieName, { ...cookieOptions(), maxAge: undefined }).sendStatus(204);
}

export async function getMe(req, res) {
  res.json(await authService.getMe(req.user));
}

export async function updateMe(req, res) {
  res.json(await authService.updateMe(req.user, req.body));
}
