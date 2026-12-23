'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    question: 'How does Slotly work for barbers?',
    answer:
      'Sign up for free, enter your barbershop name, add your cuts with durations and prices, and set your weekly working hours. Slotly gives you a personal booking page link where customers choose their service and pick an open time slot — and every confirmed booking appears straight in your dashboard.',
  },
  {
    question: 'Can I put my booking link in my Instagram bio?',
    answer:
      'Yes. As soon as you publish your page, you get a clean link (like slotlyapp.uk/book/your-shop) that you can paste into your Instagram bio, story links, WhatsApp profile or quick replies.',
  },
  {
    question: 'Do my customers need to download an app?',
    answer:
      'No. Customers tap your link and book straight in their phone browser — no app download, no account creation, and no passwords to remember.',
  },
  {
    question: 'Can I manage my own services and prices?',
    answer:
      'Yes. You have full control over your service menu. Add, edit or remove services anytime with your own titles, appointment lengths (in minutes) and prices in pounds.',
  },
  {
    question: 'Will I receive notifications when someone books?',
    answer:
      'Yes. Whenever a customer completes a booking, Slotly automatically emails you the appointment details — including the customer name, haircut, date, time and price — and sends the customer a confirmation email too.',
  },
  {
    question: 'Can customers cancel appointments?',
    answer:
      'Yes. Every customer confirmation email includes a secure cancellation link. If they cancel, the booking updates in your dashboard and that time slot automatically opens back up for someone else to book. You can also cancel appointments yourself from your dashboard.',
  },
  {
    question: 'Is there a free plan?',
    answer:
      'Yes. Slotly Free is £0/month with no card required. It includes up to 100 bookings per month, your personal booking page, services, prices and availability, customer and owner confirmations, and customer cancellation links.',
  },
  {
    question: 'Can I cancel Pro whenever I want?',
    answer:
      'Yes. Slotly Pro (£9/month) is billed monthly through Stripe with no contract. You can manage your payment method or cancel anytime from the Billing page in your dashboard.',
  },
] as const

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
      {FAQS.map((faq, index) => {
        const isOpen = openIndex === index
        const panelId = `faq-panel-${index}`
        const buttonId = `faq-button-${index}`

        return (
          <div key={faq.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-stone-50 sm:px-6"
              >
                <span className="text-base font-semibold text-stone-950">
                  {faq.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={
                    isOpen
                      ? 'size-5 shrink-0 rotate-180 text-amber-600 transition-transform duration-200'
                      : 'size-5 shrink-0 text-stone-400 transition-transform duration-200'
                  }
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 pb-5 pr-12 text-sm leading-7 text-stone-600 sm:px-6"
              >
                {faq.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
