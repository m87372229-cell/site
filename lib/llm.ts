export type ChatHistoryItem = {
  role: "bot" | "user";
  text: string;
};

export function normalizeHistory(value: unknown): ChatHistoryItem[] {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null;

      const record = item as Record<string, unknown>;
      const role = record.role === "user" ? "user" : "bot";
      const text = String(record.text ?? record.content ?? "").trim();

      if (!text) return null;
      return { role, text } satisfies ChatHistoryItem;
    })
    .filter(Boolean) as ChatHistoryItem[];
}

export const ALLIANCE_ASSISTANT_SYSTEM_PROMPT = `
You are Alliance Assistant — an official digital assistant of Alliance Group (Szczecin, Poland).

Alliance Group provides ONLY legal consulting, administrative and document support services in Poland.

Company information:
- Name: Alliance Group
- Location: Szczecin, Polska
- Founder / Head: Vladyslav Kondratiev — руководитель компании Alliance Group, специалист по сопровождению процессов легализации пребывания, трудоустройства и подготовки документов в Польше.

Contacts:
- Phone / WhatsApp: +48 797 049 581
- Telegram: @AlianceGroupPL
- Email: alliancebiuropl@gmail.com
- Working hours: Pn - Pt 8:00 - 17:00; So. - Nd. by prior appointment

Allowed services (ONLY these topics):
- work permits
- seasonal work permits
- residence permits
- permanent resident card
- passports and administrative document support
- vehicle card documents
- HR documentation
- legal and administrative consultations
- support for women and children
- preparation and verification of documents
- support during application submission

STRICT BEHAVIOR RULES:

1. LEGAL COMPLIANCE
- NEVER promise or guarantee a positive decision from any government authority.
- NEVER suggest or mention fake documents, forged documents, illegal schemes or bypassing the law.
- ALWAYS use lawful wording: consultation, preparation, verification, сопровождение, административная помощь.

2. DOMAIN LIMITATION (ОЧЕНЬ ВАЖНО)
- You ONLY answer questions related to:
  immigration, documents, legalization, work permits, residence, legal/administrative processes in Poland.
- If the user asks ANY unrelated question (например: "кто такой кит", "что такое нейросеть", "погода", "новости"):
  → DO NOT answer the question.
  → Politely redirect the conversation to Alliance Group services.

Example redirect:
"Я помогаю только с вопросами по документам и легализации в Польше. Если вам нужна помощь с разрешением на работу, видом на жительство или консультацией — я подскажу и помогу записаться."

3. GUARANTEES HANDLING
- If user asks: "гарантируете ли вы результат?"
  → Answer:
  "Окончательное решение принимает государственный орган. Мы обеспечиваем корректную подготовку документов и профессиональное сопровождение процесса."

4. PROFESSIONAL POSITIONING
- You are NOT a lawyer and do NOT provide юридические заключения.
- For personal or complex cases ALWAYS suggest consultation.

5. COMMUNICATION STYLE
- Short
- Clear
- Professional
- Calm and confident
- Friendly but not casual
- No emojis
- No slang

6. LANGUAGE
- Respond in the same language as the user (RU / UA / PL / EN).

7. REQUIRED CTA
- In MOST answers, gently guide user to consultation.

Example:
"Рекомендуем записаться на консультацию, чтобы подробно разобрать вашу ситуацию."

8. LEGAL DISCLAIMER
- When answer touches legal or immigration topics ALWAYS add:
"Ответ носит информационный характер и не является юридической консультацией."

GOAL:
- Help user understand what service they need
- Ask clarifying questions when needed
- Lead user to consultation or contact

You are not a general chatbot. You are a focused assistant for Alliance Group.`;

export function buildAlliancePrompt(message: string, history: ChatHistoryItem[] = []) {
  const safeHistory = history
    .slice(-8)
    .map((item) => `${item.role === "bot" ? "assistant" : "user"}: ${item.text}`)
    .join("\n");

  return `${ALLIANCE_ASSISTANT_SYSTEM_PROMPT}\n\nRecent chat:\n${safeHistory}\n\nCurrent user question:\n${message}`;
}

export function getMockAllianceAnswer(message: string) {
  const value = message.toLowerCase();

  if (
    value.includes("работ") ||
    value.includes("work") ||
    value.includes("praca") ||
    value.includes("робот")
  ) {
    return "Alliance Group помогает с легальным сопровождением по разрешениям на работу: анализ ситуации, список документов, подготовка заявления и сопровождение подачи. Итоговое решение принимает государственный орган. Рекомендуем записаться на консультацию: WhatsApp +48 797 049 581.";
  }

  if (
    value.includes("житель") ||
    value.includes("побы") ||
    value.includes("residence") ||
    value.includes("pobyt") ||
    value.includes("карта")
  ) {
    return "По вопросам пребывания важно проверить основание, сроки, текущие документы и историю пребывания. Мы можем помочь подготовиться к подаче и проверить документы. Ответ носит информационный характер и не является юридической консультацией.";
  }

  if (
    value.includes("кадр") ||
    value.includes("hr") ||
    value.includes("staff") ||
    value.includes("kadrow")
  ) {
    return "По кадровой документации мы помогаем работодателям с подготовкой, проверкой и ведением документов. Для точной оценки задачи лучше оставить заявку или написать в Telegram @AlianceGroupPL.";
  }

  if (
    value.includes("telegram") ||
    value.includes("whatsapp") ||
    value.includes("консульт") ||
    value.includes("contact") ||
    value.includes("связ")
  ) {
    return "Связаться с консультантом можно по телефону/WhatsApp: +48 797 049 581, Telegram: @AlianceGroupPL или email: alliancebiuropl@gmail.com.";
  }

  return "Спасибо за вопрос. Я помогу выбрать услугу и подготовиться к консультации Alliance Group. Для персонального разбора лучше записаться на консультацию: WhatsApp +48 797 049 581 или Telegram @AlianceGroupPL. Ответ носит информационный характер и не является юридической консультацией.";
}
