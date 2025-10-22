"use client"

import * as React from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export type PaymentMethod = "stripe" | "paypal" | "crypto"

interface PaymentSelectorProps {
  value: PaymentMethod
  onChange: (method: PaymentMethod) => void
  className?: string
}

export function PaymentSelector({ value, onChange, className }: PaymentSelectorProps) {
  return (
    <Card className={cn("p-3", className)}>
      <Tabs value={value} onValueChange={(v) => onChange(v as PaymentMethod)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="stripe">Stripe</TabsTrigger>
          <TabsTrigger value="paypal">PayPal</TabsTrigger>
          <TabsTrigger value="crypto">Crypto</TabsTrigger>
        </TabsList>
      </Tabs>
    </Card>
  )
}
