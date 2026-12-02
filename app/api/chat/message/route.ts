import { NextRequest, NextResponse } from "next/server";
import { clientIp, handleMessage } from "@/lib/chat/engine";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const result = await handleMessage(body, clientIp(req.headers));
  return NextResponse.json(result.body, { status: result.status });
}
