'use client'

import { useState } from 'react'
import {
  Bell,
  CalendarX2,
  Check,
  Clock3,
  Copy,
  MailCheck,
  Scissors,
} from 'lucide-react'

import { cn } from '@/lib/utils'

// Exact curated brand colours supported in Slotly's real BrandingForm
const BRAND_SWATCHES = [
  { name: 'Charcoal', value: '#0c0a09' },
  { name: 'Navy', value: '#1e3a5f' },
  { name: 'Forest', value: '#14532d' },
  { name: 'Plum', value: '#581c87' },
  { name: 'Copper', value: '#7c2d12' },
] as const

const BARBER_SERVICES = [
  { name: 'Skin Fade', duration: '45 min', price: '£20' },
  { name: 'Haircut', duration: '30 min', price: '£18' },
  { name: 'Haircut & Beard', duration: '60 min', price: '£28' },
  { name: 'Beard Trim', duration: '20 min', price: '£12' },
] as const

const WEEKLY_HOURS = [
  { day: 'Tuesday', hours: '09:00 – 18:00', open: true },
  { day: 'Wednesday', hours: '09:00 – 18:00', open: true },
  { day: 'Thursday', hours: '09:00 – 19:00', open: true },
  { day: 'Friday', hours: '09:00 – 19:00', open: true },
  { day: 'Saturday', hours: '08:30 – 16:00', open: true },
  { day: 'Sunday', hours: 'Closed', open: false },
] as const

export function CopyLinkPill() {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard
        .writeText('https://slotlyapp.uk/book/kieran-cuts')
        .catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="mt-5 flex items-center justify-between gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2">
      <span className="truncate font-mono text-[11px] text-foreground">
        slotlyapp.uk/book/kieran-cuts
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[10px] font-medium text-foreground transition hover:bg-secondary"
      >
        {copied ? (
          <>
            <Check aria-hidden="true" className="size-3 text-emerald-600" />
            Copied
          </>
        ) : (
          <>
            <Copy aria-hidden="true" className="size-3" />
            Copy
          </>
        )}
      </button>
    </div>
  )
}

