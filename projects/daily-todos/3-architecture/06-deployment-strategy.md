# Deployment Strategy

## Daily Todos MVP — Deployment Plan

**Date**: 2026-06-09  
**Phase**: 4 - Architecture Design  
**Target Deployment**: Vercel (serverless platform)  
**Go-Live Date**: 2026-06-30

---

## Deployment Architecture

```
┌────────────────────────────────────────────────────────────┐
│                     Git Repository (GitHub)                │
│                  (daily-todos-app source code)             │
└─────────────────────────┬──────────────────────────────────┘
                          │ (git push to main)
                          │
┌─────────────────────────▼──────────────────────────────────┐
│                    Vercel Platform                          │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 1. Build Job (Runs on commit)                       │  │
│  │   - npm ci (install dependencies)                   │  │
│  │   - npm run build (Next.js build)                   │  │
│  │   - Output: Static files + serverless functions    │  │
│  │   - Duration: ~2-3 minutes                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                   │
│  ┌──────────────────────┴───────────────────────────────┐  │
│  │ 2. Automated Tests (Optional)                        │  │
│  │   - ESLint checks                                    │  │
│  │   - TypeScript type checking                        │  │
│  │   - Unit tests (Jest)                               │  │
│  │   - Build test deployment                           │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                   │
│  ┌──────────────────────┴───────────────────────────────┐  │
│  │ 3. Deploy Preview (PR commits)                       │  │
│  │   - Temporary preview URL                           │  │
│  │   - Test changes before merging                     │  │
│  │   - Auto-cleaned after PR closure                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                   │
│  ┌──────────────────────┴───────────────────────────────┐  │
│  │ 4. Production Deployment (main branch)              │  │
│  │   - Deploy to edge network globally                 │  │
│  │   - SSL certificate (auto-renewed)                  │  │
│  │   - CDN cache purge                                 │  │
│  │   - Status: Live at dailytodos.com                  │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
                          │
┌─────────────────────────▼──────────────────────────────────┐
│              Global CDN & Edge Network                      │
│  (200+ cities worldwide, instant static asset delivery)    │
└────────────────────────────────────────────────────────────┘
                          │
┌─────────────────────────▼──────────────────────────────────┐
│                    User Browser                             │
│  (Loads app from nearest edge location, < 100ms)          │
└────────────────────────────────────────────────────────────┘
```

---

## Deployment Environments

### Development (Local)

```bash
# Local machine
npm run dev
# Runs on http://localhost:3000
# Hot reload on file changes
# Full debugging available
```

### Preview (Pull Requests)

```
Branch: feature/new-feature
→ Vercel creates temporary URL
→ https://daily-todos-[random].vercel.app
→ Full QA testing available
→ Merged to main → preview destroyed
```

### Production (Main Branch)

```
Branch: main
→ Vercel deploys to production
→ URL: https://dailytodos.com
→ Global CDN cache
→ SSL auto-renewed
→ Performance monitoring active
```

---

## Deployment Steps

### Step 1: Repository Setup

```bash
# Clone repository
git clone https://github.com/yourteam/daily-todos.git
cd daily-todos

# Create branches
git checkout -b develop
git checkout -b main

# Initial commit
git push -u origin main
```

### Step 2: Connect to Vercel

```
1. Go to vercel.com
2. Import project from GitHub
3. Select repository: daily-todos
4. Framework: Next.js (auto-detected)
5. Root directory: . (root)
6. Build command: npm run build
7. Install command: npm ci
8. Output directory: .next
```

### Step 3: Configure Environment

```
Vercel Dashboard → Project Settings → Environment Variables

Production:
- NODE_ENV: production
- API_BASE_URL: https://api.dailytodos.com (if Phase 2+)

Preview:
- NODE_ENV: preview
- API_BASE_URL: https://preview-api.dailytodos.com (if Phase 2+)
```

### Step 4: Deploy

```bash
# Push to main branch
git add .
git commit -m "Ready for production"
git push origin main

# Vercel automatically:
# 1. Detects push
# 2. Starts build job
# 3. Runs tests
# 4. Deploys to production
# 5. Updates DNS (if custom domain)

# Deployment complete in 2-5 minutes
```

---

## Build Configuration

### next.config.ts

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimization
  swcMinify: true,
  compress: true,

  // Static optimization
  staticPageGenerationTimeout: 60,

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },

  // Redirects (if needed)
  async redirects() {
    return [];
  },
};

