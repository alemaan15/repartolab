import { NextFunction, Request, Response } from 'express';
import { validationResult } from 'express-validator';

// Corta la petición con un 400 si alguna validación de express-validator ha fallado
export const validatorChecker = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ error: 'Petición no válida', details: errors.array() });
    return;
  }
  next();
};
