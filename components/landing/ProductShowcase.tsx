'use client'

import { useState } from 'react'
import {
  Calendar,
  CalendarCheck2,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  Globe,
  LayoutDashboard,
  Lock,
  Mail,
  MessageSquareText,
  Phone,
  PoundSterling,
  Scissors,
  UsersRound,
} from 'lucide-react'

const SERVICES = [
  { id: 'skin-fade', name: 'Skin Fade', duration: 45, price: '£20.00' },
  { id: 'haircut', name: 'Haircut', duration: 30, price: '£18.00' },
  { id: 'haircut-beard', name: 'Haircut & Beard', duration: 60, price: '£28.00' },
  { id: 'beard-trim', name: 'Beard Trim', duration: 20, price: '£12.00' },
] as const

const DAYS = [
  {
    id: 'thu',
    label: 'Thu 24',
    fullLabel: 'Thursday, 24 Oct',
    slots: ['09:30', '10:30', '12:00', '13:30', '15:00', '16:30'],
  },
  {
    id: 'fri',
    label: 'Fri 25',
    fullLabel: 'Friday, 25 Oct',
    slots: ['09:00', '11:00', '13:00', '14:30', '16:00', '17:30'],
  },
  {
    id: 'sat',
    label: 'Sat 26',
    fullLabel: 'Saturday, 26 Oct',
    slots: ['08:30', '10:00', '11:30', '13:00', '14:00'],
  },
] as const

