"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/*
 * Guarda um valor no próprio aparelho (localStorage), para a pessoa não perder
 * o que digitou se o navegador descarregar a aba (comum no celular ao alternar
 * para o WhatsApp). Nenhum dado é enviado para fora do aparelho.
 *
 * Uma cópia em memória é a fonte principal: se o armazenamento estiver
 * bloqueado (algumas navegações privadas), a calculadora continua funcionando,
 * só não lembra os dados ao recarregar.
 */

const EVENTO = "gnp-rascunho";
const memoria = new Map<string, string>();

function assinar(aviso: () => void) {
  window.addEventListener("storage", aviso);
  window.addEventListener(EVENTO, aviso);
  return () => {
    window.removeEventListener("storage", aviso);
    window.removeEventListener(EVENTO, aviso);
  };
}

function ler(chave: string): string | null {
  const emMemoria = memoria.get(chave);
  if (emMemoria !== undefined) return emMemoria;
  try {
    return window.localStorage.getItem(chave);
  } catch {
    return null;
  }
}

function gravar(chave: string, bruto: string) {
  memoria.set(chave, bruto);
  try {
    window.localStorage.setItem(chave, bruto);
  } catch {}
  window.dispatchEvent(new Event(EVENTO));
}

function interpretar<T>(bruto: string | null, inicial: T): T {
  if (bruto === null) return inicial;
  try {
    return { ...inicial, ...JSON.parse(bruto) };
  } catch {
    return inicial;
  }
}

/** `inicial` deve ser uma constante do módulo (referência estável). */
export function useRascunho<T extends object>(chave: string, inicial: T) {
  const bruto = useSyncExternalStore(
    assinar,
    () => ler(chave),
    () => null, // durante a geração estática não há aparelho
  );

  const valor = useMemo(() => interpretar(bruto, inicial), [bruto, inicial]);

  const salvar = useCallback(
    (novo: T | ((atual: T) => T)) => {
      const atual = interpretar(ler(chave), inicial);
      const proximo =
        typeof novo === "function" ? (novo as (a: T) => T)(atual) : novo;
      gravar(chave, JSON.stringify(proximo));
    },
    [chave, inicial],
  );

  return [valor, salvar] as const;
}
