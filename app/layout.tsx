import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Cabecalho } from "@/components/layout/Cabecalho";
import { Rodape } from "@/components/layout/Rodape";
import "./globals.css";

const inter = Inter({
  variable: "--fonte-inter",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--fonte-serif",
  subsets: ["latin"],
  weight: ["600"],
});

export const metadata: Metadata = {
  title: {
    default: "Gestão na Prática | Aprenda. Aplique. Organize.",
    template: "%s | Gestão na Prática",
  },
  description:
    "Plataforma gratuita que transforma conceitos de gestão em soluções práticas para o dia a dia do microempreendedor.",
};

export const viewport: Viewport = {
  themeColor: "#0f5257",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primaria focus:px-4 focus:py-2 focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <Cabecalho />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Rodape />
      </body>
    </html>
  );
}
