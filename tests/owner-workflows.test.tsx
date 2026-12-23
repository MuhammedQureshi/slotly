import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ToastProvider } from '@/components/ui/toast'
import ShopDetailsForm from '@/components/dashboard/ShopDetailsForm'
import AvailabilityEditor from '@/components/dashboard/AvailabilityEditor'
import ServiceForm from '@/components/dashboard/ServiceForm'
import ServiceCard from '@/components/dashboard/ServiceCard'
import ManualBookingForm from '@/app/(dashboard)/bookings/ManualBookingForm'
import BrandingForm from '@/app/(dashboard)/my-page/BrandingForm'
import AvailabilityExceptions from '@/components/dashboard/AvailabilityExceptions'
import BookingSheet from '@/app/(dashboard)/bookings/BookingSheet'
import type { Booking } from '@/app/(dashboard)/bookings/BookingsTable'

const mocks = vi.hoisted(() => ({
  refresh: vi.fn(), saveShopDetails: vi.fn(), saveAvailability: vi.fn(),
  createService: vi.fn(), updateService: vi.fn(), cancelBooking: vi.fn(),
  savePrivateNotes: vi.fn(), rescheduleBookingAsOwner: vi.fn(), markBookingOutcome: vi.fn(),
  createManualBooking: vi.fn(), deleteService: vi.fn(), saveBranding: vi.fn(), saveChangeCutoff: vi.fn(),
  saveBlockedDateRange: vi.fn(), removeBlockedDate: vi.fn(), saveAvailabilityOverride: vi.fn(), removeAvailabilityOverride: vi.fn(),
}))
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: mocks.refresh }) }))
vi.mock('@/app/(dashboard)/my-page/actions', () => mocks)
vi.mock('@/app/(dashboard)/services/actions', () => mocks)
vi.mock('@/app/(dashboard)/bookings/actions', () => mocks)
const wrap = async (ui: React.ReactNode) => {
  const result = render(<ToastProvider>{ui}</ToastProvider>)
  // Wait for the initial dialog autofocus before typing into another field.
  await act(() => new Promise<void>(resolve => requestAnimationFrame(() => resolve())))
  return result
}
const shop = <ShopDetailsForm pageId="page-1" name="Original shop" description="Haircuts" phone="" email="" />
const booking: Booking = { id: 'booking-1', cancel_token: 'test', customer_name: 'Test customer', customer_email: 'test@example.com', customer_phone: null, customer_notes: null, private_notes: '', starts_at: '2020-01-06T10:00:00Z', ends_at: '2020-01-06T10:30:00Z', status: 'confirmed', price_pence: 2500, service: { name: 'Haircut' } }
beforeEach(() => { Object.values(mocks).forEach(fn => fn.mockReset()); Object.entries(mocks).forEach(([key, fn]) => { if (key !== 'refresh') fn.mockResolvedValue({ success: true }) }) })

describe('shop details', () => {
  it('clicking Save sends the edited fields and shows a success notification', async () => {
    await wrap(shop)
    const user = userEvent.setup()
    await user.clear(screen.getByLabelText('Shop name'))
    await user.type(screen.getByLabelText('Shop name'), 'Updated shop')
    await user.click(screen.getByRole('button', { name: 'Save shop details' }))
    await waitFor(() => expect(mocks.saveShopDetails).toHaveBeenCalledOnce())
    expect(mocks.saveShopDetails.mock.calls[0][0]).toBe('page-1')
    expect(Object.fromEntries(mocks.saveShopDetails.mock.calls[0][1])).toEqual({ business_name: 'Updated shop', description: 'Haircuts', phone: '', email: '' })
    expect(await screen.findByText('Shop details saved')).toBeTruthy()
    expect(mocks.refresh).toHaveBeenCalledOnce()
  })
  it('shows a server error without discarding the edit or refreshing', async () => {
    mocks.saveShopDetails.mockResolvedValue({ error: 'Database unavailable.' })
    await wrap(shop)
    await userEvent.click(screen.getByRole('button', { name: 'Save shop details' }))
    expect(await screen.findByRole('alert')).toBeTruthy()
    expect(screen.getAllByText('Database unavailable.').length).toBeGreaterThan(0)
    expect(mocks.refresh).not.toHaveBeenCalled()
  })
  it('disables repeat saves while pending and recovers after a network failure', async () => {
    let reject!: (error: Error) => void
    mocks.saveShopDetails.mockReturnValue(new Promise((_, fail) => { reject = fail }))
    await wrap(shop)
    await userEvent.click(screen.getByRole('button', { name: 'Save shop details' }))
    const button = screen.getByRole('button', {name:'Saving…'}) as HTMLButtonElement
    expect(button.disabled).toBe(true)
    await userEvent.click(button)
    expect(mocks.saveShopDetails).toHaveBeenCalledOnce()
    await act(async () => reject(new Error('Network offline')))
    expect(await screen.findByRole('alert')).toBeTruthy()
    expect((screen.getByRole('button', {name:'Save shop details'}) as HTMLButtonElement).disabled).toBe(false)
    expect((screen.getByLabelText('Shop name') as HTMLInputElement).value).toBe('Original shop')
  })
})

