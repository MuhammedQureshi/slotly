'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'

const FAQS = [
  {
    question: 'How does Slotly work for barbers?',
    answer:
      'Create your free account, add your barber services, prices and weekly availability, and get your personal booking link. Customers choose their haircut and pick an open slot online — and every booking appears straight in your Slotly dashboard.',
  },
  {
    question: 'Can I put my booking link in my Instagram bio?',
    answer:
      'Yes. As soon as you create your page, you get a clean link (such as slotlyapp.uk/book/your-name) that you can paste into your Instagram bio, story link stickers, WhatsApp profile or quick replies.',
  },
  {
    question: 'Do my customers need to download an app?',
    answer:
      'No. Customers tap your link from Instagram or WhatsApp, book straight in their phone browser, and receive confirmation by email — no app download or account required.',
  },
  {
    question: 'Can I manage my own services and prices?',
    answer:
      'Yes. You control your full service menu from your dashboard — add, edit or remove services anytime with your own titles, durations and prices.',
  },
  {
    question: 'Will I receive notifications when someone books?',
    answer:
      'Yes. Whenever a customer books an appointment, Slotly emails you the appointment details automatically and sends a confirmation email to the customer.',
  },
  {
    question: 'Can customers cancel appointments?',
    answer:
      'Yes. Every confirmation email includes a secure cancellation link. If a customer cancels, your diary updates and that slot becomes available again automatically.',
  },
  {
    question: 'Is there a free plan?',
    answer:
      'Yes. Slotly Free is £0/month with no card required and includes up to 100 bookings per month, your personal booking page, services, prices and availability, confirmations and cancellation links.',
  },
  {
    question: 'Can I cancel Pro whenever I want?',
    answer:
      'Yes. Slotly Pro is £9/month with no contract. You can manage or cancel your subscription anytime directly from your Billing page. Customers continue paying you directly for haircuts.',
  },
] as const

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-background px-6 sm:px-8">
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
                className="flex w-full items-center justify-between gap-4 py-5 text-left transition hover:opacity-80"
              >
                <span className="text-sm font-medium text-foreground sm:text-base">
                  {faq.question}
                </span>
                <Plus
                  aria-hidden="true"
                  className={
                    isOpen
                      ? 'size-4 shrink-0 rotate-45 text-foreground transition-transform duration-200'
                      : 'size-4 shrink-0 text-muted-foreground transition-transform duration-200'
                  }
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="max-w-2xl pb-5 text-sm leading-7 text-muted-foreground"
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
