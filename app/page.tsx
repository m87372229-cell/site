"use client";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { CookieBanner } from "@/components/CookieBanner";
import { ChatWidget } from "@/components/ChatWidget";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { WhyUs } from "@/components/sections/WhyUs";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Lang, translations } from "@/lib/translations";
export default function Home(){const[lang,setLangState]=useState<Lang>("ru");useEffect(()=>{const saved=localStorage.getItem("alliance-lang") as Lang|null;if(saved&&translations[saved])setLangState(saved)},[]);const setLang=(next:Lang)=>{setLangState(next);localStorage.setItem("alliance-lang",next);document.documentElement.lang=next};const t=translations[lang];return <><Header t={t} lang={lang} setLang={setLang}/><main id="main"><Hero t={t}/><Services t={t}/><About t={t}/><Process t={t}/><WhyUs t={t}/><FAQ t={t}/><Contact t={t}/></main><Footer t={t}/><CookieBanner t={t}/><ChatWidget t={t}/></>}
