"use client";
import { CheckCircle2, Sparkles } from "lucide-react";
import { AnimatedSection, SectionTitle } from "@/components/AnimatedSection";
import { Dictionary } from "@/lib/translations";

export function WhyUs({ t }: { t: Dictionary }) {
  return (
    <AnimatedSection className="section-padding relative isolate overflow-hidden text-white">
      <div aria-hidden className="absolute inset-0 -z-10 premium-burgundy-bg" />
      <div aria-hidden className="absolute left-10 top-16 -z-10 h-72 w-72 rounded-full bg-gold-300/20 blur-3xl" />
      <div aria-hidden className="absolute bottom-8 right-10 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

      <div className="container-premium">
        <div className="rounded-[2.5rem] border border-white/15 bg-white/10 p-6 shadow-premium backdrop-blur-xl sm:p-10">
          <div className="mb-8 flex items-center gap-3 text-gold-200">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
              <Sparkles size={20} />
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.28em]">Trust</span>
          </div>

          <SectionTitle eyebrow="" title={t.whyTitle} />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.why.map((x) => (
              <div
                key={x}
                className="group flex items-start gap-3 rounded-[2rem] border border-white/15 bg-white/[0.08] p-5 text-white shadow-sm backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-gold-300/50 hover:bg-white/[0.16] hover:shadow-gold"
              >
                <CheckCircle2 className="mt-0.5 shrink-0 text-gold-200 transition duration-500 group-hover:scale-110" />
                <p className="font-semibold leading-6 text-white/95">{x}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
