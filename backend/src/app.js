import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import routes from './routes/index.js';
import { frontendOrigin, securityHeaders } from './middlewares/security.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

app.disable('x-powered-by');
app.use(cors({ origin: frontendOrigin, credentials: true }));
app.use(express.json({ limit: '32kb' }));
app.use(securityHeaders);

app.use('/api', routes);

// En producción el backend también sirve el frontend compilado
if (process.env.NODE_ENV === 'production') {
  const dist = fileURLToPath(new URL('../../frontend/dist/', import.meta.url));
  app.use(express.static(dist));
  app.get('/{*path}', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use(errorHandler);

export default app;
