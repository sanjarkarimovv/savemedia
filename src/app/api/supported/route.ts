import { NextResponse } from "next/server";
import { PLATFORMS } from "@/types/media";

export async function GET() {
  const platforms = PLATFORMS.map(({ id, name, slug }) => ({ id, name, slug }));

  return NextResponse.json({ platforms });
}
