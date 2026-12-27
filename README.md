# Journal Management System — Demo

A full-stack academic journal management system demo (OJS-style workflow), built with
**Next.js** (frontend) and **NestJS** (backend API). It covers the complete editorial
workflow: manuscript submission → editorial screening → double-blind peer review →
revision → acceptance → issue publication with DOI.

> **Honest demo labelling:** all articles, people, ISSN/DOI values and metrics are
> sample data. The UI is labelled DEMO. This is a working system demonstration,
> not a claim of a past client journal.

## Screenshots

| Home (desktop) | Article (desktop) |
| --- | --- |
| ![Home desktop](screenshots/home-desktop.png) | ![Article desktop](screenshots/article-desktop.png) |
| **Author dashboard** | **Editor dashboard** |
| ![Author desktop](screenshots/author-desktop.png) | ![Editor desktop](screenshots/editor-desktop.png) |
| **Home (tablet)** | **Editor (tablet)** |
| ![Home tablet](screenshots/home-tablet.png) | ![Editor tablet](screenshots/editor-tablet.png) |
| **Home (mobile)** | **Article (mobile)** |
| ![Home mobile](screenshots/home-mobile.png) | ![Article mobile](screenshots/article-mobile.png) |
| **Author (mobile)** | **Editor (mobile)** |
| ![Author mobile](screenshots/author-mobile.png) | ![Editor mobile](screenshots/editor-mobile.png) |
| **Mobile menu** | **Login (mobile)** |
| ![Home mobile menu](screenshots/home-mobile-menu.png) | ![Login mobile](screenshots/login-mobile.png) |

## Architecture

```
journal-system/
├── apps/
│   ├── api/                  # NestJS backend (TypeScript), port 4000
│   │   └── src/
│   │       ├── auth/         # demo login (author / reviewer / editor)
│   │       ├── articles/     # published articles (search, filter, detail)
│   │       ├── issues/       # volumes & issues (archives)
│   │       ├── submissions/  # author submissions + create
│   │       ├── reviews/      # reviewer assignments & review submission
│   │       ├── editor/       # pipeline, assign reviewer, decision, publish
│   │       └── common/       # in-memory seeded store (swap for PostgreSQL later)
│   └── web/                  # Next.js frontend (App Router, TypeScript), port 3000
│       ├── app/              # pages: home, article/[id], archives, login,
│       │                     # submit (wizard), dashboard/{author,reviewer,editor}
│       ├── components/       # Header, Footer, DashShell (sidebar + timeline)
│       └── lib/              # api.ts (API client + seed fallback), seed.ts, auth.tsx
├── screenshots/              # desktop + mobile screenshots of the running system
└── package.json              # root scripts
```

**Data:** the API store (`apps/api/src/common/store.service.ts`) runs in two modes
behind one interface — **PostgreSQL via Prisma** when `DATABASE_URL` is set, or a
seeded **in-memory store** (zero setup, resets on restart) when it is not. Both modes
return identical response shapes. The frontend fetches from the API and **falls back to
bundled seed data** if the API is unreachable, so a frontend-only deploy still demos well.
The site is fully responsive (320px phones → tablet → desktop, hamburger nav below
1024px).

## How to Run

```bash
# 1) Install dependencies (both apps)
npm run install:all

# 2) Start the NestJS API  → http://localhost:4000
npm run dev:api

# 3) In another terminal, start the Next.js frontend → http://localhost:3000
npm run dev:web
```

Production build:

```bash
npm run build        # builds API (tsc) and web (next build)
npm run start:api    # node dist/main.js
npm run start:web    # next start -p 3000
```

Frontend API URL is configurable: `NEXT_PUBLIC_API_URL` (default `http://localhost:4000`).
API port: `PORT` (default `4000`). CORS is enabled for any origin (demo).

## Database (PostgreSQL + Prisma)

Models (`apps/api/prisma/schema.prisma`): `User` (author/reviewer/editor roles),
`Issue`, `Article` (belongs to an issue; optionally linked to the manuscript it was
published from), `Submission` (manuscript pipeline), `Review` (belongs to a
submission and a reviewer user).

**Option A — zero setup (demo):** just start the API without `DATABASE_URL`.
It uses the seeded in-memory store; data resets when the API restarts.

**Option B — local PostgreSQL with Docker:**

```bash
docker compose up -d                 # Postgres 16 on localhost:5432
cd apps/api
cp .env.example .env                 # DATABASE_URL for the compose database
npm run db:push                      # create tables from schema.prisma
npm run db:seed                      # load the same demo data (idempotent)
npm run start:dev                    # API now reads/writes PostgreSQL
```

