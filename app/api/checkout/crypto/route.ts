import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const amount = Number(body?.amount || 0);
  const currency = (body?.currency || "USD").toUpperCase();

  if (!amount || amount <= 0) {
    return NextResponse.json({ success: false, message: "Invalid amount" }, { status: 400 });
  }

  const forceFail = process.env.PAYFLEX_FORCE_FAIL === "true" || process.env.PAYFLEX_CRYPTO_FAIL === "true";
  if (forceFail) {
    return NextResponse.json({ success: false, message: "Crypto mock failure" }, { status: 402 });
  }

  return NextResponse.json({
    success: true,
    provider: "crypto",
    currency,
    paymentId: `tx_${Math.random().toString(36).slice(2, 10)}`,
    // Mock payment address/QR could be included here for realism
    address: `0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`,
  });
}
