"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function PaymentSuccess({
  amount,
  method,
  txId,
}: {
  amount: number
  method: "stripe" | "paypal" | "crypto"
  txId: string
}) {
  return (
    <Card className="p-6 text-center">
      <div className="mb-2 text-2xl font-semibold">Payment successful</div>
      <div className="text-sm text-muted-foreground mb-4">Transaction ID: {txId}</div>
      <div className="flex items-center justify-center gap-3">
        <Badge>{method}</Badge>
        <div className="text-lg font-medium">${amount.toFixed(2)}</div>
      </div>
    </Card>
  )
}
