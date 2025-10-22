import { NextRequest, NextResponse } from "next/server"

const allowed = new Set(["stripe", "paypal", "crypto"]) 

export async function POST(req: NextRequest, { params }: { params: Promise<{ method: string }> }) {
  const { method } = await params
  if (!allowed.has(method as any)) {
    return NextResponse.json({ message: "Unknown method" }, { status: 400 })
  }

  const body = await req.json().catch(() => ({}))
  const amount = Number(body?.amount ?? 0)
  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ message: "Invalid amount" }, { status: 400 })
  }

  // Simulate latency and method-specific behavior
  await new Promise((r) => setTimeout(r, 800))

  const success = Math.random() > 0.1
  if (!success) {
    return NextResponse.json({ status: "failed", message: `${method} declined` }, { status: 402 })
  }

  const id = `${method}_${Math.random().toString(36).slice(2, 10)}`
  return NextResponse.json({ status: "succeeded", id, method, amount })
}
