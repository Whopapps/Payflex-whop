"use client";

import * as React from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export type PaymentMethod = "stripe" | "paypal" | "crypto";

export function PaymentSelector({
  value,
  onChange,
  compact = false,
}: {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
  compact?: boolean;
}) {
  return (
    <div className="w-full">
      <Tabs value={value} onValueChange={(v) => onChange(v as PaymentMethod)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="stripe" className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-600" />
            Stripe
          </TabsTrigger>
          <TabsTrigger value="paypal" className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-yellow-400" />
            PayPal
          </TabsTrigger>
          <TabsTrigger value="crypto" className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-purple-600" />
            Crypto
            {!compact && (
              <Badge variant="secondary" className="ml-1">Beta</Badge>
            )}
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}

export default PaymentSelector;
