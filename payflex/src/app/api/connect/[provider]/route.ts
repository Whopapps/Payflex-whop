import { NextRequest, NextResponse } from "next/server"

const allowed = new Set(["stripe", "paypal", "crypto"]) 

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ provider: string }> }
) {
  const { provider } = await params
  if (!allowed.has(provider as any)) {
    return NextResponse.json({ message: "Unknown provider" }, { status: 400 })
  }

  // Simulate network latency
  await new Promise((r) => setTimeout(r, 600))

  // Randomize success for demo, with higher success rate
  const ok = Math.random() > 0.15
  if (!ok) {
    return NextResponse.json({ status: "error", message: `Failed to connect ${provider}` }, { status: 500 })
  }

  return NextResponse.json({ status: "connected", provider })
}
