"use client";
import { motion } from "framer-motion";
import { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";
export function AnimatedSection({children,className,id}:PropsWithChildren<{className?:string;id?:string}>){return <motion.section id={id} className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.65,ease:"easeOut"}}>{children}</motion.section>}
export function SectionTitle({eyebrow,title,subtitle,center=false}:{eyebrow?:string;title:string;subtitle?:string;center?:boolean}){return <div className={cn("mb-10 max-w-3xl",center&&"mx-auto text-center")}>{eyebrow&&<p className="mb-3 text-sm font-bold uppercase tracking-[.22em] text-gold-700">{eyebrow}</p>}<h2 className="font-display text-4xl font-semibold tracking-tight text-graphite sm:text-5xl">{title}</h2>{subtitle&&<p className="mt-4 text-lg leading-8 text-graphiteSoft">{subtitle}</p>}</div>}
