import { describe, expect, it } from "vitest";
import {
  analisarPreco,
  calcularCusto,
  custoDoInsumo,
  precoSugerido,
  SEMANAS_POR_MES,
  type Insumo,
  type Negocio,
  type Produto,
  type Unidade,
} from "@/lib/precificacao";

function insumo(
  nome: string,
  preco: string,
  tamanho: string,
  ue: Unidade,
  usado: string,
  uu: Unidade = ue,
): Insumo {
  return {
    id: nome,
    nome,
    precoPago: preco,
    tamanhoEmbalagem: tamanho,
    unidadeEmbalagem: ue,
    quantidadeUsada: usado,
    unidadeUso: uu,
  };
}

/* Exemplo apresentado no planejamento (valores fictícios). */
const bolo: Produto = {
  nome: "Bolo de cenoura",
  unidadeVenda: "bolo",
  insumos: [
    insumo("Farinha", "6,00", "1", "kg", "300", "g"),
    insumo("Açúcar", "5,00", "1", "kg", "250", "g"),
    insumo("Ovos", "12,00", "12", "un", "4"),
    insumo("Óleo", "9,00", "900", "ml", "200"),
    insumo("Cenoura", "5,00", "1", "kg", "300", "g"),
    insumo("Chocolate em pó", "8,00", "200", "g", "100"),
  ],
  rendimento: "1",
  embalagem: "3,00",
  horasReceita: "1",
  minutosReceita: "30",
  precoAtual: "45,00",
};

/* 160 h/mês, como no exemplo, expresso em horas por semana. */
const negocio: Negocio = {
  custosMes: [
    { id: "1", nome: "Gás", valor: "60" },
    { id: "2", nome: "Energia", valor: "40" },
    { id: "3", nome: "Outros", valor: "50" },
  ],
  vendasMes: "50",
  salarioDesejado: "2.000",
  horasSemana: String(160 / SEMANAS_POR_MES).replace(".", ","),
  taxaVenda: "",
};

describe("custoDoInsumo", () => {
  it("converte kg para g", () => {
    const r = custoDoInsumo(insumo("Farinha", "6,00", "1", "kg", "300", "g"));
    expect(r.status).toBe("ok");
    if (r.status === "ok") expect(r.custo).toBeCloseTo(1.8, 10);
  });

  it("converte L para ml", () => {
    const r = custoDoInsumo(insumo("Leite", "5,00", "1", "L", "250", "ml"));
    if (r.status === "ok") expect(r.custo).toBeCloseTo(1.25, 10);
    else throw new Error(r.status);
  });

  it("acusa unidades incompatíveis", () => {
    expect(custoDoInsumo(insumo("X", "5", "1", "kg", "200", "ml")).status).toBe("invalido");
  });

  it("diferencia linha vazia de linha incompleta", () => {
    expect(custoDoInsumo(insumo("", "", "", "kg", "", "g")).status).toBe("vazio");
    expect(custoDoInsumo(insumo("X", "5", "", "kg", "", "g")).status).toBe("incompleto");
    // Só o nome preenchido: a pessoa começou e esqueceu os valores.
    expect(custoDoInsumo(insumo("Ovos", "", "", "un", "")).status).toBe("incompleto");
  });

  it("não divide por embalagem de tamanho zero", () => {
    expect(custoDoInsumo(insumo("X", "5", "0", "kg", "1")).status).toBe("invalido");
  });
});

describe("exemplo do bolo de cenoura", () => {
  const { composicao: c, pendencias } = calcularCusto(bolo, negocio);

  it("não tem pendências", () => {
    expect(pendencias).toEqual([]);
    expect(c).not.toBeNull();
  });

  it("calcula cada parte do custo", () => {
    expect(c!.insumos).toBeCloseTo(14.55, 10);
    expect(c!.embalagem).toBeCloseTo(3, 10);
    expect(c!.custosMes).toBeCloseTo(3, 10);
    expect(c!.valorHora).toBeCloseTo(12.5, 10);
    expect(c!.maoDeObra).toBeCloseTo(18.75, 10);
    expect(c!.custoUnidade).toBeCloseTo(39.3, 10);
  });

  it("sugere R$ 49,13 para margem de 20%", () => {
    expect(precoSugerido(c!, 0.2)).toBe(49.13);
  });

  it("analisa o preço atual de R$ 45,00", () => {
    const a = analisarPreco(c!, 45);
    expect(a.lucro).toBeCloseTo(5.7, 10);
    expect(a.margem).toBeCloseTo(0.12667, 4);
    expect(a.margemContribuicao).toBeCloseTo(27.45, 10);
  });

  it("aplica a taxa da maquininha", () => {
    const { composicao } = calcularCusto(bolo, { ...negocio, taxaVenda: "3" });
    const a = analisarPreco(composicao!, 45);
    expect(a.lucro).toBeCloseTo(45 * 0.97 - 39.3, 10);
    // 39,30 ÷ (1 − 0,03 − 0,20) = 51,038… → arredonda para cima
    expect(precoSugerido(composicao!, 0.2)).toBe(51.04);
  });
});

describe("rendimento e rateio", () => {
  it("divide insumos e mão de obra pelo rendimento", () => {
    const { composicao: c } = calcularCusto({ ...bolo, rendimento: "10" }, negocio);
    expect(c!.insumos).toBeCloseTo(1.455, 10);
    expect(c!.maoDeObra).toBeCloseTo(1.875, 10);
    // embalagem e custos do mês já são por unidade vendida
    expect(c!.embalagem).toBeCloseTo(3, 10);
    expect(c!.custosMes).toBeCloseTo(3, 10);
  });

  it("funciona sem custos do mês e sem mão de obra", () => {
    const { composicao: c } = calcularCusto(bolo, {
      custosMes: [],
      vendasMes: "",
      salarioDesejado: "",
      horasSemana: "",
      taxaVenda: "",
    });
    expect(c!.custoUnidade).toBeCloseTo(17.55, 10);
  });
});

describe("pendências", () => {
  it("exige ingrediente e rendimento", () => {
    const { composicao, pendencias } = calcularCusto(
      { ...bolo, insumos: [], rendimento: "" },
      negocio,
    );
    expect(composicao).toBeNull();
    expect(pendencias).toContain("Informe pelo menos um ingrediente.");
    expect(pendencias).toContain("Informe quanto a receita rende.");
  });

  it("exige vendas do mês quando há custos do mês", () => {
    const { pendencias } = calcularCusto(bolo, { ...negocio, vendasMes: "" });
    expect(pendencias).toContain("Informe quantas unidades você vende por mês.");
  });

  it("exige horas por semana quando há salário", () => {
    const { pendencias } = calcularCusto(bolo, { ...negocio, horasSemana: "0" });
    expect(pendencias).toContain("Informe quantas horas você trabalha por semana.");
  });
});

describe("precoSugerido", () => {
  it("retorna null quando taxa + margem chega a 100%", () => {
    const { composicao } = calcularCusto(bolo, { ...negocio, taxaVenda: "50" });
    expect(precoSugerido(composicao!, 0.5)).toBeNull();
  });
});
