'use client'

import { CheckCircle, Copy, ExternalLink, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface PaymentSuccessProps {
  transactionId: string
  amount: number
  currency: string
  paymentMethod: string
  onNewPayment: () => void
  onViewDashboard: () => void
}

export function PaymentSuccess({ 
  transactionId, 
  amount, 
  currency, 
  paymentMethod, 
  onNewPayment, 
  onViewDashboard 
}: PaymentSuccessProps) {
  const copyTransactionId = () => {
    navigator.clipboard.writeText(transactionId)
    // You could add a toast notification here
  }

  const downloadReceipt = () => {
    // Mock receipt download
    const receiptData = {
      transactionId,
      amount,
      currency,
      paymentMethod,
      timestamp: new Date().toISOString(),
      status: 'completed'
    }
    
    const blob = new Blob([JSON.stringify(receiptData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `receipt-${transactionId}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <div className="text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
        <p className="text-gray-600">Your payment has been processed successfully</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Transaction Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Amount</span>
            <span className="font-semibold">{currency} {amount.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Payment Method</span>
            <span className="font-semibold">{paymentMethod}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Transaction ID</span>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-sm">{transactionId}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={copyTransactionId}
                className="h-6 w-6 p-0"
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Status</span>
            <span className="text-green-600 font-semibold">Completed</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Date</span>
            <span className="text-sm">{new Date().toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Button 
          onClick={downloadReceipt}
          variant="outline" 
          className="w-full"
        >
          <Download className="h-4 w-4 mr-2" />
          Download Receipt
        </Button>
        
        <div className="grid grid-cols-2 gap-3">
          <Button 
            onClick={onNewPayment}
            variant="outline"
            className="w-full"
          >
            New Payment
          </Button>
          <Button 
            onClick={onViewDashboard}
            className="w-full"
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            Dashboard
          </Button>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500">
        <p>Thank you for using PayFlex!</p>
        <p>Your payment is secure and encrypted</p>
      </div>
    </div>
  )
}