# Nexus Social — Phase 5 Implementation

Full MVP source code for all 12 features (F1–F12). See [Phase 3 Architecture](../3-architecture/) for design decisions and [Phase 4 Feature Mapping](../4-feature-mapping/) for scene-to-code traceability.

## Project Structure

```
5-implementation/
├── backend/                 # Node.js 20 + Express + Prisma API
│   ├── src/
│   │   ├── routes/          # 9 route modules (auth, users, posts, …)
│   │   ├── middleware/      # authenticate, errorHandler
│   │   ├── lib/             # prisma, redis, jwt, logger
│   │   └── socket.ts        # Socket.io /chat + /notifications namespaces
│   ├── tsconfig.json
│   ├── package.json
│   └── .env.example
│
├── frontend/                # Next.js 14 App Router + Tailwind CSS
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/      # /login, /register
│   │   │   ├── (app)/       # /feed, /profile/[username], /messages, /people, /settings
│   │   │   └── page.tsx     # Landing page
│   │   ├── components/
│   │   │   ├── feed/        # PostCard, FeedList, PostComposer, ReactionBar, CommentSection, ShareModal
│   │   │   ├── layout/      # Navbar
│   │   │   ├── messages/    # ConversationList, ChatPanel
│   │   │   ├── notifications/ # NotificationPanel
│   │   │   ├── people/      # UserCard, FriendRequests
│   │   │   └── profile/     # ProfileHeader, EditProfileModal
│   │   ├── hooks/           # useSocket (useChatSocket, useNotifSocket)
│   │   ├── lib/             # api.ts (Axios + interceptors)
│   │   └── store/           # authStore (Zustand)
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── next.config.ts
│
├── database/
│   ├── schema.prisma        # 12 Prisma models
│   └── seed.ts              # Demo users: Sarah, Marcus, James, Diane
│
├── infrastructure/
│   ├── docker-compose.yml   # Local dev: PostgreSQL + Redis + API + Frontend
│   ├── Dockerfile.backend
│   └── Dockerfile.frontend
│
└── ci-cd/
    ├── ci.yml               # GitHub Actions: typecheck + test + build
    └── deploy.yml           # Railway (API) + Vercel (Frontend)
```

## Quick Start (Local Dev)

### 1. Prerequisites
- Node.js 20+, Docker Desktop

### 2. Start infrastructure
```bash
cd infrastructure
docker compose up db redis -d
```

### 3. Backend
```bash
cd backend
cp .env.example .env
# Fill in JWT secrets; leave S3 empty for local testing
npm install
npx prisma migrate dev
npx tsx database/seed.ts   # seeds 4 demo users
npm run dev                # starts on :4000
```

### 4. Frontend
```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev                # starts on :3000
```

### Demo Accounts (password: `password123`)
| Name | Email | Username |
|------|-------|----------|
| Sarah Mitchell | sarah@nexussocial.app | @sarah_connect |
| Marcus Johnson | marcus@nexussocial.app | @marcus_builds |
| James Rivera | james@nexussocial.app | @james_creates |
| Diane Thompson | diane@nexussocial.app | @diane_reads |

## Feature Coverage

| Feature | Frontend | Backend | Real-time |
|---------|----------|---------|-----------|
| F1 Auth (JWT + refresh) | ✅ Login/Register | ✅ /auth/* | — |
| F2 Profile | ✅ /profile/[username] | ✅ /users/* | — |
| F3 Feed | ✅ FeedList + infinite scroll | ✅ /posts/feed (Redis cache) | — |
| F4 Posts | ✅ PostComposerModal | ✅ /posts | ✅ new_post event |
| F5 Reactions | ✅ ReactionBar | ✅ /reactions/posts/:id | ✅ post_reaction notif |
| F6 Comments | ✅ CommentSection + nested | ✅ /comments/posts/:id | ✅ new_comment notif |
| F7 Share | ✅ ShareModal | ✅ /posts/:id/share | — |
| F8 Friends | ✅ UserCard + FriendRequests | ✅ /friends/* | ✅ friend_request notif |
| F9 Messaging | ✅ ChatPanel + ConversationList | ✅ /messages/* | ✅ Socket.io /chat |
| F10 Notifications | ✅ NotificationPanel (navbar) | ✅ /notifications/* | ✅ Socket.io /notifications |
| F11 Search | ✅ Navbar search + /people | ✅ /users/search | — |
| F12 Privacy/Settings | ✅ /settings (3 tabs) | ✅ PATCH /users/:id | — |

## Deployment

### Railway (Backend)
1. Create a Railway project, add PostgreSQL + Redis plugins
2. Set env vars from `.env.example`
3. `RAILWAY_TOKEN` → GitHub secret → CI/CD auto-deploys on merge to `main`

### Vercel (Frontend)
1. Import the `frontend/` subdirectory from the repo
2. Set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_WS_URL` in Vercel env vars
3. `VERCEL_TOKEN` + `VERCEL_ORG_ID` + `VERCEL_PROJECT_ID` → GitHub secrets
