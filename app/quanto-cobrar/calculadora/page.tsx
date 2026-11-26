import type { Metadata } from "next";
import { EmConstrucao } from "@/components/ui/EmConstrucao";

export const metadata: Metadata = { title: "Calculadora de custo e preço" };

export default function Pagina() {
  return (
    <EmConstrucao
      titulo="Calculadora de custo e preço"
      descricao="Descubra quanto custa cada produto e se o seu preço está dando lucro."
    />
  );
}
