import Link from "next/link";
import type { ComponentProps } from "react";

type Variante = "principal" | "secundario";

const estilos: Record<Variante, string> = {
  principal:
    "bg-primaria text-white hover:bg-primaria-escura",
  secundario:
    "border-2 border-primaria text-primaria hover:bg-primaria-clara",
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-colors";

/** Botão de ação. Use no máximo um "principal" por tela. */
export function Botao({
  variante = "principal",
  className = "",
  ...props
}: ComponentProps<"button"> & { variante?: Variante }) {
  return (
    <button className={`${base} ${estilos[variante]} ${className}`} {...props} />
  );
}

/** Mesmo visual do Botao, para navegação entre páginas. */
export function BotaoLink({
  variante = "principal",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variante?: Variante }) {
  return (
    <Link className={`${base} ${estilos[variante]} ${className}`} {...props} />
  );
}
