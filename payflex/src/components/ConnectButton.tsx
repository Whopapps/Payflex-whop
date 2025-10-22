"use client"

import * as React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

type Provider = "stripe" | "paypal" | "crypto"

interface ConnectButtonProps {
  provider: Provider
}

export function ConnectButton({ provider }: ConnectButtonProps) {
  const [loading, setLoading] = useState(false)
  const [connected, setConnected] = useState(false)

  async function handleConnect() {
    try {
      setLoading(true)
      const res = await fetch(`/api/connect/${provider}`, { method: "POST" })
      const data = await res.json()
      if (res.ok && data?.status === "connected") {
        setConnected(true)
        toast.success(`${capitalize(provider)} connected`)
      } else {
        toast.error(data?.message ?? `Failed to connect ${provider}`)
      }
    } catch (e) {
      toast.error("Network error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div className="flex items-center gap-3">
        <Badge variant={connected ? "default" : "secondary"}>
          {connected ? "Connected" : "Not connected"}
        </Badge>
        <span className="font-medium">{capitalize(provider)}</span>
      </div>
      <Button onClick={handleConnect} disabled={loading || connected}>
        {connected ? "Connected" : loading ? "Connecting..." : "Connect"}
      </Button>
    </div>
  )
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
