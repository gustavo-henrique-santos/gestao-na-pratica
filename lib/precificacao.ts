/**
 * Fórmulas da calculadora de custo e preço.
 *
 * Modelo aprovado (decisões D1-A, D2-A, D3-A):
 *   Custo por unidade = insumos + embalagem + custos do mês rateados + mão de obra
 *   Preço sugerido    = custo ÷ (1 − taxa sobre a venda − margem desejada)   (markup divisor)
 *
 * Os dados chegam como texto (o que a pessoa digitou) e são convertidos aqui,
 * para a interface não precisar se preocupar com vírgulas e campos vazios.
 */
import { lerNumero } from "@/lib/moeda";

/* ------------------------------------------------------------------ */
/* Unidades de medida                                                  */
/* ------------------------------------------------------------------ */

export type Unidade = "g" | "kg" | "ml" | "L" | "un";

type Familia = "massa" | "volume" | "contagem";

const UNIDADES: Record<Unidade, { familia: Familia; fator: number; rotulo: string }> = {
  g: { familia: "massa", fator: 1, rotulo: "g" },
  kg: { familia: "massa", fator: 1000, rotulo: "kg" },
  ml: { familia: "volume", fator: 1, rotulo: "ml" },
  L: { familia: "volume", fator: 1000, rotulo: "L" },
  un: { familia: "contagem", fator: 1, rotulo: "unidade(s)" },
};

export const unidadesEmbalagem: Unidade[] = ["kg", "g", "L", "ml", "un"];

/** Unidades que podem ser usadas na receita, dada a unidade da embalagem. */
export function unidadesCompativeis(u: Unidade): Unidade[] {
  const familia = UNIDADES[u].familia;
  return (Object.keys(UNIDADES) as Unidade[]).filter(
    (x) => UNIDADES[x].familia === familia,
  );
}

export function rotuloUnidade(u: Unidade) {
  return UNIDADES[u].rotulo;
}

/* ------------------------------------------------------------------ */
/* Dados                                                               */
/* ------------------------------------------------------------------ */

export type Insumo = {
  id: string;
  nome: string;
  precoPago: string;
  tamanhoEmbalagem: string;
  unidadeEmbalagem: Unidade;
  quantidadeUsada: string;
  unidadeUso: Unidade;
};

export type CustoMensal = { id: string; nome: string; valor: string };

/** O que muda a cada produto calculado. */
export type Produto = {
  nome: string;
  unidadeVenda: string; // "bolo", "fatia", "kg"...
  insumos: Insumo[];
  rendimento: string;
  embalagem: string;
  horasReceita: string;
  minutosReceita: string;
  precoAtual: string;
};

/** O que vale para o negócio todo e é mantido entre produtos. */
export type Negocio = {
  custosMes: CustoMensal[];
  vendasMes: string;
  salarioDesejado: string;
  horasSemana: string;
  taxaVenda: string; // em %
};

/** Semanas em um mês, em média (52 semanas ÷ 12 meses). */
export const SEMANAS_POR_MES = 52 / 12;

/* ------------------------------------------------------------------ */
/* Cálculos                                                            */
/* ------------------------------------------------------------------ */

/** Lê um número >= 0; campo vazio conta como 0; texto inválido vira null. */
export function lerCampo(texto: string): number | null {
  return valor(texto);
}

function valor(texto: string): number | null {
  if (texto.trim() === "") return 0;
  const n = lerNumero(texto);
  return n === null || n < 0 ? null : n;
}

export type ResultadoInsumo =
  | { status: "ok"; custo: number }
  | { status: "vazio" }
  | { status: "incompleto" }
  | { status: "invalido" };

export function custoDoInsumo(i: Insumo): ResultadoInsumo {
  const campos = [i.precoPago, i.tamanhoEmbalagem, i.quantidadeUsada];
  if (i.nome.trim() === "" && campos.every((c) => c.trim() === "")) {
    return { status: "vazio" };
  }
  if (campos.some((c) => c.trim() === "")) return { status: "incompleto" };

  const preco = valor(i.precoPago);
  const tamanho = valor(i.tamanhoEmbalagem);
  const usado = valor(i.quantidadeUsada);
  if (preco === null || tamanho === null || usado === null || tamanho === 0) {
    return { status: "invalido" };
  }

  const de = UNIDADES[i.unidadeEmbalagem];
  const para = UNIDADES[i.unidadeUso];
  if (de.familia !== para.familia) return { status: "invalido" };

  const custo = (preco / (tamanho * de.fator)) * (usado * para.fator);
  return { status: "ok", custo };
}

