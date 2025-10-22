"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PaymentSelector, { type PaymentMethod } from "@/components/PaymentSelector";
import PaymentSuccess from "@/components/PaymentSuccess";

function randomId() {
  return Math.random().toString(36).slice(2, 10);
}

export default function CheckoutPage() {
  const [amount, setAmount] = React.useState<number>(1999);
  const [currency] = React.useState<string>("USD");
  const [method, setMethod] = React.useState<PaymentMethod>("stripe");
  const [processing, setProcessing] = React.useState<boolean>(false);
  const [success, setSuccess] = React.useState<{ id: string; method: string } | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handlePay = async () => {
    setProcessing(true);
    setError(null);
    setSuccess(null);

    const res = await fetch(`/api/checkout/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, currency, orderId: randomId() }),
    });

    const data = await res.json().catch(() => ({ success: false, message: "Invalid response" }));

    if (res.ok && data?.success) {
      setSuccess({ id: data.paymentId || randomId(), method });
    } else {
      setError(data?.message || "Payment failed. Try again.");
    }

    setProcessing(false);
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
          <CardDescription>Choose a payment method and simulate a test charge.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Amount (cents)</label>
            <Input type="number" value={amount} onChange={(e) => setAmount(parseInt(e.target.value || "0", 10))} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Payment method</label>
            <PaymentSelector value={method} onChange={setMethod} />
          </div>
          <Button onClick={handlePay} disabled={processing}>
            {processing ? "Processing..." : "Pay now"}
          </Button>
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700">
              {error}
            </motion.div>
          )}
        </CardContent>
      </Card>

      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
        {success ? (
          <PaymentSuccess amount={amount} currency={currency} method={success.method} paymentId={success.id} onClose={() => setSuccess(null)} />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>Success output will appear here after payment.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">Run a test payment to preview the success card.</div>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