const APPOINTMENTS = [
  {
    id: 'bk-1',
    customer: 'Liam Turner',
    email: 'liam.turner@email.co.uk',
    phone: '07712 489 210',
    service: 'Skin Fade',
    date: 'Today',
    time: '10:00–10:45',
    price: '£20.00',
    status: 'Confirmed',
    notes: 'Low skin fade, keep textured length on top.',
  },
  {
    id: 'bk-2',
    customer: 'Marcus Reid',
    email: 'marcus.reid@email.co.uk',
    phone: '07845 301 992',
    service: 'Haircut & Beard',
    date: 'Today',
    time: '11:00–12:00',
    price: '£28.00',
    status: 'Confirmed',
    notes: 'Mid taper with sharp beard line-up.',
  },
  {
    id: 'bk-3',
    customer: 'Owen Patel',
    email: 'owen.patel@email.co.uk',
    phone: '07901 664 128',
    service: 'Haircut',
    date: 'Today',
    time: '13:30–14:00',
    price: '£18.00',
    status: 'Confirmed',
    notes: 'Scissor trim all over, natural neckline.',
  },
  {
    id: 'bk-4',
    customer: 'Callum Hughes',
    email: 'callum.h@email.co.uk',
    phone: '07519 882 401',
    service: 'Beard Trim',
    date: 'Tomorrow',
    time: '09:30–09:50',
    price: '£12.00',
    status: 'Confirmed',
    notes: 'Short boxed beard, tidy cheeks and neck.',
  },
] as const

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<'booking' | 'dashboard'>('booking')
  const [selectedServiceId, setSelectedServiceId] = useState<string>('skin-fade')
  const [selectedDayId, setSelectedDayId] = useState<string>('thu')
  const [selectedSlot, setSelectedSlot] = useState<string>('13:30')
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [selectedBookingId, setSelectedBookingId] = useState<string>('bk-1')

  const service =
    SERVICES.find((item) => item.id === selectedServiceId) ?? SERVICES[0]
  const day = DAYS.find((item) => item.id === selectedDayId) ?? DAYS[0]
  const activeBooking =
    APPOINTMENTS.find((item) => item.id === selectedBookingId) ?? APPOINTMENTS[0]

  const handleSelectDay = (dayId: string) => {
    setSelectedDayId(dayId)
    const nextDay = DAYS.find((item) => item.id === dayId)
    if (nextDay) {
      setSelectedSlot(nextDay.slots[0])
    }
    setIsConfirmed(false)
  }

  return (
    <div>
      {/* Segmented switcher */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Product preview views"
          className="inline-flex rounded-2xl border border-stone-800 bg-stone-900 p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'booking'}
            onClick={() => setActiveTab('booking')}
            className={
              activeTab === 'booking'
                ? 'inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-stone-950 transition sm:px-5'
                : 'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-stone-300 transition hover:text-white sm:px-5'
            }
          >
            <Globe aria-hidden="true" className="size-4" />
            Client booking page
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'dashboard'}
            onClick={() => setActiveTab('dashboard')}
            className={
              activeTab === 'dashboard'
                ? 'inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-stone-950 transition sm:px-5'
                : 'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-stone-300 transition hover:text-white sm:px-5'
            }
          >
            <LayoutDashboard aria-hidden="true" className="size-4" />
            Barber dashboard
          </button>
        </div>
      </div>

      {/* Preview frame */}
      <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-stone-800 bg-stone-900 shadow-2xl shadow-black/50">
        {/* Browser top chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-stone-800 bg-stone-950/80 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-stone-700" />
            <span className="size-2.5 rounded-full bg-stone-700" />
            <span className="size-2.5 rounded-full bg-stone-700" />
          </div>
          <div className="flex min-w-0 max-w-md flex-1 items-center justify-center gap-2 rounded-lg border border-stone-800 bg-stone-900 px-3 py-1 font-mono text-xs text-stone-400">
            <Lock aria-hidden="true" className="size-3 shrink-0 text-amber-400" />
            <span className="truncate">
              {activeTab === 'booking'
                ? 'slotlyapp.uk/book/kieran-cuts'
                : 'slotlyapp.uk/dashboard'}
            </span>
          </div>
          <span className="hidden text-xs text-stone-500 sm:inline">
            Interactive demo
          </span>
        </div>

        {activeTab === 'booking' ? (
          <div className="bg-stone-50 p-5 text-stone-950 sm:p-8 lg:p-10">
            {/* Public page header */}
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-col items-start justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-stone-950 text-amber-400 shadow-sm">
                    <Scissors aria-hidden="true" className="size-6" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-amber-700 uppercase">
                      Book an appointment
                    </p>
                    <h3 className="mt-0.5 text-2xl font-semibold tracking-tight text-stone-950">
                      Kieran Cuts
                    </h3>
                    <p className="mt-1 text-sm text-stone-600">
                      Independent barber · Skin fades, scissor cuts &amp; beard trims.
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-medium text-stone-700">
                  <Phone aria-hidden="true" className="size-3.5 text-stone-500" />
                  07700 900 412
                </div>
              </div>

              {/* 2-column booking flow preview */}
              <div className="mt-7 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                {/* Left: services */}
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-stone-950">
                    1. Select a service
                  </h4>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Choose the haircut or beard service you want to book.
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {SERVICES.map((item) => {
                      const active = item.id === selectedServiceId
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setSelectedServiceId(item.id)
                            setIsConfirmed(false)
                          }}
                          className={
                            active
                              ? 'flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-amber-500 bg-white p-4 text-left shadow-sm transition'
                              : 'flex w-full items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 text-left transition hover:border-stone-300'
                          }
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-stone-950">
                              {item.name}
                            </p>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-500">
                              <Clock3 aria-hidden="true" className="size-3.5" />
                              {item.duration} min
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            <span className="font-semibold tabular-nums text-stone-950">
                              {item.price}
                            </span>
                            <span
                              className={
                                active
                                  ? 'grid size-7 place-items-center rounded-full bg-stone-950 text-amber-400'
                                  : 'grid size-7 place-items-center rounded-full bg-stone-100 text-stone-500'
                              }
                            >
                              <ChevronRight aria-hidden="true" className="size-4" />
                            </span>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Right: date, slots & confirm */}
                <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                  {isConfirmed ? (
                    <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                      <span className="grid size-14 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                        <CheckCircle2 aria-hidden="true" className="size-7" />
                      </span>
                      <h4 className="mt-4 text-xl font-semibold text-stone-950">
                        Booking confirmed
                      </h4>
                      <p className="mt-2 max-w-xs text-sm leading-6 text-stone-600">
                        <span className="font-medium text-stone-900">
                          {service.name}
                        </span>{' '}
                        on {day.fullLabel} at {selectedSlot}. Confirmation email
                        and cancellation link sent automatically.
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsConfirmed(false)}
                        className="mt-6 h-10 rounded-xl border border-stone-200 bg-white px-4 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
                      >
                        Try another slot
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-semibold text-stone-950">
                            2. Pick a date &amp; time
                          </h4>
                          <p className="mt-0.5 text-xs text-stone-500">
                            {service.name} · {service.duration} min · {service.price}
                          </p>
                        </div>
                        <CalendarDays
                          aria-hidden="true"
                          className="size-4 text-amber-600"
                        />
                      </div>

                      {/* Day tabs */}
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        {DAYS.map((item) => {
                          const active = item.id === selectedDayId
                          return (
                            <button
                              key={item.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => handleSelectDay(item.id)}
                              className={
                                active
                                  ? 'rounded-xl border border-stone-950 bg-stone-950 py-2 text-xs font-semibold text-white'
                                  : 'rounded-xl border border-stone-200 bg-stone-50 py-2 text-xs font-medium text-stone-700 transition hover:border-stone-300 hover:bg-white'
                              }
                            >
                              {item.label}
                            </button>
                          )
                        })}
                      </div>

                      {/* Slot buttons */}
                      <div className="mt-4">
                        <p className="text-xs font-medium text-stone-500">
                          Available times for {day.fullLabel}
                        </p>
                        <div className="mt-2.5 grid grid-cols-3 gap-2">
                          {day.slots.map((slot) => {
                            const active = slot === selectedSlot
                            return (
                              <button
                                key={slot}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setSelectedSlot(slot)}
                                className={
                                  active
                                    ? 'h-10 rounded-lg border border-amber-500 bg-amber-500 text-sm font-semibold tabular-nums text-stone-950 shadow-xs'
                                    : 'h-10 rounded-lg border border-stone-200 bg-white text-sm font-medium tabular-nums text-stone-700 transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-950'
                                }
                              >
                                {slot}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {/* Summary + book CTA */}
                      <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-stone-700">
                        <div className="flex items-center justify-between font-medium text-stone-900">
                          <span>{service.name}</span>
                          <span className="tabular-nums">{service.price}</span>
                        </div>
                        <p className="mt-1 text-stone-600">
                          {day.fullLabel} at {selectedSlot} ({service.duration} min)
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsConfirmed(true)}
                        className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-stone-950 px-4 text-sm font-semibold text-white transition hover:bg-stone-800"
                      >
                        Confirm booking
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Barber dashboard mockup — mirrors real Slotly /dashboard & /bookings UI */
          <div className="grid bg-stone-50 text-stone-950 lg:grid-cols-[200px_1fr]">
            {/* Mini dashboard sidebar */}
            <aside className="hidden flex-col border-r border-stone-200 bg-white p-4 lg:flex">
              <p className="px-2 text-lg font-bold tracking-tight text-stone-950">
                Slot<span className="text-amber-500">ly</span>
              </p>
              <div className="mt-5 space-y-1 text-xs font-medium">
                {[
                  { label: 'Overview', icon: LayoutDashboard, active: true },
                  { label: 'Bookings', icon: Calendar, active: false },
                  { label: 'Services', icon: Scissors, active: false },
                  { label: 'My Page', icon: Globe, active: false },
                  { label: 'Billing', icon: CreditCard, active: false },
                ].map(({ label, icon: Icon, active }) => (
                  <div
                    key={label}
                    className={
                      active
                        ? 'flex items-center gap-2.5 rounded-lg bg-amber-50 px-2.5 py-2 text-amber-800'
                        : 'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-stone-600'
                    }
                  >
                    <Icon aria-hidden="true" className="size-3.5" />
                    {label}
                  </div>
                ))}
              </div>
              <div className="mt-auto rounded-xl border border-stone-200 bg-stone-50 p-3">
                <p className="text-[11px] font-semibold text-stone-900">
                  Kieran Cuts
                </p>
                <p className="mt-0.5 truncate font-mono text-[10px] text-stone-500">
                  /book/kieran-cuts
                </p>
              </div>
            </aside>

            {/* Dashboard main content */}
            <div className="min-w-0 p-5 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-stone-200 pb-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-amber-700 uppercase">
                    Overview
                  </p>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight text-stone-950 sm:text-2xl">
                    Good to see you, Kieran
                  </h3>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                  Booking page active
                </span>
              </div>

              {/* Real 4-card metrics row */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    label: 'Bookings this month',
                    value: '42',
                    icon: CalendarDays,
                    pro: false,
                  },
                  {
                    label: 'Upcoming today',
                    value: '6',
                    icon: CalendarCheck2,
                    pro: false,
                  },
                  {
                    label: 'Total customers',
                    value: '31',
                    icon: UsersRound,
                    pro: false,
                  },
                  {
                    label: 'Service value this month',
                    value: '£984.00',
                    icon: PoundSterling,
                    pro: true,
                  },
                ].map(({ label, value, icon: Icon, pro }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-stone-200 bg-white p-3.5 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="grid size-7 place-items-center rounded-lg bg-amber-50 text-amber-700">
                        <Icon aria-hidden="true" className="size-3.5" />
                      </span>
                      {pro && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                          Pro
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-lg font-semibold tabular-nums text-stone-950 sm:text-xl">
                      {value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-stone-500">{label}</p>
                  </div>
                ))}
              </div>

              {/* Appointments list + details panel */}
              <div className="mt-5 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
                <div className="min-w-0 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
                  <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3">
                    <p className="text-sm font-semibold text-stone-950">
                      Upcoming appointments
                    </p>
                    <span className="text-xs text-stone-500">
                      Select to inspect
                    </span>
                  </div>
                  <ul className="divide-y divide-stone-100">
                    {APPOINTMENTS.map((item) => {
                      const selected = item.id === selectedBookingId
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedBookingId(item.id)}
                            className={
                              selected
                                ? 'flex w-full items-center justify-between gap-3 bg-amber-50/70 px-4 py-3 text-left transition'
                                : 'flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-stone-50'
                            }
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-stone-950">
                                {item.customer}
                              </p>
                              <p className="truncate text-xs text-stone-500">
                                {item.service} · {item.price}
                              </p>
                            </div>
                            <div className="flex shrink-0 items-center gap-3">
                              <div className="text-right">
                                <p className="text-xs font-medium text-stone-800">
                                  {item.date}
                                </p>
                                <p className="text-[11px] tabular-nums text-stone-500">
                                  {item.time}
                                </p>
                              </div>
                              <span className="hidden rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 sm:inline-flex">
                                {item.status}
                              </span>
                            </div>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                {/* Mirrors real BookingSheet customer details */}
                <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
                  <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3.5">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.14em] text-amber-700 uppercase">
                        Booking details
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-stone-950">
                        {activeBooking.customer}
                      </p>
                    </div>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                      {activeBooking.status}
                    </span>
                  </div>

                  <div className="mt-3.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs">
                    <div className="flex items-center justify-between font-semibold text-stone-950">
                      <span>{activeBooking.service}</span>
                      <span className="tabular-nums">{activeBooking.price}</span>
                    </div>
                    <p className="mt-1 text-stone-600">
                      {activeBooking.date} · {activeBooking.time}
                    </p>
                  </div>

                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div className="flex items-center gap-2.5 text-stone-700">
                      <Phone
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-stone-400"
                      />
                      <dt className="sr-only">Phone</dt>
                      <dd className="tabular-nums">{activeBooking.phone}</dd>
                    </div>
                    <div className="flex items-center gap-2.5 text-stone-700">
                      <Mail
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-stone-400"
                      />
                      <dt className="sr-only">Email</dt>
                      <dd className="truncate">{activeBooking.email}</dd>
                    </div>
                    <div className="flex items-start gap-2.5 border-t border-stone-100 pt-2.5 text-stone-700">
                      <MessageSquareText
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-stone-400"
                      />
                      <div>
                        <dt className="text-[11px] font-medium text-stone-500">
                          Customer notes
                        </dt>
                        <dd className="mt-0.5 leading-5 text-stone-800">
                          {activeBooking.notes}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-stone-400">
        Sample barber business and demonstration prices shown. Add your own
        services, durations and prices when you create your page.
      </p>
    </div>
  )
}
