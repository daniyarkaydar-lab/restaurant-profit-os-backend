import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    restaurant: {
      id: 1,
      name: {
        ru: "Кофейня Алматы",
        en: "Coffee House Almaty"
      },
      city: "Almaty",
      currency: "KZT"
    }
  });
}