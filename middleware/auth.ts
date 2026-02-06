import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { Role } from '../types';

export interface AuthRequest extends Request {
  user?: { id: number; role: Role };
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: { code: 'UNAUTHENTICATED', message: 'Token required', details: [] } });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number; role: Role };
    req.user = { id: decoded.userId, role: decoded.role };
    next();
  } catch {
    res.status(401).json({ error: { code: 'INVALID_TOKEN', message: 'Invalid token', details: [] } });
  }
};

export const requireRole = (...roles: Role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Insufficient permissions', details: [] } });
    }
    next();
  };
};

export const requireOwnerOrAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  // This will be used in routes where ownership check is needed
  next();
};