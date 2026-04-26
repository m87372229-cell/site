"use client";
import Image from "next/image";
import { Send } from "lucide-react";
import { Dictionary, serviceKeys } from "@/lib/translations";

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="bg-graphite text-white">
      <div className="container-premium grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Image
              src="/images/alliance-logo.png"
              alt="Alliance Group logo"
              width={48}
              height={48}
              className="rounded-full bg-white"
            />
            <p className="font-display text-2xl font-semibold">Alliance Group</p>
          </div>
          <p className="mt-4 max-w-md text-white/70">{t.footerText}</p>
          <p className="mt-4 text-sm text-white/60">
            © {new Date().getFullYear()} Alliance Group. All rights reserved.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-gold-300">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {serviceKeys.slice(0, 6).map((k) => (
              <li key={k}>
                <a href="#services" className="transition hover:text-white">
                  {t.services[k][0]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gold-300">Kontakt</h4>
          <div className="mt-4 space-y-2 text-sm text-white/70">
            <p>{t.contactPhone}</p>
            <p>{t.email}</p>
            <p>{t.city}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-white/70">
            {t.legalLinks.map((x) => (
              <a key={x} href="#" className="rounded-full border border-white/10 px-3 py-1 transition hover:text-white">
                {x}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-premium flex flex-col gap-3 py-5 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Сайт сделан <span className="font-semibold text-white">Daniil Babenko</span>
          </p>
          <a
            href="https://t.me/flowtruth9"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-semibold text-white transition-all duration-500 hover:-translate-y-0.5 hover:border-gold-300/60 hover:bg-gold-300/10 hover:text-gold-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#229ED9] text-white shadow-sm transition group-hover:scale-110">
              <Send size={16} fill="currentColor" />
            </span>
            @flowtruth9
          </a>
        </div>
      </div>
    </footer>
  );
}