export type Composicao = {
  insumosReceita: number;
  insumos: number;
  embalagem: number;
  custosMesTotal: number;
  custosMes: number;
  valorHora: number;
  maoDeObra: number;
  custoUnidade: number;
  taxa: number; // fração (0,03 = 3%)
};

/**
 * Calcula o custo por unidade. Retorna a lista de pendências quando
 * falta algum dado indispensável (nesse caso, `composicao` é null).
 */
export function calcularCusto(p: Produto, n: Negocio): {
  composicao: Composicao | null;
  pendencias: string[];
} {
  const pendencias: string[] = [];

  let insumosReceita = 0;
  let algumInsumo = false;
  for (const i of p.insumos) {
    const r = custoDoInsumo(i);
    if (r.status === "ok") {
      insumosReceita += r.custo;
      algumInsumo = true;
    } else if (r.status !== "vazio") {
      pendencias.push(`Confira o ingrediente "${i.nome || "sem nome"}".`);
    }
  }
  if (!algumInsumo) pendencias.push("Informe pelo menos um ingrediente.");

  const rendimento = valor(p.rendimento);
  if (!rendimento) pendencias.push("Informe quanto a receita rende.");

  const embalagem = valor(p.embalagem);
  if (embalagem === null) pendencias.push("Confira o valor da embalagem.");

  let custosMesTotal = 0;
  for (const c of n.custosMes) {
    const v = valor(c.valor);
    if (v === null) pendencias.push(`Confira o valor de "${c.nome || "custo"}".`);
    else custosMesTotal += v;
  }
  const vendasMes = valor(n.vendasMes);
  if (custosMesTotal > 0 && !vendasMes) {
    pendencias.push("Informe quantas unidades você vende por mês.");
  }

  const salario = valor(n.salarioDesejado);
  const horasSemana = valor(n.horasSemana);
  const horas = valor(p.horasReceita);
  const minutos = valor(p.minutosReceita);
  if (salario === null) pendencias.push("Confira quanto você quer ganhar por mês.");
  if (salario && !horasSemana) {
    pendencias.push("Informe quantas horas você trabalha por semana.");
  }
  if (horas === null || minutos === null) {
    pendencias.push("Confira o tempo gasto na receita.");
  }

  const taxaPct = valor(n.taxaVenda);
  if (taxaPct === null || taxaPct >= 100) {
    pendencias.push("Confira a taxa sobre a venda.");
  }

  if (pendencias.length > 0) return { composicao: null, pendencias };

  // A partir daqui todos os valores são números válidos.
  const r = rendimento!;
  const insumos = insumosReceita / r;
  const custosMes = custosMesTotal > 0 ? custosMesTotal / vendasMes! : 0;
  const valorHora = salario ? salario / (horasSemana! * SEMANAS_POR_MES) : 0;
  const horasNaReceita = horas! + minutos! / 60;
  const maoDeObra = (valorHora * horasNaReceita) / r;
  const custoUnidade = insumos + embalagem! + custosMes + maoDeObra;

  return {
    composicao: {
      insumosReceita,
      insumos,
      embalagem: embalagem!,
      custosMesTotal,
      custosMes,
      valorHora,
      maoDeObra,
      custoUnidade,
      taxa: taxaPct! / 100,
    },
    pendencias: [],
  };
}

/** Arredonda para cima no centavo (preço sugerido nunca fica abaixo do cálculo). */
export function arredondarParaCima(v: number) {
  return Math.ceil(v * 100 - 1e-9) / 100;
}

/**
 * Preço sugerido pelo markup divisor.
 * Retorna null quando taxa + margem chega a 100% (não existe preço possível).
 */
export function precoSugerido(c: Composicao, margem: number): number | null {
  const divisor = 1 - c.taxa - margem;
  if (divisor <= 0) return null;
  return arredondarParaCima(c.custoUnidade / divisor);
}

/** Análise de um preço já praticado. */
export function analisarPreco(c: Composicao, preco: number) {
  const receitaLiquida = preco * (1 - c.taxa);
  const lucro = receitaLiquida - c.custoUnidade;
  return {
    lucro,
    margem: preco > 0 ? lucro / preco : 0,
    /** Preço − custos que só existem quando há venda (insumos, embalagem, taxa). */
    margemContribuicao: receitaLiquida - c.insumos - c.embalagem,
  };
}
