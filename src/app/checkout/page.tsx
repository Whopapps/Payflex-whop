'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PaymentSelector } from '@/components/PaymentSelector'
import { PaymentSuccess } from '@/components/PaymentSuccess'

type CheckoutStep = 'payment' | 'success'

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('payment')
  const [transactionData, setTransactionData] = useState<{
    id: string
    amount: number
    currency: string
    paymentMethod: string
  } | null>(null)

  const handlePaymentComplete = (success: boolean, transactionId?: string) => {
    if (success && transactionId) {
      setTransactionData({
        id: transactionId,
        amount: 99.99,
        currency: 'USD',
        paymentMethod: 'Credit Card'
      })
      setCurrentStep('success')
    } else {
      // Handle payment failure
      alert('Payment failed. Please try again.')
    }
  }

  const handleNewPayment = () => {
    setCurrentStep('payment')
    setTransactionData(null)
  }

  const handleViewDashboard = () => {
    window.location.href = '/merchant'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">PayFlex Checkout</span>
              </div>
            </div>
            <Link href="/merchant">
              <Button variant="outline">Merchant Dashboard</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {currentStep === 'payment' && (
            <div className="space-y-8">
              {/* Demo Product Info */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Demo Product</h2>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Premium Whop Membership</h3>
                    <p className="text-gray-600">Access to exclusive content and features</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">$99.99</div>
                    <div className="text-sm text-gray-500">One-time payment</div>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>$99.99</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Processing fee</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2 mt-2">
                    <span>Total</span>
                    <span>$99.99</span>
                  </div>
                </div>
              </div>

              {/* Payment Selector */}
              <PaymentSelector
                amount={99.99}
                currency="USD"
                onPaymentMethodSelect={(method) => {
                  console.log('Selected payment method:', method)
                }}
                onPaymentComplete={handlePaymentComplete}
              />
            </div>
          )}

          {currentStep === 'success' && transactionData && (
            <PaymentSuccess
              transactionId={transactionData.id}
              amount={transactionData.amount}
              currency={transactionData.currency}
              paymentMethod={transactionData.paymentMethod}
              onNewPayment={handleNewPayment}
              onViewDashboard={handleViewDashboard}
            />
          )}
        </div>
      </div>
    </div>
  )
}