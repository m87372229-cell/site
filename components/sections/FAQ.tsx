"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { AnimatedSection, SectionTitle } from "@/components/AnimatedSection";
import { Dictionary } from "@/lib/translations";
export function FAQ({t}:{t:Dictionary}){return <AnimatedSection id="faq" className="section-padding bg-slate-50"><div className="container-premium max-w-4xl"><SectionTitle center eyebrow="FAQ" title={t.faqTitle}/><Accordion.Root type="single" collapsible className="grid gap-4">{t.faq.map(([q,a],i)=><Accordion.Item value={`item-${i}`} key={q} className="rounded-[1.5rem] border border-slate-200 bg-white px-5 shadow-sm"><Accordion.Header><Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left font-display text-xl font-semibold text-graphite"><span>{q}</span><ChevronDown className="shrink-0 transition group-data-[state=open]:rotate-180"/></Accordion.Trigger></Accordion.Header><Accordion.Content className="overflow-hidden pb-5 text-graphiteSoft"><p className="leading-7">{a}</p></Accordion.Content></Accordion.Item>)}</Accordion.Root></div></AnimatedSection>}
