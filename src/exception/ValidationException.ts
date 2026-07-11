export class ValidationException extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = 'ValidationException';
  }
}

