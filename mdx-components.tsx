import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { Chamada, Destaque, Exemplo, Resumo, Voltar } from "@/components/guias/Guia";
import { Checklist } from "@/components/guias/Checklist";

// Componentes disponíveis em todos os guias .mdx (obrigatório no App Router).
const components: MDXComponents = {
  // Todo .mdx é um guia: largura de leitura e estilos de texto.
  wrapper: ({ children }) => (
    <article className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="prosa">{children}</div>
    </article>
  ),
  // Links internos passam pelo Next (respeita o caminho do GitHub Pages).
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  Voltar,
  Resumo,
  Destaque,
  Exemplo,
  Chamada,
  Checklist,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
