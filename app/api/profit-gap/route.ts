import { NextResponse } from "next/server";
import { corsHeaders, withCors } from "../_utils/cors";

export async function GET() {
  return withCors(
    NextResponse.json({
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
    })
  );
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders
  });
}
