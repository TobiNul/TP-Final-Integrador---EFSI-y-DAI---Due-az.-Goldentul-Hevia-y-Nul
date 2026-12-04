import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { fail } from '../utils/http-error.js';
import { text, webUrl } from '../utils/validation.js';
import * as usuarioRepository from '../repositories/usuario.repository.js';

// Hash falso para que el login tarde lo mismo aunque el correo no exista
const dummyHash = '$2b$12$C6UzMDM.H6dfI/f/IKcEe.5z3u0Q7E5S6dVpuBtbRsUapNZZHv1uK';

export function createToken(idUsuario) {
  return jwt.sign({}, process.env.JWT_SECRET, {
    subject: String(idUsuario),
    expiresIn: '7d',
    algorithm: 'HS256',
  });
}

// Devuelve el id del usuario del token, o lanza un error si es inválido
export function verifyToken(token) {
  const idUsuario = Number(
    jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] }).sub,
  );
  if (!Number.isSafeInteger(idUsuario)) throw new Error('Token inválido');
  return idUsuario;
}

export async function register(body) {
  const username = text(body.username, 40, true);
  const email = text(body.email, 255, true).toLowerCase();
  const password = text(body.password, 72, true);
  if (!/^[\w.-]{3,40}$/.test(username))
    fail(400, 'El usuario debe tener entre 3 y 40 letras, números, puntos o guiones.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(400, 'Ingresá un correo válido.');
  if (password.length < 8 || Buffer.byteLength(password) > 72)
    fail(400, 'La contraseña debe tener al menos 8 caracteres y como máximo 72 bytes.');
  if (password !== body.confirmation) fail(400, 'Las contraseñas no coinciden.');
  const hash = await bcrypt.hash(password, 12);
  return usuarioRepository.create(username, email, hash);
}

export async function login(body) {
  const email = text(body.email, 255, true).toLowerCase();
  const password = text(body.password, 72, true);
  const user = await usuarioRepository.findByEmailWithPassword(email);
  const valid = await bcrypt.compare(password, user?.passwordHash || dummyHash);
  if (!user || !valid) fail(401, 'Correo o contraseña incorrectos.');
  return usuarioRepository.findById(user.idUsuario);
}

export async function getMe(idUsuario) {
  const user = await usuarioRepository.findById(idUsuario);
  if (!user) fail(401, 'La cuenta ya no está disponible.');
  return user;
}

export async function updateMe(idUsuario, body) {
  const nombreCompleto = text(body.nombreCompleto, 120);
  const biografia = text(body.biografia, 1000);
  const fotoPerfil = webUrl(text(body.fotoPerfil, 2000));
  if (!Array.isArray(body.preferencias) || body.preferencias.length > 10)
    fail(400, 'Revisá tus preferencias.');
  const preferencias = body.preferencias.map((p) => text(p, 60, true));
  return usuarioRepository.updateProfile(idUsuario, {
    nombreCompleto,
    biografia,
    fotoPerfil,
    preferencias,
  });
}
