# Workflow checks

`npm run test:workflows` exercises the real forms, shadcn controls, calendars and toast provider in jsdom. Only server-action and navigation boundaries are mocked. It covers success, errors, pending saves, service management, manual appointments, cancellation, rescheduling, notes, branding, availability, shop ownership and route protection.

`npm run test:plans` checks entitlements, time-zone boundaries, subscription rules, branding contrast and booking buffers.

`npm run test:browser` serves the real owner components at `http://127.0.0.1:3002` with local test actions. Use the failure checkbox to check errors and the payload disclosure to inspect submitted values. This separate Vite app has no credentials, makes no production writes and is not a Next.js route. It does not prove database persistence, email delivery or payment processing.

Before launch, also check the deployed app with a signed-in account: save and reload shop details and availability, create/edit a service, create a labelled test appointment, verify both emails and automatic dashboard updates, reschedule and cancel it, and verify its slot becomes available again. Check public booking, onboarding and legal links while signed out. Live Stripe checkout and portal require the final live configuration and separate payment testing.
