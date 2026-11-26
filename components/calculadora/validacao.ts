import { custoDoInsumo, lerCampo, type Negocio, type Produto } from "@/lib/precificacao";

export type Erros = Record<string, string>;

const NUMERO = "Use só números, por exemplo 12,50.";

/** Erros que impedem avançar a partir de cada passo. Chave = campo ou id. */
export function validarPasso(passo: number, p: Produto, n: Negocio): Erros {
  const e: Erros = {};

  if (passo === 0) {
    let algumOk = false;
    for (const i of p.insumos) {
      const r = custoDoInsumo(i);
      if (r.status === "ok") algumOk = true;
      if (r.status === "incompleto") {
        e[i.id] = "Preencha o preço, o tamanho da embalagem e quanto a receita usa.";
      }
      if (r.status === "invalido") e[i.id] = `Confira os valores. ${NUMERO}`;
    }
    if (!algumOk && Object.keys(e).length === 0) {
      e.geral = "Informe pelo menos um ingrediente completo.";
    }
  }

  if (passo === 1) {
    if (!p.unidadeVenda.trim()) {
      e.unidadeVenda = "Diga o que você vende, por exemplo: bolo, fatia, kg.";
    }
    if (!lerCampo(p.rendimento)) {
      e.rendimento = "Informe quanto a receita rende (um número maior que zero).";
    }
    if (lerCampo(p.embalagem) === null) e.embalagem = NUMERO;
  }

  if (passo === 2) {
    let total = 0;
    for (const c of n.custosMes) {
      const v = lerCampo(c.valor);
      if (v === null) e[c.id] = NUMERO;
      else total += v;
    }
    const vendas = lerCampo(n.vendasMes);
    if (vendas === null) e.vendasMes = NUMERO;
    else if (total > 0 && !vendas) {
      e.vendasMes = "Informe quantas unidades você vende por mês para dividir esses custos.";
    }
  }

  if (passo === 3) {
    const salario = lerCampo(n.salarioDesejado);
    if (salario === null) e.salarioDesejado = NUMERO;
    const horas = lerCampo(n.horasSemana);
    if (horas === null) e.horasSemana = NUMERO;
    else if (salario && !horas) {
      e.horasSemana = "Informe quantas horas você trabalha por semana.";
    }
    if (lerCampo(p.horasReceita) === null || lerCampo(p.minutosReceita) === null) {
      e.tempo = "Confira o tempo. Use só números.";
    } else if (lerCampo(p.minutosReceita)! >= 60) {
      e.tempo = "Os minutos devem ser menos de 60.";
    }
  }

  return e;
}
