import { describe, expect, it } from "vitest";
import { formatarMoeda, lerNumero } from "@/lib/moeda";

describe("formatarMoeda", () => {
  it("usa o formato brasileiro", () => {
    expect(formatarMoeda(1234.5)).toBe("R$ 1.234,50");
    expect(formatarMoeda(0)).toBe("R$ 0,00");
  });
});

describe("lerNumero", () => {
  it.each([
    ["12,50", 12.5],
    ["1.234,56", 1234.56],
    ["1.500", 1500],
    ["12.5", 12.5],
    ["12.50", 12.5],
    ["R$ 8,00", 8],
    [" 300 ", 300],
    ["0,5", 0.5],
  ])("lê %s como %d", (texto, esperado) => {
    expect(lerNumero(texto)).toBe(esperado);
  });

  it.each(["", "abc", "12,5,0", "1,2,3"])("rejeita %s", (texto) => {
    expect(lerNumero(texto)).toBeNull();
  });
});
