"use client";
import { BriefcaseBusiness, CalendarCheck, Car, FileBadge2, FileCheck2, FileText, HeartHandshake, Landmark, ShieldCheck } from "lucide-react";
import { AnimatedSection, SectionTitle } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dictionary, serviceKeys } from "@/lib/translations";

const icons = [BriefcaseBusiness, CalendarCheck, FileBadge2, ShieldCheck, FileText, Car, FileCheck2, Landmark, HeartHandshake];

export function Services({ t }: { t: Dictionary }) {
  return (
    <AnimatedSection id="services" className="section-padding relative isolate overflow-hidden bg-[#f8fafc]">
      <div aria-hidden className="absolute inset-0 -z-10 premium-services-bg" />
      <div aria-hidden className="absolute left-1/2 top-10 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-gold-300/20 blur-3xl" />
      <div aria-hidden className="absolute -left-24 bottom-20 -z-10 h-72 w-72 rounded-full bg-garnet-700/10 blur-3xl" />
      <div aria-hidden className="absolute -right-24 top-36 -z-10 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />

      <div className="container-premium">
        <div className="mx-auto mb-12 max-w-3xl rounded-[2rem] border border-white/80 bg-white/65 p-6 text-center shadow-premium backdrop-blur-xl sm:p-8">
          <SectionTitle center eyebrow="Services" title={t.servicesTitle} subtitle={t.servicesSubtitle} />
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {serviceKeys.map((key, idx) => {
            const Icon = icons[idx];
            const item = t.services[key];
            return (
              <Card key={key} className="group overflow-hidden border-white/80 bg-white/85 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-gold">
                <CardContent className="relative p-7">
                  <div aria-hidden className="absolute inset-x-0 top-0 h-1 gold-gradient opacity-0 transition group-hover:opacity-100" />
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-garnet-50 text-garnet-800 ring-1 ring-garnet-800/10 transition group-hover:bg-garnet-800 group-hover:text-white">
                    <Icon size={26} />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-graphite">{item[0]}</h3>
                  <p className="mt-3 min-h-16 text-sm leading-6 text-graphiteSoft">{item[1]}</p>
                  <Button className="mt-5" variant="outline" asChild>
                    <a href="#contact">{t.learnMore}</a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
