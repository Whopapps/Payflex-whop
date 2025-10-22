import { ConnectButton } from "@/components/ConnectButton"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function DashboardPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Merchant Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Connect your preferred payment methods below.
      </p>

      <Card className="mt-6 divide-y">
        <div className="p-4">
          <ConnectButton provider="stripe" />
        </div>
        <Separator />
        <div className="p-4">
          <ConnectButton provider="paypal" />
        </div>
        <Separator />
        <div className="p-4">
          <ConnectButton provider="crypto" />
        </div>
      </Card>
    </div>
  )
}
