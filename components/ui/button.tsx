import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants=cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 disabled:pointer-events-none disabled:opacity-50",{variants:{variant:{default:"garnet-gradient text-white shadow-premium hover:-translate-y-0.5",gold:"gold-gradient text-garnet-900 shadow-gold hover:-translate-y-0.5",outline:"border border-garnet-800/15 bg-white text-garnet-900 hover:bg-garnet-50",ghost:"text-graphite hover:bg-white/70"},size:{default:"h-11 px-5",lg:"h-13 px-7 py-4 text-base",icon:"h-11 w-11"}},defaultVariants:{variant:"default",size:"default"}});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>,VariantProps<typeof buttonVariants>{asChild?:boolean}
export const Button=React.forwardRef<HTMLButtonElement,ButtonProps>(({className,variant,size,asChild=false,...props},ref)=>{const Comp=asChild?Slot:"button";return <Comp className={cn(buttonVariants({variant,size,className}))} ref={ref} {...props}/>});
Button.displayName="Button";
