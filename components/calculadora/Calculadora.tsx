"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Botao } from "@/components/ui/Botao";
import { IndicadorPassos } from "@/components/ui/IndicadorPassos";
import { useRascunho } from "@/lib/useRascunho";
import type { Negocio, Produto } from "@/lib/precificacao";
import {
  CHAVE_RASCUNHO,
  ESTADO_INICIAL,
  NOMES_PASSOS,
  PRODUTO_VAZIO,
  novoInsumo,
} from "./estado";
import {
  PassoCustosMes,
  PassoIngredientes,
  PassoRendimento,
  PassoTrabalho,
  type PropsPasso,
} from "./Passos";
import { Resultado } from "./Resultado";
import { validarPasso } from "./validacao";

const TITULOS = [
  "Quais ingredientes e materiais a receita usa?",
  "Quanto a receita rende?",
  "Quais são os custos do mês?",
  "Quanto vale o seu trabalho?",
  "Resultado",
];

const PASSOS = [PassoIngredientes, PassoRendimento, PassoCustosMes, PassoTrabalho];
const ULTIMO = NOMES_PASSOS.length - 1;

export function Calculadora() {
  const [estado, salvar] = useRascunho(CHAVE_RASCUNHO, ESTADO_INICIAL);
  const { passo, produto, negocio } = estado;
  // Os erros só aparecem depois que a pessoa tenta avançar.
  const [tentou, setTentou] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const topo = useRef<HTMLDivElement>(null);
  const trocouPasso = useRef(false);

  // Ao trocar de passo: volta ao topo e leva o foco ao título (leitores de tela).
  useEffect(() => {
    if (!trocouPasso.current) return;
    trocouPasso.current = false;
    titulo.current?.focus({ preventScroll: true });
    topo.current?.scrollIntoView({ block: "start" });
  }, [passo]);

  function irPara(novo: number) {
    trocouPasso.current = true;
    setTentou(false);
    salvar((e) => ({ ...e, passo: novo }));
  }

  const mudarProduto = (parcial: Partial<Produto>) =>
    salvar((e) => ({ ...e, produto: { ...e.produto, ...parcial } }));
  const mudarNegocio = (parcial: Partial<Negocio>) =>
    salvar((e) => ({ ...e, negocio: { ...e.negocio, ...parcial } }));

  const erros = passo < ULTIMO ? validarPasso(passo, produto, negocio) : {};

  function continuar() {
    if (Object.keys(erros).length > 0) {
      setTentou(true);
      return;
    }
    irPara(passo + 1);
  }

  const props: PropsPasso = {
    produto,
    negocio,
    mudarProduto,
    mudarNegocio,
    erros: tentou ? erros : {},
  };
  const Passo = PASSOS[passo];

  return (
    <div>
      <div ref={topo} className="nao-imprimir scroll-mt-24">
        <IndicadorPassos atual={passo} nomes={NOMES_PASSOS} />
      </div>

      <h2
        ref={titulo}
        tabIndex={-1}
        className="mt-6 text-2xl outline-none sm:text-3xl"
      >
        {TITULOS[passo]}
      </h2>

      <div className="mt-6">
        {passo === ULTIMO ? (
          <Resultado
            {...props}
            editar={() => irPara(0)}
            outroProduto={() => {
              trocouPasso.current = true;
              salvar((e) => ({
                ...e,
                passo: 0,
                produto: { ...PRODUTO_VAZIO, insumos: [novoInsumo()] },
              }));
            }}
            apagarTudo={() => {
              trocouPasso.current = true;
              salvar(ESTADO_INICIAL);
            }}
          />
        ) : (
          <Passo {...props} />
        )}
      </div>

      {passo < ULTIMO && (
        <div className="nao-imprimir mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          {passo > 0 ? (
            <Botao variante="secundario" onClick={() => irPara(passo - 1)}>
              <ArrowLeft size={20} aria-hidden /> Voltar
            </Botao>
          ) : (
            <span />
          )}
          <Botao onClick={continuar}>
            {passo === ULTIMO - 1 ? "Ver resultado" : "Continuar"}
            <ArrowRight size={20} aria-hidden />
          </Botao>
        </div>
      )}
      {tentou && Object.keys(erros).length > 0 && (
        <p role="alert" className="mt-3 text-center font-medium text-alerta">
          Corrija os campos destacados para continuar.
        </p>
      )}
    </div>
  );
}
