import type { Metadata } from 'next'
import Image from 'next/image'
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
import barberFadePhoto from '@/public/images/barber-fade.jpg'
import barberPhonePhoto from '@/public/images/barber-phone.jpg'
import barberToolsPhoto from '@/public/images/barber-tools.jpg'

export const metadata: Metadata = {
  title: 'Slotly — Online booking pages for independent barbers',
  description:
    'Stop taking bookings through Instagram DMs. Create your free barber booking page in 60 seconds and let clients book haircuts online 24/7.',
}

const PAIN_POINTS = [
  {
    title: 'Constant "Are you free tomorrow?" DMs',
    detail: 'Same availability questions between every cut.',
  },
  {
    title: 'Back-and-forth just to agree a slot',
    detail: 'Times fill up before clients even reply.',
  },
  {
    title: 'Missed bookings while cutting',
    detail: 'Slow replies mid-fade mean lost appointments.',
  },
  {
    title: 'No organised diary or reminders',
    detail: 'Juggling Instagram, WhatsApp and phone calls.',
  },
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
        <section className="px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1 text-xs font-medium text-muted-foreground">
                <Scissors aria-hidden="true" className="size-3.5 text-foreground" />
                Built for independent barbers
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[4rem]">
                Stop taking bookings through Instagram DMs.
              </h1>

              <p className="mt-5 max-w-[560px] text-base leading-7 text-muted-foreground sm:text-lg">
                Give your barber business its own booking page. Clients choose
                their cut, pick an open slot and book 24/7 — even while
                you&apos;re cutting.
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

              <p className="mt-4 text-xs text-muted-foreground">
                Free to get started · No card required · Ready in 60 seconds
              </p>
            </div>

            <div className="mt-12 sm:mt-14">
              <HeroLiveDemo />
            </div>
          </div>
        </section>

        {/* 2. VISUAL BREAK + THE PROBLEM */}
        <section
          id="problem"
          className="border-y border-border bg-secondary/45 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
              {/* Barber photograph breaking up the page */}
              <div className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-background">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={barberFadePhoto}
                    alt="Independent barber finishing a clean skin fade in a modern studio"
                    fill
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className="object-cover object-center"
                    placeholder="blur"
                  />
                </div>
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-white/40 bg-background/90 px-4 py-3 backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">
                      Booked while cutting
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      Skin Fade (£20) · Today at 14:00
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                    Confirmed
                  </span>
                </div>
              </div>

              {/* Tight, scannable pain points */}
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  The problem
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl">
                  Still managing bookings through Instagram?
                </h2>

                <div className="mt-7 divide-y divide-border border-y border-border">
                  {PAIN_POINTS.map((point) => (
                    <div key={point.title} className="py-4">
                      <p className="text-sm font-semibold text-foreground">
                        {point.title}
                      </p>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {point.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. HOW IT WORKS + CLIENT PHONE PHOTO */}
        <section id="how-it-works" className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-xl text-center">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                How it works
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl">
                From Instagram DM chaos to organised bookings.
              </h2>
            </div>

            <div className="mt-12 grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-3 md:divide-x md:divide-y-0">
              {/* Step 1 */}
              <div className="flex min-w-0 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-xs font-semibold text-accent">
                    01
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold tracking-tight text-foreground">
                    Create your booking page
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Add your cuts, prices and weekly hours.
                  </p>
                </div>

                <div className="mt-5 space-y-1.5 rounded-xl border border-border bg-secondary/40 p-3 text-xs">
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
              <div className="flex min-w-0 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-xs font-semibold text-accent">
                    02
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold tracking-tight text-foreground">
                    Share your link
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Drop it in your Instagram bio or WhatsApp.
                  </p>
                </div>
                <CopyLinkPill />
              </div>

              {/* Step 3 */}
              <div className="flex min-w-0 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-xs font-semibold text-accent">
                    03
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold tracking-tight text-foreground">
                    Get booked automatically
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Clients pick a slot. You get notified instantly.
                  </p>
                </div>

                <div className="mt-5 rounded-xl border border-border bg-secondary/40 p-3 text-xs">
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

            {/* Visual photo highlight card breaking up steps & features */}
            <div className="mt-6 grid overflow-hidden rounded-2xl border border-border bg-secondary/40 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="flex min-w-0 flex-col justify-center p-7 sm:p-10">
                <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  Built for mobile
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-3xl">
                  One tap from your Instagram bio. No app to download.
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Clients open your link straight in their phone browser, pick
                  an available time and book in seconds.
                </p>
                <div className="mt-5 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-xs">
                  <Link2 aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                  <span className="truncate font-mono text-[11px] text-foreground">
                    slotlyapp.uk/book/kieran-cuts
                  </span>
                </div>
              </div>

              <div className="relative min-h-64 w-full sm:min-h-80">
                <Image
                  src={barberPhonePhoto}
                  alt="Customer booking a haircut on his smartphone in a bright modern barbershop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover object-center"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE FEATURES BENTO */}
        <section
          id="features"
          className="border-y border-border bg-secondary/45 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-xl text-center">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Features
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl">
                Everything you need to manage your barber bookings.
              </h2>
            </div>

            <div className="mt-12">
              <FeatureBento />
            </div>
          </div>
        </section>

        {/* 5. PRICING */}
        <section id="pricing" className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-xl text-center">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Pricing
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl">
                Start free. Upgrade when you&apos;re ready.
              </h2>
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
              {/* Free Plan */}
              <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-background p-7">
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Free
                  </h3>
                  <p className="mt-5 font-display text-4xl font-bold tracking-tight tabular-nums text-foreground">
                    £0
                    <span className="font-body text-sm font-normal text-muted-foreground">
                      {' '}
                      / month
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    No card required
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-foreground">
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
                  <h3 className="font-display text-lg font-bold text-primary-foreground">
                    Pro
                  </h3>
                  <p className="mt-5 font-display text-4xl font-bold tracking-tight tabular-nums text-primary-foreground">
                    £9
                    <span className="font-body text-sm font-normal text-primary-foreground/60">
                      {' '}
                      / month
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-primary-foreground/60">
                    Cancel anytime
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-primary-foreground/95">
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
              Customers pay you directly for haircuts. Pro subscriptions are
              billed monthly via Stripe.
            </p>
          </div>
        </section>

        {/* 6. COMPACT FAQ */}
        <section
          id="faq"
          className="border-t border-border bg-secondary/45 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                FAQ
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl">
                Common questions
              </h2>
            </div>

            <div className="mt-10">
              <FaqSection />
            </div>
          </div>
        </section>

        {/* 7. VISUAL FINAL CTA */}
        <section className="px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary text-primary-foreground">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex min-w-0 flex-col justify-center p-8 sm:p-12 lg:p-14">
                <p className="text-xs font-semibold tracking-[0.14em] text-primary-foreground/60 uppercase">
                  Ready in 60 seconds
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
                  Ready to spend less time replying and more time cutting?
                </h2>
                <p className="mt-4 max-w-md text-sm leading-6 text-primary-foreground/70 sm:text-base">
                  Create your booking page, share your link and let customers
                  book their next haircut online.
                </p>
                <div className="mt-7">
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

              <div className="relative min-h-64 w-full lg:min-h-full">
                <Image
                  src={barberToolsPhoto}
                  alt="Minimalist matte black barber clippers, precision shears and comb on an oak and stone station"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                  placeholder="blur"
                />
              </div>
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
            <span className="grid size-6 place-items-center rounded-md bg-primary font-display text-xs font-bold text-primary-foreground">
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
