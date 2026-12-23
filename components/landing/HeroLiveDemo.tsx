'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BarChart3,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  CreditCard,
  LayoutDashboard,
  Link2,
  Lock,
  Plus,
  RotateCcw,
  Scissors,
  Search,
  Settings,
  Users,
} from 'lucide-react'

import { cn } from '@/lib/utils'

type DemoService = {
  id: string
  name: string
  duration: number
  price: number
}

type DemoAppointment = {
  id: string
  day: string
  time: string
  customer: string
  service: string
  price: number
  status: 'Confirmed' | 'Pending'
  isNew?: boolean
}

const SERVICES: DemoService[] = [
  { id: 'skin-fade', name: 'Skin Fade', duration: 45, price: 20 },
  { id: 'haircut', name: 'Haircut', duration: 30, price: 18 },
  { id: 'haircut-beard', name: 'Haircut & Beard', duration: 60, price: 28 },
  { id: 'beard-trim', name: 'Beard Trim', duration: 20, price: 12 },
]

const DAYS = [
  { id: 'Today', label: 'Today', slots: ['14:00', '15:30', '17:00'] },
  { id: 'Tomorrow', label: 'Tomorrow', slots: ['09:30', '11:00', '13:30'] },
  { id: 'Saturday', label: 'Sat', slots: ['09:00', '10:30', '12:00'] },
] as const

const INITIAL_APPOINTMENTS: DemoAppointment[] = [
  {
    id: 'init-1',
    day: 'Today',
    time: '09:30',
    customer: 'Jordan Lee',
    service: 'Skin Fade',
    price: 20,
    status: 'Confirmed',
  },
  {
    id: 'init-2',
    day: 'Today',
    time: '11:00',
    customer: 'Amir Khan',
    service: 'Haircut',
    price: 18,
    status: 'Confirmed',
  },
  {
    id: 'init-3',
    day: 'Today',
    time: '13:00',
    customer: 'Theo James',
    service: 'Haircut & Beard',
    price: 28,
    status: 'Confirmed',
  },
]

