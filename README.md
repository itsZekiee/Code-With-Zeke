# Web Portfolio V3 — Zeke (Niel Ezequiel Dungao)

Dual-role personal portfolio for **Zeke (Niel Ezequiel Dungao)**—**Junior Full-Stack Developer & UI Designer**, BSIT graduate (PUP Santa Maria Bulacan, 2022–2026), and Founder of **Zypher Studio Developer Group**—built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **PostgreSQL + Drizzle ORM**.

## Highlights

- **Tactile Scrapbook + Editorial Aesthetic:** Crisp browser-window chrome, lined-paper & dot-grid textures, Figma-style bounding boxes with anchor handles, taped Polaroids, stacked folder case-study cards, and WCAG AA pastel sticky accents.
- **Dual-Role Filtering:** Interactive Role Switcher (`All Work` / `Full-Stack` / `UI & Systems`) across Featured Works (*Secure Vote Ph*, *Beyond The Grind*, *Colony*, *Turtle Ant - Defender*, *Fun Shot Photo Booth*, and *Bullet Ant - Attacker*).
- **Detailed Case Studies (`/projects/[slug]`):** Covers Problem & Research, UX Process, System Architecture, Key UI & Engineering Tradeoffs, and Outcomes & Metrics.
- **Lazy-Loaded Playground (`/playground`):** Dynamically imported interactive Design Token & Contrast Workbench, Kinetic Ink Canvas Flow Field (reduced-motion safe), and live Serverless API Resilience Simulator (`POST /api/playground/run`).
- **Hardened Backend & Relational Data Model:**
  - 7 normalized PostgreSQL tables in `src/db/schema.ts` with enums, foreign keys, and composite indexes.
  - Zod payload validation, sliding-window rate limiting on hashed IP subnets (`ip_hash`), honeypot + optional Cloudflare Turnstile verification, Resend transactional email dispatch, and a resilient `503` direct-email fallback on `POST /api/contact`.
  - Security headers (`CSP`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`) configured in `next.config.ts`.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run locally right away (uses typed editorial fallback data if DATABASE_URL is unset)
npm run dev
```

### Optional: Connect Local PostgreSQL

```bash
# Start Postgres 16 via Docker
docker compose up -d

# Copy environment variables and configure DATABASE_URL
cp .env.example .env

# Push Drizzle schema & seed Wayline, Tandem, Forge, experiences, and playground items
npm run db:push
npm run db:seed
```

## Verification Scripts

```bash
npm run typecheck
npm run build
```
