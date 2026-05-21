import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    actions: [
      {
        id: 1,
        title: "Поднять цены на 3 позиции",
        impact: 320000,
        priority: "high"
      },
      {
        id: 2,
        title: "Снизить списания",
        impact: 180000,
        priority: "medium"
      }
    ]
  });
}
