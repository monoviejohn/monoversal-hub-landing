import { NextRequest, NextResponse } from "next/server";
import net from "node:net";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const RATE_LIMIT_MAX_KEYS = 5000;
const WEBHOOK_TIMEOUT_MS = 10000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

function asBoundedString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function asSafeHttpUrl(value: unknown, maxLength: number): string {
  const raw = asBoundedString(value, maxLength);
  if (!raw) return "";
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return "";
    }
    return parsed.toString().slice(0, maxLength);
  } catch {
    return "";
  }
}

function isPrivateOrLocalHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (
    !normalized ||
    normalized === "localhost" ||
    normalized.endsWith(".localhost") ||
    normalized.endsWith(".local") ||
    normalized.endsWith(".internal")
  ) {
    return true;
  }

  const ipVersion = net.isIP(normalized);
  if (ipVersion === 4) {
    const octets = normalized.split(".").map(Number);
    if (octets.length !== 4 || octets.some((n) => Number.isNaN(n))) return true;
    const [a, b] = octets;
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a >= 224
    );
  }

  if (ipVersion === 6) {
    return (
      normalized === "::" ||
      normalized === "::1" ||
      normalized.startsWith("fc") ||
      normalized.startsWith("fd") ||
      normalized.startsWith("fe80:") ||
      normalized.startsWith("::ffff:127.") ||
      normalized.startsWith("::ffff:10.") ||
      normalized.startsWith("::ffff:169.254.") ||
      normalized.startsWith("::ffff:192.168.")
    );
  }

  return false;
}

function parseWebhookUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw);
    const isProd = process.env.NODE_ENV === "production";
    const allowedProtocol = isProd
      ? parsed.protocol === "https:"
      : parsed.protocol === "https:" || parsed.protocol === "http:";
    if (!allowedProtocol) return null;
    if (isPrivateOrLocalHostname(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  if (rateLimitStore.size > RATE_LIMIT_MAX_KEYS) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) rateLimitStore.delete(key);
    }
  }

  const current = rateLimitStore.get(clientKey);
  if (!current || current.resetAt <= now) {
    rateLimitStore.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  return true;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(req: NextRequest) {
  const clientIp = getClientIp(req);
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Too many submissions. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, configured: true, error: "Invalid request body." },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot check — pretend success silently so bots don't retry
  if (asBoundedString(body.website, 200) !== "") {
    return NextResponse.json({ ok: true, skipped: "honeypot" });
  }

  const name = asBoundedString(body.name, 160);
  const email = asBoundedString(body.email, 254);

  if (!name || !email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Valid name and email are required.",
      },
      { status: 400 }
    );
  }

  const WEBHOOK_URL = (process.env.WEBHOOK_URL || "").trim();
  const WEBHOOK_SECRET = (process.env.WEBHOOK_SECRET || "").trim();

  if (!WEBHOOK_URL || !WEBHOOK_SECRET) {
    console.warn("Missing WEBHOOK_URL or WEBHOOK_SECRET");
    return NextResponse.json(
      {
        ok: true,
        configured: false,
        warning: "webhook_not_configured",
      },
      { status: 200 }
    );
  }

  const webhookUrl = parseWebhookUrl(WEBHOOK_URL);
  if (!webhookUrl) {
    console.error("WEBHOOK_URL rejected by SSRF/protocol guard");
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Webhook endpoint configuration is invalid.",
      },
      { status: 500 }
    );
  }

  const rawScores =
    body.scores && typeof body.scores === "object" && !Array.isArray(body.scores)
      ? (body.scores as Record<string, unknown>)
      : {};

  const rawTotal = Number(rawScores.total ?? body.readinessScore);
  const totalScore = Number.isFinite(rawTotal)
    ? Math.max(0, Math.min(100, Math.round(rawTotal)))
    : 0;

  const fitStatus =
    body.fitStatus === "not_fit" ? "not_fit" : "strong_fit";

  const payload = {
    submitted_at:
      asBoundedString(body.submitted_at ?? body.submittedAt, 64) ||
      new Date().toISOString(),
    name,
    email,
    phone: asBoundedString(body.phone, 64),
    consent: body.consent === true,
    website: "",
    business_type: asBoundedString(body.business_type ?? body.offer, 200),
    traffic_source: asBoundedString(body.traffic_source ?? body.traffic, 200),
    conversion_path: asBoundedString(body.conversion_path ?? body.timeline, 200),
    landing_place: asBoundedString(body.landing_place ?? body.destination, 200),
    biggest_problem: asBoundedString(body.biggest_problem ?? body.summary, 1000),
    source_url: asSafeHttpUrl(body.source_url ?? body.sourceUrl, 500),
    fit_status: fitStatus,
    scores: {
      offer: Number.isFinite(Number(rawScores.offer)) ? Number(rawScores.offer) : totalScore,
      traffic: Number.isFinite(Number(rawScores.traffic)) ? Number(rawScores.traffic) : totalScore,
      path: Number.isFinite(Number(rawScores.path)) ? Number(rawScores.path) : totalScore,
      assets: Number.isFinite(Number(rawScores.assets)) ? Number(rawScores.assets) : totalScore,
      total: totalScore,
      weakest: asBoundedString(rawScores.weakest ?? body.destination, 200),
      need_type: asBoundedString(rawScores.need_type ?? "Single-Offer Conversion Page", 200),
      verdict: asBoundedString(
        rawScores.verdict ?? (fitStatus === "not_fit" ? "Not a Fit Yet" : "Strong Fit"),
        100
      ),
    },
    token: WEBHOOK_SECRET,
  };

  try {
    const response = await fetch(webhookUrl.toString(), {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: `Webhook returned status ${response.status}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, configured: true });
  } catch (err) {
    console.error("Lead proxy error", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Failed to reach webhook endpoint.",
      },
      { status: 502 }
    );
  }
}
