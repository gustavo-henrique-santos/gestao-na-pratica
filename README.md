# Gestão na Prática

**Aprenda. Aplique. Organize.**

Plataforma gratuita que transforma conceitos de gestão em soluções práticas para o dia a dia do microempreendedor. Projeto de extensão universitária do curso de Bacharelado em Administração.

## Tecnologias

- Next.js 16 (App Router) com **exportação estática**: `npm run build` gera a pasta `out/`, sem servidor nem banco de dados
- React 19, TypeScript, Tailwind CSS 4
- Lucide Icons
- MDX para os guias (texto em Markdown)
- Vitest para testar as fórmulas

## Como rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # testes das fórmulas
npm run lint
npm run build   # gera out/
```

## Publicação (GitHub Pages)

O workflow `.github/workflows/publicar.yml` roda os testes, gera o site e publica a cada push na branch `main`. Se algum teste falhar, o site não é publicado.

Configuração única no GitHub: **Settings → Pages → Source: GitHub Actions**.

O endereço fica `https://<usuário>.github.io/<repositório>/`. O caminho base é definido automaticamente pelo workflow (`NEXT_PUBLIC_BASE_PATH`); localmente ele fica vazio.

## Estrutura

```
app/                  páginas (cada pasta é uma rota)
components/layout/    cabeçalho e rodapé
components/ui/        componentes reutilizáveis (botões, campos, cartões)
lib/                  fórmulas, formatação de moeda e navegação, sem interface
tests/                testes automáticos das funções de lib/
mdx-components.tsx    componentes disponíveis nos guias .mdx
```

## Identidade visual

As cores e fontes ficam em `app/globals.css` (bloco `@theme`). Os contrastes foram medidos pelo critério WCAG AA; os valores estão anotados no próprio arquivo. O âmbar de preenchimento (`ambar`) não deve ser usado como cor de texto: para texto, use `ambar-texto`.

## Princípios

- Celular primeiro: campos com 16px ou mais e áreas de toque de pelo menos 44px.
- Cálculos no navegador, com premissas explicadas na tela.
- Nenhum dado da pessoa sai do aparelho.
