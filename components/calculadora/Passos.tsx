"use client";

import { Info, Plus, Trash2 } from "lucide-react";
import { Campo, Seletor } from "@/components/ui/Campo";
import { formatarMoeda } from "@/lib/moeda";
import {
  custoDoInsumo,
  lerCampo,
  SEMANAS_POR_MES,
  unidadesCompativeis,
  unidadesEmbalagem,
  type Insumo,
  type Negocio,
  type Produto,
  type Unidade,
} from "@/lib/precificacao";
import { novoCustoMensal, novoInsumo } from "./estado";
import type { Erros } from "./validacao";

export type PropsPasso = {
  produto: Produto;
  negocio: Negocio;
  mudarProduto: (parcial: Partial<Produto>) => void;
  mudarNegocio: (parcial: Partial<Negocio>) => void;
  erros: Erros;
};

const ROTULO_UNIDADE: Record<Unidade, string> = {
  kg: "kg",
  g: "g",
  L: "litros",
  ml: "ml",
  un: "unidades",
};

function opcoes(lista: Unidade[]) {
  return lista.map((u) => ({ valor: u, rotulo: ROTULO_UNIDADE[u] }));
}

function Explicacao({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-xl bg-primaria-clara/60 p-4 text-[0.95rem] text-texto-secundario">
      <Info size={20} aria-hidden className="mt-0.5 shrink-0 text-primaria" />
      <div>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Passo 1: Ingredientes                                               */
/* ------------------------------------------------------------------ */

export function PassoIngredientes({ produto, mudarProduto, erros }: PropsPasso) {
  const { insumos } = produto;

  function mudar(id: string, parcial: Partial<Insumo>) {
    mudarProduto({
      insumos: insumos.map((i) => (i.id === id ? { ...i, ...parcial } : i)),
    });
  }

  function mudarUnidadeEmbalagem(i: Insumo, u: Unidade) {
    // Mantém a unidade de uso compatível (ex.: embalagem em kg → uso em g).
    const compat = unidadesCompativeis(u);
    const uso = compat.includes(i.unidadeUso) ? i.unidadeUso : compat[0];
    mudar(i.id, { unidadeEmbalagem: u, unidadeUso: uso });
  }

  const total = insumos.reduce((s, i) => {
    const r = custoDoInsumo(i);
    return r.status === "ok" ? s + r.custo : s;
  }, 0);

  return (
    <div className="space-y-5">
      <Campo
        rotulo="Nome do produto (opcional)"
        valor={produto.nome}
        aoMudar={(v) => mudarProduto({ nome: v })}
        numerico={false}
        placeholder="Bolo de cenoura"
      />

      <Explicacao>
        Para cada ingrediente, informe o preço que você pagou, o tamanho da
        embalagem e quanto a receita usa. A calculadora faz a conta da proporção.
      </Explicacao>

      <ol className="space-y-4">
        {insumos.map((i, idx) => {
          const r = custoDoInsumo(i);
          const erro = erros[i.id];
          return (
            <li
              key={i.id}
              className={`rounded-cartao border bg-superficie p-4 ${erro ? "border-alerta" : "border-borda"}`}
            >
              <div className="flex items-end gap-2">
                <Campo
                  className="flex-1"
                  rotulo={`Ingrediente ${idx + 1}`}
                  valor={i.nome}
                  aoMudar={(v) => mudar(i.id, { nome: v })}
                  numerico={false}
                  placeholder="Farinha de trigo"
                />
                {insumos.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      mudarProduto({ insumos: insumos.filter((x) => x.id !== i.id) })
                    }
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-texto-secundario hover:bg-alerta-claro hover:text-alerta"
                    aria-label={`Remover ${i.nome || `ingrediente ${idx + 1}`}`}
                  >
                    <Trash2 size={20} aria-hidden />
                  </button>
                )}
              </div>

              <Campo
                className="mt-3"
                rotulo="Preço pago"
                prefixo="R$"
                valor={i.precoPago}
                aoMudar={(v) => mudar(i.id, { precoPago: v })}
                placeholder="6,00"
              />

              <fieldset className="mt-3">
                <legend className="mb-1.5 text-[0.95rem] font-medium">
                  Tamanho da embalagem
                </legend>
                <div className="grid grid-cols-[1fr_8rem] gap-2">
                  <Campo
                    rotulo="Tamanho da embalagem"
                    rotuloOculto
                    valor={i.tamanhoEmbalagem}
                    aoMudar={(v) => mudar(i.id, { tamanhoEmbalagem: v })}
                    placeholder="1"
                  />
                  <Seletor
                    rotulo="Unidade da embalagem"
                    rotuloOculto
                    valor={i.unidadeEmbalagem}
                    aoMudar={(v) => mudarUnidadeEmbalagem(i, v as Unidade)}
                    opcoes={opcoes(unidadesEmbalagem)}
                  />
                </div>
              </fieldset>

              <fieldset className="mt-3">
                <legend className="mb-1.5 text-[0.95rem] font-medium">
                  Quanto a receita usa
                </legend>
                <div className="grid grid-cols-[1fr_8rem] gap-2">
                  <Campo
                    rotulo="Quanto a receita usa"
                    rotuloOculto
                    valor={i.quantidadeUsada}
                    aoMudar={(v) => mudar(i.id, { quantidadeUsada: v })}
                    placeholder="300"
                  />
                  <Seletor
                    rotulo="Unidade usada na receita"
                    rotuloOculto
                    valor={i.unidadeUso}
                    aoMudar={(v) => mudar(i.id, { unidadeUso: v as Unidade })}
                    opcoes={opcoes(unidadesCompativeis(i.unidadeEmbalagem))}
                  />
                </div>
              </fieldset>

              <p className="mt-3 border-t border-borda pt-3 text-[0.95rem]" aria-live="polite">
                {erro ? (
                  <span className="font-medium text-alerta">{erro}</span>
                ) : r.status === "ok" ? (
                  <>
                    Custo na receita:{" "}
                    <strong className="numero font-semibold">{formatarMoeda(r.custo)}</strong>
                  </>
                ) : (
                  <span className="text-texto-discreto">
                    O custo aparece quando os valores forem preenchidos.
                  </span>
                )}
              </p>
            </li>
          );
        })}
      </ol>

      <button
        type="button"
        onClick={() => mudarProduto({ insumos: [...insumos, novoInsumo()] })}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-cartao border-2 border-dashed border-borda-campo font-semibold text-primaria hover:bg-primaria-clara"
      >
        <Plus size={20} aria-hidden /> Adicionar ingrediente
      </button>

      {erros.geral && <p className="font-medium text-alerta">{erros.geral}</p>}

      <p className="flex items-baseline justify-between rounded-xl bg-superficie p-4 text-lg">
        <span>Total dos ingredientes</span>
        <strong className="numero font-semibold">{formatarMoeda(total)}</strong>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Passo 2: Rendimento e embalagem                                     */
/* ------------------------------------------------------------------ */

export function PassoRendimento({ produto, mudarProduto, erros }: PropsPasso) {
  const unidade = produto.unidadeVenda.trim() || "unidade";
  return (
    <div className="space-y-5">
      <Campo
        rotulo="O que você vende?"
        valor={produto.unidadeVenda}
        aoMudar={(v) => mudarProduto({ unidadeVenda: v })}
        numerico={false}
        placeholder="bolo"
        dica="Escreva como você cobra: bolo, fatia, kg, cento, pote…"
        erro={erros.unidadeVenda}
      />
      <Campo
        rotulo={`Quantos(as) ${unidade} essa receita rende?`}
        valor={produto.rendimento}
        aoMudar={(v) => mudarProduto({ rendimento: v })}
        placeholder="1"
        erro={erros.rendimento}
      />
      <Campo
        rotulo={`Embalagem de cada ${unidade} (opcional)`}
        prefixo="R$"
        valor={produto.embalagem}
        aoMudar={(v) => mudarProduto({ embalagem: v })}
        placeholder="3,00"
        dica="Caixa, forminha, fita, etiqueta. Some tudo o que vai em uma unidade vendida."
        erro={erros.embalagem}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Passo 3: Custos do mês                                              */
/* ------------------------------------------------------------------ */

export function PassoCustosMes({ produto, negocio, mudarNegocio, erros }: PropsPasso) {
  const { custosMes } = negocio;
  const unidade = produto.unidadeVenda.trim() || "unidades";
  const total = custosMes.reduce((s, c) => s + (lerCampo(c.valor) ?? 0), 0);
  const vendas = lerCampo(negocio.vendasMes);

  function mudar(id: string, parcial: { nome?: string; valor?: string }) {
    mudarNegocio({
      custosMes: custosMes.map((c) => (c.id === id ? { ...c, ...parcial } : c)),
    });
  }

  return (
    <div className="space-y-5">
      <Explicacao>
        São gastos do negócio que não dependem de uma receita só, como gás, luz
        e o DAS. Eles são divididos entre tudo o que você vende no mês. Se usa a
        mesma conta da casa, estime só a parte do negócio. Deixe em branco o que
        não se aplica.
      </Explicacao>

      <ul className="space-y-3">
        {custosMes.map((c) => (
          <li key={c.id} className="rounded-cartao border border-borda bg-superficie p-4">
            <div className="flex items-end gap-2">
              <Campo
                className="flex-1"
                rotulo="Nome do custo"
                valor={c.nome}
                aoMudar={(v) => mudar(c.id, { nome: v })}
                numerico={false}
              />
              <button
                type="button"
                onClick={() => mudarNegocio({ custosMes: custosMes.filter((x) => x.id !== c.id) })}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-texto-secundario hover:bg-alerta-claro hover:text-alerta"
                aria-label={`Remover ${c.nome || "custo"}`}
              >
                <Trash2 size={20} aria-hidden />
              </button>
            </div>
            <Campo
              className="mt-3"
              rotulo="Valor por mês"
              prefixo="R$"
              valor={c.valor}
              aoMudar={(v) => mudar(c.id, { valor: v })}
              placeholder="0,00"
              erro={erros[c.id]}
            />
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => mudarNegocio({ custosMes: [...custosMes, novoCustoMensal()] })}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-cartao border-2 border-dashed border-borda-campo font-semibold text-primaria hover:bg-primaria-clara"
      >
        <Plus size={20} aria-hidden /> Adicionar custo
      </button>

      <p className="flex items-baseline justify-between rounded-xl bg-superficie p-4 text-lg">
        <span>Total por mês</span>
        <strong className="numero font-semibold">{formatarMoeda(total)}</strong>
      </p>

      <Campo
        rotulo={`Quantos(as) ${unidade} você vende por mês, em média?`}
        valor={negocio.vendasMes}
        aoMudar={(v) => mudarNegocio({ vendasMes: v })}
        placeholder="50"
        dica="Uma estimativa já ajuda. Se vende vários produtos, some todos."
        erro={erros.vendasMes}
      />

      {total > 0 && vendas ? (
        <p className="text-[0.95rem] text-texto-secundario" aria-live="polite">
          Cada {produto.unidadeVenda.trim() || "unidade"} recebe{" "}
          <strong className="numero font-semibold text-texto">
            {formatarMoeda(total / vendas)}
          </strong>{" "}
          desses custos.
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Passo 4: Seu trabalho                                               */
/* ------------------------------------------------------------------ */

export function PassoTrabalho({ produto, negocio, mudarProduto, mudarNegocio, erros }: PropsPasso) {
  const salario = lerCampo(negocio.salarioDesejado);
  const horas = lerCampo(negocio.horasSemana);
  const valorHora = salario && horas ? salario / (horas * SEMANAS_POR_MES) : null;

  return (
    <div className="space-y-5">
      <Explicacao>
        O seu tempo também é um custo. Se ele não entra no preço, você trabalha
        sem receber, mesmo quando parece que está lucrando.
      </Explicacao>

      <Campo
        rotulo="Quanto você quer ganhar por mês com o seu trabalho?"
        prefixo="R$"
        valor={negocio.salarioDesejado}
        aoMudar={(v) => mudarNegocio({ salarioDesejado: v })}
        placeholder="2.000,00"
        dica="É o seu salário (pró-labore), separado do lucro do negócio."
        erro={erros.salarioDesejado}
      />
      <Campo
        rotulo="Quantas horas você trabalha por semana no negócio?"
        sufixo="horas"
        valor={negocio.horasSemana}
        aoMudar={(v) => mudarNegocio({ horasSemana: v })}
        placeholder="40"
        dica="Inclua produção, atendimento, compras e entregas."
        erro={erros.horasSemana}
      />

      {valorHora !== null && (
        <p className="rounded-xl bg-superficie p-4 text-[0.95rem]" aria-live="polite">
          O valor da sua hora é{" "}
          <strong className="numero font-semibold">{formatarMoeda(valorHora)}</strong>.
        </p>
      )}

      <fieldset>
        <legend className="mb-1.5 text-[0.95rem] font-medium">
          Quanto tempo você gasta nessa receita?
        </legend>
        <div className="grid grid-cols-2 gap-2">
          <Campo
            rotulo="Horas"
            rotuloOculto
            sufixo="h"
            valor={produto.horasReceita}
            aoMudar={(v) => mudarProduto({ horasReceita: v })}
            placeholder="1"
          />
          <Campo
            rotulo="Minutos"
            rotuloOculto
            sufixo="min"
            valor={produto.minutosReceita}
            aoMudar={(v) => mudarProduto({ minutosReceita: v })}
            placeholder="30"
          />
        </div>
        {erros.tempo ? (
          <p className="mt-1.5 text-sm font-medium text-alerta">{erros.tempo}</p>
        ) : (
          <p className="mt-1.5 text-sm text-texto-secundario">
            Do preparo à embalagem, para a receita inteira.
          </p>
        )}
      </fieldset>

      {!salario && (
        <p className="text-[0.95rem] text-texto-secundario">
          Se deixar o salário em branco, o seu trabalho não entra no custo, e o
          lucro mostrado no final incluirá o seu pagamento.
        </p>
      )}
    </div>
  );
}
