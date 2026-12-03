import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["600", "900"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-dm", display: "swap" });

export const metadata: Metadata = {
  title: "Dra. Natália Gregório | Harmonização Glútea em Bom Jesus e Teresina",
  description: "Harmonização glútea, bioestimuladores de colágeno, preenchimento glúteo, enzimas e tratamento capilar com a Dra. Natália Gregório, em Bom Jesus-PI e Teresina-PI.",
  openGraph: {
    title: "Dra. Natália Gregório | Harmonização Glútea",
    description: "Avaliação individual e plano personalizado. Bom Jesus-PI e Teresina-PI.",
    images: ["/img/retrato-2.jpg"],
    locale: "pt_BR",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23b0704f'/%3E%3Ctext x='16' y='23' font-size='20' text-anchor='middle' fill='white' font-family='serif' font-style='italic' font-weight='bold'%3EN%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${dm.variable}`}>
      <body>{children}</body>
    </html>
  );
}
