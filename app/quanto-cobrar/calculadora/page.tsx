import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Calculadora } from "@/components/calculadora/Calculadora";

export const metadata: Metadata = {
  title: "Calculadora de custo e preço",
  description:
    "Descubra quanto custa cada produto e se o seu preço está dando lucro. Gratuito, sem cadastro.",
};

export default function PaginaCalculadora() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/quanto-cobrar"
        className="nao-imprimir inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] text-texto-secundario hover:text-primaria"
      >
        <ArrowLeft size={18} aria-hidden /> Quanto cobrar
      </Link>
      <h1 className="mt-2 text-3xl sm:text-4xl">Calculadora de custo e preço</h1>
      <p className="nao-imprimir mt-3 text-texto-secundario">
        Em 5 passos, descubra quanto custa cada unidade do seu produto e se o seu
        preço está dando lucro. Os dados ficam salvos só neste aparelho.
      </p>
      <div className="mt-8">
        <Calculadora />
      </div>
    </div>
  );
}
