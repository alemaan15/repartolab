export enum EDomainErrorCode {
  INVALID_DATA = 'INVALID_DATA',
  NOT_FOUND = 'NOT_FOUND',
  TRANSITION_NOT_ALLOWED = 'TRANSITION_NOT_ALLOWED'
}

export class DomainError extends Error {
  public readonly code: EDomainErrorCode;

  constructor(code: EDomainErrorCode, message: string) {
    super(message);
    this.code = code;
    this.name = this.constructor.name;
  }
}

export class InvalidOrderDataError extends DomainError {
  constructor(message: string) {
    super(EDomainErrorCode.INVALID_DATA, message);
  }
}

export class OrderNotFoundError extends DomainError {
  constructor(id: string) {
    super(EDomainErrorCode.NOT_FOUND, `No existe el pedido ${id}`);
  }
}

export class TransitionNotAllowedError extends DomainError {
  constructor(from: string, to: string) {
    super(EDomainErrorCode.TRANSITION_NOT_ALLOWED, `Un pedido no puede pasar de "${from}" a "${to}"`);
  }
}
