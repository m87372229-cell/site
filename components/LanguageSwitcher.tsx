"use client";
import { languages, Lang } from "@/lib/translations";
import { cn } from "@/lib/utils";
export function LanguageSwitcher({lang,setLang}:{lang:Lang;setLang:(lang:Lang)=>void}){return <div className="flex rounded-full border border-slate-200 bg-white p-1 shadow-sm" aria-label="Language switcher">{languages.map(item=><button key={item.code} type="button" onClick={()=>setLang(item.code)} className={cn("rounded-full px-3 py-1.5 text-xs font-bold transition",lang===item.code?"bg-garnet-800 text-white":"text-graphiteSoft hover:bg-slate-100")} aria-pressed={lang===item.code}>{item.label}</button>)}</div>}
