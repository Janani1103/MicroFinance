import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "microfinance-backend",
    timestamp: new Date().toISOString(),
  });
}
