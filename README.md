# Slotly

Online booking SaaS for barbers and small service businesses. Owners get a branded booking page, service menu, availability calendar, customer directory, and Stripe billing. Customers book appointments online and receive confirmation emails with cancel/reschedule links.

## Tech stack

- **Framework:** Next.js 16 (App Router, React Server Components), React 19, TypeScript 5
- **Styling:** Tailwind CSS v4, shadcn/ui, lucide-react, framer-motion
- **Auth:** Clerk
- **Database:** Supabase (PostgreSQL, RLS, RPC functions, triggers)
- **Payments:** Stripe Checkout + Billing Portal
- **Email:** Resend + React Email
- **Testing:** vitest + jsdom (workflow tests), node:test via tsx (logic tests)

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Required services and keys:

| Service | Env vars needed |
|---|---|
| Clerk | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CLERK_WEBHOOK_SECRET` |
| Supabase | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` |
| Stripe | `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRO_PRICE_ID`, `STRIPE_PORTAL_CONFIGURATION_ID` |
| Resend | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` |
| App | `NEXT_PUBLIC_APP_URL` |
| Cron | `CRON_SECRET` (bearer token for `/api/cron/reminders`) |

### 3. Set up the database

Apply the Supabase migrations **before** deploying the app code:

```bash
# Apply each migration in order via the Supabase SQL editor or CLI
supabase/migrations/20261103_booking_entitlements.sql
supabase/migrations/20261103_reminder_reschedules.sql
supabase/migrations/20261104_free_100_bookings.sql
supabase/migrations/20261104_booking_reliability.sql
supabase/migrations/20261104_customer_cancellation_cutoff.sql
supabase/migrations/20261106_onboarding.sql
supabase/migrations/20261123_clerk_account_email.sql
```

See `docs/free-pro-rollout.md` for production migration notes.

### 4. Configure webhooks

- **Clerk:** webhook URL `https://<your-app>/api/webhooks/clerk`, secret `CLERK_WEBHOOK_SECRET`
- **Stripe:** webhook URL `https://<your-app>/api/webhooks/stripe`, secret `STRIPE_WEBHOOK_SECRET`

### 5. Run

```bash
npm run dev          # dev server on http://localhost:3000
npm run build        # production build
npm run start        # production server
npm run lint         # ESLint
```

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test:plans` | Logic tests (entitlements, timezones, branding, booking rules) |
| `npm run test:workflows` | Component/workflow tests (vitest + jsdom) |
| `npm run test:slots` | Slot generation logic test (needs `.env.local`) |
| `npm run test:browser` | Browser test harness on port 3002 |

## Project structure

```
app/                    Next.js App Router pages and API routes
  page.tsx              Landing page
  book/[slug]/          Public booking flow
  cancel/[token]/       Customer cancel / reschedule
  onboarding/           Post-signup setup wizard
  (dashboard)/          Owner app (bookings, services, customers, stats, billing, my-page, settings)
  (auth)/               Clerk sign-in / sign-up
  api/                  REST routes (bookings, slots, webhooks, cron, export, search, user/plan)
components/
  ui/                   shadcn primitives
  dashboard/            Owner-app components (tables, forms, editors, charts)
lib/                    supabase, slots, plans, stripe, branding, email, notifications
supabase/migrations/    SQL schema and RPC migrations
scripts/                node:test logic suites
tests/                  vitest workflow tests + browser harness
proxy.ts                Clerk middleware (public routes, auth, onboarding gate)
```

## Features

**Public booking flow**
- Branded booking page with logo, accent colour, business details
- Service menu with durations and prices
- Timezone-aware slot picker (working hours, breaks, buffers, blocked dates)
- Confirmation email to customer + notification to owner
- Cancel / reschedule via secure token link
- Free plan: 100 bookings/month, one page

**Owner app**
- Onboarding wizard: create booking page + default availability
- Dashboard metrics + live booking-refresh
- Bookings list/calendar, manual appointments, status changes, private notes
- Customer directory with per-customer history and notes
- Statistics with date-range charts
- Services CRUD
- Booking page editor: shop details, branding/logo (Pro), availability rules, exceptions, change cutoff, QR code
- Billing: Stripe Checkout (Pro, £9/month), Billing Portal
- CSV export, global search

**Plumbing**
- Clerk user sync via webhook (handles duplicate emails)
- Stripe webhook idempotency via `stripe_events` table
- Hourly reminder cron (de-duped via `reminder_attempts`)
- Middleware onboarding gate + safe post-login redirect

## Database

Schema and business logic live in Supabase migrations, including:
- `create_booking_idempotent` RPC (idempotent booking creation)
- `reschedule_booking_by_token` RPC (customer reschedule)
- `consume_booking_attempt` RPC (rate limiting)
- `booking_schedule_guard` trigger (working hours, breaks, overlap, buffers)
- `stripe_events` table (webhook idempotency)
- `reminder_attempts` table (cron de-duplication)

## Deployment

Deploy to Vercel (or any Next.js host). Set all env vars from `.env.example` in your hosting dashboard. Apply migrations before deploying app code. Configure the cron job to hit `/api/cron/reminders` with `Authorization: Bearer <CRON_SECRET>`.
