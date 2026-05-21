import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    totalLoss: 1200000,
    categories: [
      {
        name: "Food Cost",
        loss: 650000
      },
      {
        name: "Marketing",
        loss: 380000
      }
    ]
  });
}
