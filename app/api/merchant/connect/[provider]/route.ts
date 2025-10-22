import { NextRequest, NextResponse } from "next/server";

const connections: Record<string, boolean> = {
  stripe: false,
  paypal: false,
  crypto: false,
};

function shouldFail(provider: string): boolean {
  const forceFail = process.env.PAYFLEX_FORCE_FAIL === "true";
  if (forceFail) return true;
  const list = (process.env.PAYFLEX_CONNECT_FAIL_PROVIDERS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(provider);
}

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ provider: string }> }
) {
  const { provider: raw } = await ctx.params;
  const provider = (raw || "").toLowerCase();
  if (!["stripe", "paypal", "crypto"].includes(provider)) {
    return NextResponse.json(
      { success: false, message: "Unsupported provider" },
      { status: 400 }
    );
  }

  const body = await req.json().catch(() => ({} as any));
  const action = body?.action as "connect" | "disconnect" | undefined;
  if (!action) {
    return NextResponse.json(
      { success: false, message: "Missing action" },
      { status: 400 }
    );
  }

  if (shouldFail(provider)) {
    return NextResponse.json(
      { success: false, message: `Failed to ${action} ${provider}` },
      { status: 400 }
    );
  }

  if (action === "connect") {
    connections[provider] = true;
    return NextResponse.json({
      success: true,
      provider,
      status: "connected",
      accountId: `${provider}_acct_${Math.random().toString(36).slice(2, 10)}`,
    });
  } else {
    connections[provider] = false;
    return NextResponse.json({
      success: true,
      provider,
      status: "disconnected",
    });
  }
}

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ provider: string }> }
) {
  const { provider: raw } = await ctx.params;
  const provider = (raw || "").toLowerCase();
  if (!["stripe", "paypal", "crypto"].includes(provider)) {
    return NextResponse.json(
      { success: false, message: "Unsupported provider" },
      { status: 400 }
    );
  }
  return NextResponse.json({
    success: true,
    provider,
    connected: Boolean(connections[provider]),
  });
}
