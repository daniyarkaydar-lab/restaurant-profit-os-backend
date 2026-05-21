import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    quickQuestions: [
      { id: 1, question: "Где я теряю деньги?" },
      { id: 2, question: "Почему упала маржа?" },
      { id: 3, question: "Что делать сейчас?" },
      { id: 4, question: "Как увеличить прибыль?" }
    ]
  });
}
