import { NextResponse } from "next/server";
import { corsHeaders, withCors } from "../../_utils/cors";

export async function GET() {
  return withCors(
    NextResponse.json({
      success: true,
      quickQuestions: [
        { id: 1, question: "Где я теряю деньги?" },
        { id: 2, question: "Почему упала маржа?" },
        { id: 3, question: "Что делать сейчас?" },
        { id: 4, question: "Как увеличить прибыль?" }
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
