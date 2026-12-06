import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Site 100% estático: gera a pasta `out/` com HTML, CSS e JS.
  output: "export",
  // No GitHub Pages o site fica em usuario.github.io/<repositório>/.
  // O workflow de publicação define esse caminho; localmente fica vazio.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  // Gera /pagina/index.html: funciona em qualquer hospedagem estática.
  trailingSlash: true,
  // Guias podem ser escritos como páginas .mdx dentro de app/.
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // cacheComponents/partialPrefetching (padrão do Next 16) foram removidos:
  // dependem de servidor e não funcionam com `output: "export"`.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  options: {
    // Tabelas e listas no padrão do GitHub dentro dos guias.
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
