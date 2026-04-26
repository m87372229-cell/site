import { NextResponse } from "next/server";

type LeadPayload = {
  name?: string;
  phone?: string;
  email?: string;
  language?: string;
  service?: string;
  message?: string;
  consent?: string;
};

function escapeHtml(value: unknown) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildTelegramMessage(data: LeadPayload) {
  return [
    "<b>Новая заявка Alliance Group</b>",
    "",
    `<b>Имя:</b> ${escapeHtml(data.name)}`,
    `<b>Телефон:</b> ${escapeHtml(data.phone)}`,
    `<b>Email:</b> ${escapeHtml(data.email)}`,
    `<b>Язык:</b> ${escapeHtml(data.language)}`,
    `<b>Услуга:</b> ${escapeHtml(data.service)}`,
    `<b>Сообщение:</b> ${escapeHtml(data.message)}`,
    `<b>Согласие:</b> ${data.consent ? "Да" : "Нет"}`,
  ].join("\n");
}

export async function POST(req: Request) {
  try {
    const data = (await req.json()) as LeadPayload;

    if (!data.name || !data.phone || !data.consent) {
      return NextResponse.json({ ok: false, error: "Required fields: name, phone, consent" }, { status: 400 });
    }

    // Основной вариант: отправка заявки в Telegram bot.
    // Добавьте в .env.local:
    // TELEGRAM_BOT_TOKEN=...
    // TELEGRAM_CHAT_ID=...
    if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
      const tgResponse = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: buildTelegramMessage(data),
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      });

      if (!tgResponse.ok) {
        const text = await tgResponse.text();
        console.error("Telegram API error", text);
        return NextResponse.json({ ok: false, error: "Telegram API error" }, { status: 502 });
      }
    } else {
      // Без ключей заявка не пропадает в dev: видна в терминале.
      // Здесь можно подключить БД/Django/FastAPI webhook.
      console.log("Alliance Group lead", data);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("/api/lead error", error);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
