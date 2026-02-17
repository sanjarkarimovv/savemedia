import { NextResponse } from "next/server";
import { checkCobaltHealth } from "@/lib/cobalt/client";

export async function GET() {
  const cobalt = await checkCobaltHealth();

  const status = cobalt ? "ok" : "degraded";

  return NextResponse.json(
    {
      status,
      cobalt,
      timestamp: new Date().toISOString(),
    },
    { status: cobalt ? 200 : 503 }
  );
}
