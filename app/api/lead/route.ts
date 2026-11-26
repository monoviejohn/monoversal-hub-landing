import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const WEBHOOK_URL = process.env.WEBHOOK_URL;
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

  if (!WEBHOOK_URL || !WEBHOOK_SECRET) {
    console.error("Missing WEBHOOK_URL or WEBHOOK_SECRET");
    return NextResponse.json({ ok: false, error: "config" }, { status: 500 });
  }

  try {
    const body = await req.json();

    // Honeypot
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json({ ok: true, skipped: "honeypot" });
    }

    const payload = {
      ...body,
      token: WEBHOOK_SECRET,
    };

    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Lead proxy error", err);
    // Still return 200 so the user sees their result
    return NextResponse.json({ ok: true, warning: "forward_failed" });
  }
}
