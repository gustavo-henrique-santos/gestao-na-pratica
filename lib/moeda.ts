const formatador = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** 1234.5 → "R$ 1.234,50" */
export function formatarMoeda(valor: number): string {
  return formatador.format(valor).replace(/ /g, " ");
}

const formatadorPct = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  maximumFractionDigits: 1,
});

/** 0.1267 → "12,7%" */
export function formatarPercentual(fracao: number): string {
  return formatadorPct.format(fracao).replace(/ /g, "");
}

/**
 * Converte o que a pessoa digitou em número, aceitando o jeito brasileiro.
 *   "12,50" → 12.5   "1.234,56" → 1234.56   "1.500" → 1500
 *   "12.5"  → 12.5 (teclados que mostram ponto como decimal)
 * Retorna null quando o texto não é um número válido.
 */
export function lerNumero(texto: string): number | null {
  let t = texto.trim().replace(/^R\$\s*/i, "").replace(/\s/g, "");
  if (t === "") return null;

  if (t.includes(",")) {
    // Com vírgula: pontos são separadores de milhar.
    t = t.replace(/\./g, "").replace(",", ".");
  } else if (!/^\d+\.\d{1,2}$/.test(t)) {
    // Sem vírgula: ponto só é decimal se tiver 1 ou 2 casas ("12.5").
    t = t.replace(/\./g, "");
  }

  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  return Number(t);
}