const SIDEBAR_ITEMS = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Bookings', icon: CalendarDays, active: false },
  { label: 'Customers', icon: Users, active: false },
  { label: 'Statistics', icon: BarChart3, active: false },
  { label: 'Services', icon: Scissors, active: false },
]

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function HeroLiveDemo() {
  const [mobilePane, setMobilePane] = useState<'booking' | 'dashboard'>('booking')
  const [selectedServiceId, setSelectedServiceId] = useState<string>('skin-fade')
  const [selectedDay, setSelectedDay] = useState<string>('Today')
  const [selectedSlot, setSelectedSlot] = useState<string>('14:00')
  const [customerName, setCustomerName] = useState<string>('Alex Carter')
  const [appointments, setAppointments] =
    useState<DemoAppointment[]>(INITIAL_APPOINTMENTS)
  const [bookedIds, setBookedIds] = useState<string[]>([])
  const [justBooked, setJustBooked] = useState<DemoAppointment | null>(null)

  const activeService =
    SERVICES.find((service) => service.id === selectedServiceId) ?? SERVICES[0]
  const activeDay = DAYS.find((day) => day.id === selectedDay) ?? DAYS[0]

  const monthlyBookings = 68 + bookedIds.length
  const serviceValue =
    1420 +
    appointments
      .filter((item) => item.isNew)
      .reduce((sum, item) => sum + item.price, 0)

  function handleDayChange(dayId: string) {
    setSelectedDay(dayId)
    const found = DAYS.find((item) => item.id === dayId)
    if (found) setSelectedSlot(found.slots[0])
    setJustBooked(null)
  }

  function handleBook(event: React.FormEvent) {
    event.preventDefault()
    const cleanName = customerName.trim() || 'Walk-in Client'
    const slotKey = `${selectedDay}-${selectedSlot}`
    if (bookedIds.includes(slotKey)) return

    const next: DemoAppointment = {
      id: `demo-${Date.now()}`,
      day: selectedDay,
      time: selectedSlot,
      customer: cleanName,
      service: activeService.name,
      price: activeService.price,
      status: 'Confirmed',
      isNew: true,
    }

    setAppointments((current) => [next, ...current])
    setBookedIds((current) => [...current, slotKey])
    setJustBooked(next)
  }

  function handleReset() {
    setAppointments(INITIAL_APPOINTMENTS)
    setBookedIds([])
    setJustBooked(null)
    setSelectedDay('Today')
    setSelectedSlot('14:00')
    setSelectedServiceId('skin-fade')
    setCustomerName('Alex Carter')
  }

  const slotKey = `${selectedDay}-${selectedSlot}`
  const isSlotTaken = bookedIds.includes(slotKey)

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Top caption & mobile view switch */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Interactive demo — book a cut and watch your dashboard update live
        </p>

        <div className="flex items-center gap-2">
          {bookedIds.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition hover:text-foreground"
            >
              <RotateCcw aria-hidden="true" className="size-3" />
              Reset demo
            </button>
          )}
          <div className="inline-flex rounded-full border border-border bg-secondary/70 p-0.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobilePane('booking')}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-medium transition',
                mobilePane === 'booking'
                  ? 'bg-background text-foreground shadow-2xs'
                  : 'text-muted-foreground'
              )}
            >
              Booking page
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('dashboard')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition',
                mobilePane === 'dashboard'
                  ? 'bg-background text-foreground shadow-2xs'
                  : 'text-muted-foreground'
              )}
            >
              Dashboard
              {bookedIds.length > 0 && (
                <span className="grid size-4 place-items-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground">
                  +{bookedIds.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main connected product frame */}
      <div
        className="overflow-hidden rounded-2xl border border-border bg-background"
        style={{ boxShadow: 'var(--shadow-dashboard)' }}
      >
        <div className="grid lg:grid-cols-[360px_1fr]">
          {/* LEFT PANE: Interactive Public Barber Booking Page */}
          <div
            className={cn(
              'min-w-0 border-border bg-secondary/35 lg:block lg:border-r',
              mobilePane === 'booking' ? 'block' : 'hidden'
            )}
          >
            {/* Mini browser bar */}
            <div className="flex h-10 items-center gap-2 border-b border-border bg-background px-3.5">
              <div className="flex gap-1" aria-hidden="true">
                <span className="size-2 rounded-full bg-border" />
                <span className="size-2 rounded-full bg-border" />
                <span className="size-2 rounded-full bg-border" />
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
                <Lock aria-hidden="true" className="size-2.5 shrink-0" />
                <span className="truncate">slotlyapp.uk/book/kieran-cuts</span>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              {/* Barber profile */}
              <div className="flex items-center gap-3 pb-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  KC
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    Kieran Cuts
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    Independent Barber · Manchester
                  </p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {justBooked ? (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl border border-border bg-background p-4 text-center"
                  >
                    <span className="mx-auto grid size-10 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 aria-hidden="true" className="size-5" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-foreground">
                      Booking confirmed
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {justBooked.customer} booked{' '}
                      <span className="font-medium text-foreground">
                        {justBooked.service} (£{justBooked.price})
                      </span>{' '}
                      for {justBooked.day} at {justBooked.time}. Confirmation
                      and cancel link sent.
                    </p>
                    <div className="mt-4 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => setMobilePane('dashboard')}
                        className="h-9 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground lg:hidden"
                      >
                        See it in your dashboard →
                      </button>
                      <button
                        type="button"
                        onClick={() => setJustBooked(null)}
                        className="h-9 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition hover:bg-secondary"
                      >
                        Book another slot
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleBook}
                    className="space-y-3.5"
                  >
                    {/* Service picker */}
                    <div>
                      <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                        1. Choose a service
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {SERVICES.map((service) => {
                          const active = service.id === selectedServiceId
                          return (
                            <button
                              key={service.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSelectedServiceId(service.id)}
                              className={cn(
                                'rounded-lg border px-2.5 py-2 text-left transition',
                                active
                                  ? 'border-primary bg-background shadow-2xs ring-1 ring-primary'
                                  : 'border-border bg-background/70 hover:border-foreground/30 hover:bg-background'
                              )}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="truncate text-xs font-medium text-foreground">
                                  {service.name}
                                </span>
                                <span className="shrink-0 text-xs font-semibold tabular-nums text-foreground">
                                  £{service.price}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[10px] text-muted-foreground">
                                {service.duration} min
                              </p>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Day & Slot picker */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <p className="text-[11px] font-medium text-muted-foreground">
                          2. Pick a time
                        </p>
                        <div className="flex gap-1">
                          {DAYS.map((day) => (
                            <button
                              key={day.id}
                              type="button"
                              onClick={() => handleDayChange(day.id)}
                              className={cn(
                                'rounded-md px-2 py-0.5 text-[10px] font-medium transition',
                                selectedDay === day.id
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-background text-muted-foreground hover:text-foreground'
                              )}
                            >
                              {day.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {activeDay.slots.map((slot) => {
                          const taken = bookedIds.includes(
                            `${selectedDay}-${slot}`
                          )
                          const active = selectedSlot === slot && !taken
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={taken}
                              onClick={() => setSelectedSlot(slot)}
                              className={cn(
                                'h-8 rounded-lg border text-xs font-medium tabular-nums transition',
                                taken
                                  ? 'cursor-not-allowed border-border bg-secondary text-muted-foreground/50 line-through'
                                  : active
                                    ? 'border-accent bg-accent text-accent-foreground'
                                    : 'border-border bg-background text-foreground hover:border-foreground/30'
                              )}
                            >
                              {slot}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Client name */}
                    <div>
                      <label
                        htmlFor="demo-client-name"
                        className="mb-1 block text-[11px] font-medium text-muted-foreground"
                      >
                        3. Your name
                      </label>
                      <input
                        id="demo-client-name"
                        type="text"
                        value={customerName}
                        onChange={(event) =>
                          setCustomerName(event.target.value)
                        }
                        placeholder="Your name"
                        className="h-8 w-full rounded-lg border border-border bg-background px-2.5 text-xs text-foreground outline-none transition focus:border-accent"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSlotTaken}
                      className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {isSlotTaken
                        ? 'Slot already booked — pick another'
                        : `Confirm ${activeService.name} · ${selectedSlot} (£${activeService.price})`}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT PANE: Real Slotly Barber Dashboard (updates live when user books) */}
          <div
            className={cn(
              'min-w-0 bg-background text-[11px] text-foreground lg:block',
              mobilePane === 'dashboard' ? 'block' : 'hidden'
            )}
          >
            {/* App Topbar */}
            <div className="flex h-10 items-center border-b border-border bg-background px-3.5">
              <div className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded bg-primary font-display text-xs text-primary-foreground">
                  S
                </span>
                <span className="text-xs font-semibold">Slotly</span>
              </div>
              <div className="ml-6 hidden h-6 w-44 items-center gap-1.5 rounded-md bg-secondary px-2 text-[10px] text-muted-foreground sm:flex">
                <Search aria-hidden="true" className="size-3" />
                <span className="flex-1 truncate">Search appointments</span>
                <kbd className="rounded bg-background px-1 text-[9px]">⌘K</kbd>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="hidden rounded-full bg-primary px-2.5 py-1 text-[10px] font-medium text-primary-foreground sm:inline-flex">
                  New booking
                </span>
                <span className="relative">
                  <Bell
                    aria-hidden="true"
                    className="size-3.5 text-muted-foreground"
                  />
                  {bookedIds.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-accent" />
                  )}
                </span>
                <span className="grid size-5 place-items-center rounded-full bg-accent text-[9px] font-semibold text-accent-foreground">
                  KC
                </span>
              </div>
            </div>

            <div className="flex">
              {/* App Sidebar */}
              <aside className="hidden w-36 shrink-0 border-r border-border bg-background p-2.5 sm:block">
                <nav className="space-y-0.5" aria-label="Demo sidebar">
                  {SIDEBAR_ITEMS.map(({ label, icon: Icon, active }) => (
                    <div
                      key={label}
                      className={cn(
                        'flex h-7 items-center gap-2 rounded-md px-2 text-muted-foreground',
                        active && 'bg-secondary font-medium text-foreground'
                      )}
                    >
                      <Icon aria-hidden="true" className="size-3.5" />
                      <span>{label}</span>
                      {label === 'Bookings' && (
                        <span className="ml-auto rounded-full bg-accent px-1.5 py-0.5 text-[8px] font-semibold tabular-nums text-accent-foreground">
                          {appointments.length}
                        </span>
                      )}
                    </div>
                  ))}
                </nav>
                <p className="mb-1 mt-4 px-2 text-[9px] font-medium tracking-wider text-muted-foreground uppercase">
                  Workspace
                </p>
                <div className="space-y-0.5 text-muted-foreground">
                  <div className="flex h-6 items-center gap-2 rounded-md px-2">
                    <Link2 aria-hidden="true" className="size-3" />
                    My Page
                  </div>
                  <div className="flex h-6 items-center gap-2 rounded-md px-2">
                    <Clock3 aria-hidden="true" className="size-3" />
                    Availability
                  </div>
                  <div className="flex h-6 items-center gap-2 rounded-md px-2">
                    <CreditCard aria-hidden="true" className="size-3" />
                    Billing
                  </div>
                  <div className="flex h-6 items-center gap-2 rounded-md px-2">
                    <Settings aria-hidden="true" className="size-3" />
                    Settings
                  </div>
                </div>
              </aside>

              {/* Dashboard Canvas */}
              <div className="min-w-0 flex-1 bg-secondary/25 p-3.5 sm:p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Good morning, Kieran
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      Your barber diary updates automatically as clients book.
                    </p>
                  </div>
                  <span className="hidden text-[10px] text-muted-foreground sm:inline">
                    Live preview
                  </span>
                </div>

                {/* Metric cards row */}
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="min-w-0 rounded-lg border border-border bg-background p-3">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Bookings this month</span>
                      <span className="grid size-3.5 place-items-center rounded-full bg-accent text-accent-foreground">
                        <Check aria-hidden="true" className="size-2" />
                      </span>
                    </div>
                    <p className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums text-foreground">
                      {monthlyBookings}{' '}
                      <span className="text-xs font-normal text-muted-foreground">
                        / 100 free
                      </span>
                    </p>
                    <div className="mt-1 flex items-center gap-2.5 text-[9px]">
                      <span className="text-muted-foreground">
                        Est. service value
                      </span>
                      <span className="font-semibold tabular-nums text-accent">
                        £{serviceValue.toLocaleString()}
                      </span>
                    </div>
                    <svg
                      aria-hidden="true"
                      className="mt-1.5 h-12 w-full"
                      viewBox="0 0 320 70"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient
                          id="slotly-hero-area"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="hsl(var(--accent))"
                            stopOpacity="0.16"
                          />
                          <stop
                            offset="100%"
                            stopColor="hsl(var(--accent))"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,56 C32,54 45,42 74,45 C108,48 116,32 148,35 C184,38 194,20 224,24 C252,28 278,12 320,10 L320,70 L0,70 Z"
                        fill="url(#slotly-hero-area)"
                      />
                      <path
                        d="M0,56 C32,54 45,42 74,45 C108,48 116,32 148,35 C184,38 194,20 224,24 C252,28 278,12 320,10"
                        fill="none"
                        stroke="hsl(var(--accent))"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  {/* Today's schedule list */}
                  <div className="min-w-0 rounded-lg border border-border bg-background p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">
                        Upcoming cuts
                      </span>
                      <span className="inline-flex items-center gap-1 text-[9px] text-muted-foreground">
                        <Plus aria-hidden="true" className="size-2.5" />
                        Auto-synced
                      </span>
                    </div>
                    <div className="mt-1.5 divide-y divide-border/60">
                      {appointments.slice(0, 4).map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={
                            item.isNew ? { opacity: 0, y: -6 } : false
                          }
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-2 py-2"
                        >
                          <span className="w-9 shrink-0 font-mono text-[9px] text-muted-foreground">
                            {item.time}
                          </span>
                          <span
                            className={cn(
                              'grid size-6 shrink-0 place-items-center rounded-full text-[8px] font-semibold',
                              item.isNew
                                ? 'bg-accent text-accent-foreground'
                                : 'bg-secondary text-foreground'
                            )}
                          >
                            {initials(item.customer)}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-1.5">
                              <span className="truncate text-[10px] font-medium text-foreground">
                                {item.customer}
                              </span>
                              {item.isNew && (
                                <span className="shrink-0 rounded-full bg-accent/15 px-1.5 py-0.2 text-[8px] font-semibold text-accent">
                                  New
                                </span>
                              )}
                            </span>
                            <span className="block truncate text-[9px] text-muted-foreground">
                              {item.service} · {item.day}
                            </span>
                          </span>
                          <span className="shrink-0 text-[10px] font-medium tabular-nums text-foreground">
                            £{item.price}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recent appointments table */}
                <div className="mt-2.5 rounded-lg border border-border bg-background p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">
                      Recent bookings
                    </span>
                    <span className="text-[9px] text-muted-foreground">
                      Confirmation emails sent automatically
                    </span>
                  </div>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full table-fixed text-left">
                      <thead className="text-[9px] text-muted-foreground">
                        <tr>
                          <th className="w-[24%] pb-1 font-normal">When</th>
                          <th className="w-[32%] pb-1 font-normal">Customer</th>
                          <th className="w-[24%] pb-1 font-normal">Service</th>
                          <th className="w-[20%] pb-1 text-right font-normal">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointments.slice(0, 3).map((item) => (
                          <tr
                            key={`row-${item.id}`}
                            className="border-t border-border/70"
                          >
                            <td className="truncate py-1.5 text-[9px] text-muted-foreground">
                              {item.day}, {item.time}
                            </td>
                            <td className="truncate py-1.5 text-[10px] font-medium text-foreground">
                              {item.customer}
                            </td>
                            <td className="truncate py-1.5 text-[9px] text-muted-foreground">
                              {item.service} (£{item.price})
                            </td>
                            <td className="py-1.5 text-right">
                              <span
                                className={cn(
                                  'inline-block rounded-full px-2 py-0.5 text-[8px] font-medium',
                                  item.isNew
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-accent/10 text-accent'
                                )}
                              >
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        Demonstration barber services and sample prices shown (Skin Fade £20,
        Haircut £18, Haircut &amp; Beard £28, Beard Trim £12).
      </p>
    </div>
  )
}
