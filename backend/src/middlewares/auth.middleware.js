import { verifyToken } from '../services/auth.service.js';
import { readCookies, cookieName } from '../utils/cookies.js';

// Protege rutas: lee la cookie de sesión y deja el id del usuario en req.user
export function requireAuth(req, res, next) {
  try {
    req.user = verifyToken(readCookies(req)[cookieName]);
    next();
  } catch {
    res.status(401).json({ message: 'Tu sesión venció. Volvé a iniciar sesión.' });
  }
}
