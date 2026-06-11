import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { pinoHttp } from 'pino-http';
import { logger } from './lib/logger';
import { errorHandler } from './middleware/errorHandler';
import { authRouter } from './routes/auth.routes';
import { userRouter } from './routes/user.routes';
import { postRouter } from './routes/post.routes';
import { reactionRouter } from './routes/reaction.routes';
import { commentRouter } from './routes/comment.routes';
import { friendRouter } from './routes/friend.routes';
import { messageRouter } from './routes/message.routes';
import { notificationRouter } from './routes/notification.routes';
import { uploadRouter } from './routes/upload.routes';

export const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(pinoHttp({ logger }));

app.get('/health', async (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const v1 = express.Router();
v1.use('/auth', authRouter);
v1.use('/users', userRouter);
v1.use('/posts', postRouter);
v1.use('/reactions', reactionRouter);
v1.use('/comments', commentRouter);
v1.use('/friends', friendRouter);
v1.use('/messages', messageRouter);
v1.use('/notifications', notificationRouter);
v1.use('/uploads', uploadRouter);

app.use('/api/v1', v1);
app.use(errorHandler);
