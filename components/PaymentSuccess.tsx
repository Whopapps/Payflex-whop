"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function PaymentSuccess({
  amount,
  currency,
  method,
  paymentId,
  onClose,
}: {
  amount: number;
  currency: string;
  method: string;
  paymentId: string;
  onClose?: () => void;
}) {
  return (
    <Card className="border-green-600/30">
      <CardHeader>
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white">✓</span>
          <div>
            <CardTitle>Payment successful</CardTitle>
            <CardDescription>Transaction completed via {method}.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="text-muted-foreground">Amount</div>
          <div className="text-right font-medium">
            {new Intl.NumberFormat(undefined, { style: "currency", currency }).format(amount / 100)}
          </div>
          <div className="text-muted-foreground">Payment ID</div>
          <div className="text-right font-mono text-xs">{paymentId}</div>
        </div>
        <div className="flex items-center justify-end gap-2">
          {onClose && (
            <Button variant="secondary" onClick={onClose}>Close</Button>
          )}
          <a href="/dashboard">
            <Button>Back to dashboard</Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

export default PaymentSuccess;
