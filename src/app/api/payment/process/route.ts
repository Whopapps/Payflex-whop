import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, currency, paymentMethod } = body
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock payment processing (80% success rate)
    const success = Math.random() > 0.2
    
    if (success) {
      const transactionId = `txn_${paymentMethod}_${Date.now()}`
      
      return NextResponse.json({
        success: true,
        data: {
          transactionId,
          status: 'completed',
          amount,
          currency,
          paymentMethod,
          timestamp: new Date().toISOString()
        }
      })
    } else {
      return NextResponse.json({
        success: false,
        error: 'Payment processing failed',
        data: {
          status: 'failed',
          amount,
          currency,
          paymentMethod,
          timestamp: new Date().toISOString()
        }
      }, { status: 400 })
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Invalid payment request'
    }, { status: 400 })
  }
}