'use client'

import { useState } from 'react'
import { CreditCard, Wallet, Coins, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PaymentMethod } from '@/types'

interface PaymentSelectorProps {
  amount: number
  currency: string
  onPaymentMethodSelect: (method: PaymentMethod) => void
  onPaymentComplete: (success: boolean, transactionId?: string) => void
}

const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'stripe',
    type: 'stripe',
    name: 'Credit Card (Stripe)',
    isConnected: true,
    icon: '💳'
  },
  {
    id: 'paypal',
    type: 'paypal',
    name: 'PayPal',
    isConnected: true,
    icon: '🅿️'
  },
  {
    id: 'crypto',
    type: 'crypto',
    name: 'Crypto (Bitcoin)',
    isConnected: true,
    icon: '₿'
  }
]

export function PaymentSelector({ amount, currency, onPaymentMethodSelect, onPaymentComplete }: PaymentSelectorProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async () => {
    if (!selectedMethod) return

    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock success/failure (80% success rate)
    const success = Math.random() > 0.2
    const transactionId = success ? `txn_${Date.now()}` : undefined
    
    onPaymentComplete(success, transactionId)
    setIsProcessing(false)
  }

  const getMethodIcon = (type: string) => {
    switch (type) {
      case 'stripe':
        return <CreditCard className="h-6 w-6" />
      case 'paypal':
        return <Wallet className="h-6 w-6" />
      case 'crypto':
        return <Coins className="h-6 w-6" />
      default:
        return <CreditCard className="h-6 w-6" />
    }
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Complete Payment</h2>
        <p className="text-gray-600">Choose your preferred payment method</p>
        <div className="text-3xl font-bold text-blue-600 mt-4">
          {currency} {amount.toFixed(2)}
        </div>
      </div>

      <div className="space-y-3">
        {mockPaymentMethods.map((method) => (
          <Card 
            key={method.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedMethod?.id === method.id 
                ? 'ring-2 ring-blue-500 bg-blue-50' 
                : 'hover:bg-gray-50'
            }`}
            onClick={() => setSelectedMethod(method)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{method.icon}</div>
                  <div>
                    <div className="font-medium">{method.name}</div>
                    <div className="text-sm text-gray-500">
                      {method.isConnected ? 'Connected' : 'Not connected'}
                    </div>
                  </div>
                </div>
                {selectedMethod?.id === method.id && (
                  <div className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button 
        onClick={handlePayment}
        disabled={!selectedMethod || isProcessing}
        className="w-full"
        size="lg"
      >
        {isProcessing ? (
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>Processing...</span>
          </div>
        ) : (
          `Pay ${currency} ${amount.toFixed(2)}`
        )}
      </Button>

      <div className="text-center text-sm text-gray-500">
        <p>🔒 Your payment is secure and encrypted</p>
        <p>Powered by PayFlex</p>
      </div>
    </div>
  )
}