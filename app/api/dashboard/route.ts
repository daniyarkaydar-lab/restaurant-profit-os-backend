import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    metrics: {
      revenue: 11500000,
      margin: 28.3,
      expenses: 8200000,
      cashFlow: 3300000
    }
  });
}
