"use client";
import { useEffect, useState } from "react";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dictionary } from "@/lib/translations";
export function CookieBanner({t}:{t:Dictionary}){const[visible,setVisible]=useState(false);useEffect(()=>{setVisible(!localStorage.getItem("alliance-cookie-consent"))},[]);const choose=(value:string)=>{localStorage.setItem("alliance-cookie-consent",value);setVisible(false)};if(!visible)return null;return <div className="fixed inset-x-0 bottom-4 z-[70] px-4"><div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-premium sm:flex-row sm:items-center sm:justify-between"><p className="text-sm leading-6 text-graphiteSoft">{t.cookie.text}</p><div className="flex flex-wrap gap-2"><Button variant="gold" onClick={()=>choose("all")}>{t.cookie.accept}</Button><Button variant="outline" onClick={()=>choose("necessary")}>{t.cookie.reject}</Button><Button variant="ghost" onClick={()=>alert("Cookie settings UI placeholder")}><Settings size={16}/>{t.cookie.settings}</Button></div></div></div>}
