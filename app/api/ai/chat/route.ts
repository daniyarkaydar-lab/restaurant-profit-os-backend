import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    success: true,
    response: {
      problem: "Основные потери сейчас связаны с себестоимостью и списаниями.",
      cause: "По данным за период, Food Cost дает наибольший вклад в потери.",
      impact: "Потенциал улучшения составляет около 650 000 ₸ в месяц.",
      recommendation: "Начните с проверки закупочных цен, списаний и маржинальности топ-10 блюд."
    }
  });
}
