import { NextFunction, Request, Response } from 'express';
import { DomainError, EDomainErrorCode } from '../../1-domain/errors/domain-error';

const HTTP_STATUS_BY_CODE: Record<EDomainErrorCode, number> = {
  [EDomainErrorCode.INVALID_DATA]: 400,
  [EDomainErrorCode.NOT_FOUND]: 404,
  [EDomainErrorCode.TRANSITION_NOT_ALLOWED]: 409
};

// El dominio lanza errores con significado de negocio; aquí se traducen a HTTP
export const errorMiddleware = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof DomainError) {
    res.status(HTTP_STATUS_BY_CODE[err.code]).json({ error: err.code, message: err.message });
    return;
  }
  console.error(err);
  res.status(500).json({ error: 'INTERNAL_ERROR', message: 'Algo ha fallado en el servidor' });
};
