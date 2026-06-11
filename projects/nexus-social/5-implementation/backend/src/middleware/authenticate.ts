import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../lib/jwt';

export interface AuthRequest extends Request {
  user: { id: string; username: string };
}

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: { status: 401, title: 'Unauthorized', detail: 'Missing access token' } });
  }
  try {
    const payload = verifyAccessToken(header.slice(7));
    (req as AuthRequest).user = { id: payload.sub, username: payload.username };
    next();
  } catch {
    res.status(401).json({ error: { status: 401, title: 'Unauthorized', detail: 'Invalid or expired token' } });
  }
}
