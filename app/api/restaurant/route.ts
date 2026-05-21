import { NextResponse } from "next/server";
import { corsHeaders, withCors } from "../_utils/cors";

export async function GET() {
  return withCors(
    NextResponse.json({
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
    })
  );
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders
  });
}
