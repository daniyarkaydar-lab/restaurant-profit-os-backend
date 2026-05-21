import { NextResponse } from "next/server";
import { corsHeaders, withCors } from "../../_utils/cors";

export async function POST(request: Request) {
  const body = await request.json();

  return withCors(
    NextResponse.json({
      success: true,
      response: {
        problem: "Основные потери сейчас связаны с себестоимостью и списаниями.",
        cause: "По данным за период, Food Cost дает наибольший вклад в потери.",
        impact: "Потенциал улучшения составляет около 650 000 ₸ в месяц.",
        recommendation: "Начните с проверки закупочных цен, списаний и маржинальности топ-10 блюд."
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
