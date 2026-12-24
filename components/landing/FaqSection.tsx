'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'

const FAQS = [
  {
    question: 'How does Slotly work for barbers?',
    answer:
      'Add your services, prices and working hours, then share your link. Clients pick a cut and open slot online, and it lands straight in your dashboard.',
  },
  {
    question: 'Can I put my booking link in my Instagram bio?',
    answer:
      'Yes — paste your personal link (slotlyapp.uk/book/your-shop) into your Instagram bio, stories, WhatsApp or quick replies.',
  },
  {
    question: 'Do my customers need to download an app?',
    answer:
      'No. Clients book straight in their phone browser in seconds with no app or account required.',
  },
  {
    question: 'Can I manage my own services and prices?',
    answer:
      'Yes. Add, edit or remove haircuts, durations and prices anytime from your dashboard.',
  },
  {
    question: 'Will I receive notifications when someone books?',
    answer:
      'Yes. Both you and your customer automatically receive an email confirmation the moment a slot is booked.',
  },
  {
    question: 'Can customers cancel appointments?',
    answer:
      'Yes. Every confirmation email includes a cancellation link that automatically reopens the slot in your diary.',
  },
  {
    question: 'Does Slotly handle payments or deposits?',
    answer:
      'No. Slotly handles appointment bookings only. Payments, deposits and refunds are arranged directly between you and your customer.',
  },
  {
    question: 'Is there a free plan?',
    answer:
      'Yes — £0/month with no card required, including up to 30 bookings per month, your booking page, confirmations and cancellation links.',
  },
  {
    question: 'Can I cancel Pro whenever I want?',
    answer:
      'Yes. Pro is £9/month with no contract and can be cancelled anytime from your Billing page.',
  },
] as const

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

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
                className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:opacity-80 sm:py-5"
              >
                <span className="text-sm font-medium text-foreground sm:text-[15px]">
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
                className="max-w-2xl pb-4 text-sm leading-6 text-muted-foreground sm:pb-5"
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
