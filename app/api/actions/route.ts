import { NextResponse } from "next/server";
import { corsHeaders, withCors } from "../_utils/cors";

export async function GET() {
  return withCors(
    NextResponse.json({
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
    })
  );
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders
  });
}
