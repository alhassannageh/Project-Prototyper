# Daily Todos — MVP Implementation

**Video reference**: `../2-video-generation/demo-video.mp4`

## Structure

```
5-implementation/
├── frontend/               Next.js 14 + React + TypeScript + Tailwind
├── infrastructure/         vercel.json deployment config
├── ci-cd/                  GitHub Actions pipeline
├── documentation/          Setup guide, feature coverage
└── README.md               This file
```

## Quick Start

```bash
cd frontend && npm install && npm run dev
```

Open http://localhost:3000

## Features (all 6 MVP)

- **Add task** — type + Enter or + button
- **View tasks** — single screen, pending above divider, done below
- **Mark complete** — circular checkbox with checkmark + strikethrough
- **Delete** — × button on hover
- **Edit** — double-click any pending task for inline edit
- **Persistence** — localStorage, auto-saves every change, survives reload

## Tech Stack

Next.js 14 · React 18 · TypeScript · Tailwind CSS · localStorage
