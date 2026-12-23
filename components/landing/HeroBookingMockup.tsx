'use client'

import { useState } from 'react'
import {
  BellRing,
  CalendarCheck2,
  Check,
  Clock3,
  Lock,
  Scissors,
} from 'lucide-react'

const DEMO_SERVICES = [
  { id: 'skin-fade', name: 'Skin Fade', duration: '45 min', price: '£20' },
  { id: 'haircut', name: 'Haircut', duration: '30 min', price: '£18' },
  { id: 'haircut-beard', name: 'Haircut & Beard', duration: '60 min', price: '£28' },
  { id: 'beard-trim', name: 'Beard Trim', duration: '20 min', price: '£12' },
] as const

const DEMO_SLOTS = ['10:00', '11:00', '13:30', '15:00'] as const

export function HeroBookingMockup() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('skin-fade')
  const [selectedSlot, setSelectedSlot] = useState<string>('13:30')

  const activeService =
    DEMO_SERVICES.find((service) => service.id === selectedServiceId) ??
    DEMO_SERVICES[0]

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-lg lg:ml-auto lg:mr-0">
      {/* Main browser/phone mockup frame */}
      <div className="overflow-hidden rounded-[1.75rem] border border-stone-800 bg-stone-900/95 p-3 shadow-2xl shadow-black/50 sm:p-4">
        {/* Browser URL bar */}
        <div className="mb-3 flex items-center gap-2.5 px-1">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-stone-700" />
            <span className="size-2.5 rounded-full bg-stone-700" />
            <span className="size-2.5 rounded-full bg-stone-700" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-stone-800 bg-stone-950/90 px-3 py-1.5 font-mono text-[11px] text-stone-400">
            <Lock aria-hidden="true" className="size-3 shrink-0 text-amber-400" />
            <span className="truncate">slotlyapp.uk/book/kieran-cuts</span>
          </div>
          <span className="hidden rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 sm:inline-flex">
            Live 24/7
          </span>
        </div>

        {/* Light public booking page surface (matches real Slotly booking page) */}
        <div className="rounded-2xl bg-stone-50 p-4 text-stone-950 sm:p-5">
          {/* Barber header */}
          <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-stone-950 text-amber-400">
                <Scissors aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-semibold tracking-tight text-stone-950">
                  Kieran Cuts
                </p>
                <p className="truncate text-xs text-stone-500">
                  Independent Barber · Select a cut &amp; time
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-600">
              No app needed
            </span>
          </div>

          {/* Interactive service list */}
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-wide text-stone-500 uppercase">
                1. Choose a service
              </p>
              <span className="text-[11px] text-stone-400">Tap to preview</span>
            </div>

            <div className="mt-2.5 space-y-2">
              {DEMO_SERVICES.map((service) => {
                const isSelected = service.id === selectedServiceId

                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedServiceId(service.id)}
                    className={
                      isSelected
                        ? 'flex w-full items-center justify-between rounded-xl border border-amber-400 bg-amber-50/70 px-3.5 py-2.5 text-left transition'
                        : 'flex w-full items-center justify-between rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-left transition hover:border-stone-300'
                    }
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-stone-950">
                        {service.name}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-stone-500">
                        <Clock3 aria-hidden="true" className="size-3" />
                        {service.duration}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="text-sm font-semibold tabular-nums text-stone-950">
                        {service.price}
                      </span>
                      <span
                        className={
                          isSelected
                            ? 'grid size-5 place-items-center rounded-full bg-amber-500 text-stone-950'
                            : 'grid size-5 place-items-center rounded-full border border-stone-300 bg-white'
                        }
                      >
                        {isSelected && <Check aria-hidden="true" className="size-3 stroke-[3]" />}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Interactive time slot row */}
          <div className="mt-4 border-t border-stone-200 pt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-wide text-stone-500 uppercase">
                2. Tomorrow&apos;s open times
              </p>
              <span className="text-xs font-medium text-stone-600">Thu 24</span>
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {DEMO_SLOTS.map((slot) => {
                const active = slot === selectedSlot
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSlot(slot)}
                    className={
                      active
                        ? 'h-9 rounded-lg border border-amber-500 bg-amber-500 text-xs font-semibold tabular-nums text-stone-950 shadow-xs transition'
                        : 'h-9 rounded-lg border border-stone-200 bg-white text-xs font-medium tabular-nums text-stone-700 transition hover:border-amber-300 hover:bg-amber-50'
                    }
                  >
                    {slot}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Summary button */}
          <div className="mt-4 flex min-w-0 items-center justify-between gap-2 rounded-xl bg-stone-950 px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-stone-300">
              <CalendarCheck2 aria-hidden="true" className="size-4 text-amber-400" />
              <span className="truncate">
                {activeService.name} · Thu {selectedSlot}
              </span>
            </div>
            <span className="shrink-0 text-xs font-semibold text-amber-400 tabular-nums">
              {activeService.price} →
            </span>
          </div>
        </div>
      </div>

      {/* Subtle incoming booking notification card */}
      <div className="mt-3 flex min-w-0 items-center gap-3 rounded-2xl border border-stone-800 bg-stone-900/95 px-4 py-3 shadow-xl shadow-black/30">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-400">
          <BellRing aria-hidden="true" className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-xs font-semibold text-white">
              New booking confirmed
            </p>
            <span className="shrink-0 text-[11px] text-stone-400">Just now</span>
          </div>
          <p className="mt-0.5 text-xs leading-5 text-stone-400 sm:truncate">
            Liam Turner booked <span className="text-stone-200">Skin Fade (£20)</span> for Thu at 14:30
          </p>
        </div>
      </div>
    </div>
  )
}
