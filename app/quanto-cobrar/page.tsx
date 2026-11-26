import type { Metadata } from "next";
import { EmConstrucao } from "@/components/ui/EmConstrucao";

export const metadata: Metadata = { title: "Quanto cobrar?" };

export default function Pagina() {
  return (
    <EmConstrucao
      titulo="Quanto cobrar?"
      descricao="Calculadora de custo e preço e guia para formar o preço de venda."
    />
  );
}
