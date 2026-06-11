# Stack Selection — Nexus Social

## Decision Summary

Nexus Social is a **web-first social media MVP** requiring:
- Real-time messaging (WebSocket)
- Friend graph queries (relational DB)
- Image uploads and CDN delivery
- Scalable stateless API

**Chosen Stack: Next.js + Node.js + PostgreSQL + Redis + Socket.io**

---

## Frontend

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | **Next.js 14** (App Router) | SSR for feed SEO, RSC for performance, file-based routing |
| Language | **TypeScript** | Type safety across full stack |
| Styling | **Tailwind CSS** | Utility-first, matches mockup design system exactly |
| UI Components | **shadcn/ui** | Accessible, unstyled base — matches Nexus design |
| State (client) | **Zustand** | Lightweight, no boilerplate (feed, notifications, chat) |
| Data fetching | **TanStack Query** | Cache, pagination, optimistic updates for feed |
| Real-time client | **Socket.io-client** | Pairs with backend Socket.io |
| Forms | **React Hook Form + Zod** | Type-safe form validation |
| File uploads | **react-dropzone** | Profile photo, post image uploads |

---

## Backend

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Runtime | **Node.js 20 LTS** | Non-blocking I/O ideal for WebSocket + API |
| Framework | **Express.js** | Minimal, fast, well-understood |
| Language | **TypeScript** | Shared types with frontend |
| ORM | **Prisma** | Type-safe DB queries, migrations, schema-first |
| Real-time | **Socket.io** | Rooms/namespaces for DMs and notifications |
| Auth | **JWT** (access + refresh) | Stateless API + httpOnly cookie refresh tokens |
| Validation | **Zod** | Runtime validation of all API inputs |
| File handling | **Multer** | Multipart form-data for image uploads |
| Task queue | **Bull (Redis-backed)** | Email notifications, image processing (post-MVP) |

---

## Database

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Primary DB | **PostgreSQL 16** | Relational — friend graph, posts, comments all relational |
| ORM | **Prisma** | Type-safe, auto-migration, excellent Postgres support |
| Cache | **Redis 7** | Feed caching, session store, Socket.io adapter (pub/sub for horizontal scaling) |
| File storage | **AWS S3 / Cloudflare R2** | Object storage for profile photos + post images |
| CDN | **Cloudflare** | Image delivery at edge, free tier available |

---

## Infrastructure

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Containerisation | **Docker + Docker Compose** | Local dev parity, easy deployment |
| Frontend hosting | **Vercel** | Zero-config Next.js, global CDN, free tier |
| Backend hosting | **Railway** | Simple Node.js + PostgreSQL + Redis, free tier available |
| CI/CD | **GitHub Actions** | Free for public repos, integrates with Vercel + Railway |
| Monitoring | **Sentry** | Error tracking frontend + backend |
| Logging | **Pino** | Fast structured JSON logging |

---

## Why This Stack Over Alternatives

| Alternative | Why Not |
|------------|---------|
| Django/Python | Better for AI/ML; Node excels at WebSocket concurrency |
| GraphQL | Overkill for MVP; REST is simpler to implement and reason about |
| MongoDB | Friend graph and relational queries need relational DB |
| tRPC alone | Still need Socket.io for real-time; adds complexity |
| Firebase | Vendor lock-in; limited query flexibility for social graph |
| Supabase | Good option — Railway + Prisma gives more control for MVP |
