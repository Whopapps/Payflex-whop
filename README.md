# PayFlex MVP

A production-ready MVP payment solution built specifically for Whop sellers. PayFlex simplifies payment processing with support for Stripe, PayPal, and Crypto payments in a minimal, polished interface.

## 🚀 Features

- **Multiple Payment Methods**: Support for Stripe, PayPal, and Crypto (Bitcoin)
- **Merchant Dashboard**: Easy payment method management and transaction tracking
- **Buyer Checkout UI**: Streamlined payment experience for customers
- **Mock API Integration**: Simulated payment processing for testing
- **Responsive Design**: Works perfectly on desktop and mobile
- **TypeScript**: Full type safety throughout the application
- **Modern UI**: Built with TailwindCSS and shadcn/ui components

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion (optional)
- **State Management**: React Query
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd payflex-mvp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update the `.env.local` file with your configuration:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
   NEXT_PUBLIC_APP_NAME=PayFlex
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### For Merchants

1. **Access the Dashboard**
   - Navigate to `/merchant` or click "Merchant Dashboard" from the home page
   - View your revenue and transaction statistics
   - Connect/disconnect payment methods (Stripe, PayPal, Crypto)

2. **Connect Payment Methods**
   - Click "Connect" on any payment provider card
   - The system will simulate the connection process
   - Once connected, you can start accepting payments

3. **Test Payment Flow**
   - Use the "Test Checkout" button to simulate a customer payment
   - Experience the complete payment flow from selection to completion

### For Buyers

1. **Access Checkout**
   - Navigate to `/checkout` or click "Try Demo Checkout" from the home page
   - View the demo product and pricing
   - Select your preferred payment method

2. **Complete Payment**
   - Choose from Stripe (Credit Card), PayPal, or Crypto
   - Click "Pay" to process the payment
   - View the success page with transaction details

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── stripe/        # Stripe mock endpoints
│   │   ├── paypal/        # PayPal mock endpoints
│   │   ├── crypto/        # Crypto mock endpoints
│   │   └── payment/       # Payment processing
│   ├── merchant/          # Merchant dashboard page
│   ├── checkout/          # Checkout page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   └── providers.tsx      # React Query provider
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── PaymentSelector.tsx
│   ├── ConnectButton.tsx
│   └── PaymentSuccess.tsx
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
└── hooks/                # Custom React hooks
```

## 🔧 API Endpoints

### Payment Provider Management

- `POST /api/stripe/connect` - Connect Stripe account
- `POST /api/stripe/disconnect` - Disconnect Stripe account
- `POST /api/paypal/connect` - Connect PayPal account
- `POST /api/paypal/disconnect` - Disconnect PayPal account
- `POST /api/crypto/connect` - Connect crypto wallet
- `POST /api/crypto/disconnect` - Disconnect crypto wallet

### Payment Processing

- `POST /api/payment/process` - Process payment transaction

## 🎨 Customization

### Styling
- Modify `src/app/globals.css` for global styles
- Update `tailwind.config.ts` for theme customization
- Customize component styles in individual component files

### Payment Methods
- Add new payment providers in `src/types/index.ts`
- Create new API endpoints in `src/app/api/`
- Update the `PaymentSelector` component for new methods

### UI Components
- All UI components use shadcn/ui and can be customized
- Add new components in `src/components/`
- Follow the existing pattern for consistency

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
1. Build the application: `npm run build`
2. Start the production server: `npm start`
3. Configure your hosting platform accordingly

## 🔒 Security Notes

- This is a demo application with mock APIs
- In production, implement proper authentication and authorization
- Use real payment provider APIs with proper security measures
- Implement proper error handling and logging
- Add rate limiting and input validation

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

---

**Built with ❤️ for Whop sellers**