describe('availability and services', () => {
  it('submits changed hours and closed days while preserving an existing break', async () => {
    await wrap(<AvailabilityEditor bookingPageId="page-1" initialRules={[{day_of_week: 1, is_active: true, start_time: '09:00:00', end_time: '17:00:00', break_start: '12:00:00', break_end: '12:30:00'}]} />)
    fireEvent.change(screen.getByLabelText('Monday opens'), { target: { value: '10:00' } })
    await userEvent.click(screen.getByRole('switch', { name: 'Tuesday' }))
    await userEvent.click(screen.getByRole('button', { name: 'Save availability' }))
    await waitFor(() => expect(mocks.saveAvailability).toHaveBeenCalledOnce())
    const days = JSON.parse(mocks.saveAvailability.mock.calls[0][0].get('days'))
    expect(days[1]).toMatchObject({start_time: '10:00', break_start: '12:00', break_end: '12:30'})
    expect(days[2].is_active).toBe(false)
    expect(await screen.findByText('Availability saved')).toBeTruthy()
  })
  it('creates a service with its entered name, price and duration', async () => {
    const onSuccess = vi.fn()
    await wrap(<ServiceForm bookingPageId="page-1" onSuccess={onSuccess} />)
    const user = userEvent.setup()
    await user.type(screen.getByLabelText('Service Name'), 'Skin fade')
    await user.type(screen.getByLabelText('Price'), '30')
    await user.click(screen.getByRole('button', { name: 'Create service' }))
    await waitFor(() => expect(mocks.createService).toHaveBeenCalledOnce())
    expect(Object.fromEntries(mocks.createService.mock.calls[0][0])).toMatchObject({name:'Skin fade',price:'30',duration_minutes:'30',booking_page_id:'page-1'})
    expect(onSuccess).toHaveBeenCalledOnce()
    expect(await screen.findByText('Service added')).toBeTruthy()
  })
  it('edits a service through its sheet and shows feedback after closing', async () => {
    await wrap(<ServiceCard service={{id:'service-1',name:'Haircut',duration_minutes:30,price_pence:2500,description:null,booking_page_id:'page-1'}} />)
    await userEvent.click(screen.getByRole('button', {name:'Edit'}))
    await userEvent.clear(screen.getByLabelText('Service Name'))
    await userEvent.type(screen.getByLabelText('Service Name'), 'Skin fade')
    await userEvent.click(screen.getByRole('button', {name:'Save changes'}))
    expect(await screen.findByText('Service updated')).toBeTruthy()
    expect(Object.fromEntries(mocks.updateService.mock.calls[0][0])).toMatchObject({service_id:'service-1',name:'Skin fade',price:'25'})
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })
  it('keeps the service form and shows an accessible toast when saving fails', async () => {
    mocks.updateService.mockResolvedValue({error:'Try again later.'})
    await wrap(<ServiceCard service={{id:'service-1',name:'Haircut',duration_minutes:30,price_pence:2500,description:null,booking_page_id:'page-1'}} />)
    await userEvent.click(screen.getByRole('button', {name:'Edit'}))
    await userEvent.click(screen.getByRole('button', {name:'Save changes'}))
    expect(await screen.findByRole('alert')).toBeTruthy()
    expect(screen.getByRole('dialog')).toBeTruthy()
  })
  it('deletes a service only after confirmation', async () => {
    await wrap(<ServiceCard service={{id:'service-1',name:'Haircut',duration_minutes:30,price_pence:2500,description:null,booking_page_id:'page-1'}} />)
    await userEvent.click(screen.getByRole('button', {name:'Delete'}))
    expect(mocks.deleteService).not.toHaveBeenCalled()
    await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', {name:'Delete'}))
    expect(await screen.findByText('Service deleted')).toBeTruthy()
    expect(mocks.deleteService.mock.calls[0][0].get('service_id')).toBe('service-1')
  })
  it('shows an availability failure instead of a success notification', async () => {
    mocks.saveAvailability.mockResolvedValue({error:'Closing time must be after opening time.'})
    await wrap(<AvailabilityEditor bookingPageId="page-1" initialRules={[]} />)
    await userEvent.click(screen.getByRole('button', {name:'Save availability'}))
    expect(await screen.findByRole('alert')).toBeTruthy()
    expect(screen.queryByText('Availability saved')).toBeNull()
  })
})

