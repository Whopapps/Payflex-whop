import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1200))
    
    // Mock success response
    return NextResponse.json({
      success: true,
      data: {
        connected: true,
        accountId: 'paypal_mock_' + Date.now(),
        message: 'PayPal account connected successfully'
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to connect PayPal account'
    }, { status: 500 })
  }
}