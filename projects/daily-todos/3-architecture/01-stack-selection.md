# Tech Stack Selection

## Daily Todos MVP — Technology Choices

**Date**: 2026-06-09  
**Phase**: 4 - Architecture Design  
**Video Reference**: `../2-video-generation/demo-video.mp4`

---

## Recommended Stack for MVP

### Frontend (Primary)

**Framework**: Next.js 14 + React 18  
**Language**: TypeScript  
**Styling**: Tailwind CSS  
**UI Library**: Shadcn/ui (optional, minimal)  
**State Management**: React Hooks (useState, useContext)  
**Storage**: Browser localStorage (MVP)

**Rationale**:

- Single-page app (SPA) perfect for simple UI
- Next.js provides modern React dev experience
- TypeScript prevents runtime bugs
- Tailwind CSS for rapid styling matching mockups
- No complex state management needed for MVP
- Browser localStorage = instant persistence without backend

### Backend (Optional for MVP)

**Status**: Not required for MVP  
**If needed later**: Node.js + Express or Python + FastAPI

**Rationale**:

- All MVP features can run client-side
- localStorage persists between sessions
- No server infrastructure overhead
- Faster development and deployment
- Can add backend for Phase 2 (cloud sync, teams, etc.)

### Database (MVP)

**Primary**: Browser localStorage  
**Backup/Future**: PostgreSQL (for cloud deployment in Phase 2)

**Rationale**:

- localStorage sufficient for single-device MVP
- No database setup, migration, or DevOps needed
- Faster time-to-market
- Data persists automatically
- Easy transition to PostgreSQL later

### Hosting

**Frontend**: Vercel or Netlify  
**Cost**: Free tier sufficient for MVP  
**Deployment**: Automatic from Git

**Rationale**:

- Global CDN for fast loads
- Automatic SSL/TLS
- Easy environment variables
- One-click deployments
- Perfect for Next.js

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser (Client)                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          Next.js React Application                   │   │
│  │  ┌───────────────────────────────────────────────┐   │   │
│  │  │       TaskList Component                      │   │   │
│  │  │  ┌─────────────────────────────────────────┐  │   │   │
│  │  │  │ • Task Input (Add task)                 │  │   │   │
│  │  │  │ • Task List Display                     │  │   │   │
│  │  │  │ • Checkbox (Complete/Incomplete)       │  │   │   │
│  │  │  │ • Delete Button                         │  │   │   │
│  │  │  │ • Edit Task (Inline)                    │  │   │   │
│  │  │  └─────────────────────────────────────────┘  │   │   │
│  │  └───────────────────────────────────────────────┘   │   │
│  │                        ↓                               │   │
│  │  ┌───────────────────────────────────────────────┐   │   │
│  │  │    State Management (React Hooks)             │   │   │
│  │  │  • tasks (useState)                           │   │   │
│  │  │  • newTaskInput (useState)                    │   │   │
│  │  │  • useEffect for localStorage sync            │   │   │
│  │  └───────────────────────────────────────────────┘   │   │
│  │                        ↓                               │   │
│  │  ┌───────────────────────────────────────────────┐   │   │
│  │  │    Browser localStorage                       │   │   │
│  │  │  • Key: "dailyTodos_tasks"                    │   │   │
│  │  │  • Value: JSON array of task objects          │   │   │
│  │  │  • Persists across browser sessions           │   │   │
│  │  └───────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Feature-to-Tech Mapping

| Feature          | Technology               | Storage      | Notes                           |
| ---------------- | ------------------------ | ------------ | ------------------------------- |
| View All Tasks   | React component          | localStorage | Real-time rendering             |
| Add New Task     | React form input         | localStorage | Instant persistence             |
| Mark Complete    | React checkbox state     | localStorage | Visual feedback (strikethrough) |
| Delete Task      | React event handler      | localStorage | Immediate removal               |
| Edit Task        | Inline edit mode         | localStorage | Modal or contentEditable        |
| Data Persistence | Browser localStorage API | Browser      | Auto-save on change             |

