'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, CreditCard, DollarSign, TrendingUp, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ConnectButton } from '@/components/ConnectButton'
import { PaymentProvider, Merchant } from '@/types'

const mockProviders: PaymentProvider[] = [
  {
    name: 'Stripe',
    type: 'stripe',
    isConnected: false,
    connectUrl: '/api/stripe/connect',
    disconnectUrl: '/api/stripe/disconnect'
  },
  {
    name: 'PayPal',
    type: 'paypal',
    isConnected: true,
    connectUrl: '/api/paypal/connect',
    disconnectUrl: '/api/paypal/disconnect'
  },
  {
    name: 'Crypto (Bitcoin)',
    type: 'crypto',
    isConnected: false,
    connectUrl: '/api/crypto/connect',
    disconnectUrl: '/api/crypto/disconnect'
  }
]

const mockMerchant: Merchant = {
  id: 'merchant_123',
  name: 'Demo Merchant',
  email: 'merchant@example.com',
  connectedPaymentMethods: [],
  totalRevenue: 12450.75,
  totalTransactions: 89
}

export default function MerchantDashboard() {
  const [providers, setProviders] = useState<PaymentProvider[]>(mockProviders)
  const [merchant] = useState<Merchant>(mockMerchant)

  const handleConnect = async (provider: PaymentProvider): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock success/failure (90% success rate)
    const success = Math.random() > 0.1
    
    if (success) {
      setProviders(prev => 
        prev.map(p => 
          p.type === provider.type 
            ? { ...p, isConnected: true }
            : p
        )
      )
    }
    
    return success
  }

  const handleDisconnect = async (provider: PaymentProvider): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setProviders(prev => 
      prev.map(p => 
        p.type === provider.type 
          ? { ...p, isConnected: false }
          : p
      )
    )
    
    return true
  }

  const connectedCount = providers.filter(p => p.isConnected).length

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
                <span className="text-xl font-bold text-gray-900">PayFlex Dashboard</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/checkout">
                <Button variant="outline">Test Checkout</Button>
              </Link>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {merchant.name}!
          </h1>
          <p className="text-gray-600">
            Manage your payment methods and track your transactions
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${merchant.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +12.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{merchant.totalTransactions}</div>
              <p className="text-xs text-muted-foreground">
                +8.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Connected Methods</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{connectedCount}/3</div>
              <p className="text-xs text-muted-foreground">
                Payment methods active
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Payment Methods Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Methods</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((provider) => (
              <ConnectButton
                key={provider.type}
                provider={provider}
                onConnect={handleConnect}
                onDisconnect={handleDisconnect}
              />
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks to manage your PayFlex account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/checkout">
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Test Payment Flow
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="h-4 w-4 mr-2" />
                Account Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}