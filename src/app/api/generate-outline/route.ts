import { NextResponse } from "next/server";
import { buildOutlineFromInput } from "@/lib/mock-deck";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input =
      typeof body?.input === "string"
        ? body.input.trim()
        : typeof body?.readme === "string"
          ? body.readme.trim()
          : "";

    if (!input) {
      return NextResponse.json({ error: "Input content is required." }, { status: 400 });
    }

    await new Promise((r) => setTimeout(r, 700));
    return NextResponse.json(buildOutlineFromInput(input));
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}
