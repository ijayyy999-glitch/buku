import { Request, Response, NextFunction } from 'express';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];

  if (authHeader !== 'rahasia') {
    const error = new Error('Unauthorized: Akses ditolak! Anda tidak memiliki izin.');
    (error as any).status = 401; 
    return next(error);
  }

  next();
};
