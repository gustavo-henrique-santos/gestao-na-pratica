import type { MDXComponents } from "mdx/types";

// Componentes disponíveis em todos os guias .mdx (obrigatório no App Router).
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
