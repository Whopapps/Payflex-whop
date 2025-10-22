# PayFlex — Whop Payment MVP

Minimal, production-ready MVP that unifies Stripe, PayPal, and Crypto for Whop sellers. Includes a landing page, merchant dashboard (connect payment methods), buyer checkout, and mock API integrations.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS (v4) + shadcn/ui components
- React Query for simple client state/data
- Framer Motion for light animations

## Quickstart
```bash
npm install
cp .env.example .env
npm run dev
# open http://localhost:3000
```

## Features
- Landing page with CTA to Dashboard and Checkout
- Merchant Dashboard: connect Stripe, PayPal, Crypto (mock API)
- Buyer Checkout: choose method and simulate payment
- Mock API endpoints for stripe, paypal, crypto
- `.env.example` to toggle success/failure responses

## Routes
- `/` — Landing
- `/dashboard` — Merchant Dashboard
- `/checkout` — Buyer Checkout
- `/api/merchant/connect/[provider]` — mock connect/disconnect
- `/api/checkout/{stripe|paypal|crypto}` — mock payments

## Environment
Copy `.env.example` to `.env` and adjust:
- `PAYFLEX_FORCE_FAIL` — fail all requests
- `PAYFLEX_STRIPE_FAIL`, `PAYFLEX_PAYPAL_FAIL`, `PAYFLEX_CRYPTO_FAIL` — per-provider failures
- `PAYFLEX_CONNECT_FAIL_PROVIDERS` — comma-separated list to fail connect flow

## Dev scripts
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — lint

## Notes
- All payment and connect flows are mocked. No external credentials required.
- This MVP focuses on clarity and polish suitable for a quick demo.
