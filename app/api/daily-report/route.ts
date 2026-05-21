import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    revenue: 385000,
    growthPotential: 95000
  });
}
