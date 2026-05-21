import { NextResponse } from "next/server";
import { corsHeaders, withCors } from "../_utils/cors";

export async function GET() {
  return withCors(
    NextResponse.json({
      success: true,
      metrics: {
        revenue: 11500000,
        margin: 28.3,
        expenses: 8200000,
        cashFlow: 3300000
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