describe('booking feedback', () => {
  it('keeps a visible confirmation after cancelling a booking and closing its panels', async () => {
    const onClose = vi.fn()
    await wrap(<BookingSheet booking={booking} onClose={onClose} canWriteNotes timezone="Europe/London" />)
    await userEvent.click(screen.getByRole('button', {name:'Cancel booking'}))
    await userEvent.click(screen.getAllByRole('button', {name:'Cancel booking'}).at(-1)!)
    await waitFor(() => expect(mocks.cancelBooking).toHaveBeenCalledWith('booking-1'))
    expect(await screen.findByText('Booking cancelled')).toBeTruthy()
    expect(onClose).toHaveBeenCalledOnce()
  })
  it('saves private notes with feedback while the sheet stays open', async () => {
    const onClose = vi.fn()
    await wrap(<BookingSheet booking={booking} onClose={onClose} canWriteNotes timezone="Europe/London" />)
    await userEvent.type(screen.getByLabelText('Private barber notes'), 'Use a number two guard')
    await userEvent.click(screen.getByRole('button', {name:'Save notes'}))
    expect(mocks.savePrivateNotes).toHaveBeenCalledWith('booking-1','Use a number two guard')
    expect(await screen.findByText('Notes saved')).toBeTruthy()
    expect(onClose).not.toHaveBeenCalled()
  })
  it('recovers from a rejected notes save without discarding the text', async () => {
    mocks.savePrivateNotes.mockRejectedValue(new Error('Offline'))
    const onClose = vi.fn()
    await wrap(<BookingSheet booking={booking} onClose={onClose} canWriteNotes timezone="Europe/London" />)
    fireEvent.change(screen.getByLabelText('Private barber notes'), {target:{value:'Keep these notes'}})
    await userEvent.click(screen.getByRole('button', {name:'Save notes'}))
    expect(await screen.findByRole('alert')).toBeTruthy()
    expect((screen.getByLabelText('Private barber notes') as HTMLTextAreaElement).value).toBe('Keep these notes')
    expect(onClose).not.toHaveBeenCalled()
  })
  it.each([['Mark completed','completed','Marked completed'],['Mark no-show','no_show','Marked no-show']])('handles %s with a lasting toast', async (label, outcome, title) => {
    const onClose = vi.fn()
    await wrap(<BookingSheet booking={booking} onClose={onClose} canWriteNotes timezone="Europe/London" />)
    await userEvent.click(screen.getByRole('button', {name:label}))
    expect(mocks.markBookingOutcome).toHaveBeenCalledWith('booking-1',outcome)
    expect(await screen.findByText(title)).toBeTruthy()
    expect(onClose).toHaveBeenCalledOnce()
    expect(mocks.refresh).toHaveBeenCalledOnce()
  })
  it('keeps the booking open if cancellation fails', async () => {
    mocks.cancelBooking.mockResolvedValue({error:'Unable to cancel.'})
    const onClose = vi.fn()
    await wrap(<BookingSheet booking={booking} onClose={onClose} canWriteNotes timezone="Europe/London" />)
    await userEvent.click(screen.getByRole('button', {name:'Cancel booking'}))
    await userEvent.click(screen.getAllByRole('button', {name:'Cancel booking'}).at(-1)!)
    expect(await screen.findByText('Could not update booking')).toBeTruthy()
    expect(onClose).not.toHaveBeenCalled()
    expect(mocks.refresh).not.toHaveBeenCalled()
  })
})

