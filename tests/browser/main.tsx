import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@/app/globals.css'
import { ToastProvider } from '@/components/ui/toast'
import { Button } from '@/components/ui/button'
import ShopDetailsForm from '@/components/dashboard/ShopDetailsForm'
import AvailabilityEditor from '@/components/dashboard/AvailabilityEditor'
import ServiceCard from '@/components/dashboard/ServiceCard'
import ManualBookingForm from '@/app/(dashboard)/bookings/ManualBookingForm'
import BookingSheet from '@/app/(dashboard)/bookings/BookingSheet'
import type { Booking } from '@/app/(dashboard)/bookings/BookingsTable'

const booking: Booking = {id:'test-booking',cancel_token:'test-token',customer_name:'Example customer',customer_email:'example@example.com',customer_phone:null,customer_notes:null,private_notes:'',starts_at:'2020-01-06T10:00:00Z',ends_at:'2020-01-06T10:30:00Z',status:'confirmed',price_pence:2500,service:{name:'Haircut'}}
function App() {
  const [section,setSection] = useState('Shop details')
  const [showBooking,setShowBooking] = useState(false)
  const [saved,setSaved] = useState(sessionStorage.getItem('last-test-save') ?? '')
  useEffect(() => {
    const update = () => setSaved(sessionStorage.getItem('last-test-save') ?? '')
    window.addEventListener('test-save',update)
    return () => window.removeEventListener('test-save',update)
  },[])
  return <ToastProvider><main className="owner-app min-h-screen p-5 sm:p-10">
    <div className="mx-auto max-w-3xl space-y-6">
      <div><h1 className="text-2xl font-semibold">Owner workflow checks</h1><p className="mt-2 text-sm text-muted-foreground">Real components with local sample data. No customer data or emails.</p></div>
      <nav className="flex flex-wrap gap-2">{['Shop details','Availability','Services','Appointments'].map(item => <Button key={item} variant={section === item ? 'default':'outline'} onClick={() => setSection(item)}>{item}</Button>)}</nav>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" onChange={event => sessionStorage.setItem('test-failure',String(event.target.checked))} defaultChecked={sessionStorage.getItem('test-failure') === 'true'} /> Simulate a failed save</label>
      {section === 'Shop details' && <ShopDetailsForm pageId="test-page" name="Example Barbers" description="Haircuts and beard trims." phone="" email="" />}
      {section === 'Availability' && <AvailabilityEditor bookingPageId="test-page" initialRules={[]} />}
      {section === 'Services' && <ServiceCard service={{id:'test-service',name:'Haircut',duration_minutes:30,price_pence:2500,description:'Haircut and finish',booking_page_id:'test-page'}} />}
      {section === 'Appointments' && <><ManualBookingForm timezone="Europe/London" services={[{id:'test-service',name:'Haircut'},{id:'test-service-2',name:'Beard trim'}]} /><Button variant="outline" onClick={() => setShowBooking(true)}>View sample booking</Button><BookingSheet booking={showBooking ? booking : null} onClose={() => setShowBooking(false)} canWriteNotes timezone="Europe/London" /></>}
      <details className="text-sm"><summary>Last submitted payload</summary><pre className="mt-3 overflow-auto rounded border bg-card p-4">{saved ? JSON.stringify(JSON.parse(saved),null,2) : 'Nothing saved yet.'}</pre></details>
    </div>
  </main></ToastProvider>
}
createRoot(document.getElementById('root')!).render(<App />)
