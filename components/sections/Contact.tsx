"use client";
import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { AnimatedSection, SectionTitle } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/form";
import { Dictionary, languages, serviceKeys } from "@/lib/translations";

export function Contact({ t }: { t: Dictionary }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Lead request failed");
      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Alliance Group lead error", error);
      setStatus("error");
    }
  }

  const contacts = [
    { icon: Phone, label: t.contactPhone, href: `tel:${t.contactPhone.replaceAll(" ", "")}` },
    { icon: Mail, label: t.email, href: `mailto:${t.email}` },
    { icon: MapPin, label: t.city, href: "#" },
  ];

  return (
    <AnimatedSection id="contact" className="section-padding bg-white">
      <div className="container-premium grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <SectionTitle eyebrow="Contact" title={t.contactTitle} />
          <div className="grid gap-4">
            {contacts.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} className="flex items-center gap-4 rounded-3xl bg-slate-50 p-5 font-semibold text-graphite transition hover:bg-garnet-50">
                <Icon className="text-garnet-800" />{label}
              </a>
            ))}
          </div>
          <pre className="mt-5 whitespace-pre-wrap rounded-3xl bg-garnet-900 p-5 font-sans text-sm font-semibold text-white">{t.hours}</pre>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild><a href={`tel:${t.contactPhone.replaceAll(" ", "")}`}>{t.call}</a></Button>
            <Button variant="outline" asChild><a href={`mailto:${t.email}`}>{t.mail}</a></Button>
            <Button variant="gold" asChild><a href="https://wa.me/48797049581" target="_blank" rel="noreferrer">{t.wa}</a></Button>
            <Button variant="outline" asChild><a href="https://t.me/AlianceGroupPL" target="_blank" rel="noreferrer">{t.tg}</a></Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-6 sm:p-8">
            <h3 className="font-display text-3xl font-semibold text-graphite">{t.formTitle}</h3>
            <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <Input required name="name" placeholder={t.form.name} aria-label={t.form.name} />
              <Input required name="phone" placeholder={t.form.phone} aria-label={t.form.phone} />
              <Input name="email" type="email" placeholder={t.form.email} aria-label={t.form.email} />
              <Select name="language" aria-label={t.form.language}>{languages.map((l) => <option key={l.code}>{l.label}</option>)}</Select>
              <Select name="service" className="sm:col-span-2" aria-label={t.form.service}>{serviceKeys.map((k) => <option key={k}>{t.services[k][0]}</option>)}</Select>
              <Textarea name="message" className="sm:col-span-2" placeholder={t.form.placeholder} aria-label={t.form.message} />
              <label className="sm:col-span-2 flex gap-3 text-sm text-graphiteSoft">
                <input required type="checkbox" name="consent" className="mt-1 accent-garnet-800" />{t.form.consent}
              </label>
              <Button className="sm:col-span-2" size="lg" variant="gold" type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : t.form.send}<Send size={18} />
              </Button>
              {status === "success" && <p className="sm:col-span-2 rounded-2xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">Заявка отправлена. Мы свяжемся с вами.</p>}
              {status === "error" && <p className="sm:col-span-2 rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-700">Не удалось отправить заявку. Проверьте API/Telegram env или попробуйте позже.</p>}
            </form>
          </CardContent>
        </Card>
      </div>
    </AnimatedSection>
  );
}
