import { NextResponse } from "next/server";
import { corsHeaders, withCors } from "../_utils/cors";

export async function GET() {
  return withCors(
    NextResponse.json({
      success: true,
      revenue: 385000,
      growthPotential: 95000
    })
  );
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders
  });
}
