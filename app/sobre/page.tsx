import type { Metadata } from "next";
import { EmConstrucao } from "@/components/ui/EmConstrucao";

export const metadata: Metadata = { title: "Sobre o projeto" };

export default function Pagina() {
  return (
    <EmConstrucao
      titulo="Sobre o projeto"
      descricao="Conheça o projeto de extensão Gestão na Prática."
    />
  );
}
