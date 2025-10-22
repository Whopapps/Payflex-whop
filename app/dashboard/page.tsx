"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import ConnectButton from "@/components/ConnectButton";
import PaymentSelector from "@/components/PaymentSelector";

export default function DashboardPage() {
  const [method, setMethod] = React.useState<"stripe" | "paypal" | "crypto">("stripe");

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Merchant Dashboard</h1>
        <p className="text-muted-foreground">Connect your payment methods and manage your checkout.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Connect payment methods</CardTitle>
          <CardDescription>Toggle connections and test mock API responses.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <div className="font-medium">Stripe</div>
              <ConnectButton provider="stripe" />
            </div>
            <div className="space-y-2">
              <div className="font-medium">PayPal</div>
              <ConnectButton provider="paypal" />
            </div>
            <div className="space-y-2">
              <div className="font-medium">Crypto</div>
              <ConnectButton provider="crypto" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preview checkout</CardTitle>
          <CardDescription>Choose a default method to preview.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <PaymentSelector value={method} onChange={setMethod} />
          <div className="text-sm text-muted-foreground">Selected: {method}</div>
          <a href="/checkout">
            <Button>Open Checkout</Button>
          </a>
        </CardContent>
      </Card>

      <Tabs defaultValue="logs" className="w-full">
        <TabsList>
          <TabsTrigger value="logs">Activity</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="logs">
          <div className="rounded-md border p-4 text-sm text-muted-foreground">No activity yet. Run a test payment in Checkout.</div>
        </TabsContent>
        <TabsContent value="settings">
          <div className="rounded-md border p-4 text-sm text-muted-foreground">Environment variables configured via .env (mock).</div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
