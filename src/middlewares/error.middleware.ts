import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const status = err.status || 500;
  const message = err.message || 'Terjadi kesalahan pada server';

  console.error(`[ERROR] ${status} - ${message}`);

  res.status(status).json({
    success: false,
    status,
    message,
  });
};
