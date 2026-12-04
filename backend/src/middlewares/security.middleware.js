export const frontendOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';

// Cabeceras de seguridad y bloqueo de escrituras desde otros orígenes
export function securityHeaders(req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (req.path.startsWith('/api')) res.setHeader('Cache-Control', 'no-store');
  if (
    !['GET', 'HEAD', 'OPTIONS'].includes(req.method) &&
    req.headers.origin &&
    req.headers.origin !== frontendOrigin
  )
    return res.status(403).json({ message: 'Origen no autorizado.' });
  next();
}

const attempts = new Map();

// Limita login/registro a 30 intentos cada 10 minutos por IP
export function authRateLimit(req, res, next) {
  if (req.method !== 'POST' || !['/login', '/register'].includes(req.path)) return next();
  const key = req.ip;
  const now = Date.now();
  if (attempts.size > 10000) for (const [k, v] of attempts) if (v.until < now) attempts.delete(k);
  const attempt = attempts.get(key);
  if (!attempt || attempt.until < now) attempts.set(key, { count: 1, until: now + 600000 });
  else if (++attempt.count > 30)
    return res
      .status(429)
      .json({ message: 'Demasiados intentos. Volvé a intentar en 10 minutos.' });
  next();
}
