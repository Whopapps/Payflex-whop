import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Mock success response
    return NextResponse.json({
      success: true,
      data: {
        connected: false,
        message: 'Stripe account disconnected successfully'
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to disconnect Stripe account'
    }, { status: 500 })
  }
}