async function chooseDateAndTime() {
  await userEvent.click(screen.getByRole('button', {name:'Date'}))
  const day = new Date().getDate()
  const grid = await screen.findByRole('grid')
  await userEvent.click(within(grid).getByRole('button', {name:new RegExp(` ${day}(st|nd|rd|th)?,`)}))
  await userEvent.click(screen.getByRole('combobox', {name:'Time hour'}))
  await userEvent.click(await screen.findByRole('option', {name:'10'}))
  await userEvent.click(screen.getByRole('combobox', {name:'Time minute'}))
  await userEvent.click(await screen.findByRole('option', {name:'30'}))
}

describe('manual appointments and rescheduling', () => {
  it('shows a service name and submits the selected service ID, date and time', async () => {
    await wrap(<ManualBookingForm services={[{id:'service-1',name:'Skin fade'}]} timezone="Europe/London" defaultOpen />)
    screen.getByRole('combobox', {name:'Service'}).focus()
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.click(await screen.findByRole('option', {name:'Skin fade'}))
    expect(screen.getByRole('combobox', {name:'Service'}).textContent).toContain('Skin fade')
    await userEvent.type(screen.getByLabelText('Customer name'), 'Example customer')
    await userEvent.type(screen.getByLabelText('Customer email'), 'customer@example.com')
    await chooseDateAndTime()
    await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', {name:'Add appointment'}))
    expect(await screen.findByText('Appointment added')).toBeTruthy()
    const payload = Object.fromEntries(mocks.createManualBooking.mock.calls[0][0])
    expect(payload).toMatchObject({service_id:'service-1',customer_name:'Example customer',customer_email:'customer@example.com'})
    expect(payload.starts_at).toMatch(/^\d{4}-\d{2}-\d{2}T10:30$/)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })
  it('reschedules using the actual calendar and time controls', async () => {
    const onClose = vi.fn()
    await wrap(<BookingSheet booking={booking} onClose={onClose} canWriteNotes timezone="Europe/London" />)
    await chooseDateAndTime()
    await userEvent.click(screen.getByRole('button', {name:'Save new time'}))
    expect(mocks.rescheduleBookingAsOwner).toHaveBeenCalledWith('booking-1',expect.stringMatching(/T10:30$/))
    expect(await screen.findByText('Appointment moved')).toBeTruthy()
    expect(onClose).toHaveBeenCalledOnce()
  })
})

describe('branding and availability exceptions', () => {
  it('saves a chosen brand colour and confirms the change', async () => {
    await wrap(<BrandingForm initialColor="#0c0a09" initialLogoUrl={null} preview={{businessName:'Test shop',businessType:'barber',slug:'test-shop',description:'',services:[],accent:'#0c0a09',showSlotlyFooter:false}} />)
    await userEvent.click(screen.getByRole('button', {name:'Forest'}))
    await userEvent.click(screen.getByRole('button', {name:'Save branding'}))
    expect(await screen.findByText('Branding saved')).toBeTruthy()
    expect(mocks.saveBranding.mock.calls[0][0].get('accent_color')).toBe('#14532d')
  })
  it('saves the change cutoff with feedback', async () => {
    await wrap(<AvailabilityExceptions pageId="page-1" timezone="Europe/London" initialCutoff={12} blockedDates={[]} overrides={[]} />)
    const cutoff = screen.getByRole('combobox', {name:'Hours before appointment'})
    cutoff.focus()
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.click(await screen.findByRole('option', {name:'24 hours before'}))
    await userEvent.click(screen.getByRole('button', {name:'Save cutoff'}))
    expect(mocks.saveChangeCutoff).toHaveBeenCalledWith('page-1',24)
    expect(screen.getAllByText('Change cutoff saved.').length).toBeGreaterThan(0)
  })
})
