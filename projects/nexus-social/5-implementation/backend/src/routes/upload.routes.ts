import { Router } from 'express';
import { z } from 'zod';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuidv4 } from 'uuid';
import { authenticate, AuthRequest } from '../middleware/authenticate';

export const uploadRouter = Router();
uploadRouter.use(authenticate);

const s3 = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });
const BUCKET = process.env.AWS_S3_BUCKET!;
const CDN = process.env.CDN_BASE_URL!;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const presignSchema = z.object({
  fileType: z.string().refine(t => ALLOWED_TYPES.includes(t), 'Unsupported file type'),
  folder: z.enum(['avatars', 'covers', 'posts']),
});

// POST /uploads/presign
uploadRouter.post('/presign', async (req, res, next) => {
  try {
    const { user } = req as AuthRequest;
    const { fileType, folder } = presignSchema.parse(req.body);
    const ext = fileType.split('/')[1];
    const key = `${folder}/${user.id}/${uuidv4()}.${ext}`;

    const command = new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      ContentType: fileType,
      ContentLength: 5 * 1024 * 1024, // 5MB max
    });

    const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 300 });
    const publicUrl = `${CDN}/${key}`;

    res.json({ data: { uploadUrl, key, publicUrl } });
  } catch (err) { next(err); }
});
