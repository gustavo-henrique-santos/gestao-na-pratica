import type { Metadata } from "next";
import { BookOpen, ClipboardCheck, ClipboardList, Wallet } from "lucide-react";
import { CartaoTema } from "@/components/ui/CartaoTema";

export const metadata: Metadata = {
  title: "Organizar o dinheiro",
  description:
    "Guias e materiais para entender a diferença entre vender e lucrar e separar o dinheiro do negócio do pessoal.",
};

export default function OrganizarDinheiro() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primaria-clara text-primaria">
        <Wallet size={24} aria-hidden />
      </span>
      <h1 className="mt-4 text-3xl sm:text-4xl">Organizar o dinheiro</h1>
      <p className="mt-3 max-w-2xl text-lg text-texto-secundario">
        Entenda para onde vai o dinheiro do seu negócio e separe o que é do
        negócio do que é seu. Comece pelo primeiro guia.
      </p>

      <section aria-labelledby="titulo-aprenda" className="mt-10">
        <h2 id="titulo-aprenda" className="text-xl text-ambar-texto">
          Aprenda
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <CartaoTema
            href="/organizar-dinheiro/faturamento-e-lucro"
            icone={BookOpen}
            titulo="Vender não é lucrar"
            descricao="A diferença entre faturamento, custo, despesa, pró-labore e lucro, com um exemplo do começo ao fim."
          />
          <CartaoTema
            href="/organizar-dinheiro/separar-dinheiro"
            icone={ClipboardCheck}
            titulo="Separe o dinheiro do negócio"
            descricao="Seis passos para separar as finanças do negócio das da casa, com checklist para acompanhar."
          />
        </div>
      </section>

      <section aria-labelledby="titulo-organize" className="mt-10">
        <h2 id="titulo-organize" className="text-xl text-ambar-texto">
          Organize
        </h2>
        <div className="mt-4 flex items-center gap-4 rounded-cartao border border-dashed border-borda-campo p-5 text-texto-secundario">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-fundo">
            <ClipboardList size={24} aria-hidden />
          </span>
          <div>
            <p className="font-serif text-xl font-semibold text-texto">Folha de caixa para imprimir</p>
            <p className="mt-1">Em breve: uma folha semanal para anotar entradas e saídas.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
