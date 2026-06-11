import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { authenticate, AuthRequest } from '../middleware/authenticate';

export const notificationRouter = Router();
notificationRouter.use(authenticate);

// GET /notifications
notificationRouter.get('/', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const cursor = req.query.cursor as string | undefined;
    const notifications = await prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 21,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    });
    const hasMore = notifications.length > 20;
    res.json({ data: { notifications: hasMore ? notifications.slice(0, -1) : notifications, nextCursor: hasMore ? notifications[19].id : null } });
  } catch (err) { next(err); }
});

// GET /notifications/unread-count
notificationRouter.get('/unread-count', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const count = await prisma.notification.count({ where: { userId: user.id, isRead: false } });
    res.json({ data: { count } });
  } catch (err) { next(err); }
});

// PATCH /notifications/read-all
notificationRouter.patch('/read-all', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    await prisma.notification.updateMany({ where: { userId: user.id, isRead: false }, data: { isRead: true } });
    res.status(204).send();
  } catch (err) { next(err); }
});

// PATCH /notifications/:id/read
notificationRouter.patch('/:id/read', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    await prisma.notification.updateMany({ where: { id: req.params.id, userId: user.id }, data: { isRead: true } });
    res.status(204).send();
  } catch (err) { next(err); }
});
