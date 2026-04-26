"use client";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { AnimatedSection, SectionTitle } from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Dictionary } from "@/lib/translations";

export function About({ t }: { t: Dictionary }) {
  return (
    <AnimatedSection id="about" className="section-padding bg-white">
      <div className="container-premium grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="relative aspect-[4/4.45] bg-slate-100 sm:aspect-[4/4.2]">
              <Image
                src="/images/vladislav-kondratiev.jpg"
                alt="Vladyslav Kondratiev"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[center_12%]"
                priority={false}
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-3xl font-semibold text-graphite">{t.director}</h3>
              <p className="font-semibold text-garnet-800">{t.role}</p>
              <div className="mt-4 grid gap-2 text-sm text-graphiteSoft">
                <a className="flex items-center gap-2" href={`tel:${t.contactPhone.replaceAll(" ", "")}`}><Phone size={16} />{t.contactPhone}</a>
                <a className="flex items-center gap-2" href={`mailto:${t.email}`}><Mail size={16} />{t.email}</a>
              </div>
            </div>
          </CardContent>
        </Card>
        <div>
          <SectionTitle eyebrow="Alliance Group" title={t.aboutTitle} />
          <p className="text-xl leading-9 text-graphiteSoft">{t.aboutText}</p>
          <p className="mt-5 text-lg leading-8 text-graphiteSoft">{t.aboutLead}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="font-display text-4xl font-semibold text-garnet-800">4</p>
              <p className="text-sm font-semibold text-graphiteSoft">Languages support</p>
            </div>
            <div className="rounded-3xl bg-garnet-900 p-6 text-white">
              <p className="font-display text-4xl font-semibold text-gold-300">PL</p>
              <p className="text-sm font-semibold text-white/75">Szczecin focused</p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
