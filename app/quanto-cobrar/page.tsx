import type { Metadata } from "next";
import { BookOpen, Calculator, Printer } from "lucide-react";
import { CartaoTema } from "@/components/ui/CartaoTema";

export const metadata: Metadata = {
  title: "Quanto cobrar?",
  description:
    "Calculadora de custo e preço e guia para formar o preço de venda do seu produto.",
};

export default function QuantoCobrar() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primaria-clara text-primaria">
        <Calculator size={24} aria-hidden />
      </span>
      <h1 className="mt-4 text-3xl sm:text-4xl">Quanto cobrar?</h1>
      <p className="mt-3 max-w-2xl text-lg text-texto-secundario">
        Descubra quanto custa cada produto, se o seu preço atual dá lucro e
        quanto cobrar para ter a margem que você quer.
      </p>

      <section aria-labelledby="titulo-aplique" className="mt-10">
        <h2 id="titulo-aplique" className="text-xl text-ambar-texto">
          Aplique
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <CartaoTema
            href="/quanto-cobrar/calculadora"
            icone={Calculator}
            titulo="Calculadora de custo e preço"
            descricao="Em 5 passos: ingredientes, rendimento, custos do mês e o seu trabalho. No fim, o custo por unidade e o preço para cada margem."
            itens={["Gratuita e sem cadastro", "Os dados ficam só no seu aparelho"]}
          />
        </div>
      </section>

      <section aria-labelledby="titulo-aprenda" className="mt-10">
        <h2 id="titulo-aprenda" className="text-xl text-ambar-texto">
          Aprenda
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <CartaoTema
            href="/quanto-cobrar/como-formar-preco"
            icone={BookOpen}
            titulo="Como formar o preço de venda"
            descricao="Custo, mercado e valor para o cliente. Por que somar 30% ao custo não dá 30% de lucro, e o jeito certo de calcular."
          />
        </div>
      </section>

      <section aria-labelledby="titulo-organize" className="mt-10">
        <h2 id="titulo-organize" className="text-xl text-ambar-texto">
          Organize
        </h2>
        <div className="mt-4 flex max-w-2xl gap-4 rounded-cartao border border-borda bg-superficie p-5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primaria-clara text-primaria">
            <Printer size={24} aria-hidden />
          </span>
          <div>
            <p className="font-serif text-xl font-semibold">Ficha de custo de cada produto</p>
            <p className="mt-1 text-texto-secundario">
              No fim da calculadora, use &quot;Imprimir ou salvar PDF&quot; para
              guardar a ficha de custo de cada produto. Refaça a conta quando o
              preço dos ingredientes mudar.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
