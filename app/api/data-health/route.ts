import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    trustLevel: 73,
    connectedSources: 4
  });
}
