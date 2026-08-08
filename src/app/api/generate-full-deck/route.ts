import { NextResponse } from "next/server";
import { ALGORAND_TESTNET_WALLET, buildOutlineFromInput } from "@/lib/mock-deck";
import type { PaymentRequiredPayload } from "@/lib/types";

function extractTxId(request: Request): string | null {
  const auth = request.headers.get("authorization");
  if (!auth) return null;
  const match = auth.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || null;
}

export async function POST(request: Request) {
  let input = "";

  try {
    const body = await request.json();
    input = typeof body?.input === "string" ? body.input.trim() : "";
    if (!input && typeof body?.readme === "string") {
      input = body.readme.trim();
    }
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!input) {
    return NextResponse.json({ error: "Input content is required." }, { status: 400 });
  }

  const txId = extractTxId(request);

  if (!txId) {
    const payload: PaymentRequiredPayload = {
      status: 402,
      message: "Payment Required",
      priceALGO: 1,
      recipient: ALGORAND_TESTNET_WALLET,
    };
    return NextResponse.json(payload, { status: 402 });
  }

  await new Promise((r) => setTimeout(r, 500));
  const outline = buildOutlineFromInput(input);

  return NextResponse.json({
    unlocked: true as const,
    transactionId: txId,
    theme: "dark-minimal" as const,
    slides: outline.slides,
  });
}
