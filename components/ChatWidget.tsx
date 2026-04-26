"use client";
import { FormEvent, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";
import { Dictionary } from "@/lib/translations";

type Msg = { role: "bot" | "user"; text: string };

export function ChatWidget({ t }: { t: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: "bot", text: t.chat.greeting }]);

  async function ask(text: string) {
    if (!text.trim() || loading) return;
    const userMessage: Msg = { role: "user", text };
    setMessages((m) => [...m, userMessage]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: messages }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "bot", text: data.answer || t.chat.reply }]);
    } catch (error) {
      console.error("Alliance Assistant error", error);
      setMessages((m) => [...m, { role: "bot", text: t.chat.reply }]);
    } finally {
      setLoading(false);
    }
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    ask(String(fd.get("q") || ""));
    e.currentTarget.reset();
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      <button onClick={() => setOpen(true)} className="gold-gradient flex h-14 w-14 items-center justify-center rounded-full text-garnet-900 shadow-gold" aria-label="Open Alliance Assistant">
        <MessageCircle />
      </button>
      {open && (
        <div className="absolute bottom-16 right-0 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-premium">
          <div className="garnet-gradient flex items-center justify-between p-4 text-white">
            <div className="flex items-center gap-2 font-bold"><Bot size={20} />{t.chat.title}</div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X /></button>
          </div>
          <div className="max-h-80 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "bot" ? "mr-8 rounded-2xl bg-slate-100 p-3 text-sm text-graphite" : "ml-8 rounded-2xl bg-garnet-800 p-3 text-sm text-white"}>{m.text}</div>
            ))}
            {loading && <div className="mr-8 rounded-2xl bg-slate-100 p-3 text-sm text-graphite">Alliance Assistant печатает...</div>}
            <p className="rounded-2xl bg-gold-100/70 p-3 text-xs font-medium text-garnet-900">{t.chat.disclaimer}</p>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-slate-100 p-3">
            {t.chat.quick.map((q) => <button key={q} onClick={() => ask(q)} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-graphite hover:bg-garnet-50">{q}</button>)}
          </div>
          <form onSubmit={submit} className="flex gap-2 border-t border-slate-100 p-3">
            <Input name="q" placeholder={t.chat.input} />
            <Button size="icon" type="submit" disabled={loading}><Send size={18} /></Button>
          </form>
        </div>
      )}
    </div>
  );
}
