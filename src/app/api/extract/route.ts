import { NextRequest, NextResponse } from "next/server";
import { extractMedia, CobaltError } from "@/lib/cobalt/client";
import { urlSchema } from "@/lib/validators/url";

// Simple in-memory rate limiter (replace with Upstash Redis later)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 30;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT) {
    return false;
  }

  entry.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Rate limit
    const ip = request.headers.get("x-forwarded-for") || "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 429, message: "Too many requests", retryAfter: 3600 },
        },
        { status: 429 }
      );
    }

    // Validate body
    const body = await request.json();
    const parsed = urlSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 400, message: parsed.error.issues[0]?.message || "Invalid URL" },
        },
        { status: 400 }
      );
    }

    // Extract media via Cobalt
    const media = await extractMedia(parsed.data.url);

    return NextResponse.json({ success: true, data: media });
  } catch (err) {
    if (err instanceof CobaltError) {
      return NextResponse.json(
        {
          success: false,
          error: { code: err.statusCode, message: err.message },
        },
        { status: err.statusCode >= 400 ? err.statusCode : 500 }
      );
    }

    console.error("Extract error:", err);
    return NextResponse.json(
      {
        success: false,
        error: { code: 500, message: "Internal server error" },
      },
      { status: 500 }
    );
  }
}
