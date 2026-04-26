import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
const inter=Inter({subsets:["latin","cyrillic"],variable:"--font-inter"});
const playfair=Playfair_Display({subsets:["latin","cyrillic"],variable:"--font-playfair"});
export const metadata: Metadata={
  title:"Alliance Group — pomoc z dokumentami w Polsce | Szczecin",
  description:"Legalna pomoc z dokumentami, zezwoleniami na pracę, pobytem i dokumentacją kadrową w Szczecinie.",
  icons:{icon:"/images/alliance-logo.png",apple:"/images/alliance-logo.png"},
  openGraph:{title:"Alliance Group — pomoc z dokumentami w Polsce | Szczecin",description:"Legalna pomoc z dokumentami, zezwoleniami na pracę, pobytem i dokumentacją kadrową w Szczecinie.",images:["/images/alliance-logo.png"],locale:"pl_PL",type:"website"}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ru" className={`${inter.variable} ${playfair.variable} scroll-smooth`}><body>{children}</body></html>}