---

## Stack Justification

### Why Not Backend for MVP?

❌ **Unnecessary Complexity**

- Single-user application (no multi-user features)
- No cloud sync requirements in MVP
- No API needed for single-device usage

❌ **Time Investment**

- Backend setup (Node/Express, database, API)
- Requires DevOps/infrastructure knowledge
- Slows down time-to-market

✅ **What localStorage Provides**

- Automatic persistence
- No server needed
- Works offline
- Instant data access
- Simple API (JSON.stringify/parse)
- 5-10 MB storage per domain

### When to Add Backend (Phase 2+)

If future requirements include:

- ✅ Cloud synchronization
- ✅ Team/shared task lists
- ✅ Multiple devices
- ✅ Server-side validation
- ✅ Advanced features (AI, integrations)

→ Add Node.js/Express + PostgreSQL backend

---

## Development Tools

### Build & Development

- **Package Manager**: npm or pnpm
- **Dev Server**: Next.js dev server (hot reload)
- **Build Tool**: Next.js build optimizer
- **Testing**: Jest + React Testing Library (optional for MVP)
- **Linting**: ESLint + Prettier

### Version Control

- **Repository**: GitHub/GitLab
- **Branching**: main, develop, feature branches
- **CI/CD**: GitHub Actions (free tier)

### Monitoring (Optional)

- **Error Tracking**: Sentry (free tier)
- **Analytics**: Vercel Analytics (built-in)

---

## Implementation Timeline

**Week 1**:

- Project setup (Next.js, Tailwind)
- Component structure
- localStorage integration

**Week 2**:

- UI implementation (matching mockups)
- Task operations (add, complete, delete, edit)
- Testing

**Week 3**:

- Polish & optimization
- Cross-browser testing
- Deployment setup

**Week 4**:

- Vercel deployment
- Production testing
- Launch

**Target**: 2026-06-30 ✅

---

## Cost Estimate (MVP)

| Item              | Cost             | Notes                   |
| ----------------- | ---------------- | ----------------------- |
| Domain            | $10-15/year      | Optional for MVP        |
| Hosting (Vercel)  | Free             | Free tier sufficient    |
| Development Tools | Free             | Open source, free tools |
| Monitoring        | Free             | Free tier               |
| **Total**         | **~$10-15/year** | Minimal overhead        |

---

## Security Considerations

**MVP Security**:

- ✅ HTTPS enforced (Vercel automatic)
- ✅ Content Security Policy (CSP) headers
- ✅ Input sanitization (React auto-escapes)
- ✅ No sensitive data stored (just task text)
- ✅ localStorage scoped to browser domain

**Future Security** (Phase 2+):

- User authentication (email/password or OAuth)
- Database encryption
- API rate limiting
- CORS policies

---

## Scalability Notes

**For MVP**: Single-device, single-user

- Sufficient for launch
- No performance concerns
- localStorage handles 5-10MB easily

**Future Scaling** (Phase 2+):

- Cloud backend (Node/Express)
- PostgreSQL database
- API versioning
- Horizontal scaling (load balancing)
- Database indexing & optimization

---

## Decision Summary

✅ **Approved Stack for MVP**:

| Layer        | Technology                         |
| ------------ | ---------------------------------- |
| **Frontend** | Next.js 14 + React 18 + TypeScript |
| **Styling**  | Tailwind CSS                       |
| **Storage**  | Browser localStorage               |
| **Hosting**  | Vercel                             |
| **Backend**  | None (MVP)                         |
| **Database** | None (MVP)                         |

**Next Steps**:

1. ✅ Stack selection approved
2. ⏭️ System architecture design
3. ⏭️ Database schema (if needed)
4. ⏭️ API design (future phase)
5. ⏭️ Implementation kickoff
