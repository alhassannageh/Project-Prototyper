# System Architecture — Nexus Social

## High-Level Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                             │
│   Next.js 14 (SSR + CSR)  ·  Browser  ·  Responsive Web        │
└────────────────────┬──────────────────┬────────────────────────┘
                     │ HTTPS REST        │ WSS (Socket.io)
┌────────────────────▼──────────────────▼────────────────────────┐
│                      API GATEWAY / NGINX                        │
│              (reverse proxy · rate limiting · SSL)              │
└────────────────────┬──────────────────┬────────────────────────┘
                     │                  │
┌────────────────────▼────────┐  ┌──────▼────────────────────────┐
│      REST API SERVER        │  │   SOCKET.IO SERVER            │
│  Node.js + Express + TS     │  │   Node.js + Socket.io         │
│  - Auth routes              │  │   - /chat namespace (DMs)     │
│  - User/profile routes      │  │   - /notifications namespace  │
│  - Post/feed routes         │  │   - JWT auth middleware        │
│  - Friend routes            │  │   - Redis adapter (pub/sub)   │
│  - Notification routes      │  └──────────────────────────────┘
│  - Upload routes            │
└────────────────────┬────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
┌───────▼──────┐ ┌───▼─────┐ ┌───▼──────────────┐
│  PostgreSQL  │ │  Redis  │ │   AWS S3 / R2     │
│  (Primary)   │ │  Cache  │ │  (Image Storage)  │
│  - Users     │ │  - Feed │ │  - Profile photos │
│  - Posts     │ │  - Sess │ │  - Post images    │
│  - Friends   │ │  - WS   │ │                  │
│  - Messages  │ │  pub/sub│ └───────────────────┘
│  - Notifs    │ └─────────┘
└──────────────┘
        │
┌───────▼──────────┐
│   Cloudflare CDN │
│  (image delivery)│
└──────────────────┘
```

---

## Component Breakdown

### 1. Next.js Frontend (Port 3000)

**Rendering strategy per route:**

| Route | Rendering | Reason |
|-------|-----------|--------|
| `/` (landing) | SSG | Static, SEO-indexed |
| `/login`, `/register` | CSR | No SEO needed |
| `/feed` | SSR + CSR | Initial SSR load, then client polling/WS |
| `/profile/[username]` | SSR | SEO for public profiles |
| `/messages` | CSR | Real-time only, no SSR needed |
| `/notifications` | CSR | Real-time only |
| `/search` | CSR | Dynamic, user-driven |

**Key client modules:**
- `useAuth()` — JWT auth state, refresh token handling
- `useFeed()` — TanStack Query infinite scroll
- `useSocket()` — Socket.io connection + event listeners
- `useNotifications()` — Real-time notification state

---

### 2. REST API Server (Port 4000)

**Route namespaces:**
```
/api/auth      — register, login, logout, refresh, forgot-password
/api/users     — profile CRUD, search
/api/posts     — CRUD, feed, share
/api/reactions — like/unlike
/api/comments  — CRUD, replies
/api/friends   — request, accept, decline, remove, list
/api/messages  — conversation list, message history
/api/notifications — list, mark-read
/api/uploads   — presigned S3 URL generation
```

**Middleware stack (per request):**
```
Request → CORS → Helmet → Rate-Limit → Auth (JWT verify) → Route Handler → Error Handler → Response
```

---

### 3. Socket.io Server (same process or separate, Port 4001)

**Namespaces:**
- `/chat` — Direct message events: `send_message`, `message_received`, `typing`, `stop_typing`, `read_receipt`
- `/notifications` — Push events: `friend_request`, `post_reaction`, `new_comment`, `message_received`

**Room strategy:**
- Each user joins room `user:{userId}` on connect
- Each conversation joins room `conv:{conversationId}`
- Notifications sent to `user:{targetUserId}`

**Redis adapter:** Socket.io Redis adapter enables horizontal scaling — multiple server instances share pub/sub state.

---

### 4. PostgreSQL (Port 5432)

**Connection:** Prisma connection pool (default 10 connections for MVP)

**Key design decisions:**
- `Friendship` as a join table (bidirectional, single row per pair)
- `Notification` table stores all notification types with polymorphic `entityId` + `entityType`
- `Post` supports `parentPostId` for shares (self-referential)
- `Message` indexed on `conversationId + createdAt` for efficient chat history

---

### 5. Redis (Port 6379)

**Usage:**
| Key Pattern | Purpose | TTL |
|------------|---------|-----|
| `session:{userId}` | Refresh token store | 30 days |
| `feed:{userId}` | Cached feed post IDs | 5 minutes |
| `user:{userId}:online` | Online presence | 30 seconds (heartbeat) |
| `rate:{ip}:{route}` | Rate limiting counters | 1 minute |
| Socket.io adapter keys | WS pub/sub | Managed by adapter |

---

### 6. Image Upload Flow

```
Client selects image
       ↓
POST /api/uploads/presign  (sends file type, gets presigned S3 URL)
       ↓
Client uploads directly to S3 (PUT presigned URL)  ← no server bandwidth used
       ↓
Client sends S3 key to API (e.g., POST /api/posts with imageKey)
       ↓
API saves imageKey to DB
       ↓
Frontend constructs CDN URL: https://cdn.nexussocial.com/{imageKey}
```

---

## Data Flow: Creating a Post

```
1. User submits post composer
2. If image: client gets presigned URL → uploads to S3 directly
3. POST /api/posts { content, imageKey, audience }
4. API validates JWT → extracts userId
5. Prisma creates Post row in PostgreSQL
6. API invalidates feed cache for all friends (Redis DEL feed:{friendId})
7. Socket.io emits `new_post` to all online friends via their user rooms
8. Response 201 with post object
9. Client adds post optimistically to top of feed
```

## Data Flow: Real-Time Message

```
1. User types in chat input → socket.emit('typing', { conversationId })
2. Socket server broadcasts `typing` to conv:{conversationId} room (except sender)
3. User sends message → socket.emit('send_message', { conversationId, content })
4. Socket server:
   a. Saves message to PostgreSQL via Prisma
   b. Emits `message_received` to conv:{conversationId}
   c. Creates Notification row in DB for recipient
   d. Emits `notification` to user:{recipientId} room
5. Recipient's client updates chat UI + notification badge
```
