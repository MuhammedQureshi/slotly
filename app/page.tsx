import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  Clock3,
  Link2,
  Scissors,
} from 'lucide-react'

import { FaqSection } from '@/components/landing/FaqSection'
import { CopyLinkPill, FeatureBento } from '@/components/landing/FeatureBento'
import { HeroLiveDemo } from '@/components/landing/HeroLiveDemo'
import { Navbar } from '@/components/landing/Navbar'
import { ProPricingCta } from '@/components/landing/PricingCta'
import { CookieNotice } from '@/components/legal/CookieNotice'

export const metadata: Metadata = {
  title: 'Slotly — Online booking pages for independent barbers',
  description:
    'Stop taking bookings through Instagram DMs. Create your free barber booking page in 60 seconds and let clients book haircuts online 24/7.',
}

const PAIN_POINTS = [
  'Answering "Are you free tomorrow?" between cuts and late at night',
  'Going back and forth in DMs just to agree on one open slot',
  'Missing booking messages while clippers are in your hand',
  'Forgetting appointments or manually chasing reminders',
  'Having no organised place for customer bookings and notes',
] as const

const FREE_PLAN_ITEMS = [
  'Up to 100 bookings per month',
  'Personal booking page',
  'Services, prices and availability',
  'Customer and owner confirmations',
  'Customer cancellation links',
  'No card required',
] as const