**Option C — Vercel + Neon (production):** create a free database on
[Neon](https://neon.tech), then deploy `apps/api` as its own Vercel project
(root directory `apps/api`, framework preset NestJS). Set two environment
variables in Vercel: `DATABASE_URL` = Neon pooled connection string (host
contains `-pooler`) and `DIRECT_URL` = Neon direct connection string. The
Vercel build (`apps/api/vercel.json`) runs `prisma generate`, `prisma db push`
and the idempotent seed automatically, then builds the NestJS API as a Vercel
Function. Finally set `NEXT_PUBLIC_API_URL` on the frontend Vercel project to
the API project's production URL and redeploy the frontend.

Useful scripts (in `apps/api`): `db:generate`, `db:push`, `db:migrate`,
`db:seed`, `db:studio` (visual table browser).


## Demo Accounts (one-click login)

| Role     | Email                  | What they can do |
|----------|------------------------|------------------|
| Author   | author@demo.journal    | Submit manuscripts (4-step wizard), track status timeline, read reviewer comments |
| Reviewer | reviewer@demo.journal  | Accept/decline invitations, submit reviews (recommendation, ratings, comments) |
| Editor   | editor@demo.journal    | Pipeline table, assign reviewers, send decisions, publish accepted articles to the issue |

Login page: http://localhost:3000/login — pick a role, no password needed in the demo.
Opening a dashboard URL directly also logs in that demo role.

## Features

**Public journal site**
- Current issue with live search + category/year filters
- Article page: authors with ORCID placeholders, received/accepted/published dates, DOI,
  abstract, keywords, views/downloads/citations metrics
- Citation export tabs (APA / MLA / BibTeX) with copy button
- PDF galley preview styled like a journal PDF first page
- Archives by volume/issue with issue article lists; similar articles
- Call-for-papers banner, indexing badges (Crossref, Google Scholar, DOAJ — sample),
  journal metrics, author guidelines, editorial board, ethics & policies, FAQ

**Author dashboard**
- Submission list with status timeline (Submitted → Screening → Under Review → Revision → Accepted → Published)
- Reviewer comments shown when a decision is made
- 4-step submission wizard: article details → authors & affiliations → file upload → review & submit,
  with validation; new submissions appear instantly with a generated manuscript ID

**Reviewer dashboard**
- Invitations (accept/decline), in-progress and completed reviews
- Review form: recommendation (Accept / Minor / Major / Reject), rating sliders,
  comments to author, confidential comments to editor

**Editor dashboard**
- KPI cards + submissions-by-month bar chart
- Manuscript pipeline table: stage dropdown, reviewer assignment, Accept/Revise/Reject decisions
  (author timeline updates accordingly)
- Issue builder: publish accepted manuscripts into the current issue (DOI assigned)

## API Endpoints (NestJS, http://localhost:4000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/demo-login` | Body `{ role: "author" \| "reviewer" \| "editor" }` → demo user + token |
| GET | `/articles?q=&cat=&year=` | Published articles with search/filter |
| GET | `/articles/:id` | Article detail (increments view counter) |
| GET | `/issues` | Volumes/issues with their articles |
| GET | `/submissions` | Demo author's submissions |
| POST | `/submissions` | Create submission (validated) |
| GET | `/editor/submissions` | All manuscripts (editor pipeline) |
| GET | `/editor/stats` | Editor KPIs + submissions by month |
| PATCH | `/editor/submissions/:id/stage` | Move manuscript stage |
| POST | `/editor/submissions/:id/assign-reviewer` | Assign reviewer (moves to Under Review) |
| POST | `/editor/submissions/:id/decision` | `{ decision: "accept" \| "revise" \| "reject" }` |
| POST | `/editor/submissions/:id/publish` | Publish accepted manuscript into current issue |
| GET | `/reviewer/assignments` | Demo reviewer's invitations/assignments |
| POST | `/reviewer/assignments/:id/respond` | `{ accept: true \| false }` |
| POST | `/reviewer/assignments/:id/review` | Submit review (recommendation, comments, ratings) |

## Next Steps to Production

1. ~~PostgreSQL + Prisma~~ — done (see Database section); add migrations history for production changes.
2. Real auth: registration, bcrypt password hashing, JWT + role guards on editor/reviewer routes.
3. File storage for manuscript PDFs (S3/Cloudinary) and PDF galley generation.
4. Email notifications (submission received, reviewer invited, decision sent).
5. Crossref DOI deposit, plagiarism-check API, ORCID OAuth.
6. Deploy: web and API both on Vercel (separate projects), database on Neon; set `NEXT_PUBLIC_API_URL` on the web project.

*Demo built by Santosh Saha — Next.js + NestJS.*
