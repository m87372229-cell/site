import { NextResponse } from "next/server";
import {
  buildAlliancePrompt,
  getMockAllianceAnswer,
  normalizeHistory,
  type ChatHistoryItem,
} from "@/lib/llm";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = String(body.message || "").trim();
    const history = normalizeHistory(body.history) as ChatHistoryItem[];

    if (!message) {
      return NextResponse.json(
        {
          answer: "Напишите вопрос, и я помогу выбрать услугу Alliance Group.",
          mode: "validation",
        },
        { status: 400 }
      );
    }

    const perplexityKey = process.env.PERPLEXITY_API_KEY || process.env.API_TOKEN;

    if (!perplexityKey) {
      return NextResponse.json({
        answer: getMockAllianceAnswer(message),
        mode: "mock",
      });
    }

    const systemPrompt = buildAlliancePrompt(message, history);

    const response = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${perplexityKey}`,
      },
      body: JSON.stringify({
        model: process.env.PERPLEXITY_MODEL || "sonar",
        temperature: 0.25,
        messages: [
          { role: "system", content: systemPrompt },
          ...history.slice(-8).map((item) => ({
            role: item.role === "bot" ? "assistant" : "user",
            content: item.text,
          })),
          { role: "user", content: message },
        ],
      }),
    });

    if (!response.ok) {
      console.error("Perplexity API error:", await response.text());
      return NextResponse.json({
        answer: getMockAllianceAnswer(message),
        mode: "fallback",
      });
    }

    const data = await response.json();
    const answer = data?.choices?.[0]?.message?.content || getMockAllianceAnswer(message);

    return NextResponse.json({ answer, mode: "llm" });
  } catch (error) {
    console.error("/api/chat error", error);

    return NextResponse.json(
      {
        answer: "Сейчас чат временно недоступен. Напишите нам в WhatsApp: +48 797 049 581.",
        mode: "error",
      },
      { status: 500 }
    );
  }
}