export function FeatureBento() {
  const [accent, setAccent] = useState<string>(BRAND_SWATCHES[0].value)
  const [menuTab, setMenuTab] = useState<'services' | 'hours'>('services')

  return (
    <div className="space-y-4">
      {/* Row 1: Two wide interactive product-demo cards */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Bento 1: Custom branding interactive switcher */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-background p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                Custom logo, colours &amp; branding
              </h3>
              <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                Pro
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
              Match your booking page to your barber brand. Pick an accent
              colour below to preview how your page updates.
            </p>
          </div>

          <div className="mt-5 rounded-xl border border-border bg-secondary/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <span className="text-[11px] font-medium text-muted-foreground">
                Brand accent
              </span>
              <div
                className="flex items-center gap-1.5"
                role="radiogroup"
                aria-label="Brand colour preview"
              >
                {BRAND_SWATCHES.map((swatch) => {
                  const selected = swatch.value === accent
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={swatch.name}
                      onClick={() => setAccent(swatch.value)}
                      className={cn(
                        'grid size-6 place-items-center rounded-full transition',
                        selected && 'ring-2 ring-foreground ring-offset-2'
                      )}
                      style={{ backgroundColor: swatch.value }}
                    >
                      {selected && (
                        <Check
                          aria-hidden="true"
                          className="size-3 text-white"
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-background p-4">
              <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-3.5">
                <div className="flex items-center gap-3">
                  <span
                    className="grid size-10 shrink-0 place-items-center rounded-full text-white transition-colors"
                    style={{ backgroundColor: accent }}
                  >
                    <Scissors aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      Kieran Cuts
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      slotlyapp.uk/book/kieran-cuts
                    </p>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-white transition-colors"
                  style={{ backgroundColor: accent }}
                >
                  Book cut
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center justify-between rounded-lg border border-border/80 bg-secondary/35 px-2.5 py-2">
                  <span className="truncate font-medium text-foreground">
                    Skin Fade
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums text-foreground">
                    £20
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-border/80 bg-secondary/35 px-2.5 py-2">
                  <span className="truncate font-medium text-foreground">
                    Haircut &amp; Beard
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums text-foreground">
                    £28
                  </span>
                </div>
              </div>
              <p className="mt-2.5 text-[10px] text-muted-foreground">
                Upload your shop logo and remove Slotly footer branding on Pro.
              </p>
            </div>
          </div>
        </div>

        {/* Bento 2: Confirmations, Automatic Reminders & Cancellation Links */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-background p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                Confirmations, reminders &amp; cancellations
              </h3>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                Free + Pro
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
              Every booking triggers instant confirmations for you and your
              client, automatic email reminders on Pro, and a secure cancel link
              that reopens freed slots.
            </p>
          </div>

          <div className="mt-5 space-y-2 rounded-xl border border-border bg-secondary/40 p-4 text-xs">
            <div className="flex items-start gap-3 rounded-lg border border-border bg-background p-3">
              <MailCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-emerald-600"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-foreground">
                    Booking confirmation sent
                  </p>
                  <span className="text-[10px] text-muted-foreground">
                    Instant
                  </span>
                </div>
                <p className="mt-0.5 text-muted-foreground">
                  Emailed to Jordan Lee &amp; Kieran Cuts · Skin Fade, Thu 14:00
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border bg-background p-3">
              <Bell
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-accent"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-foreground">
                    Automatic email reminder
                  </p>
                  <span className="rounded-full bg-accent/10 px-1.5 py-0.5 text-[9px] font-semibold text-accent">
                    Pro
                  </span>
                </div>
                <p className="mt-0.5 text-muted-foreground">
                  Reminds clients ahead of their haircut to cut down no-shows
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border bg-background p-3">
              <CalendarX2
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground">
                  Self-serve cancellation link
                </p>
                <p className="mt-0.5 text-muted-foreground">
                  If plans change, the time slot automatically opens back up
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Three crisp product-UI cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Bento 3: Barber Services & Weekly Availability */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-background p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                Services &amp; availability
              </h3>
              <div className="inline-flex rounded-full border border-border bg-secondary/70 p-0.5 text-[10px]">
                <button
                  type="button"
                  onClick={() => setMenuTab('services')}
                  className={cn(
                    'rounded-full px-2 py-0.5 font-medium transition',
                    menuTab === 'services'
                      ? 'bg-background text-foreground shadow-2xs'
                      : 'text-muted-foreground'
                  )}
                >
                  Cuts
                </button>
                <button
                  type="button"
                  onClick={() => setMenuTab('hours')}
                  className={cn(
                    'rounded-full px-2 py-0.5 font-medium transition',
                    menuTab === 'hours'
                      ? 'bg-background text-foreground shadow-2xs'
                      : 'text-muted-foreground'
                  )}
                >
                  Hours
                </button>
              </div>
            </div>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
              Set your own cuts, appointment durations, prices and working days.
            </p>
          </div>

          <div className="mt-5 divide-y divide-border/70 rounded-xl border border-border bg-secondary/30 px-3.5 text-xs">
            {menuTab === 'services'
              ? BARBER_SERVICES.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">
                        {item.name}
                      </p>
                      <p className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Clock3 aria-hidden="true" className="size-2.5" />
                        {item.duration}
                      </p>
                    </div>
                    <span className="font-semibold tabular-nums text-foreground">
                      {item.price}
                    </span>
                  </div>
                ))
              : WEEKLY_HOURS.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between py-2"
                  >
                    <span className="font-medium text-foreground">
                      {item.day}
                    </span>
                    <span
                      className={cn(
                        'tabular-nums text-[11px]',
                        item.open
                          ? 'text-muted-foreground'
                          : 'text-muted-foreground/50'
                      )}
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
          </div>
        </div>

        {/* Bento 4: Customer History & Notes */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-background p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                Customer history &amp; notes
              </h3>
              <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                Pro
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
              See past visits and keep private notes so you remember every
              regular&apos;s cut.
            </p>
          </div>

          <div className="mt-5 rounded-xl border border-border bg-secondary/30 p-3.5 text-xs">
            <div className="flex items-center gap-2.5 border-b border-border/70 pb-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                LT
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-foreground">
                  Liam Turner
                </p>
                <p className="truncate text-[10px] text-muted-foreground">
                  8 bookings · Last visit 2 weeks ago
                </p>
              </div>
            </div>
            <div className="mt-3 rounded-lg border border-border bg-background p-2.5">
              <p className="text-[10px] font-medium text-muted-foreground">
                Barber note
              </p>
              <p className="mt-1 leading-5 text-foreground">
                0.5 low skin fade, textured crop on top, sharp line-up around
                ears.
              </p>
            </div>
          </div>
        </div>

        {/* Bento 5: Booking Statistics & Service Value */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-background p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                Statistics &amp; service value
              </h3>
              <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                Pro
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
              Track bookings, completions, cancellations and estimated service
              value by date range.
            </p>
          </div>

          <div className="mt-5 rounded-xl border border-border bg-secondary/30 p-3.5 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-border bg-background p-2.5">
                <p className="text-[10px] text-muted-foreground">Appointments</p>
                <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
                  68
                </p>
              </div>
              <div className="rounded-lg border border-border bg-background p-2.5">
                <p className="text-[10px] text-muted-foreground">
                  Est. service value
                </p>
                <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
                  £1,540
                </p>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between rounded-lg border border-border bg-background px-2.5 py-2 text-[10px]">
              <span className="text-muted-foreground">Completed: 64</span>
              <span className="text-muted-foreground">Cancelled: 3</span>
              <span className="text-muted-foreground">No-show: 1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
