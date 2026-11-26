"use client";

import { useState } from "react";
import {
  CircleCheck,
  MessageCircle,
  Pencil,
  Printer,
  RotateCcw,
  TriangleAlert,
} from "lucide-react";
import { Campo } from "@/components/ui/Campo";
import { formatarMoeda, formatarPercentual } from "@/lib/moeda";
import {
  analisarPreco,
  calcularCusto,
  lerCampo,
  precoSugerido,
  type Composicao,
} from "@/lib/precificacao";
import type { PropsPasso } from "./Passos";

type Props = PropsPasso & {
  editar: () => void;
  outroProduto: () => void;
  apagarTudo: () => void;
};

const MARGENS_EXEMPLO = [0.1, 0.2, 0.3];

export function Resultado(props: Props) {
  const { produto, negocio, mudarProduto, mudarNegocio, editar } = props;
  const { composicao: c, pendencias } = calcularCusto(produto, negocio);
  const [outraMargem, setOutraMargem] = useState("");

  const un = produto.unidadeVenda.trim() || "unidade";

  if (!c) {
    return (
      <div className="space-y-4">
        <p className="font-medium text-alerta">Faltam alguns dados para calcular:</p>
        <ul className="list-disc space-y-1 pl-5">
          {pendencias.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <button
          type="button"
          onClick={editar}
          className="inline-flex min-h-12 items-center gap-2 font-semibold text-primaria underline underline-offset-4"
        >
          <Pencil size={18} aria-hidden /> Revisar os dados
        </button>
      </div>
    );
  }

  const preco = lerCampo(produto.precoAtual);
  const analise = preco ? analisarPreco(c, preco) : null;
  const margemExtra = lerCampo(outraMargem);

  return (
    <div className="space-y-8">
      {/* Custo */}
      <section aria-labelledby="titulo-custo">
        <h3 id="titulo-custo" className="text-xl">
          {produto.nome.trim() ? `${produto.nome.trim()}: custo` : "Custo"} por {un}
        </h3>
        <p className="numero mt-1 font-serif text-4xl font-semibold text-primaria">
          {formatarMoeda(c.custoUnidade)}
        </p>
        <TabelaComposicao c={c} un={un} vendasMes={negocio.vendasMes} />
      </section>

      {/* Preço atual */}
      <section aria-labelledby="titulo-preco-atual" className="space-y-4">
        <h3 id="titulo-preco-atual" className="text-xl">
          Seu preço atual dá lucro?
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo
            rotulo={`Quanto você cobra por ${un} hoje?`}
            prefixo="R$"
            valor={produto.precoAtual}
            aoMudar={(v) => mudarProduto({ precoAtual: v })}
            placeholder="45,00"
          />
          <Campo
            rotulo="Taxa sobre a venda (opcional)"
            sufixo="%"
            valor={negocio.taxaVenda}
            aoMudar={(v) => mudarNegocio({ taxaVenda: v })}
            placeholder="0"
            dica="Maquininha ou aplicativo de entrega."
          />
        </div>

        {analise && (
          <div aria-live="polite">
            {analise.lucro < 0 ? (
              <div className="flex gap-3 rounded-xl border border-alerta bg-alerta-claro p-4 text-alerta">
                <TriangleAlert size={24} aria-hidden className="shrink-0" />
                <div>
                  <p className="font-semibold">
                    Prejuízo de{" "}
                    <span className="numero">{formatarMoeda(-analise.lucro)}</span> por {un}
                  </p>
                  <p className="mt-1 text-texto">
                    {c.maoDeObra > 0 && analise.lucro + c.maoDeObra >= 0
                      ? `Você não tira dinheiro do bolso, mas recebe menos do que quer pelo seu trabalho: cerca de ${formatarMoeda(
                          ((c.maoDeObra + analise.lucro) / c.maoDeObra) * c.valorHora,
                        )} por hora, em vez de ${formatarMoeda(c.valorHora)}.`
                      : "Esse preço não cobre nem os custos de produção: cada venda tira dinheiro do seu bolso."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex gap-3 rounded-xl border border-sucesso bg-sucesso-claro p-4 text-sucesso">
                <CircleCheck size={24} aria-hidden className="shrink-0" />
                <div>
                  <p className="font-semibold">
                    Lucro de <span className="numero">{formatarMoeda(analise.lucro)}</span> por{" "}
                    {un} ({formatarPercentual(analise.margem)} do preço)
                  </p>
                  <p className="mt-1 text-texto">
                    {c.maoDeObra > 0
                      ? `É o que sobra depois de pagar o seu trabalho (${formatarMoeda(c.valorHora)} por hora).`
                      : "Como o seu trabalho não entrou no custo, esse valor ainda inclui o seu pagamento."}
                  </p>
                </div>
              </div>
            )}
            <p className="mt-3 text-[0.95rem] text-texto-secundario">
              Margem de contribuição:{" "}
              <strong className="numero text-texto">
                {formatarMoeda(analise.margemContribuicao)}
              </strong>{" "}
              por {un}. É o que cada venda deixa para pagar os custos do mês, o seu
              trabalho e o lucro.
            </p>
          </div>
        )}
      </section>

      {/* Preço sugerido */}
      <section aria-labelledby="titulo-sugerido" className="space-y-3">
        <h3 id="titulo-sugerido" className="text-xl">
          Preço para cada margem de lucro
        </h3>
        <p className="text-[0.95rem] text-texto-secundario">
          Margens de exemplo. A margem ideal depende do seu mercado e do que os
          clientes aceitam pagar.
        </p>
        <table className="w-full overflow-hidden rounded-xl bg-superficie text-left">
          <thead>
            <tr className="border-b border-borda text-sm text-texto-secundario">
              <th scope="col" className="px-4 py-2 font-medium">Margem de lucro</th>
              <th scope="col" className="px-4 py-2 text-right font-medium">Preço por {un}</th>
            </tr>
          </thead>
          <tbody className="numero">
            {MARGENS_EXEMPLO.map((m) => (
              <LinhaMargem key={m} c={c} margem={m} />
            ))}
            {margemExtra !== null && margemExtra > 0 && (
              <LinhaMargem c={c} margem={margemExtra / 100} />
            )}
          </tbody>
        </table>
        <Campo
          className="max-w-56"
          rotulo="Ver outra margem"
          sufixo="%"
          valor={outraMargem}
          aoMudar={setOutraMargem}
          placeholder="25"
        />
      </section>

      {/* Como calculamos */}
      <details className="rounded-xl border border-borda bg-superficie p-4">
        <summary className="cursor-pointer font-semibold text-primaria">
          Como calculamos e limitações
        </summary>
        <div className="prosa mt-3 text-[0.95rem]">
          <ul>
            <li>
              <strong>Custo por {un}</strong> = ingredientes ÷ rendimento + embalagem +
              custos do mês ÷ vendas do mês + valor da hora × tempo da receita ÷ rendimento.
            </li>
            <li>
              <strong>Valor da hora</strong> = salário desejado ÷ (horas por semana ×
              4,33 semanas por mês).
            </li>
            <li>
              <strong>Preço sugerido</strong> = custo ÷ (1 − taxa − margem), arredondado
              para cima no centavo (método do markup divisor). A margem é calculada
              sobre o preço de venda.
            </li>
            <li>
              <strong>Lucro</strong> = preço − taxa − custo por {un}.
            </li>
          </ul>
          <p>
            <strong>Limitações:</strong> não considera perdas e desperdícios; os
            custos do mês são divididos igualmente entre todos os produtos; só o DAS
            do MEI é tratado como imposto (informado nos custos do mês). O preço
            sugerido mostra o mínimo para cobrir custos e margem. Compare sempre com
            os preços do seu mercado.
          </p>
        </div>
      </details>

      <Acoes {...props} c={c} un={un} />
    </div>
  );
}

function TabelaComposicao({ c, un, vendasMes }: { c: Composicao; un: string; vendasMes: string }) {
  const linhas = [
    { rotulo: "Ingredientes", valor: c.insumos, dica: null },
    { rotulo: "Embalagem", valor: c.embalagem, dica: null },
    {
      rotulo: "Custos do mês",
      valor: c.custosMes,
      dica: c.custosMesTotal > 0 ? `${formatarMoeda(c.custosMesTotal)} ÷ ${vendasMes} vendas` : null,
    },
    {
      rotulo: "Seu trabalho",
      valor: c.maoDeObra,
      dica: c.valorHora > 0 ? `${formatarMoeda(c.valorHora)} por hora` : null,
    },
  ];
  return (
    <dl className="mt-4 divide-y divide-borda rounded-xl bg-superficie px-4">
      {linhas.map((l) => (
        <div key={l.rotulo} className="flex items-baseline justify-between gap-4 py-3">
          <dt>
            {l.rotulo}
            {l.dica && <span className="block text-sm text-texto-secundario">{l.dica}</span>}
          </dt>
          <dd className="numero font-semibold">{formatarMoeda(l.valor)}</dd>
        </div>
      ))}
      <div className="flex items-baseline justify-between py-3 text-lg">
        <dt className="font-semibold">Total por {un}</dt>
        <dd className="numero font-semibold text-primaria">{formatarMoeda(c.custoUnidade)}</dd>
      </div>
    </dl>
  );
}

function LinhaMargem({ c, margem }: { c: Composicao; margem: number }) {
  const p = precoSugerido(c, margem);
  return (
    <tr className="border-b border-borda last:border-0">
      <td className="px-4 py-3">{formatarPercentual(margem)}</td>
      <td className="px-4 py-3 text-right font-semibold">
        {p === null ? (
          <span className="text-sm font-normal text-texto-secundario">
            impossível: taxa + margem passa de 100%
          </span>
        ) : (
          formatarMoeda(p)
        )}
      </td>
    </tr>
  );
}

function Acoes({
  produto,
  editar,
  outroProduto,
  apagarTudo,
  c,
  un,
}: Props & { c: Composicao; un: string }) {
  function textoWhatsApp() {
    const preco = lerCampo(produto.precoAtual);
    const linhas = [
      `*${produto.nome.trim() || "Meu produto"}*`,
      `Custo por ${un}: ${formatarMoeda(c.custoUnidade)}`,
    ];
    if (preco) {
      const a = analisarPreco(c, preco);
      linhas.push(
        `Preço atual: ${formatarMoeda(preco)} (${a.lucro < 0 ? "prejuízo" : "lucro"} de ${formatarMoeda(Math.abs(a.lucro))} por ${un})`,
      );
    }
    for (const m of MARGENS_EXEMPLO) {
      const p = precoSugerido(c, m);
      if (p !== null) linhas.push(`Preço para margem de ${formatarPercentual(m)}: ${formatarMoeda(p)}`);
    }
    linhas.push("", `Calculado no Gestão na Prática: ${window.location.origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/quanto-cobrar/calculadora/`);
    return linhas.join("\n");
  }

  const botao =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-primaria px-5 font-semibold text-primaria hover:bg-primaria-clara";

  return (
    <div className="nao-imprimir space-y-4 border-t border-borda pt-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={outroProduto}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-primaria bg-primaria px-5 font-semibold text-white hover:bg-primaria-escura"
        >
          <RotateCcw size={20} aria-hidden /> Calcular outro produto
        </button>
        <button type="button" onClick={editar} className={botao}>
          <Pencil size={20} aria-hidden /> Editar os dados
        </button>
        <button type="button" onClick={() => window.print()} className={botao}>
          <Printer size={20} aria-hidden /> Imprimir ou salvar PDF
        </button>
        <button
          type="button"
          onClick={() =>
            window.open(`https://wa.me/?text=${encodeURIComponent(textoWhatsApp())}`, "_blank", "noopener")
          }
          className={botao}
        >
          <MessageCircle size={20} aria-hidden /> Enviar pelo WhatsApp
        </button>
      </div>
      <p className="text-sm text-texto-secundario">
        &quot;Calcular outro produto&quot; mantém os custos do mês e o seu salário. Os dados
        ficam guardados só neste aparelho.{" "}
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Apagar todos os dados da calculadora deste aparelho?")) apagarTudo();
          }}
          className="inline-flex min-h-11 items-center font-semibold text-alerta underline underline-offset-4"
        >
          Apagar todos os dados
        </button>
      </p>
    </div>
  );
}
