export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Corta la ejecución con un error HTTP que después maneja error.middleware.js
export function fail(status, message) {
  throw new HttpError(status, message);
}
