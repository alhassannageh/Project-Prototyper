import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { redis } from '../lib/redis';
import { authenticate, AuthRequest } from '../middleware/authenticate';
import { io } from '../socket';

export const postRouter = Router();
postRouter.use(authenticate);

const FEED_PAGE_SIZE = 20;
const FEED_CACHE_TTL = 300; // 5 minutes

const createPostSchema = z.object({
  content: z.string().min(1).max(5000).optional(),
  imageKey: z.string().max(500).optional(),
  audience: z.enum(['PUBLIC', 'FRIENDS', 'ONLY_ME']).default('FRIENDS'),
}).refine(d => d.content || d.imageKey, 'Post must have content or image');

const postSelect = {
  id: true, content: true, imageKey: true, audience: true, parentPostId: true, createdAt: true,
  author: { select: { id: true, displayName: true, username: true, profilePhoto: true } },
  _count: { select: { reactions: true, comments: true, shares: true } },
};

// GET /posts/feed
postRouter.get('/feed', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const cursor = req.query.cursor as string | undefined;
    const cacheKey = `feed:${user.id}:${cursor || 'first'}`;

    const cached = await redis.get(cacheKey);
    if (cached) return res.json({ data: JSON.parse(cached) });

    const friendIds = await prisma.friendship.findMany({
      where: { OR: [{ requesterId: user.id }, { addresseeId: user.id }], status: 'ACCEPTED' },
      select: { requesterId: true, addresseeId: true },
    }).then(fs => fs.map(f => f.requesterId === user.id ? f.addresseeId : f.requesterId));

    const posts = await prisma.post.findMany({
      where: { authorId: { in: [...friendIds, user.id] }, isDeleted: false, audience: { in: ['PUBLIC', 'FRIENDS'] } },
      orderBy: { createdAt: 'desc' },
      take: FEED_PAGE_SIZE + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      select: postSelect,
    });

    const hasMore = posts.length > FEED_PAGE_SIZE;
    const result = { posts: hasMore ? posts.slice(0, -1) : posts, nextCursor: hasMore ? posts[FEED_PAGE_SIZE - 1].id : null };
    await redis.setex(cacheKey, FEED_CACHE_TTL, JSON.stringify(result));
    res.json({ data: result });
  } catch (err) { next(err); }
});

// POST /posts
postRouter.post('/', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const data = createPostSchema.parse(req.body);

    const post = await prisma.post.create({ data: { ...data, authorId: user.id }, select: postSelect });

    // Invalidate friends' feed caches
    const friendIds = await prisma.friendship.findMany({
      where: { OR: [{ requesterId: user.id }, { addresseeId: user.id }], status: 'ACCEPTED' },
      select: { requesterId: true, addresseeId: true },
    }).then(fs => fs.map(f => f.requesterId === user.id ? f.addresseeId : f.requesterId));

    const cacheKeys = friendIds.map(id => `feed:${id}:first`);
    if (cacheKeys.length) await redis.del(...cacheKeys);

    // Notify online friends
    io.of('/notifications').to(friendIds.map(id => `user:${id}`)).emit('new_post', { post });

    res.status(201).json({ data: { post } });
  } catch (err) { next(err); }
});

// GET /posts/:postId
postRouter.get('/:postId', async (req, res, next) => {
  try {
    const post = await prisma.post.findUnique({ where: { id: req.params.postId, isDeleted: false }, select: postSelect });
    if (!post) return res.status(404).json({ error: { status: 404, title: 'Not Found' } });
    res.json({ data: { post } });
  } catch (err) { next(err); }
});

// PATCH /posts/:postId
postRouter.patch('/:postId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const post = await prisma.post.findUnique({ where: { id: req.params.postId } });
    if (!post || post.isDeleted) return res.status(404).json({ error: { status: 404, title: 'Not Found' } });
    if (post.authorId !== user.id) return res.status(403).json({ error: { status: 403, title: 'Forbidden' } });

    const { content, audience } = z.object({ content: z.string().max(5000).optional(), audience: z.enum(['PUBLIC', 'FRIENDS', 'ONLY_ME']).optional() }).parse(req.body);
    const updated = await prisma.post.update({ where: { id: req.params.postId }, data: { content, audience }, select: postSelect });
    res.json({ data: { post: updated } });
  } catch (err) { next(err); }
});

// DELETE /posts/:postId
postRouter.delete('/:postId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const post = await prisma.post.findUnique({ where: { id: req.params.postId } });
    if (!post) return res.status(404).json({ error: { status: 404, title: 'Not Found' } });
    if (post.authorId !== user.id) return res.status(403).json({ error: { status: 403, title: 'Forbidden' } });
    await prisma.post.update({ where: { id: req.params.postId }, data: { isDeleted: true } });
    res.status(204).send();
  } catch (err) { next(err); }
});

// POST /posts/:postId/share
postRouter.post('/:postId/share', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const parent = await prisma.post.findUnique({ where: { id: req.params.postId, isDeleted: false } });
    if (!parent) return res.status(404).json({ error: { status: 404, title: 'Not Found' } });

    const { content } = z.object({ content: z.string().max(5000).optional() }).parse(req.body);
    const post = await prisma.post.create({
      data: { content, authorId: user.id, parentPostId: req.params.postId, audience: 'FRIENDS' },
      select: postSelect,
    });
    res.status(201).json({ data: { post } });
  } catch (err) { next(err); }
});

// GET /posts/user/:userId
postRouter.get('/user/:userId', async (req, res, next) => {
  try {
    const cursor = req.query.cursor as string | undefined;
    const posts = await prisma.post.findMany({
      where: { authorId: req.params.userId, isDeleted: false },
      orderBy: { createdAt: 'desc' },
      take: FEED_PAGE_SIZE + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      select: postSelect,
    });
    const hasMore = posts.length > FEED_PAGE_SIZE;
    res.json({ data: { posts: hasMore ? posts.slice(0, -1) : posts, nextCursor: hasMore ? posts[FEED_PAGE_SIZE - 1].id : null } });
  } catch (err) { next(err); }
});
