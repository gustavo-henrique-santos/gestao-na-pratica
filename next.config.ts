import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Site 100% estático: gera a pasta `out/` com HTML, CSS e JS.
  output: "export",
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

const withMDX = createMDX({});

export default withMDX(nextConfig);
