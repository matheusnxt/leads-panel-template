import type { Metadata, Viewport } from "next";
import { Figtree, Inter, Inter_Tight } from "next/font/google";
import { ThemeProvider } from "@/contexts/ThemeContext";
import AppShell from "@/components/layout/AppShell";
import { APP_NAME } from "@/lib/brand";
import "./globals.css";
import "./estilo-healthgo.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Títulos: Figtree é a gratuita mais próxima da Area Normal do manual da marca.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// Títulos do estilo HealthGo: a mesma fonte das landing pages novas.
const interTight = Inter_Tight({
  variable: "--font-intertight",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${APP_NAME} — Leads`,
  description: "Painel de gestão de leads e performance da HealthGo",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Aplica o estilo salvo antes da pintura, evitando flash. Sem escolha salva, vale o HealthGo.
const themeScript = `(function(){var e='healthgo';try{var s=localStorage.getItem('app-estilo');if(s==='claro'||s==='escuro'){e=s;}}catch(x){}var r=document.documentElement;r.setAttribute('data-theme',e==='claro'?'light':'dark');if(e==='healthgo'){r.setAttribute('data-estilo','hg');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${figtree.variable} ${interTight.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
