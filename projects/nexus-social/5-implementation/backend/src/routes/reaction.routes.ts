import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { authenticate, AuthRequest } from '../middleware/authenticate';
import { io } from '../socket';

export const reactionRouter = Router();
reactionRouter.use(authenticate);

// POST /reactions/posts/:postId — like
reactionRouter.post('/posts/:postId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const { postId } = req.params;

    const existing = await prisma.reaction.findUnique({ where: { userId_postId: { userId: user.id, postId } } });
    if (existing) return res.status(409).json({ error: { status: 409, detail: 'Already liked' } });

    await prisma.reaction.create({ data: { userId: user.id, postId, type: 'LIKE' } });
    const count = await prisma.reaction.count({ where: { postId } });

    const post = await prisma.post.findUnique({ where: { id: postId }, select: { authorId: true } });
    if (post && post.authorId !== user.id) {
      const notif = await prisma.notification.create({
        data: { userId: post.authorId, actorId: user.id, type: 'POST_REACTION', entityId: postId, entityType: 'Post' },
      });
      io.of('/notifications').to(`user:${post.authorId}`).emit('post_reaction', { notification: notif });
    }

    res.json({ data: { liked: true, count } });
  } catch (err) { next(err); }
});

// DELETE /reactions/posts/:postId — unlike
reactionRouter.delete('/posts/:postId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const { postId } = req.params;
    await prisma.reaction.deleteMany({ where: { userId: user.id, postId } });
    const count = await prisma.reaction.count({ where: { postId } });
    res.json({ data: { liked: false, count } });
  } catch (err) { next(err); }
});

// GET /reactions/posts/:postId — who liked
reactionRouter.get('/posts/:postId', async (req, res, next) => {
  try {
    const reactions = await prisma.reaction.findMany({
      where: { postId: req.params.postId },
      include: { user: { select: { id: true, username: true, displayName: true, profilePhoto: true } } },
      take: 50,
    });
    res.json({ data: { reactions } });
  } catch (err) { next(err); }
});
