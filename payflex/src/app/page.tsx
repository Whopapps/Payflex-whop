import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Home() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground animate-in fade-in slide-in-from-top-2 duration-500">
          Minimal payments for Whop sellers
        </div>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl animate-in fade-in slide-in-from-bottom-2 duration-700">Accept payments your way with PayFlex</h1>
        <p className="mt-4 text-muted-foreground animate-in fade-in duration-700 delay-150">
          Connect Stripe, PayPal, or Crypto in minutes. A polished MVP you can use today.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3 animate-in zoom-in-50 duration-500 delay-200">
          <Link href="/dashboard"><Button size="lg">Get started</Button></Link>
          <Link href="/checkout"><Button variant="secondary" size="lg">Try checkout</Button></Link>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-3">
        <Card className="p-6 animate-in fade-in duration-700">
          <div className="text-sm font-medium">Stripe & PayPal</div>
          <p className="mt-1 text-sm text-muted-foreground">Mocked connects and payments that feel real.</p>
        </Card>
        <Card className="p-6 animate-in fade-in duration-700 delay-150">
          <div className="text-sm font-medium">Crypto</div>
          <p className="mt-1 text-sm text-muted-foreground">Simulated confirmations and tx IDs.</p>
        </Card>
        <Card className="p-6 animate-in fade-in duration-700 delay-300">
          <div className="text-sm font-medium">Simple setup</div>
          <p className="mt-1 text-sm text-muted-foreground">No backend required to try. Env-ready.</p>
        </Card>
      </div>
    </section>
  )
}