export default nextConfig;
```

---

## Deployment Checklist

### Pre-Deployment

- [ ] All tests passing
- [ ] TypeScript compilation successful
- [ ] ESLint checks pass
- [ ] No console errors/warnings
- [ ] localStorage key names finalized
- [ ] Environment variables set
- [ ] SEO meta tags added
- [ ] Favicon included
- [ ] Performance optimized

### Post-Deployment

- [ ] Production URL accessible
- [ ] HTTPS working
- [ ] CSS/JS loading correctly
- [ ] Responsive on mobile
- [ ] localStorage working (tasks persist)
- [ ] Empty state displays correctly
- [ ] Add task functionality works
- [ ] Complete task works
- [ ] Delete task works
- [ ] Edit task works
- [ ] Page refresh retains tasks
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Performance metrics acceptable

---

## Monitoring & Observability

### Vercel Built-in Monitoring

```
Dashboard → Deployments → [Latest]
- Build time
- Response time
- Bandwidth
- Errors
- Logs
```

### Analytics (Optional)

```typescript
// Vercel Analytics (free tier)
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout() {
  return (
    <html>
      <body>
        {/* Your app */}
        <Analytics />
      </body>
    </html>
  );
}
```

### Error Tracking (Optional)

```typescript
// Sentry.io integration
import * as Sentry from "@sentry/nextjs";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}
```

---

## Rollback Strategy

### If Issues Detected

```bash
# Option 1: Revert to previous commit
git revert HEAD
git push origin main
# Vercel auto-redeploys

# Option 2: Manual rollback in Vercel dashboard
Deployments → [Previous Successful] → Promote to Production

# Estimated rollback time: 2-3 minutes
```

### Monitoring for Issues

```
Post-deployment checks:
1. Check Vercel logs for build/runtime errors
2. Test all features manually
3. Check browser console for errors
4. Monitor Sentry for error spikes
5. Check response times
```

---

## Continuous Deployment (CD) Pipeline

### GitHub Actions Workflow

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18

      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: vercel/action@main
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Custom Domain Setup

### Domain Configuration

```
1. Purchase domain (e.g., dailytodos.com)
2. Vercel Dashboard → Domains
3. Add custom domain
4. Update DNS records:
   - Type: CNAME
   - Name: www
   - Value: cname.vercel.sh
5. Add root domain:
   - Type: A
   - Name: @
   - Value: 76.76.19.165
6. Wait for DNS propagation (~24 hours)
7. Enable automatic SSL certificate
```

---

## Cost Estimation

| Item            | Cost             | Notes                        |
| --------------- | ---------------- | ---------------------------- |
| Vercel Hosting  | Free/~$20/mo     | Free tier sufficient for MVP |
| Custom Domain   | ~$12/year        | Optional, on-demand          |
| SSL Certificate | Free             | Included with Vercel         |
| Monitoring      | Free             | Sentry free tier             |
| **Total**       | **~$12-32/year** | Minimal infrastructure cost  |

---

## Performance Targets

| Metric       | Target  | Tool               |
| ------------ | ------- | ------------------ |
| FCP          | < 1s    | Vercel Analytics   |
| LCP          | < 1.5s  | Vercel Analytics   |
| TTI          | < 2s    | Vercel Analytics   |
| CLS          | < 0.1   | Vercel Analytics   |
| Lighthouse   | 90+     | PageSpeed Insights |
| API Response | < 100ms | N/A (client-side)  |

---

## Deployment Timeline

**Week 1-2**: Development & Testing
**Week 3**: Pre-deployment checklist
**Week 4**:

- Day 1-3: QA testing
- Day 4: Vercel setup
- Day 5: **Deploy to production**

**Target Go-Live**: June 30, 2026

---

## Post-Launch Activities

### Week 1-2 After Launch

- Monitor error logs daily
- Check performance metrics
- Gather user feedback
- Fix critical bugs immediately
- Plan Phase 2 features

### Ongoing Maintenance

- Security updates (Next.js, dependencies)
- Dependency updates (monthly)
- Performance optimization
- User analytics review
- Backup tasks data (if Phase 2 with backend)

---

## Disaster Recovery

### Data Loss Prevention

**MVP** (localStorage):

- User exports tasks regularly (manual)
- Browser auto-backup (user's device)
- No centralized backup needed

**Phase 2+** (backend):

- Daily automated database backups
- Encrypted S3 storage
- Point-in-time recovery capability
- Backup retention: 30 days
- Test restore quarterly

### Service Recovery

**If Vercel is down**:

1. Failover to alternative CDN (optional)
2. Switch DNS to backup hosting (manual)
3. Expected outage: < 30 minutes (rare)

---

## Scaling Strategy

### MVP Phase

- Vercel free tier (handles 1000s concurrent users)
- Auto-scaling built-in
- Global CDN (no performance issues)

### Phase 2+ Growth

If traffic increases:

- Scale database replicas
- Add API caching (Redis)
- Implement database sharding
- Scale Vercel to Pro plan (if needed)

---

## Next Steps

✅ **Deployment strategy finalized**

⏭️ **Phase 5**: MVP Implementation

- Build Next.js app
- Implement features
- Test deployment process
- Deploy to production by June 30

---

## Deployment Contacts

**Vercel Support**: support.vercel.com  
**GitHub Support**: support.github.com  
**Domain Registrar**: [Your domain provider]

**Escalation Process**:

1. Check Vercel status page
2. File support ticket with Vercel
3. Check GitHub Actions logs
4. Review error tracking (Sentry)
