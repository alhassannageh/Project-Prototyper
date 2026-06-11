import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'ioredis';
import { verifyAccessToken } from './lib/jwt';
import { prisma } from './lib/prisma';
import { logger } from './lib/logger';

export let io: Server;

export function initSocket(httpServer: HttpServer) {
  const pubClient = createClient({ url: process.env.REDIS_URL });
  const subClient = pubClient.duplicate();

  io = new Server(httpServer, {
    cors: { origin: process.env.FRONTEND_URL, credentials: true },
    transports: ['websocket', 'polling'],
  });

  io.adapter(createAdapter(pubClient, subClient));

  // Auth middleware for both namespaces
  const authMiddleware = (socket: Socket, next: (err?: Error) => void) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Authentication required'));
    try {
      const payload = verifyAccessToken(token);
      (socket as any).userId = payload.sub;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  };

  // ─── /chat namespace ─────────────────────────────────────────────
  const chat = io.of('/chat');
  chat.use(authMiddleware);

  chat.on('connection', (socket) => {
    const userId = (socket as any).userId as string;
    socket.join(`user:${userId}`);
    logger.info({ userId }, 'Chat socket connected');

    socket.on('join_conversation', ({ conversationId }: { conversationId: string }) => {
      socket.join(`conv:${conversationId}`);
    });

    socket.on('send_message', async ({ conversationId, content }: { conversationId: string; content: string }) => {
      if (!content?.trim()) return;
      try {
        const message = await prisma.message.create({
          data: { conversationId, senderId: userId, content: content.trim() },
          include: { sender: { select: { id: true, displayName: true, username: true, profilePhoto: true } } },
        });
        await prisma.conversation.update({ where: { id: conversationId }, data: { lastMessageAt: new Date() } });

        chat.to(`conv:${conversationId}`).emit('message_received', { message });

        // Notify recipient
        const participants = await prisma.conversationParticipant.findMany({
          where: { conversationId, userId: { not: userId } },
        });
        for (const p of participants) {
          const notif = await prisma.notification.create({
            data: { userId: p.userId, actorId: userId, type: 'NEW_MESSAGE', entityId: conversationId, entityType: 'Conversation' },
          });
          io.of('/notifications').to(`user:${p.userId}`).emit('notification', { notification: notif });
        }
      } catch (err) {
        logger.error(err, 'send_message error');
      }
    });

    socket.on('typing', ({ conversationId }: { conversationId: string }) => {
      socket.to(`conv:${conversationId}`).emit('user_typing', { userId, conversationId });
    });

    socket.on('stop_typing', ({ conversationId }: { conversationId: string }) => {
      socket.to(`conv:${conversationId}`).emit('user_stopped_typing', { userId, conversationId });
    });

    socket.on('read_messages', async ({ conversationId }: { conversationId: string }) => {
      await prisma.conversationParticipant.updateMany({
        where: { conversationId, userId },
        data: { lastReadAt: new Date() },
      });
      socket.to(`conv:${conversationId}`).emit('messages_read', { conversationId, userId });
    });

    socket.on('disconnect', () => {
      logger.info({ userId }, 'Chat socket disconnected');
    });
  });

  // ─── /notifications namespace ─────────────────────────────────────
  const notifications = io.of('/notifications');
  notifications.use(authMiddleware);

  notifications.on('connection', (socket) => {
    const userId = (socket as any).userId as string;
    socket.join(`user:${userId}`);
    logger.info({ userId }, 'Notification socket connected');

    socket.on('disconnect', () => {
      logger.info({ userId }, 'Notification socket disconnected');
    });
  });

  logger.info('Socket.io initialized');
}
