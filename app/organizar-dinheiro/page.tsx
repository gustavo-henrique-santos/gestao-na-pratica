import type { Metadata } from "next";
import { EmConstrucao } from "@/components/ui/EmConstrucao";

export const metadata: Metadata = { title: "Organizar o dinheiro" };

export default function Pagina() {
  return (
    <EmConstrucao
      titulo="Organizar o dinheiro"
      descricao="Guias, checklist e folha de caixa para organizar as finanças do negócio."
    />
  );
}
