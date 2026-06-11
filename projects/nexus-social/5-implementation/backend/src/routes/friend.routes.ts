import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { authenticate, AuthRequest } from '../middleware/authenticate';
import { io } from '../socket';

export const friendRouter = Router();
friendRouter.use(authenticate);

const userMiniSelect = { id: true, username: true, displayName: true, profilePhoto: true };

// GET /friends — my friends list
friendRouter.get('/', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const friendships = await prisma.friendship.findMany({
      where: { OR: [{ requesterId: user.id }, { addresseeId: user.id }], status: 'ACCEPTED' },
      include: { requester: { select: userMiniSelect }, addressee: { select: userMiniSelect } },
    });
    const friends = friendships.map(f => f.requesterId === user.id ? f.addressee : f.requester);
    res.json({ data: { friends } });
  } catch (err) { next(err); }
});

// GET /friends/requests/incoming
friendRouter.get('/requests/incoming', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const requests = await prisma.friendship.findMany({
      where: { addresseeId: user.id, status: 'PENDING' },
      include: { requester: { select: userMiniSelect } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ data: { requests } });
  } catch (err) { next(err); }
});

// GET /friends/requests/sent
friendRouter.get('/requests/sent', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const requests = await prisma.friendship.findMany({
      where: { requesterId: user.id, status: 'PENDING' },
      include: { addressee: { select: userMiniSelect } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ data: { requests } });
  } catch (err) { next(err); }
});

// POST /friends/:userId — send friend request
friendRouter.post('/:userId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const targetId = req.params.userId;
    if (targetId === user.id) return res.status(400).json({ error: { status: 400, detail: 'Cannot add yourself' } });

    const existing = await prisma.friendship.findFirst({
      where: { OR: [{ requesterId: user.id, addresseeId: targetId }, { requesterId: targetId, addresseeId: user.id }] },
    });
    if (existing) return res.status(409).json({ error: { status: 409, detail: 'Request already exists' } });

    const friendship = await prisma.friendship.create({ data: { requesterId: user.id, addresseeId: targetId } });

    // Notify target
    const notif = await prisma.notification.create({
      data: { userId: targetId, actorId: user.id, type: 'FRIEND_REQUEST', entityId: friendship.id, entityType: 'Friendship' },
    });
    io.of('/notifications').to(`user:${targetId}`).emit('friend_request', { notification: notif });

    res.status(201).json({ data: { friendship } });
  } catch (err) { next(err); }
});

// PATCH /friends/:userId/accept
friendRouter.patch('/:userId/accept', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const friendship = await prisma.friendship.findFirst({
      where: { requesterId: req.params.userId, addresseeId: user.id, status: 'PENDING' },
    });
    if (!friendship) return res.status(404).json({ error: { status: 404, title: 'Not Found' } });

    const updated = await prisma.friendship.update({ where: { id: friendship.id }, data: { status: 'ACCEPTED' } });

    const notif = await prisma.notification.create({
      data: { userId: req.params.userId, actorId: user.id, type: 'FRIEND_ACCEPTED', entityId: friendship.id, entityType: 'Friendship' },
    });
    io.of('/notifications').to(`user:${req.params.userId}`).emit('friend_accepted', { notification: notif });

    res.json({ data: { friendship: updated } });
  } catch (err) { next(err); }
});

// PATCH /friends/:userId/decline
friendRouter.patch('/:userId/decline', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const friendship = await prisma.friendship.findFirst({
      where: { requesterId: req.params.userId, addresseeId: user.id, status: 'PENDING' },
    });
    if (!friendship) return res.status(404).json({ error: { status: 404, title: 'Not Found' } });
    await prisma.friendship.update({ where: { id: friendship.id }, data: { status: 'DECLINED' } });
    res.status(204).send();
  } catch (err) { next(err); }
});

// DELETE /friends/:userId — remove friend
friendRouter.delete('/:userId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    await prisma.friendship.deleteMany({
      where: {
        OR: [{ requesterId: user.id, addresseeId: req.params.userId }, { requesterId: req.params.userId, addresseeId: user.id }],
        status: 'ACCEPTED',
      },
    });
    res.status(204).send();
  } catch (err) { next(err); }
});
