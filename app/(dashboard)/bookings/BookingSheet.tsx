'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  CalendarDays,
  Clock3,
  Mail,
  MessageSquareText,
  Phone,
  ReceiptText,
  UserRound,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DateTimeField } from '@/components/ui/date-picker'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'

import { cancelBooking, markBookingOutcome, rescheduleBookingAsOwner, savePrivateNotes } from './actions'
import type { Booking } from './BookingsTable'

type Props = {
  booking: Booking | null
  onClose: () => void
  canWriteNotes: boolean
  timezone: string
}

function formatDate(date: string, timezone: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: timezone,
  }).format(new Date(date))
}

function formatTime(date: string, timezone: string) {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit', minute: '2-digit', hour12: false, timeZone: timezone,
  }).format(new Date(date))
}

function formatPrice(pricePence: number | null) {
  if (pricePence === null || pricePence === 0) return 'Free'
  return `£${(pricePence / 100).toFixed(2)}`
}

function getStatusClassName(status: string) {
  switch (status.toLowerCase()) {
    case 'confirmed':
      return 'border-emerald-200 bg-emerald-50 text-emerald-700'
    case 'cancelled':
      return 'border-red-200 bg-red-50 text-red-700'
    case 'completed':
      return 'border-blue-200 bg-blue-50 text-blue-700'
    case 'no_show':
      return 'border-amber-200 bg-amber-50 text-amber-700'
    case 'pending':
      return 'border-amber-200 bg-amber-50 text-amber-700'
    default:
      return 'border-slate-200 bg-slate-100 text-slate-600'
  }
}

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={`capitalize ${getStatusClassName(status)}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {status.replaceAll('_', ' ')}
    </Badge>
  )
}

export default function BookingSheet({ booking, onClose, canWriteNotes, timezone }: Props) {
  const router = useRouter()
  const { toast } = useToast()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<string | null>(null)
  const isCancelling = pendingAction === 'cancel'
  const [error, setError] = useState<string>()
  const [noteMessage, setNoteMessage] = useState('')
  const [rescheduleMessage, setRescheduleMessage] = useState('')
  const [outcomeMessage, setOutcomeMessage] = useState('')

  const closeSheet = () => {
    if (pendingAction) return
    setConfirmOpen(false)
    setError(undefined)
    setNoteMessage('')
    setRescheduleMessage('')
    setOutcomeMessage('')
    onClose()
  }

  async function saveChange(
    actionName: string,
    action: () => Promise<{ error?: string; success?: boolean }>,
    title: string,
    setMessage: (message: string) => void,
    close = false,
  ) {
    if (pendingAction) return
    setPendingAction(actionName)
    setMessage('')
    try {
      const result = await action()
      if (result.error) {
        setMessage(result.error)
        toast({ title: 'Could not update booking', description: result.error, variant: 'error' })
        return
      }
      toast({ title })
      if (!close) setMessage(`${title}.`)
      router.refresh()
      if (close) {
        setConfirmOpen(false)
        setNoteMessage('')
        setRescheduleMessage('')
        setOutcomeMessage('')
        onClose()
      }
    } catch {
      const message = 'Unable to save this change. Please try again.'
      setMessage(message)
      toast({ title: 'Could not update booking', description: message, variant: 'error' })
    } finally {
      setPendingAction(null)
    }
  }

  const handleCancel = async () => {
    if (!booking) return
    setError(undefined)
    await saveChange('cancel', () => cancelBooking(booking.id), 'Booking cancelled', setError, true)
  }

  return (
    <>
      <Sheet
        open={booking !== null}
        onOpenChange={(open) => {
          if (!open) closeSheet()
        }}
      >
        <SheetContent className="owner-app w-full gap-0 bg-white p-0 sm:max-w-md">
          <SheetHeader className="border-b border-slate-200 px-6 py-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-amber-700 uppercase">
              Appointment
            </p>
            <SheetTitle className="mt-1 text-xl font-semibold text-slate-950">
              Booking details
            </SheetTitle>
            <SheetDescription>
              Customer and appointment information.
            </SheetDescription>
          </SheetHeader>

          {booking ? (
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-600">Service</p>
                    <p className="mt-1 font-semibold text-slate-950">
                      {booking.service?.name ?? 'Service unavailable'}
                    </p>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-700">
                  <CalendarDays
                    aria-hidden="true"
                    className="size-4 text-amber-700"
                  />
                  {formatDate(booking.starts_at, timezone)}
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                  <Clock3
                    aria-hidden="true"
                    className="size-4 text-amber-700"
                  />
                  {formatTime(booking.starts_at, timezone)}–{formatTime(booking.ends_at, timezone)}
                </div>
              </div>

              <dl className="mt-7 space-y-5">
                <div className="flex gap-3">
                  <UserRound
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-slate-400"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500">Customer</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {booking.customer_name}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-slate-400"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500">Email</dt>
                    <dd className="mt-1 wrap-break-word text-slate-800">
                      <a
                        href={`mailto:${booking.customer_email}`}
                        className="hover:text-slate-950 hover:underline"
                      >
                        {booking.customer_email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-slate-400"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500">Phone</dt>
                    <dd className="mt-1 text-slate-800">
                      {booking.customer_phone ? (
                        <a
                          href={`tel:${booking.customer_phone.replace(/\s/g, '')}`}
                          className="hover:text-slate-950 hover:underline"
                        >
                          {booking.customer_phone}
                        </a>
                      ) : (
                        <span className="text-slate-400">Not provided</span>
                      )}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <ReceiptText
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-slate-400"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Price</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {formatPrice(booking.price_pence)}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3 border-t border-slate-100 pt-5">
                  <MessageSquareText
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-slate-400"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500">Notes</dt>
                    <dd className="mt-1 whitespace-pre-wrap leading-6 text-slate-800">
                      {booking.customer_notes || (
                        <span className="text-slate-400">No notes provided</span>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-sm font-semibold">Private barber notes</p>
                {canWriteNotes ? <form key={booking.id} onSubmit={async (event) => {
                  event.preventDefault()
                  const notes = String(new FormData(event.currentTarget).get('private_notes') ?? '')
                  await saveChange('notes', () => savePrivateNotes(booking.id, notes), 'Notes saved', setNoteMessage)
                }}>
                  <Textarea aria-label="Private barber notes" name="private_notes" defaultValue={booking.private_notes ?? ''} maxLength={2000}
                    className="mt-2 min-h-24" />
                  <Button type="submit" disabled={!!pendingAction} className="mt-2">{pendingAction === 'notes' ? 'Saving…' : 'Save notes'}</Button>
                  {noteMessage && <p role="status" className="mt-2 text-xs">{noteMessage}</p>}
                </form> : <p className="mt-2 whitespace-pre-wrap text-sm text-stone-600">
                  {booking.private_notes || 'Upgrade to Pro to add private notes.'}
                </p>}
              </div>

              {booking.status.toLowerCase() === 'confirmed' ? (
                <div className="mt-8 border-t border-slate-200 pt-6">
                  <form onSubmit={async (event) => {
                    event.preventDefault()
                    const value = String(new FormData(event.currentTarget).get('starts_at') ?? '')
                    if (!value) { setRescheduleMessage('Choose a date and time.'); return }
                    await saveChange('reschedule', () => rescheduleBookingAsOwner(booking.id, value), 'Appointment moved', setRescheduleMessage, true)
                  }} className="mb-5">
                    <p className="mb-3 text-sm font-medium">Move appointment</p>
                    <DateTimeField name="starts_at" timezone={timezone} />
                    <Button type="submit" disabled={!!pendingAction} className="mt-3">{pendingAction === 'reschedule' ? 'Saving…' : 'Save new time'}</Button>
                    {rescheduleMessage && <p role="status" className="mt-2 text-sm text-muted-foreground">{rescheduleMessage}</p>}
                  </form>
                  {new Date(booking.starts_at) <= new Date() && <div className="mb-5 space-y-2">
                    <p className="text-sm font-medium">Appointment outcome</p>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" disabled={!!pendingAction} onClick={() =>
                        saveChange('completed', () => markBookingOutcome(booking.id, 'completed'), 'Marked completed', setOutcomeMessage, true)
                      }>{pendingAction === 'completed' ? 'Saving…' : 'Mark completed'}</Button>
                      <Button variant="outline" disabled={!!pendingAction} onClick={() =>
                        saveChange('no_show', () => markBookingOutcome(booking.id, 'no_show'), 'Marked no-show', setOutcomeMessage, true)
                      }>{pendingAction === 'no_show' ? 'Saving…' : 'Mark no-show'}</Button>
                    </div>
                    {outcomeMessage && <p role="status" className="text-sm text-muted-foreground">{outcomeMessage}</p>}
                  </div>}
                  <Button
                    variant="destructive"
                    disabled={!!pendingAction}
                    className="h-10 w-full"
                    onClick={() => {
                      setError(undefined)
                      setConfirmOpen(true)
                    }}
                  >
                    Cancel booking
                  </Button>
                </div>
              ) : null}
            </div>
          ) : null}
        </SheetContent>
      </Sheet>

      <Dialog
        open={confirmOpen}
        onOpenChange={(open) => {
          if (!isCancelling) {
            setConfirmOpen(open)
            if (!open) setError(undefined)
          }
        }}
      >
        <DialogContent className="owner-app p-5 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-slate-950">
              Cancel this booking?
            </DialogTitle>
            <DialogDescription className="leading-6">
              This will cancel the appointment for {booking?.customer_name}.
              The time slot will become available to book again.
            </DialogDescription>
          </DialogHeader>

          {error ? (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          ) : null}

          <DialogFooter className="-mx-5 -mb-5 mt-1 px-5 py-4">
            <Button
              variant="outline"
              disabled={isCancelling}
              onClick={() => {
                setConfirmOpen(false)
                setError(undefined)
              }}
            >
              Keep booking
            </Button>
            <Button
              variant="destructive"
              disabled={isCancelling}
              onClick={handleCancel}
            >
              {isCancelling ? 'Cancelling…' : 'Cancel booking'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
