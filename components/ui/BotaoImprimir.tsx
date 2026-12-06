"use client";

import { Printer } from "lucide-react";
import { Botao } from "@/components/ui/Botao";

export function BotaoImprimir({ rotulo = "Imprimir ou salvar PDF" }: { rotulo?: string }) {
  return (
    <Botao onClick={() => window.print()}>
      <Printer size={20} aria-hidden /> {rotulo}
    </Botao>
  );
}
