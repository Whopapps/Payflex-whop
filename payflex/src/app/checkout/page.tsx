"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PaymentSelector, type PaymentMethod } from "@/components/PaymentSelector"
import { PaymentSuccess } from "@/components/PaymentSuccess"
import { toast } from "sonner"

export default function CheckoutPage() {
  const [amount, setAmount] = useState(25)
  const [method, setMethod] = useState<PaymentMethod>("stripe")
  const [txId, setTxId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handlePay() {
    try {
      setLoading(true)
      const res = await fetch(`/api/pay/${method}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      })
      const data = await res.json()
      if (res.ok && data?.status === "succeeded") {
        setTxId(data.id)
        toast.success("Payment successful")
      } else {
        toast.error(data?.message ?? "Payment failed")
      }
    } catch (e) {
      toast.error("Network error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      <p className="mt-1 text-sm text-muted-foreground">Use test inputs. These are mocked payments.</p>

      <div className="mt-6 grid gap-6">
        <Card className="p-6 grid gap-4">
          <div>
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              min={1}
              step={1}
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value || "0", 10))}
            />
          </div>

          <PaymentSelector value={method} onChange={setMethod} />

          <Button size="lg" onClick={handlePay} disabled={loading}>
            {loading ? "Processing..." : `Pay $${amount}`}
          </Button>
        </Card>

        {txId && <PaymentSuccess amount={amount} method={method} txId={txId} />}
      </div>
    </div>
  )
}
