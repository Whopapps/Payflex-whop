'use client'

import { useState } from 'react'
import { Check, ExternalLink, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PaymentProvider } from '@/types'

interface ConnectButtonProps {
  provider: PaymentProvider
  onConnect: (provider: PaymentProvider) => Promise<boolean>
  onDisconnect: (provider: PaymentProvider) => Promise<boolean>
}

export function ConnectButton({ provider, onConnect, onDisconnect }: ConnectButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const [isDisconnecting, setIsDisconnecting] = useState(false)

  const handleConnect = async () => {
    setIsConnecting(true)
    try {
      const success = await onConnect(provider)
      if (success) {
        // Provider connection state will be updated by parent component
      }
    } catch (error) {
      console.error('Connection failed:', error)
    } finally {
      setIsConnecting(false)
    }
  }

  const handleDisconnect = async () => {
    setIsDisconnecting(true)
    try {
      const success = await onDisconnect(provider)
      if (success) {
        // Provider disconnection state will be updated by parent component
      }
    } catch (error) {
      console.error('Disconnection failed:', error)
    } finally {
      setIsDisconnecting(false)
    }
  }

  const getProviderIcon = (type: string) => {
    switch (type) {
      case 'stripe':
        return '💳'
      case 'paypal':
        return '🅿️'
      case 'crypto':
        return '₿'
      default:
        return '💳'
    }
  }

  const getProviderColor = (type: string) => {
    switch (type) {
      case 'stripe':
        return 'from-blue-500 to-purple-600'
      case 'paypal':
        return 'from-blue-600 to-yellow-500'
      case 'crypto':
        return 'from-orange-500 to-yellow-500'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center space-x-3">
          <div className={`h-12 w-12 rounded-lg bg-gradient-to-r ${getProviderColor(provider.type)} flex items-center justify-center text-white text-xl`}>
            {getProviderIcon(provider.type)}
          </div>
          <div>
            <CardTitle className="text-lg">{provider.name}</CardTitle>
            <CardDescription>
              {provider.isConnected ? 'Connected and ready to accept payments' : 'Connect to start accepting payments'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {provider.isConnected ? (
              <>
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <span className="text-sm text-green-600 font-medium">Connected</span>
              </>
            ) : (
              <>
                <div className="h-2 w-2 rounded-full bg-gray-400"></div>
                <span className="text-sm text-gray-500">Not connected</span>
              </>
            )}
          </div>
          
          {provider.isConnected ? (
            <Button
              variant="outline"
              onClick={handleDisconnect}
              disabled={isDisconnecting}
              className="text-red-600 border-red-200 hover:bg-red-50"
            >
              {isDisconnecting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              Disconnect
            </Button>
          ) : (
            <Button
              onClick={handleConnect}
              disabled={isConnecting}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              {isConnecting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <ExternalLink className="h-4 w-4 mr-2" />
              )}
              Connect
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}