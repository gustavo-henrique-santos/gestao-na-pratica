"use client";

import { useId } from "react";
import { useRascunho } from "@/lib/useRascunho";

type Estado = { marcados: Record<string, boolean> };
const INICIAL: Estado = { marcados: {} };

/**
 * Lista de verificação. As marcações ficam salvas só no aparelho.
 * Na impressão, aparecem como caixas para marcar à mão.
 */
export function Checklist({ chave, itens }: { chave: string; itens: string[] }) {
  const [estado, salvar] = useRascunho(`gnp-checklist-${chave}`, INICIAL);
  const base = useId();
  const feitos = itens.filter((_, i) => estado.marcados[i]).length;

  return (
    <div className="not-prose rounded-cartao border border-borda bg-superficie p-4 sm:p-5">
      <p className="nao-imprimir text-sm text-texto-secundario" aria-live="polite">
        {feitos} de {itens.length} concluídos
      </p>
      <ul className="mt-2 !list-none !pl-0">
        {itens.map((item, i) => {
          const id = `${base}-${i}`;
          return (
            <li key={item} className="!mt-0 border-b border-borda last:border-0">
              <label htmlFor={id} className="flex min-h-12 cursor-pointer items-start gap-3 py-3">
                <input
                  id={id}
                  type="checkbox"
                  checked={!!estado.marcados[i]}
                  onChange={(e) =>
                    salvar((s) => ({ marcados: { ...s.marcados, [i]: e.target.checked } }))
                  }
                  className="mt-1 h-5 w-5 shrink-0 accent-primaria"
                />
                <span className={estado.marcados[i] ? "text-texto-secundario line-through" : ""}>
                  {item}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
