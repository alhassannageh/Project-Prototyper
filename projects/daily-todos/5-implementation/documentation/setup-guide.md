# Setup Guide

## Prerequisites

- Node.js 18+
- npm 9+

## Local Development

```bash
cd frontend
npm install
npm run dev       # starts at http://localhost:3000
```

## Run Tests

```bash
cd frontend
npm test
```

## Production Build

```bash
cd frontend
npm run build     # outputs static files to frontend/out/
```

## Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. From the `5-implementation/` folder: `vercel --prod`
3. Or push to `main` — GitHub Actions deploys automatically (see `ci-cd/deploy.yml`)

## Environment Variables

None required for MVP — all data stored in browser localStorage.
