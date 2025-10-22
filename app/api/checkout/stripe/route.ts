import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const amount = Number(body?.amount || 0);
  const currency = (body?.currency || "USD").toUpperCase();

  if (!amount || amount <= 0) {
    return NextResponse.json({ success: false, message: "Invalid amount" }, { status: 400 });
  }

  const forceFail = process.env.PAYFLEX_FORCE_FAIL === "true" || process.env.PAYFLEX_STRIPE_FAIL === "true";
  if (forceFail) {
    return NextResponse.json({ success: false, message: "Stripe mock failure" }, { status: 402 });
  }

  return NextResponse.json({
    success: true,
    provider: "stripe",
    currency,
    paymentId: `pi_${Math.random().toString(36).slice(2, 10)}`,
  });
}
