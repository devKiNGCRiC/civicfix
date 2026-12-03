<!--
  README.md — the front page of the repository.
  GitHub shows this file below the file list. Keep it short, accurate,
  and update it at the end of every phase (features, status, setup).
  This comment block is hidden on GitHub.
-->

# CivicFix

[![CI](https://github.com/devKiNGCRiC/civicfix/actions/workflows/ci.yaml/badge.svg)](https://github.com/devKiNGCRiC/civicfix/actions/workflows/ci.yaml)

**Community issue reporting platform: report, track and resolve local civic problems.**

People can report everyday problems in their area (potholes, overflowing garbage bins, broken streetlights, water leaks), everyone can see the reports, and an admin updates each report's status until it is fixed.

🔗 **Live:** https://civicfix.devkingcric.workers.dev

> This project is also a team-workflow exercise: it is built by one developer on **two laptops acting as two developers** (Windows = Dev A, Ubuntu = Dev B), using GitHub Issues, branches, pull requests, code review and CI exactly as a real team would.

---

## Status

🚧 **In development — Phase 1 (core features)**

| Feature | Status |
| --- | --- |
| React frontend + Hono API on one Cloudflare Worker | ✅ Done |
| CI (lint + type-check + build on every PR) | ✅ Done |
| Cloudflare D1 database with Drizzle ORM | ✅ Done |
| Reports and status history tables | ⏳ Next |
| Sign in with GitHub | ⏳ Next |
| Report form, report feed with filters | 📋 Planned |
| Admin status updates with history | 📋 Planned |
| Map view | 📋 Planned |

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| API | Hono on Cloudflare Workers |
| Database | Cloudflare D1 (SQLite) + Drizzle ORM |
| Hosting | Cloudflare Workers (free plan) |
| CI | GitHub Actions |
| Code quality | ESLint, TypeScript |

One Cloudflare Worker serves both the React app (static files) and the API under `/api`, so there are no CORS issues and only one thing to deploy.

## Getting started

### Requirements

- **Node.js 22.12 or newer** (the project uses **Node 24**, see `.nvmrc`)
  - Linux/macOS: install with [nvm](https://github.com/nvm-sh/nvm), then run `nvm use` in the project folder
  - Windows: install Node 24 LTS from [nodejs.org](https://nodejs.org)
- **Git**
- A free **Cloudflare account** (only needed to deploy or to touch the live database)

`npm install` refuses to run on an older Node.js version (`engine-strict=true` in `.npmrc`).

### Run it locally

```bash
# 1. Get the code
git clone git@github.com:devKiNGCRiC/civicfix.git
cd civicfix

# 2. Use the right Node.js version (Linux/macOS with nvm)
nvm use

# 3. Install packages
npm install

# 4. Create your local database and apply migrations
npm run db:migrate:local

# 5. Start the dev server
npm run dev
```

Open http://localhost:5173. Useful checks:

- http://localhost:5173/api/health → `{"status":"ok"}`
- http://localhost:5173/api/db-health → `{"db":"ok"}`

Each computer gets its **own local database** (stored in the git-ignored `.wrangler/` folder), so local testing never touches live data.

> After every `git pull` that brings new files in `drizzle/`, run `npm run db:migrate:local` again.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server (frontend + API + local database) |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Type-check and build for production |
| `npm run db:generate` | Create a new migration after changing `worker/db/schema.ts` |
| `npm run db:migrate:local` | Apply migrations to your local database |
| `npm run db:migrate:remote` | Apply migrations to the live database (after merging to `main`) |
| `npm run deploy` | Build and deploy to Cloudflare (from `main` only) |
| `npm run cf-typegen` | Regenerate Cloudflare types after changing `wrangler.jsonc` |

## Project structure

```text
civicfix/
├── src/                  # React frontend
├── worker/               # Cloudflare Worker (Hono API)
│   ├── index.ts          # API routes under /api
│   └── db/schema.ts      # Database tables (Drizzle)
├── drizzle/              # Generated database migrations (committed)
├── docs/team-log.md      # Real workflow problems and how they were solved
├── .github/              # CI workflow and pull request template
├── wrangler.jsonc        # Cloudflare settings (Worker, D1 binding)
└── drizzle.config.ts     # Drizzle Kit settings
```

## How we work

Every change follows the same loop:

**Issue → branch → small commits → pull request → CI + review → squash merge → sync both laptops**

- `main` is protected: no direct pushes, a pull request and a green CI check are required.
- Branch names: `feat/`, `fix/`, `chore/`, `docs/` + the issue number (e.g. `feat/10-d1-drizzle`).
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `chore:`, `docs:`, `ci:`).
- Lessons from real problems are recorded in [`docs/team-log.md`](docs/team-log.md).

## License

[MIT](LICENSE) © Raj Roy
