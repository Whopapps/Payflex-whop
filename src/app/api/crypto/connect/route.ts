import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock success response
    return NextResponse.json({
      success: true,
      data: {
        connected: true,
        walletAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
        message: 'Crypto wallet connected successfully'
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to connect crypto wallet'
    }, { status: 500 })
  }
}