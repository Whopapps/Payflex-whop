## PayFlex – Minimal payments MVP for Whop sellers

PayFlex is a production-ready MVP built with Next.js (App Router) + TypeScript, TailwindCSS + shadcn/ui. It provides a polished demo experience with mocked integrations for Stripe, PayPal, and Crypto.

### Features
- Landing page with CTA and product highlights
- Merchant Dashboard to connect payment methods (mocked)
- Buyer Checkout UI with Stripe/PayPal/Crypto options (mocked)
- Mock API routes emulating success/failure responses
- Theme, navbar, Sonner toaster, and shadcn/ui components

### Tech Stack
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Sonner for toasts, lucide-react icons
- Optional Framer Motion ready for UX polish

### Getting Started
1) Install dependencies:
```bash
npm install
```
2) Copy environment example:
```bash
cp .env.example .env.local
```
3) Run the dev server:
```bash
npm run dev
```
4) Open `http://localhost:3000`.

### App Structure
- `src/app` – App Router pages and API routes
- `src/components` – UI components, including `PaymentSelector.tsx`, `ConnectButton.tsx`, `PaymentSuccess.tsx`
- `src/components/ui` – shadcn/ui primitives
- `src/app/api` – Mock API routes for connect and pay

### Mock API Endpoints
- `POST /api/connect/[provider]` where provider ∈ stripe|paypal|crypto
  - Returns `{ status: "connected" }` or error
- `POST /api/pay/[method]` where method ∈ stripe|paypal|crypto
  - Body: `{ amount: number }`
  - Returns `{ status: "succeeded", id }` or error

### Pages
- `/` – Landing
- `/dashboard` – Merchant dashboard
- `/checkout` – Buyer checkout

### Notes
- All payment and connect flows are mocked for demo purposes.
- Replace mocked routes with real integrations when ready.

### License
MIT
