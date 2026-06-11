# Deployment Strategy — Nexus Social

## Environment Tiers

| Environment | Purpose | URL |
|-------------|---------|-----|
| **Local** | Development, feature work | `http://localhost:3000` |
| **Staging** | QA, integration testing | `https://staging.nexussocial.com` |
| **Production** | Live users | `https://nexussocial.com` |

---

## MVP Hosting Architecture (Railway + Vercel)

```
nexussocial.com          → Vercel (Next.js frontend)
api.nexussocial.com      → Railway (Node.js API)
cdn.nexussocial.com      → Cloudflare (image CDN over S3)
```

### Services on Railway

| Service | Config |
|---------|--------|
| **nexus-api** | Node.js, 512MB RAM, 1 vCPU (scale up as needed) |
| **nexus-db** | PostgreSQL 16, 1GB storage |
| **nexus-redis** | Redis 7, 256MB |

**Cost estimate (MVP):**
- Railway Hobby: ~$5/month per service → ~$15/month total
- Vercel Free tier: $0 for frontend
- Cloudflare Free tier: $0 for CDN
- S3 / R2: <$1/month for light media usage

---

## Local Development Setup

```yaml
# docker-compose.yml
version: '3.8'
services:
  api:
    build: ./backend
    ports:
      - "4000:4000"
    environment:
      DATABASE_URL: postgresql://postgres:password@db:5432/nexus
      REDIS_URL: redis://redis:6379
    depends_on: [db, redis]
    volumes:
      - ./backend:/app
      - /app/node_modules

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:4000/api/v1
      NEXT_PUBLIC_WS_URL: http://localhost:4000

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: nexus
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  pgdata:
```

---

## CI/CD Pipeline (GitHub Actions)

### On `push` to any branch:

```yaml
# .github/workflows/ci.yml
- Checkout code
- Install dependencies (npm ci)
- Run TypeScript type check
- Run ESLint
- Run unit tests (Jest)
- Run integration tests (against test DB)
```

### On `push` to `main`:

```yaml
# .github/workflows/deploy.yml
- All CI steps above
- Run Prisma migrate deploy (staging DB)
- Deploy frontend to Vercel (preview)
- Deploy backend to Railway (staging)
- Run E2E smoke tests against staging
- Notify Slack on success/failure
```

### On `tag` (e.g. `v1.0.0`):

```yaml
- All CI steps above
- Deploy to production (Vercel + Railway production envs)
- Run Prisma migrate deploy (production DB)
- Run production smoke tests
- Create GitHub Release
```

---

## Environment Variables

### Backend (Railway)
```env
NODE_ENV=production
PORT=4000
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
JWT_SECRET=<256-bit-random>
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=30d
FRONTEND_URL=https://nexussocial.com
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=nexus-social-media
AWS_REGION=us-east-1
CDN_BASE_URL=https://cdn.nexussocial.com
SMTP_HOST=...
SMTP_PORT=587
SMTP_USER=...
SMTP_PASS=...
FROM_EMAIL=hello@nexussocial.com
```

### Frontend (Vercel)
```env
NEXT_PUBLIC_API_URL=https://api.nexussocial.com/api/v1
NEXT_PUBLIC_WS_URL=https://api.nexussocial.com
```

---

## Zero-Downtime Deployment

1. Railway performs rolling deploys — new instance spins up, health-checked, then old one terminates
2. Prisma migrations run as a pre-deploy step (additive only — no breaking migrations)
3. Vercel deploys atomically — new build promoted after health check passes

---

## Health Checks

```typescript
// GET /health
{
  "status": "ok",
  "db": "connected",
  "redis": "connected",
  "uptime": 12345
}
```

Railway and load balancer ping `/health` every 30 seconds.

---

## Rollback Strategy

- **Frontend**: Vercel keeps 3 previous deployments — one-click rollback in dashboard
- **Backend**: Railway deployment history — redeploy previous commit in one click
- **Database**: Prisma migrations are additive for MVP — no destructive changes; if needed, create a new migration to undo
