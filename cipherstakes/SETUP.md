# CipherStakes — Setup Guide (Part 1)

This walks you from zero to a live app at **cipherstakes.vercel.app** where
users can sign in and see their Coin balance.

You will create accounts on **three free services**:

1. **Privy** — handles email + Google sign-in
2. **Supabase** — hosts your Postgres database
3. **Vercel** — hosts and deploys your app

No credit card required for any of them on the free tier.

---

## Step 1 — Create a Privy app

1. Go to [dashboard.privy.io](https://dashboard.privy.io) and sign up.
2. Click **New app**, name it `CipherStakes`.
3. In the app dashboard sidebar click **Settings** → **Basics**.
   - Copy the **App ID** — you'll paste this as `NEXT_PUBLIC_PRIVY_APP_ID`.
   - Copy the **App Secret** — you'll paste this as `PRIVY_APP_SECRET`.
4. In **Settings** → **Login methods** make sure **Email** and **Google** are
   both enabled. Save.
5. In **Settings** → **Domains** add:
   - `http://localhost:3000` (for local dev)
   - `https://cipherstakes.vercel.app` (you'll add this after Vercel deploy)

---

## Step 2 — Create a Supabase Postgres database

1. Go to [supabase.com](https://supabase.com) and sign up.
2. Click **New project**. Name it `cipherstakes`. Pick any region close to you.
   Set a strong database password and **save it somewhere safe**.
3. Wait ~1 minute for the project to finish provisioning.
4. In the sidebar go to **Project Settings** → **Database** → scroll to
   **Connection string**.
5. Two strings you need (switch the tab at top):
   - **Connection pooling (Transaction)** → this becomes `DATABASE_URL`.
     - Append `?pgbouncer=true&connection_limit=1` at the end.
   - **Direct connection** → this becomes `DIRECT_URL`.
6. Replace `[YOUR-PASSWORD]` in both with the password you set in step 2.

Final `DATABASE_URL` example:
```
postgresql://postgres.abcd1234:YOURPASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1
```

Final `DIRECT_URL` example:
```
postgresql://postgres.abcd1234:YOURPASSWORD@aws-0-us-east-1.pooler.supabase.com:5432/postgres
```

---

## Step 3 — Configure local environment

From the `cipherstakes/` folder:

```bash
cp .env.example .env.local
```

Open `.env.local` and paste the four values from Steps 1 and 2:

```env
NEXT_PUBLIC_PRIVY_APP_ID=cl...
PRIVY_APP_SECRET=...
DATABASE_URL=postgresql://...pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1
DIRECT_URL=postgresql://...supabase.com:5432/postgres
```

---

## Step 4 — Create the database tables

```bash
npm install
npm run db:push
```

You should see: `🚀 Your database is now in sync with your Prisma schema.`

Verify in Supabase: **Table Editor** should now show a `User` table.

---

## Step 5 — Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000):

- Click **Sign in** in the top right
- Sign up with email or Google
- You should see the navbar flip to show **0 Coins** and your email
- Check Supabase **Table Editor** → **User** → a new row exists

---

## Step 6 — Push to GitHub

From the repo root:

```bash
git add .
git commit -m "Part 1: CipherStakes MVP foundation"
git push -u origin claude/cipherstakes-mvp-foundation-5MWg1
```

Open a PR and merge into `main` when you're ready.

---

## Step 7 — Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New…** → **Project**.
3. Import your `cipherstakes` repo.
4. **Important:** set the **Root Directory** to `cipherstakes`.
5. Framework preset should auto-detect **Next.js**.
6. Expand **Environment Variables** and paste the same four from `.env.local`:
   - `NEXT_PUBLIC_PRIVY_APP_ID`
   - `PRIVY_APP_SECRET`
   - `DATABASE_URL`
   - `DIRECT_URL`
7. Click **Deploy**. First build takes ~2 min.
8. Once live, go to **Settings** → **Domains** in Vercel. The default domain
   will be something like `cipherstakes-<hash>.vercel.app`. You can change the
   subdomain under project name settings to get `cipherstakes.vercel.app` if
   available.
9. **Go back to Privy** (Step 1.5) and add the final Vercel URL to **Domains**.

---

## Troubleshooting

**"Privy not configured" screen**: `NEXT_PUBLIC_PRIVY_APP_ID` not set — restart
`npm run dev` after editing `.env.local`.

**Prisma errors on deploy**: make sure both `DATABASE_URL` and `DIRECT_URL` are
set in Vercel env vars. The `postinstall` script runs `prisma generate` for you.

**Can't log in with Google on Vercel**: go to Privy → Domains and make sure
your Vercel URL is allowlisted.

**Coin balance stuck on "…"**: open browser devtools → Network. Check the
`/api/auth` POST response. A 401 means the Privy secret is wrong. A 500 usually
means the database connection string is wrong.

---

## What's next

Part 2 will build on this foundation. For now you have:

- ✅ Sign up / sign in with email or Google
- ✅ User row created in Postgres on first login
- ✅ Coin balance displayed in navbar (starts at 0)
- ✅ Deployed on Vercel
