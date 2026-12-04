export function notFoundHandler(_req, res) {
  res.status(404).json({ message: 'Ruta no encontrada.' });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, _req, res, _next) {
  if (error.code === '23505')
    return res.status(409).json({ message: 'El usuario o correo ya está registrado.' });
  const status = error.status || (error.type === 'entity.parse.failed' ? 400 : 500);
  if (status >= 500) console.error(error.message);
  res.status(status).json({
    message:
      status < 500 || error.status
        ? error.message
        : 'No pudimos completar la operación. Revisá la conexión del servidor con PostgreSQL.',
  });
}
