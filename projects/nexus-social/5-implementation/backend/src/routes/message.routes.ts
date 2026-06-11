import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authenticate, AuthRequest } from '../middleware/authenticate';

export const messageRouter = Router();
messageRouter.use(authenticate);

const userMini = { id: true, username: true, displayName: true, profilePhoto: true };

// GET /messages/conversations
messageRouter.get('/conversations', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const participations = await prisma.conversationParticipant.findMany({
      where: { userId: user.id },
      include: {
        conversation: {
          include: {
            participants: { include: { user: { select: userMini } } },
            messages: { orderBy: { createdAt: 'desc' }, take: 1, select: { id: true, content: true, senderId: true, createdAt: true } },
          },
        },
      },
      orderBy: { conversation: { lastMessageAt: 'desc' } },
    });
    const conversations = participations.map(p => ({
      ...p.conversation,
      lastReadAt: p.lastReadAt,
      otherParticipant: p.conversation.participants.find(pp => pp.userId !== user.id)?.user,
    }));
    res.json({ data: { conversations } });
  } catch (err) { next(err); }
});

// POST /messages/conversations — start or get conversation
messageRouter.post('/conversations', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const { userId } = z.object({ userId: z.string() }).parse(req.body);

    // Check if conversation already exists
    const existing = await prisma.conversationParticipant.findFirst({
      where: { userId: user.id, conversation: { participants: { some: { userId } } } },
      include: { conversation: { include: { participants: { include: { user: { select: userMini } } } } } },
    });
    if (existing) return res.json({ data: { conversation: existing.conversation } });

    const conversation = await prisma.conversation.create({
      data: { participants: { create: [{ userId: user.id }, { userId }] } },
      include: { participants: { include: { user: { select: userMini } } } },
    });
    res.status(201).json({ data: { conversation } });
  } catch (err) { next(err); }
});

// GET /messages/conversations/:convId
messageRouter.get('/conversations/:convId', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const participant = await prisma.conversationParticipant.findUnique({
      where: { conversationId_userId: { conversationId: req.params.convId, userId: user.id } },
    });
    if (!participant) return res.status(403).json({ error: { status: 403, title: 'Forbidden' } });

    const cursor = req.query.cursor as string | undefined;
    const messages = await prisma.message.findMany({
      where: { conversationId: req.params.convId, isDeleted: false },
      orderBy: { createdAt: 'desc' },
      take: 51,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      include: { sender: { select: userMini } },
    });
    const hasMore = messages.length > 50;
    res.json({ data: { messages: hasMore ? messages.slice(0, -1) : messages, nextCursor: hasMore ? messages[49].id : null } });
  } catch (err) { next(err); }
});
