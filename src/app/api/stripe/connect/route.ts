import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock success response
    return NextResponse.json({
      success: true,
      data: {
        connected: true,
        accountId: 'acct_mock_stripe_' + Date.now(),
        message: 'Stripe account connected successfully'
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to connect Stripe account'
    }, { status: 500 })
  }
}