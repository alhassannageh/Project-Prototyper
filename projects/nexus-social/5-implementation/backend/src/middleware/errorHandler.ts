import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { logger } from '../lib/logger';

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(422).json({
      error: { status: 422, title: 'Validation Error', detail: err.errors.map(e => e.message).join(', ') },
    });
  }
  logger.error(err);
  res.status(err.status || 500).json({
    error: { status: err.status || 500, title: err.title || 'Internal Server Error', detail: err.message },
  });
}
