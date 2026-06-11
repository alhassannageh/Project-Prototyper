# Scalability Plan — Nexus Social

## MVP Scale Targets

| Metric | MVP Target | Architecture Handles |
|--------|-----------|---------------------|
| Concurrent users | 500 | ✅ Single API instance |
| Registered users | 10,000 | ✅ PostgreSQL handles millions |
| Posts/day | 5,000 | ✅ Simple indexed queries |
| Messages/day | 50,000 | ✅ Socket.io + Redis |
| Image storage | 50 GB/month | ✅ S3 / Cloudflare R2 |

---

## Scaling Bottlenecks & Solutions (Post-MVP)

### 1. News Feed (Most Common Bottleneck in Social Apps)

**MVP approach**: Pull model — query friends' posts on request, cache in Redis 5min.

```sql
SELECT p.* FROM Post p
INNER JOIN Friendship f ON f.requesterId = $userId OR f.addresseeId = $userId
WHERE (f.requesterId = p.authorId OR f.addresseeId = p.authorId)
  AND f.status = 'ACCEPTED'
ORDER BY p.createdAt DESC
LIMIT 20 OFFSET $cursor
```

**Scale solution (10k+ users)**: Fan-out on write (precomputed feed). When a user posts, write to a `Feed` table entry for each friend. Redis caches rendered feed.

---

### 2. WebSocket Connections

**MVP**: Single Socket.io server handles ~1,000 concurrent connections comfortably.

**Scale solution**: Socket.io Redis adapter already in place — add more API instances behind a load balancer. Redis pub/sub routes events between instances. No code changes needed.

---

### 3. Database Read Load

**MVP**: Single PostgreSQL instance + connection pool (Prisma, 10 connections).

**Scale solutions (in order)**:
1. Add read replica → route all GET queries to replica
2. Add `pgBouncer` connection pooler
3. Vertical scale (more RAM/CPU on Railway/RDS)
4. Shard by userId range (last resort)

---

### 4. Image Delivery

**MVP**: S3 + Cloudflare CDN — already globally cached at edge.

**Scale**: Cloudflare handles billions of requests. No action needed until extreme scale.

---

### 5. Search

**MVP**: `ILIKE '%query%'` on `User.displayName` + `User.username` — fast enough for 10k users.

**Scale solution**: Add PostgreSQL full-text search index first, then Elasticsearch/Typesense for 100k+ users.

---

## Architecture Evolution Path

```
MVP (Now)                    Growth (10k-100k users)         Scale (100k+ users)
─────────────────────        ────────────────────────        ──────────────────────
1x API server                2-4x API servers (LB)           Microservices split
1x PostgreSQL                Read replica + pgBouncer         Sharding / CockroachDB
1x Redis                     Redis Cluster                    Redis Cluster (multi-node)
Fan-in feed (pull)           Fan-out feed (push to Feed tbl)  ML-ranked feed
S3 + Cloudflare              Same (already scales)            Same
Railway                      Railway / AWS ECS                AWS EKS (Kubernetes)
```

---

## Performance Benchmarks to Monitor

| Metric | Target | Alert Threshold |
|--------|--------|----------------|
| Feed API p95 latency | < 200ms | > 500ms |
| Message delivery (WS) | < 50ms | > 200ms |
| DB query p99 | < 100ms | > 300ms |
| Redis hit rate | > 80% | < 60% |
| API error rate | < 0.1% | > 1% |

Monitored via **Sentry** (errors) + **Railway metrics** (CPU/memory/requests) for MVP. **Datadog** or **Grafana Cloud** post-MVP.
