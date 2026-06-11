import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authenticate, AuthRequest } from '../middleware/authenticate';
import { io } from '../socket';

export const commentRouter = Router();
commentRouter.use(authenticate);

const commentSelect = {
  id: true, content: true, parentId: true, createdAt: true, updatedAt: true,
  author: { select: { id: true, username: true, displayName: true, profilePhoto: true } },
  _count: { select: { replies: true, reactions: true } },
};

// GET /comments/posts/:postId
commentRouter.get('/posts/:postId', async (req, res, next) => {
  try {
    const comments = await prisma.comment.findMany({
      where: { postId: req.params.postId, parentId: null, isDeleted: false },
      orderBy: { createdAt: 'asc' },
      include: { ...commentSelect, replies: { where: { isDeleted: false }, select: commentSelect, take: 5, orderBy: { createdAt: 'asc' } } },
    });
    res.json({ data: { comments } });
  } catch (err) { next(err); }
});

// POST /comments/posts/:postId
commentRouter.post('/posts/:postId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const { content, parentId } = z.object({ content: z.string().min(1).max(2000), parentId: z.string().optional() }).parse(req.body);

    const comment = await prisma.comment.create({
      data: { postId: req.params.postId, authorId: user.id, content, parentId },
      select: commentSelect,
    });

    const post = await prisma.post.findUnique({ where: { id: req.params.postId }, select: { authorId: true } });
    if (post && post.authorId !== user.id) {
      const notif = await prisma.notification.create({
        data: { userId: post.authorId, actorId: user.id, type: 'POST_COMMENT', entityId: req.params.postId, entityType: 'Post' },
      });
      io.of('/notifications').to(`user:${post.authorId}`).emit('new_comment', { notification: notif });
    }

    res.status(201).json({ data: { comment } });
  } catch (err) { next(err); }
});

// PATCH /comments/:commentId
commentRouter.patch('/:commentId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const { content } = z.object({ content: z.string().min(1).max(2000) }).parse(req.body);
    const c = await prisma.comment.findUnique({ where: { id: req.params.commentId } });
    if (!c || c.isDeleted) return res.status(404).json({ error: { status: 404, title: 'Not Found' } });
    if (c.authorId !== user.id) return res.status(403).json({ error: { status: 403, title: 'Forbidden' } });
    const updated = await prisma.comment.update({ where: { id: req.params.commentId }, data: { content }, select: commentSelect });
    res.json({ data: { comment: updated } });
  } catch (err) { next(err); }
});

// DELETE /comments/:commentId
commentRouter.delete('/:commentId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const c = await prisma.comment.findUnique({ where: { id: req.params.commentId } });
    if (!c) return res.status(404).json({ error: { status: 404, title: 'Not Found' } });
    if (c.authorId !== user.id) return res.status(403).json({ error: { status: 403, title: 'Forbidden' } });
    await prisma.comment.update({ where: { id: req.params.commentId }, data: { isDeleted: true } });
    res.status(204).send();
  } catch (err) { next(err); }
});
