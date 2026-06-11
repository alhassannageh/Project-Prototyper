import { Router, Response } from 'express';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma';
import { authenticate, AuthRequest } from '../middleware/authenticate';

export const userRouter = Router();
userRouter.use(authenticate);

async function getFriendshipStatus(me: string, other: string): Promise<string> {
  if (me === other) return 'SELF';
  const f = await prisma.friendship.findFirst({
    where: { OR: [{ requesterId: me, addresseeId: other }, { requesterId: other, addresseeId: me }] },
  });
  if (!f) return 'NONE';
  if (f.status === 'ACCEPTED') return 'ACCEPTED';
  if (f.requesterId === me) return 'PENDING_SENT';
  return 'PENDING_RECEIVED';
}

// GET /users/search
userRouter.get('/search', async (req: AuthRequest, res: Response, next) => {
  try {
    const { q = '', limit = '20' } = req.query as Record<string, string>;
    const me = req.user!.id;
    const users = await prisma.user.findMany({
      where: {
        AND: [
          { id: { not: me } },
          q.length >= 2 ? { OR: [{ displayName: { contains: q, mode: 'insensitive' } }, { username: { contains: q, mode: 'insensitive' } }] } : {},
        ],
      },
      take: Math.min(Number(limit), 50),
      select: { id: true, username: true, displayName: true, bio: true, avatarUrl: true },
    });

    const friendships = await prisma.friendship.findMany({
      where: { OR: [{ requesterId: me }, { addresseeId: me }], status: { not: 'DECLINED' } },
    });
    const statusMap = new Map<string, string>();
    friendships.forEach(f => {
      const other = f.requesterId === me ? f.addresseeId : f.requesterId;
      if (f.status === 'ACCEPTED') statusMap.set(other, 'ACCEPTED');
      else if (f.requesterId === me) statusMap.set(other, 'PENDING_SENT');
      else statusMap.set(other, 'PENDING_RECEIVED');
    });

    res.json({ data: { items: users.map(u => ({ ...u, friendshipStatus: statusMap.get(u.id) ?? 'NONE' })) } });
  } catch (err) { next(err); }
});

// GET /users/me
userRouter.get('/me', async (req: AuthRequest, res: Response, next) => {
  try {
    const profile = await prisma.user.findUnique({ where: { id: req.user!.id }, select: { id: true, username: true, displayName: true, bio: true, location: true, website: true, avatarUrl: true, coverUrl: true, email: true, createdAt: true } });
    res.json({ data: profile });
  } catch (err) { next(err); }
});

// GET /users/:username
userRouter.get('/:username', async (req: AuthRequest, res: Response, next) => {
  try {
    const me = req.user!.id;
    const user = await prisma.user.findUnique({
      where: { username: req.params.username },
      select: { id: true, username: true, displayName: true, bio: true, location: true, website: true, avatarUrl: true, coverUrl: true, createdAt: true, _count: { select: { posts: { where: { isDeleted: false } }, friendshipsAsRequester: { where: { status: 'ACCEPTED' } } } } },
    });
    if (!user) return res.status(404).json({ error: { code: 'USER_NOT_FOUND', detail: 'User not found' } });
    const friendshipStatus = await getFriendshipStatus(me, user.id);
    res.json({ data: { ...user, _count: { posts: user._count.posts, friends: user._count.friendshipsAsRequester }, friendshipStatus } });
  } catch (err) { next(err); }
});

// PATCH /users/:id
userRouter.patch('/:id', async (req: AuthRequest, res: Response, next) => {
  try {
    if (req.user!.id !== req.params.id) return res.status(403).json({ error: { code: 'FORBIDDEN', detail: 'Cannot edit another user' } });
    const data = z.object({ displayName: z.string().min(1).max(80).optional(), bio: z.string().max(300).optional(), location: z.string().max(100).optional(), website: z.string().optional(), avatarUrl: z.string().optional(), coverUrl: z.string().optional() }).parse(req.body);
    const updated = await prisma.user.update({ where: { id: req.params.id }, data });
    res.json({ data: updated });
  } catch (err) { next(err); }
});

// PATCH /users/:id/password
userRouter.patch('/:id/password', async (req: AuthRequest, res: Response, next) => {
  try {
    if (req.user!.id !== req.params.id) return res.status(403).json({ error: { code: 'FORBIDDEN', detail: 'Forbidden' } });
    const { currentPassword, newPassword } = z.object({ currentPassword: z.string(), newPassword: z.string().min(8) }).parse(req.body);
    const user = await prisma.user.findUniqueOrThrow({ where: { id: req.params.id } });
    if (!await bcrypt.compare(currentPassword, user.passwordHash)) return res.status(400).json({ error: { code: 'INVALID_PASSWORD', detail: 'Current password is incorrect' } });
    await prisma.user.update({ where: { id: req.params.id }, data: { passwordHash: await bcrypt.hash(newPassword, 12) } });
    res.json({ data: { message: 'Password updated' } });
  } catch (err) { next(err); }
});

// DELETE /users/:id
userRouter.delete('/:id', async (req: AuthRequest, res: Response, next) => {
  try {
    if (req.user!.id !== req.params.id) return res.status(403).json({ error: { code: 'FORBIDDEN', detail: 'Forbidden' } });
    await prisma.user.delete({ where: { id: req.params.id } });
    res.json({ data: { message: 'Account deleted' } });
  } catch (err) { next(err); }
});
