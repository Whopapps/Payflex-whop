import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 py-8">
      <section className="flex flex-col items-center gap-6 rounded-lg border bg-gradient-to-b from-background to-muted/30 px-6 py-16 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
          Minimal, production-ready MVP
        </div>
        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          PayFlex — unify Stripe, PayPal, and Crypto for Whop sellers
        </h1>
        <p className="max-w-2xl text-balance text-muted-foreground">
          Connect payment methods once. Offer buyers flexible checkout options. Mock integrations so you can ship today.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link href="/dashboard">
            <Button size="lg">Open Merchant Dashboard</Button>
          </Link>
          <Link href="/checkout">
            <Button variant="secondary" size="lg">Try Buyer Checkout</Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Stripe</CardTitle>
            <CardDescription>Mock connect and payments</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Test the full flow end-to-end with fake tokens.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>PayPal</CardTitle>
            <CardDescription>Also fully mocked</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Toggle connections and simulate responses.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Crypto</CardTitle>
            <CardDescription>Simple, fast experiment</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Preview a crypto checkout without real wallets.
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
