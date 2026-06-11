# Security Model — Nexus Social

## Authentication

### JWT Strategy (Access + Refresh Token Pair)

```
┌─────────┐                       ┌─────────┐
│ Client  │  POST /auth/login     │   API   │
│         │──────────────────────►│         │
│         │  { email, password }  │         │
│         │◄──────────────────────│         │
│         │  accessToken (15min)  │         │
│         │  + Set-Cookie: refresh│         │
│         │    (httpOnly, 30days) │         │
└─────────┘                       └─────────┘

Access Token: JWT, 15min TTL, stored in memory (not localStorage)
Refresh Token: Opaque token, 30-day TTL, httpOnly cookie (XSS-safe), stored in DB
```

**Access token claims:**
```json
{ "sub": "userId", "username": "sarahmitchell", "iat": 1720000000, "exp": 1720000900 }
```

**Token rotation:** Every refresh issues a new refresh token and invalidates the old one (stored in `RefreshToken` table).

**Logout:** Deletes refresh token from DB + clears cookie.

---

## Password Security

- **Hashing**: bcrypt with cost factor 12
- **Minimum length**: 8 characters
- **Reset flow**: Time-limited token (1h TTL) sent via email, single-use
- **No plaintext**: Passwords never logged or stored in plaintext

---

## Authorization

### Rules

| Resource | Owner Can | Friend Can | Public Can |
|----------|-----------|-----------|------------|
| Post (Friends) | CRUD | Read, React, Comment | ❌ |
| Post (Public) | CRUD | Read, React, Comment | Read |
| Profile (Friends) | Edit | View full profile | View username only |
| Messages | Send/read own | — | ❌ |
| Notifications | Read own | — | ❌ |

### Middleware

```typescript
// Every protected route:
router.get('/posts/feed', authenticate, async (req, res) => {
  // req.user.id is verified user from JWT
})

// Resource ownership check:
async function requireOwner(req, res, next) {
  const post = await prisma.post.findUnique({ where: { id: req.params.id } })
  if (post.authorId !== req.user.id) return res.status(403).json(...)
  next()
}
```

---

## Input Validation

All API inputs validated with **Zod** schemas at the route level:

```typescript
const createPostSchema = z.object({
  content: z.string().min(1).max(5000).optional(),
  imageKey: z.string().max(500).optional(),
  audience: z.enum(['PUBLIC', 'FRIENDS', 'ONLY_ME']).default('FRIENDS'),
}).refine(d => d.content || d.imageKey, 'Post must have content or image')
```

**Sanitisation:** HTML stripped from all user-generated text content (no raw HTML rendered in posts/comments) — React's JSX escapes by default.

---

## Rate Limiting

| Endpoint Group | Limit | Window |
|---------------|-------|--------|
| `POST /auth/login` | 10 requests | 15 minutes |
| `POST /auth/register` | 5 requests | 1 hour |
| `POST /posts` | 30 posts | 1 hour |
| `POST /reactions/*` | 100 | 1 minute |
| `GET /feed` | 60 | 1 minute |
| All other routes | 120 | 1 minute |

Implementation: **express-rate-limit** + **rate-limit-redis** (shared across instances).

---

## HTTP Security Headers

Applied via **Helmet.js**:

```
Content-Security-Policy: default-src 'self'; img-src 'self' https://cdn.nexussocial.com data:; script-src 'self'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

---

## CORS

```typescript
cors({
  origin: process.env.FRONTEND_URL, // e.g. https://nexussocial.com
  credentials: true,                 // allow cookies
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
})
```

---

## File Upload Security

- **Presigned URLs only**: No file passes through the API server
- **MIME type restriction**: Only `image/jpeg`, `image/png`, `image/webp` allowed
- **Max file size**: 5MB enforced on presign + S3 bucket policy
- **S3 key namespacing**: `avatars/{userId}/{uuid}`, `posts/{userId}/{uuid}` — users can't overwrite each other
- **CDN delivery**: Images served from CDN, not directly from S3 (S3 bucket private)

---

## WebSocket Security

- JWT verified on Socket.io handshake (`auth: { token }`)
- Connections rejected if token invalid or expired
- Users can only join rooms they belong to (conversation participant check)
- Rate limiting on message events (50 messages/minute per user)

---

## Data Privacy

- **Profile visibility** enforced on every query — FRIENDS_ONLY profiles excluded from search results and inaccessible via API for non-friends
- **Block enforcement**: Blocked users cannot view profile, posts, or send messages — enforced in middleware
- **Soft deletes**: Posts/comments marked `isDeleted=true`, content removed from responses but retained for moderation audit
- **No tracking pixels, no external analytics scripts** in MVP

---

## Secrets Management

| Secret | Storage |
|--------|---------|
| JWT_SECRET | Environment variable (Railway secrets) |
| DATABASE_URL | Environment variable |
| REDIS_URL | Environment variable |
| AWS_ACCESS_KEY / SECRET | Environment variable (limited S3 policy) |
| Email SMTP credentials | Environment variable |

`.env` never committed — `.env.example` in repo with placeholder values.
