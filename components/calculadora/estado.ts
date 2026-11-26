import type { CustoMensal, Insumo, Negocio, Produto } from "@/lib/precificacao";

export const CHAVE_RASCUNHO = "gnp-calculadora-v1";

export function novoId() {
  return Math.random().toString(36).slice(2, 10);
}

export function novoInsumo(): Insumo {
  return {
    id: novoId(),
    nome: "",
    precoPago: "",
    tamanhoEmbalagem: "",
    unidadeEmbalagem: "kg",
    quantidadeUsada: "",
    unidadeUso: "g",
  };
}

export function novoCustoMensal(nome = ""): CustoMensal {
  return { id: novoId(), nome, valor: "" };
}

export const PRODUTO_VAZIO: Produto = {
  nome: "",
  unidadeVenda: "",
  insumos: [{ ...novoInsumo(), id: "inicial" }],
  rendimento: "",
  embalagem: "",
  horasReceita: "",
  minutosReceita: "",
  precoAtual: "",
};

export const NEGOCIO_VAZIO: Negocio = {
  custosMes: [
    { id: "gas", nome: "Gás", valor: "" },
    { id: "luz", nome: "Energia elétrica (parte do negócio)", valor: "" },
    { id: "das", nome: "DAS (se for MEI)", valor: "" },
    { id: "outros", nome: "Outros (internet, transporte…)", valor: "" },
  ],
  vendasMes: "",
  salarioDesejado: "",
  horasSemana: "",
  taxaVenda: "",
};

export type Estado = { passo: number; produto: Produto; negocio: Negocio };

export const ESTADO_INICIAL: Estado = {
  passo: 0,
  produto: PRODUTO_VAZIO,
  negocio: NEGOCIO_VAZIO,
};

export const NOMES_PASSOS = [
  "Ingredientes",
  "Rendimento",
  "Custos do mês",
  "Seu trabalho",
  "Resultado",
];
