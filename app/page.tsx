import type { Metadata } from 'next'
<<<<<<< HEAD
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BellRing,
  CalendarCheck2,
  CalendarClock,
  CalendarX2,
  Check,
  Clock3,
  Globe,
  Link2,
  MailCheck,
  MessageCircle,
  MessageCircleOff,
  Palette,
  PoundSterling,
  Scissors,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'

import { FaqSection } from '@/components/landing/FaqSection'
import { HeroBookingMockup } from '@/components/landing/HeroBookingMockup'
import { Navbar } from '@/components/landing/Navbar'
import { ProPricingCta } from '@/components/landing/PricingCta'
import { ProductShowcase } from '@/components/landing/ProductShowcase'
import barberCraftPhoto from '@/public/images/barber-craft.jpg'

export const metadata: Metadata = {
  title: 'Slotly — Online Booking Pages Built for Independent Barbers',
  description:
    'Stop taking bookings through Instagram DMs. Create your free barber booking page in 60 seconds and let clients book haircuts online 24/7.',
}

const PAIN_POINTS = [
  {
    title: 'Constant "Are you free tomorrow?" messages',
    description:
      'Replying to the same availability questions between clients and late in the evening.',
  },
  {
    title: 'Back-and-forth DMs just to lock in one slot',
    description:
      'Offering a time, waiting for a reply, and having to re-explain what is still open.',
  },
  {
    title: 'Missed bookings while you are cutting hair',
    description:
      'When your hands are busy mid-fade, slow replies mean customers book somewhere else.',
  },
  {
    title: 'Forgetting slots or chasing confirmations manually',
    description:
      'Relying on screenshots and memory across Instagram, WhatsApp and texts leaves room for mix-ups.',
  },
  {
    title: 'No single organised place for your appointments',
    description:
      'Scrolling through old chat threads just to find a client’s haircut choice, time or phone number.',
  },
] as const