const PRO_PLAN_ITEMS = [
  'Everything in Free',
  'Unlimited monthly bookings',
  'Automatic email reminders',
  'Custom logo, colours and branding',
  'Customer history and notes',
  'Booking statistics and service value',
] as const

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <Navbar />

      <main>
        {/* 1. HERO + LIVE CONNECTED DEMO */}
        <section className="px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1 text-xs font-medium text-muted-foreground">
                <Scissors aria-hidden="true" className="size-3.5 text-foreground" />
                Built for independent barbers
              </div>

              <h1 className="mt-6 font-display text-[2.85rem] leading-[0.96] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-[4.85rem]">
                Stop taking bookings through{' '}
                <span className="italic">Instagram DMs.</span>
              </h1>

              <p className="mt-5 max-w-[590px] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Give your barber business its own online booking page. Customers
                choose their haircut, pick an available time and book themselves
                — even while you&apos;re busy cutting.
              </p>

              <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/sign-up"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:opacity-90 sm:w-auto"
                >
                  Create your free booking page
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition hover:bg-secondary sm:w-auto"
                >
                  See how it works
                </a>
              </div>

              <p className="mt-5 text-xs text-muted-foreground">
                Free to get started · No card required · Ready in 60 seconds
              </p>
            </div>

            <div className="mt-12 sm:mt-16">
              <HeroLiveDemo />
            </div>
          </div>
        </section>

        {/* 2. THE PROBLEM */}
        <section
          id="problem"
          className="border-y border-border bg-secondary/45 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                  The problem
                </p>
                <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-foreground sm:text-5xl">
                  Still managing bookings{' '}
                  <span className="italic">through Instagram?</span>
                </h2>
                <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
                  Instagram and WhatsApp are great for showing your cuts — not
                  for running your diary.
                </p>

                <ul className="mt-8 divide-y divide-border border-y border-border">
                  {PAIN_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 py-3.5 text-sm leading-6 text-foreground sm:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-muted-foreground/60"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clean before/after contrast artifact */}
              <div className="min-w-0 space-y-3">
                <div className="rounded-2xl border border-border bg-background p-5">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="text-xs font-medium text-foreground">
                      Instagram DMs
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      11 unread while cutting
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5 text-xs">
                    <div className="max-w-[82%] rounded-2xl rounded-tl-sm bg-secondary px-3.5 py-2 text-foreground">
                      Hey mate, free tomorrow afternoon for a skin fade?
                    </div>
                    <div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2 text-primary-foreground">
                      Got 13:30 or 16:00 left
                    </div>
                    <div className="max-w-[82%] rounded-2xl rounded-tl-sm bg-secondary px-3.5 py-2 text-foreground">
                      Can I take 16:00 + beard trim?
                    </div>
                    <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2 text-primary-foreground">
                      Sorry someone just took 16:00 on WhatsApp — Friday 11:00?
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-background p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-8 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                        KC
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-foreground">
                          @kierancuts
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          Bio link · Book 24/7
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                      With Slotly
                    </span>
                  </div>
                  <div className="mt-3.5 flex items-center justify-between gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2 text-xs">
                    <span className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-accent">
                      <Link2 aria-hidden="true" className="size-3.5 shrink-0" />
                      <span className="truncate">
                        slotlyapp.uk/book/kieran-cuts
                      </span>
                    </span>
                    <span className="shrink-0 text-[11px] text-muted-foreground">
                      Zero DMs
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. HOW SLOTLY WORKS */}
        <section id="how-it-works" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                How it works
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-foreground sm:text-5xl">
                From Instagram DM chaos to{' '}
                <span className="italic">organised bookings.</span>
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Set up your page in around 60 seconds and let clients book their
                own cuts.
              </p>
            </div>

            <div className="mt-14 grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-3 md:divide-x md:divide-y-0">
              {/* Step 1 */}
              <div className="flex min-w-0 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="font-mono text-xs font-medium text-accent">
                    01
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    Create your booking page
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Add your barber services, prices and availability in under a
                    minute.
                  </p>
                </div>

                <div className="mt-6 space-y-1.5 rounded-xl border border-border bg-secondary/40 p-3 text-xs">
                  <div className="flex items-center justify-between rounded-md bg-background px-2.5 py-1.5">
                    <span className="font-medium text-foreground">
                      Skin Fade
                    </span>
                    <span className="tabular-nums text-muted-foreground">
                      45m · £20
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-md bg-background px-2.5 py-1.5">
                    <span className="font-medium text-foreground">
                      Haircut &amp; Beard
                    </span>
                    <span className="tabular-nums text-muted-foreground">
                      60m · £28
                    </span>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex min-w-0 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="font-mono text-xs font-medium text-accent">
                    02
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    Share your link
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Put it in your Instagram bio, WhatsApp or anywhere customers
                    find you.
                  </p>
                </div>

                <div>
                  <CopyLinkPill />
                  <p className="mt-2 text-[11px] text-muted-foreground">
                    Works in any mobile browser — no app download required.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex min-w-0 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="font-mono text-xs font-medium text-accent">
                    03
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    Get booked automatically
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Customers select their service and open time slot. You
                    receive booking notifications automatically.
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-border bg-secondary/40 p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                      <CalendarCheck2 aria-hidden="true" className="size-3.5" />
                      Confirmed
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      Email sent
                    </span>
                  </div>
                  <p className="mt-2 font-medium text-foreground">
                    Jordan Lee · Skin Fade (£20)
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Clock3 aria-hidden="true" className="size-3" />
                    Tomorrow at 14:00
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURES BENTO (INTERACTIVE PRODUCT DEMOS) */}
        <section
          id="features"
          className="border-y border-border bg-secondary/45 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                Features
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-foreground sm:text-5xl">
                Everything you need to manage{' '}
                <span className="italic">your barber bookings.</span>
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Clean, focused tools built around how independent barbers work
                — without bulky salon software getting in the way.
              </p>
            </div>

            <div className="mt-14">
              <FeatureBento />
            </div>
          </div>
        </section>

        {/* 5. PRICING */}
        <section id="pricing" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                Pricing
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-foreground sm:text-5xl">
                Start free. Go Pro when{' '}
                <span className="italic">you&apos;re ready.</span>
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Set up your barber booking page without a card. Upgrade anytime
                for unlimited bookings, reminders and custom branding.
              </p>
            </div>

            <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
              {/* Free Plan */}
              <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-background p-7">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Free</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Everything you need to stop taking bookings in DMs.
                  </p>
                  <p className="mt-6 font-display text-5xl tabular-nums text-foreground">
                    £0
                    <span className="font-body text-sm text-muted-foreground">
                      {' '}
                      / month
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    No card required
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-border pt-6 text-sm text-foreground">
                    {FREE_PLAN_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/sign-up"
                  className="mt-7 inline-flex h-11 w-full items-center justify-center rounded-full border border-border bg-background px-5 text-sm font-medium text-foreground transition hover:bg-secondary"
                >
                  Create your free booking page
                </Link>
              </div>

              {/* Pro Plan */}
              <div
                className="relative flex min-w-0 flex-col justify-between rounded-2xl bg-primary p-7 text-primary-foreground ring-2 ring-accent"
                style={{ boxShadow: 'var(--shadow-dashboard)' }}
              >
                <span className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-accent-foreground">
                  Popular
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-primary-foreground">
                    Pro
                  </h3>
                  <p className="mt-1 text-sm text-primary-foreground/65">
                    Unlimited bookings, reminders, branding and client insights.
                  </p>
                  <p className="mt-6 font-display text-5xl tabular-nums text-primary-foreground">
                    £9
                    <span className="font-body text-sm text-primary-foreground/60">
                      {' '}
                      / month
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-primary-foreground/60">
                    Cancel whenever you want
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm text-primary-foreground/95">
                    {PRO_PLAN_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ProPricingCta />
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              Slotly organises your appointments — customers pay you the same
              way they do today. Pro subscriptions are billed monthly via
              Stripe.
            </p>
          </div>
        </section>

        {/* 6. FAQ */}
        <section
          id="faq"
          className="border-t border-border bg-secondary/45 px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                FAQ
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-foreground sm:text-5xl">
                Questions, <span className="italic">answered.</span>
              </h2>
              <p className="mt-4 text-base text-muted-foreground">
                The practical details before sharing your booking link.
              </p>
            </div>

            <div className="mt-12">
              <FaqSection />
            </div>
          </div>
        </section>

        {/* 7. FINAL CTA */}
        <section className="px-5 py-12 sm:px-8 sm:py-16">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground sm:px-12 sm:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,hsl(var(--accent)/0.2),transparent_48%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-primary-foreground/60 uppercase">
                Ready in 60 seconds
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
                Ready to spend less time replying and{' '}
                <span className="italic">more time cutting?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-primary-foreground/70">
                Create your booking page, share your link and let customers book
                their next haircut online.
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/sign-up"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-background px-6 text-sm font-medium text-foreground transition hover:opacity-90"
                >
                  Create your free booking page
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
              <p className="mt-4 text-xs text-primary-foreground/55">
                Free to get started · No card required
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-semibold tracking-tight text-foreground"
          >
            <span className="grid size-6 place-items-center rounded-md bg-primary font-display text-sm text-primary-foreground">
              S
            </span>
            <span>Slotly</span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a href="#how-it-works" className="transition hover:text-foreground">
              How it works
            </a>
            <a href="#features" className="transition hover:text-foreground">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-foreground">
              Pricing
            </a>
            <a href="#faq" className="transition hover:text-foreground">
              FAQ
            </a>
            <Link href="/sign-in" className="transition hover:text-foreground">
              Log in
            </Link>
            <Link href="/privacy" className="transition hover:text-foreground">
              Privacy
            </Link>
            <Link href="/cookies" className="transition hover:text-foreground">
              Cookies
            </Link>
            <Link href="/terms" className="transition hover:text-foreground">
              Terms
            </Link>
          </div>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Slotly
          </p>
        </div>
      </footer>

      <CookieNotice />
    </div>
  )
}
