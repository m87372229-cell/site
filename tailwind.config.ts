import type { Config } from "tailwindcss";
const config: Config = {
  darkMode:["class"],
  content:["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}","./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme:{extend:{
    colors:{graphite:"#1f2933",graphiteSoft:"#52606d",garnet:{50:"#fff1f3",100:"#ffe3e7",700:"#881337",800:"#701a31",900:"#4c0519"},gold:{100:"#fff3c4",300:"#f7c948",500:"#d4a017",700:"#9a6f0a"}},
    fontFamily:{sans:["var(--font-inter)","Inter","ui-sans-serif","system-ui"],display:["var(--font-playfair)","Georgia","serif"]},
    boxShadow:{premium:"0 24px 70px rgba(31,41,51,.12)",gold:"0 18px 45px rgba(154,111,10,.18)"},
    backgroundImage:{heroMesh:"linear-gradient(135deg,rgba(255,255,255,.96),rgba(248,250,252,.92)),radial-gradient(circle at 82% 12%,rgba(212,160,23,.22),transparent 32%),radial-gradient(circle at 5% 5%,rgba(136,19,55,.14),transparent 28%)"}
  }},
  plugins:[]
};
export default config;