const FEATURES = [
  {
    icon: Globe,
    title: 'Online booking page',
    description:
      'Get your own clean booking link ready for your Instagram bio, story stickers, WhatsApp and Google profile.',
    pro: false,
  },
  {
    icon: Scissors,
    title: 'Custom barber services & prices',
    description:
      'Set up every cut with its own duration and price — from Skin Fade (£20) and Haircut (£18) to Haircut & Beard (£28) and Beard Trim (£12).',
    pro: false,
  },
  {
    icon: CalendarClock,
    title: 'Availability & appointment management',
    description:
      'Choose the exact days and hours you cut. Booked slots close automatically so you never get double-booked.',
    pro: false,
  },
  {
    icon: MailCheck,
    title: 'Customer & owner confirmations',
    description:
      'Customers receive an automatic booking confirmation email and you get an instant notification with the full appointment details.',
    pro: false,
  },
  {
    icon: CalendarX2,
    title: 'Customer cancellation links',
    description:
      'Every confirmation email includes a secure link so clients can cancel without messaging you — freeing the slot right back up.',
    pro: false,
  },
  {
    icon: BellRing,
    title: 'Automatic email reminders',
    description:
      'Send automatic email reminders before upcoming cuts so clients turn up on time and you deal with fewer no-shows.',
    pro: true,
  },
  {
    icon: UsersRound,
    title: 'Customer history & notes',
    description:
      'Keep track of every client’s past visits, contact details and haircut notes — so you always remember how they like their fade.',
    pro: true,
  },
  {
    icon: PoundSterling,
    title: 'Booking statistics & service value',
    description:
      'See your monthly bookings, trends and total service value at a glance so you know how your barber business is performing.',
    pro: true,
  },
  {
    icon: Palette,
    title: 'Custom logo, colours & branding',
    description:
      'Make your booking page match your barber brand with your own logo, accent colours and personal look.',
    pro: true,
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
    <div className="min-h-screen bg-stone-50 text-stone-950">
      <Navbar />

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-stone-950 text-white">
          {/* Subtle architectural grid & warm understated spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 size-[28rem] rounded-full bg-amber-400/10 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14 lg:pb-28 lg:pt-20">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-amber-300 uppercase">
                <Scissors aria-hidden="true" className="size-3.5" />
                Built for independent barbers
              </div>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.75rem]">
                Stop taking bookings through Instagram DMs.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-stone-300 sm:text-lg sm:leading-8">
                Give your barber business its own online booking page. Customers
                choose their haircut, pick an available time and book themselves
                — even while you&apos;re busy cutting.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/sign-up"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 text-sm font-semibold text-stone-950 shadow-sm transition hover:bg-amber-300"
                >
                  Create your free booking page
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-stone-700 bg-stone-900/70 px-6 text-sm font-semibold text-stone-100 transition hover:border-stone-500 hover:bg-stone-900"
                >
                  See how it works
                </a>
              </div>

              <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-stone-400 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" className="size-4 text-amber-400" />
                  Free to get started
                </span>
                <span aria-hidden="true" className="text-stone-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" className="size-4 text-amber-400" />
                  No card required
                </span>
                <span aria-hidden="true" className="text-stone-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" className="size-4 text-amber-400" />
                  Ready in 60 seconds
                </span>
              </p>
            </div>

            <HeroBookingMockup />
          </div>
        </section>

        {/* 2. THE PROBLEM SECTION */}
        <section id="problem" className="border-b border-stone-200 bg-stone-50 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase">
                  The problem
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-stone-950 sm:text-4xl">
                  Still managing bookings through Instagram?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-stone-600">
                  Instagram and WhatsApp are great for showing your cuts — not
                  for running your diary. Every haircut shouldn&apos;t take ten
                  messages to book.
                </p>

                <ul className="mt-8 space-y-4">
                  {PAIN_POINTS.map((point) => (
                    <li
                      key={point.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-4 shadow-2xs"
                    >
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-stone-100 text-stone-700">
                        <MessageCircleOff aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-stone-950 sm:text-base">
                          {point.title}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-stone-600">
                          {point.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Relatable DM chaos vs Slotly link comparison */}
              <div className="min-w-0 space-y-4">
                <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50/80 px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-8 place-items-center rounded-full bg-stone-900 text-white">
                        <MessageCircle aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-stone-950">
                          Direct messages
                        </p>
                        <p className="text-xs text-stone-500">
                          11 unread requests while cutting
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700">
                      The old way
                    </span>
                  </div>

                  <div className="space-y-3 p-5 text-sm">
                    <div className="flex flex-col items-start">
                      <span className="rounded-2xl rounded-tl-sm bg-stone-100 px-3.5 py-2.5 text-stone-800">
                        Yo bro u free tomorrow for a skin fade?
                      </span>
                      <span className="mt-1 text-[11px] text-stone-400">
                        11:14 · Seen 48m later
                      </span>
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="rounded-2xl rounded-tr-sm bg-stone-900 px-3.5 py-2.5 text-stone-100">
                        Got 13:30 or 16:00 left mate
                      </span>
                      <span className="mt-1 text-[11px] text-stone-400">12:02</span>
                    </div>

                    <div className="flex flex-col items-start">
                      <span className="rounded-2xl rounded-tl-sm bg-stone-100 px-3.5 py-2.5 text-stone-800">
                        Can I take 16:00? Actually can we add a beard trim too?
                      </span>
                      <span className="mt-1 text-[11px] text-stone-400">13:25</span>
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="rounded-2xl rounded-tr-sm bg-stone-900 px-3.5 py-2.5 text-stone-100">
                        Sorry someone just took 16:00 on WhatsApp 😅 Friday 11:00?
                      </span>
                      <span className="mt-1 text-[11px] text-stone-400">14:10</span>
                    </div>
                  </div>
                </div>

                {/* Clean Slotly contrast card */}
                <div className="rounded-3xl border border-stone-800 bg-stone-950 p-5 text-white shadow-lg">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                      <CalendarCheck2 aria-hidden="true" className="size-3.5" />
                      With Slotly
                    </span>
                    <span className="text-xs text-stone-400">Zero back-and-forth</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-stone-200">
                    Put one link in your Instagram bio. Clients see your real
                    open times, pick their cut and book themselves in seconds.
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-stone-800 bg-stone-900 px-3.5 py-2.5">
                    <span className="truncate font-mono text-xs text-amber-300">
                      slotlyapp.uk/book/kieran-cuts
                    </span>
                    <span className="shrink-0 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      24/7 booking
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. HOW SLOTLY WORKS */}
        <section id="how-it-works" className="border-b border-stone-200 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase">
                How Slotly works
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-stone-950 sm:text-4xl">
                From Instagram DM chaos to organised bookings.
              </h2>
              <p className="mt-4 text-base leading-7 text-stone-600">
                No complicated setup or training required. Go live in around 60
                seconds and start sending clients straight to your link.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {/* Step 1 */}
              <article className="flex min-w-0 flex-col rounded-3xl border border-stone-200 bg-stone-50/80 p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 items-center rounded-full bg-stone-950 px-3 font-mono text-xs font-semibold text-amber-400">
                    STEP 01
                  </span>
                  <Scissors aria-hidden="true" className="size-5 text-stone-400" />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-stone-950">
                  Create your booking page
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Add your barbershop name, services, prices, appointment
                  lengths and weekly working hours.
                </p>

                {/* Mini visual */}
                <div className="mt-6 space-y-2 rounded-2xl border border-stone-200 bg-white p-3.5 text-xs shadow-2xs">
                  <div className="flex items-center justify-between rounded-lg bg-stone-50 px-3 py-2">
                    <span className="font-medium text-stone-900">Skin Fade</span>
                    <span className="font-semibold tabular-nums text-stone-700">
                      45m · £20
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-stone-50 px-3 py-2">
                    <span className="font-medium text-stone-900">
                      Haircut &amp; Beard
                    </span>
                    <span className="font-semibold tabular-nums text-stone-700">
                      60m · £28
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-1 pt-1 text-[11px] text-stone-500">
                    <span>Tue – Sat</span>
                    <span className="font-medium text-emerald-700">
                      09:00 – 18:00
                    </span>
                  </div>
                </div>
              </article>

              {/* Step 2 */}
              <article className="flex min-w-0 flex-col rounded-3xl border border-stone-200 bg-stone-50/80 p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 items-center rounded-full bg-stone-950 px-3 font-mono text-xs font-semibold text-amber-400">
                    STEP 02
                  </span>
                  <Link2 aria-hidden="true" className="size-5 text-stone-400" />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-stone-950">
                  Share your link
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Put your Slotly link in your Instagram bio, story links,
                  WhatsApp or anywhere customers find you.
                </p>

                {/* Mini visual: Instagram bio snippet */}
                <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 text-xs shadow-2xs">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-full bg-stone-950 font-semibold text-amber-400">
                      KC
                    </span>
                    <div>
                      <p className="font-semibold text-stone-950">@kierancuts</p>
                      <p className="text-[11px] text-stone-500">
                        Independent Barber · Manchester
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-stone-700">
                    Fades, trims &amp; beard work. Book online below:
                  </p>
                  <div className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-amber-900">
                    <Link2 aria-hidden="true" className="size-3 shrink-0" />
                    <span className="truncate">slotlyapp.uk/book/kieran-cuts</span>
                  </div>
                </div>
              </article>

              {/* Step 3 */}
              <article className="flex min-w-0 flex-col rounded-3xl border border-stone-200 bg-stone-50/80 p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 items-center rounded-full bg-stone-950 px-3 font-mono text-xs font-semibold text-amber-400">
                    STEP 03
                  </span>
                  <BellRing aria-hidden="true" className="size-5 text-stone-400" />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-stone-950">
                  Get booked automatically
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Customers select their service and available appointment time.
                  You receive booking notifications automatically.
                </p>

                {/* Mini visual: instant booking confirmation */}
                <div className="mt-6 space-y-2.5 rounded-2xl border border-stone-200 bg-white p-4 text-xs shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                      <CalendarCheck2 aria-hidden="true" className="size-3.5" />
                      Confirmed
                    </span>
                    <span className="text-[11px] text-stone-400">Email sent</span>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-3">
                    <p className="font-semibold text-stone-950">
                      Marcus Reid · Haircut &amp; Beard
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-stone-600">
                      <Clock3 aria-hidden="true" className="size-3.5 text-amber-600" />
                      Friday at 11:00 · £28.00
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. PRODUCT DEMONSTRATION */}
        <section id="preview" className="bg-stone-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-amber-400 uppercase">
                Product preview
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                A clean booking page for clients. A clear diary for you.
              </h2>
              <p className="mt-4 text-base leading-7 text-stone-400">
                Try the interactive preview below to see how customers pick a
                haircut and time, and how your upcoming bookings look inside
                Slotly.
              </p>
            </div>

            <div className="mt-10">
              <ProductShowcase />
            </div>
          </div>
        </section>

        {/* 5. FEATURES SECTION */}
        <section id="features" className="border-b border-stone-200 bg-stone-50 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase">
                  Features
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-stone-950 sm:text-4xl">
                  Everything you need to manage your barber bookings.
                </h2>
                <p className="mt-4 text-base leading-7 text-stone-600">
                  Built to replace messy DMs without weighing you down with
                  complicated salon software you&apos;ll never touch.
                </p>
              </div>
              <Link
                href="/sign-up"
                className="inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
              >
                Try it free
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, description, pro }) => (
                <div
                  key={title}
                  className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs transition hover:border-stone-300"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-amber-50 text-amber-700">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    {pro && (
                      <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                        Pro
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-stone-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PRICING SECTION */}
        <section id="pricing" className="border-b border-stone-200 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase">
                Pricing
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-stone-950 sm:text-4xl">
                Start free. Upgrade when your chair fills up.
              </h2>
              <p className="mt-4 text-base leading-7 text-stone-600">
                Start for free with no card required, and upgrade to Pro
                whenever you want unlimited bookings, reminders and custom
                branding.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {/* Free Plan */}
              <div className="flex min-w-0 flex-col rounded-3xl border border-stone-200 bg-stone-50/70 p-7 sm:p-8">
                <div>
                  <span className="inline-flex rounded-full bg-stone-200/80 px-3 py-1 text-xs font-semibold text-stone-700">
                    Free
                  </span>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-5xl font-semibold tracking-tight tabular-nums text-stone-950">
                      £0
                    </span>
                    <span className="text-sm text-stone-500">/ month</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-stone-600">
                    Everything you need to move your bookings out of Instagram
                    DMs and get online in 60 seconds.
                  </p>
                </div>

                <ul className="mt-7 flex-1 space-y-3 border-t border-stone-200 pt-7 text-sm text-stone-700">
                  {FREE_PLAN_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-emerald-600"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/sign-up"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 text-sm font-semibold text-stone-950 shadow-2xs transition hover:border-stone-400 hover:bg-stone-100"
                  >
                    Create your free booking page
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>

              {/* Pro Plan */}
              <div className="flex min-w-0 flex-col rounded-3xl border border-stone-800 bg-stone-950 p-7 text-white shadow-xl sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300">
                      Pro
                    </span>
                    <span className="rounded-full bg-amber-400 px-3 py-1 text-[11px] font-semibold text-stone-950">
                      For busy barbers
                    </span>
                  </div>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-5xl font-semibold tracking-tight tabular-nums text-white">
                      £9
                    </span>
                    <span className="text-sm text-stone-400">/ month</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-stone-300">
                    Unlimited bookings, automatic email reminders, custom
                    branding and customer history for busy independent barbers.
                  </p>
                </div>

                <ul className="mt-7 flex-1 space-y-3 border-t border-stone-800 pt-7 text-sm text-stone-200">
                  {PRO_PLAN_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-amber-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <ProPricingCta />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-stone-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck aria-hidden="true" className="size-4 text-stone-700" />
                Pro subscriptions billed securely via Stripe
              </span>
              <span>No long-term contracts</span>
              <span>Cancel Pro anytime</span>
            </div>
          </div>
        </section>

        {/* 7. FAQ SECTION */}
        <section id="faq" className="bg-stone-50 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-stone-950 sm:text-4xl">
                Questions barbers ask
              </h2>
              <p className="mt-3 text-base text-stone-600">
                Everything you need to know about moving your appointments onto
                Slotly.
              </p>
            </div>

            <div className="mt-10">
              <FaqSection />
            </div>
          </div>
        </section>

        {/* 8. FINAL CTA SECTION */}
        <section className="bg-stone-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="overflow-hidden rounded-[2rem] border border-stone-800 bg-stone-900">
              <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                <div className="flex min-w-0 flex-col justify-center p-8 sm:p-12 lg:p-14">
                  <p className="text-xs font-semibold tracking-[0.16em] text-amber-400 uppercase">
                    Get started in 60 seconds
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl">
                    Ready to spend less time replying and more time cutting?
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-7 text-stone-300">
                    Create your booking page, share your link and let customers
                    book their next haircut online.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Link
                      href="/sign-up"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 text-sm font-semibold text-stone-950 transition hover:bg-amber-300"
                    >
                      Create your free booking page
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>

                  <p className="mt-5 text-xs text-stone-400">
                    Free to get started · No card required · Ready in 60 seconds
                  </p>
                </div>

                <div className="relative min-h-72 lg:min-h-full">
                  <Image
                    src={barberCraftPhoto}
                    alt="Independent barber finishing a clean skin fade in a modern studio"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center"
                    placeholder="blur"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent lg:bg-gradient-to-r lg:from-stone-900/50 lg:via-transparent lg:to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-stone-950/85 p-3.5 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-8 place-items-center rounded-lg bg-amber-400/15 text-amber-400">
                          <CalendarCheck2 aria-hidden="true" className="size-4" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-white">
                            Booked while you&apos;re cutting
                          </p>
                          <p className="text-[11px] text-stone-300">
                            Skin Fade (£20) · Confirmed via your bio link
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                        Confirmed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-stone-800 bg-stone-950 text-stone-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-white"
            >
              Slot<span className="text-amber-400">ly</span>
            </Link>
            <p className="mt-2 max-w-xs text-sm text-stone-400">
              Online booking pages built for independent barbers.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href="#how-it-works" className="transition hover:text-white">
              How it works
            </a>
            <a href="#preview" className="transition hover:text-white">
              Preview
            </a>
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
            <Link href="/sign-in" className="transition hover:text-white">
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="font-medium text-amber-400 transition hover:text-amber-300"
            >
              Start free
            </Link>
          </div>
        </div>

        <div className="border-t border-stone-900">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-stone-500 sm:flex-row sm:items-center sm:px-8">
            <p>© {new Date().getFullYear()} Slotly. All rights reserved.</p>
            <p>Made for independent barbers across the UK.</p>
          </div>
        </div>
      </footer>
    </div>
  )
=======

import { LandingHero } from './LandingHero'

export const metadata: Metadata = {
  title: 'Slotly | Your booking page, ready in 60 seconds',
  description:
    'Create a booking page, share your link and let customers book available appointments online.',
}

export default function Home() {
  return <LandingHero />
>>>>>>> 29643a7d7c4ab2d413856b508d6ab95b8218d243
}
