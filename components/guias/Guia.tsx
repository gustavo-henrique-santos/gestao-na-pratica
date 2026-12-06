import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Calculator, Lightbulb, NotebookPen } from "lucide-react";

/* Componentes usados dentro dos guias .mdx (registrados em mdx-components.tsx). */

/** Link "voltar ao tema" no topo do guia. */
export function Voltar({ href, rotulo }: { href: string; rotulo: string }) {
  return (
    <Link
      href={href}
      className="nao-imprimir inline-flex min-h-11 items-center gap-1.5 text-[0.95rem] !text-texto-secundario !no-underline hover:!text-primaria"
    >
      <ArrowLeft size={18} aria-hidden /> {rotulo}
    </Link>
  );
}

/** Frase de abertura em destaque, logo abaixo do título. */
export function Resumo({ children }: { children: ReactNode }) {
  return <div className="text-lg text-texto-secundario">{children}</div>;
}

/** Caixa para uma ideia importante. */
export function Destaque({ children, titulo = "Importante" }: { children: ReactNode; titulo?: string }) {
  return (
    <aside className="rounded-xl border border-borda bg-ambar-claro/60 p-4">
      <p className="flex items-center gap-2 font-semibold text-ambar-texto">
        <Lightbulb size={20} aria-hidden /> {titulo}
      </p>
      <div className="mt-2 space-y-2">{children}</div>
    </aside>
  );
}

/** Caixa de exemplo com números (sempre fictícios). */
export function Exemplo({ children, titulo = "Exemplo" }: { children: ReactNode; titulo?: string }) {
  return (
    <aside className="rounded-xl border border-borda bg-superficie p-4">
      <p className="flex items-center gap-2 font-semibold text-primaria">
        <NotebookPen size={20} aria-hidden /> {titulo}
      </p>
      <div className="mt-2 space-y-2">{children}</div>
      <p className="mt-3 text-sm text-texto-discreto">Valores fictícios, só para ilustrar.</p>
    </aside>
  );
}

/** Chamada para uma ferramenta da plataforma. */
export function Chamada({
  href,
  titulo,
  texto,
  botao,
}: {
  href: string;
  titulo: string;
  texto: string;
  botao: string;
}) {
  return (
    <div className="nao-imprimir rounded-cartao bg-primaria p-6 text-white">
      <p className="flex items-center gap-2 font-serif text-xl font-semibold">
        <Calculator size={22} aria-hidden /> {titulo}
      </p>
      <p className="mt-2 text-white/90">{texto}</p>
      <Link
        href={href}
        className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold !text-primaria !no-underline hover:bg-primaria-clara"
      >
        {botao} <ArrowRight size={20} aria-hidden />
      </Link>
    </div>
  );
}
