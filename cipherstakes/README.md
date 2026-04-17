# CipherStakes

The world's first truly global, provably fair sweepstakes platform.

## Part 1 — MVP Foundation

A Next.js 14 + TypeScript app with Tailwind, Privy auth (email + Google), and
Supabase Postgres via Prisma. Users sign in and see their Coin balance in the
navbar (starts at 0).

## Quick start

1. Copy env: `cp .env.example .env.local` and fill in values (see `SETUP.md`).
2. Install: `npm install`
3. Create DB tables: `npm run db:push`
4. Run: `npm run dev` → open http://localhost:3000

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Privy (auth + embedded wallets)
- Prisma ORM + Supabase Postgres
- Deployed on Vercel
