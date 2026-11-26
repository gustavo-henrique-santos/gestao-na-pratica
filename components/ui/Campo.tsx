"use client";

import { useId, type ReactNode } from "react";

type Props = {
  rotulo: ReactNode;
  valor: string;
  aoMudar: (v: string) => void;
  /** Texto fixo antes do valor, ex.: "R$". */
  prefixo?: string;
  /** Texto fixo depois do valor, ex.: "%", "h". */
  sufixo?: string;
  dica?: string;
  erro?: string | null;
  /** true (padrão): abre o teclado numérico no celular. */
  numerico?: boolean;
  placeholder?: string;
  className?: string;
  /** Esconde o rótulo visualmente (continua acessível para leitores de tela). */
  rotuloOculto?: boolean;
};

/**
 * Campo de preenchimento padrão: rótulo sempre visível acima, 48px de altura,
 * fonte de 16px+ (evita o zoom automático no iPhone).
 */
export function Campo({
  rotulo,
  valor,
  aoMudar,
  prefixo,
  sufixo,
  dica,
  erro,
  numerico = true,
  placeholder,
  className = "",
  rotuloOculto = false,
}: Props) {
  const id = useId();
  const idDica = `${id}-dica`;
  const idErro = `${id}-erro`;
  const descritoPor = [dica && idDica, erro && idErro].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={rotuloOculto ? "sr-only" : "mb-1.5 block text-[0.95rem] font-medium text-texto"}
      >
        {rotulo}
      </label>
      <div
        className={`flex h-12 items-center rounded-xl border bg-superficie px-3 focus-within:outline-3 focus-within:outline-offset-1 focus-within:outline-ambar ${
          erro ? "border-alerta" : "border-borda-campo"
        }`}
      >
        {prefixo && (
          <span aria-hidden className="mr-1.5 text-texto-secundario">
            {prefixo}
          </span>
        )}
        <input
          id={id}
          type="text"
          inputMode={numerico ? "decimal" : "text"}
          autoComplete="off"
          value={valor}
          placeholder={placeholder}
          onChange={(e) => aoMudar(e.target.value)}
          aria-invalid={erro ? true : undefined}
          aria-describedby={descritoPor}
          className="numero h-full w-full min-w-0 bg-transparent text-[1.0625rem] text-texto outline-none placeholder:text-texto-discreto"
        />
        {sufixo && (
          <span aria-hidden className="ml-1.5 shrink-0 text-texto-secundario">
            {sufixo}
          </span>
        )}
      </div>
      {dica && !erro && (
        <p id={idDica} className="mt-1.5 text-sm text-texto-secundario">
          {dica}
        </p>
      )}
      {erro && (
        <p id={idErro} className="mt-1.5 text-sm font-medium text-alerta">
          {erro}
        </p>
      )}
    </div>
  );
}

type OpcaoSeletor = { valor: string; rotulo: string };

export function Seletor({
  rotulo,
  valor,
  aoMudar,
  opcoes,
  rotuloOculto = false,
  className = "",
}: {
  rotulo: string;
  valor: string;
  aoMudar: (v: string) => void;
  opcoes: OpcaoSeletor[];
  rotuloOculto?: boolean;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={rotuloOculto ? "sr-only" : "mb-1.5 block text-[0.95rem] font-medium text-texto"}
      >
        {rotulo}
      </label>
      <select
        id={id}
        value={valor}
        onChange={(e) => aoMudar(e.target.value)}
        className="h-12 w-full rounded-xl border border-borda-campo bg-superficie px-3 text-[1.0625rem] text-texto"
      >
        {opcoes.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.rotulo}
          </option>
        ))}
      </select>
    </div>
  );
}
