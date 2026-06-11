import { Router } from 'express';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../lib/jwt';
import { authenticate, AuthRequest } from '../middleware/authenticate';

export const authRouter = Router();

const registerSchema = z.object({
  firstName: z.string().min(1).max(50),
  lastName: z.string().min(1).max(50),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  dateOfBirth: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

function sanitizeUser(user: any) {
  const { passwordHash, ...safe } = user;
  return safe;
}

// POST /auth/register
authRouter.post('/register', async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);
    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) return res.status(409).json({ error: { status: 409, title: 'Conflict', detail: 'Email already registered' } });

    const username = `${data.firstName.toLowerCase()}${data.lastName.toLowerCase()}${Math.floor(Math.random() * 999)}`;
    const passwordHash = await bcrypt.hash(data.password, 12);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        username,
        displayName: `${data.firstName} ${data.lastName}`,
        passwordHash,
        dateOfBirth: new Date(data.dateOfBirth),
      },
    });

    const accessToken = signAccessToken(user.id, user.username);
    const refreshToken = signRefreshToken(user.id);
    await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) } });

    res.cookie('refresh_token', refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 30 * 24 * 60 * 60 * 1000 });
    res.status(201).json({ data: { user: sanitizeUser(user), accessToken } });
  } catch (err) { next(err); }
});

// POST /auth/login
authRouter.post('/login', async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: data.email } });
    if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
      return res.status(401).json({ error: { status: 401, title: 'Unauthorized', detail: 'Invalid email or password' } });
    }

    const accessToken = signAccessToken(user.id, user.username);
    const refreshToken = signRefreshToken(user.id);
    await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) } });

    res.cookie('refresh_token', refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 30 * 24 * 60 * 60 * 1000 });
    res.json({ data: { user: sanitizeUser(user), accessToken } });
  } catch (err) { next(err); }
});

// POST /auth/refresh
authRouter.post('/refresh', async (req, res, next) => {
  try {
    const token = req.cookies?.refresh_token;
    if (!token) return res.status(401).json({ error: { status: 401, title: 'Unauthorized', detail: 'No refresh token' } });

    const payload = verifyRefreshToken(token);
    const stored = await prisma.refreshToken.findUnique({ where: { token } });
    if (!stored || stored.userId !== payload.sub || stored.expiresAt < new Date()) {
      return res.status(401).json({ error: { status: 401, title: 'Unauthorized', detail: 'Invalid refresh token' } });
    }

    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) return res.status(401).json({ error: { status: 401, title: 'Unauthorized' } });

    // Rotate refresh token
    await prisma.refreshToken.delete({ where: { token } });
    const newRefresh = signRefreshToken(user.id);
    await prisma.refreshToken.create({ data: { token: newRefresh, userId: user.id, expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) } });

    const accessToken = signAccessToken(user.id, user.username);
    res.cookie('refresh_token', newRefresh, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 30 * 24 * 60 * 60 * 1000 });
    res.json({ data: { accessToken } });
  } catch (err) { next(err); }
});

// POST /auth/logout
authRouter.post('/logout', authenticate, async (req, res, next) => {
  try {
    const token = req.cookies?.refresh_token;
    if (token) await prisma.refreshToken.deleteMany({ where: { token } });
    res.clearCookie('refresh_token');
    res.status(204).send();
  } catch (err) { next(err); }
});
