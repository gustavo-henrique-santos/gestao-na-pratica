import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BotaoImprimir } from "@/components/ui/BotaoImprimir";

export const metadata: Metadata = {
  title: "Folha de caixa semanal para imprimir",
  description:
    "Folha simples para anotar as entradas e saídas do negócio durante a semana e saber quanto sobrou.",
};

const LINHAS = 21;

const CATEGORIAS = [
  { codigo: "V", nome: "Venda" },
  { codigo: "I", nome: "Ingredientes e materiais" },
  { codigo: "E", nome: "Embalagens" },
  { codigo: "D", nome: "Despesas (DAS, gás, luz, transporte…)" },
  { codigo: "P", nome: "Pró-labore ou retirada" },
];

export default function FolhaDeCaixa() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 print:max-w-none print:p-0">
      {/* Instruções: só na tela */}
      <div className="print:hidden">
        <Link
          href="/organizar-dinheiro"
          className="inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] text-texto-secundario hover:text-primaria"
        >
          <ArrowLeft size={18} aria-hidden /> Organizar o dinheiro
        </Link>
        <h1 className="mt-2 text-3xl sm:text-4xl">Folha de caixa semanal</h1>
        <p className="mt-3 text-lg text-texto-secundario">
          Uma folha por semana para anotar tudo o que entra e sai do negócio. No
          fim da semana, você sabe quanto sobrou e para onde foi o dinheiro.
        </p>

        <h2 className="mt-8 text-xl">Como preencher</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-texto">
          <li>
            No começo da semana, anote o <strong>saldo inicial</strong>: quanto há
            na conta (ou no caixa) do negócio.
          </li>
          <li>
            A cada venda ou gasto, escreva uma linha: data, o que foi, a
            categoria e o valor na coluna <strong>Entrou</strong> ou{" "}
            <strong>Saiu</strong>.
          </li>
          <li>
            No fim da semana, some as duas colunas e calcule o{" "}
            <strong>saldo final</strong>: saldo inicial + entradas − saídas.
          </li>
          <li>
            Use o saldo final como saldo inicial da próxima folha.
          </li>
        </ol>
        <p className="mt-4 text-[0.95rem] text-texto-secundario">
          Exemplo de linha: <em>12/03 · Bolo de cenoura, Dona Maria · V · Entrou R$ 45,00</em>.
          Anote só o que é do negócio. As contas da casa ficam de fora (veja o guia{" "}
          <Link href="/organizar-dinheiro/separar-dinheiro" className="text-primaria underline underline-offset-4">
            Separe o dinheiro do negócio
          </Link>
          ).
        </p>

        <div className="mt-6">
          <BotaoImprimir />
        </div>
        <p className="mt-3 text-sm text-texto-secundario">
          A folha cabe em uma página A4. No celular, escolha &quot;Salvar como PDF&quot;
          para imprimir depois ou enviar para uma gráfica.
        </p>

        <h2 className="mt-10 text-xl">Prévia da folha</h2>
      </div>

      {/* A folha: na tela como prévia, na impressão ocupa a página */}
      <div className="mt-4 overflow-x-auto rounded-cartao border border-borda bg-white print:mt-0 print:overflow-visible print:rounded-none print:border-0">
        <section
          aria-label="Folha de caixa"
          className="min-w-[640px] p-6 text-[13px] text-black print:min-w-0 print:p-0"
        >
          <header className="flex items-end justify-between border-b-2 border-black pb-2">
            <div>
              <p className="font-serif text-xl font-semibold">Folha de caixa semanal</p>
              <p className="text-[11px]">Gestão na Prática · Aprenda. Aplique. Organize.</p>
            </div>
            <p>
              Semana de ____/____ a ____/____
            </p>
          </header>

          <div className="mt-3 flex gap-6">
            <p>Negócio: ______________________________</p>
            <p>
              Saldo inicial: <strong>R$ ______________</strong>
            </p>
          </div>

          <table className="mt-3 w-full border-collapse">
            <thead>
              <tr className="text-left">
                <th scope="col" className="w-[13%] border border-black px-1.5 py-1">Data</th>
                <th scope="col" className="border border-black px-1.5 py-1">O que foi</th>
                <th scope="col" className="w-[9%] border border-black px-1.5 py-1 text-center">Cat.</th>
                <th scope="col" className="w-[17%] border border-black px-1.5 py-1">Entrou (R$)</th>
                <th scope="col" className="w-[17%] border border-black px-1.5 py-1">Saiu (R$)</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: LINHAS }, (_, i) => (
                <tr key={i} className="h-[30px]">
                  <td className="border border-black" />
                  <td className="border border-black" />
                  <td className="border border-black" />
                  <td className="border border-black" />
                  <td className="border border-black" />
                </tr>
              ))}
              <tr className="h-[32px] font-semibold">
                <td colSpan={3} className="border border-black px-1.5 text-right">
                  Totais da semana
                </td>
                <td className="border-2 border-black" />
                <td className="border-2 border-black" />
              </tr>
            </tbody>
          </table>

          <div className="mt-4 grid grid-cols-2 gap-6">
            <div>
              <p className="font-semibold">Saldo final</p>
              <p className="mt-1">
                Saldo inicial + Entradas − Saídas = <strong>R$ ______________</strong>
              </p>
              <p className="mt-3 font-semibold">Para pensar</p>
              <p className="mt-1">Ingredientes e embalagens:</p>
              <p className="whitespace-nowrap">R$ ______________</p>
              <p className="mt-1">Retirada fora do pró-labore?</p>
              <p className="whitespace-nowrap">( ) Sim &nbsp; ( ) Não</p>
            </div>
            <div>
              <p className="font-semibold">Categorias (coluna Cat.)</p>
              <ul className="mt-1 space-y-0.5">
                {CATEGORIAS.map((c) => (
                  <li key={c.codigo}>
                    <strong>{c.codigo}</strong> = {c.nome}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
