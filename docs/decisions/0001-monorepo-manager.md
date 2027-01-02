# 1. pnpm workspaces no monorepo

- **Status:** aceita pelo Alison em 30/12/2026

## Contexto

O repositório terá pacotes que dependem uns dos outros: tokens, core, wrappers e aplicativos. Hoje cada pasta tem sua própria instalação, e a demo aponta para a biblioteca por `file:`.

## Escolha

pnpm workspaces, sem orquestrador de build.

Alternativas: npm workspaces, que não instala nada novo, mas deixa passar dependência não declarada; pnpm com Turborepo ou Nx, que têm cache, mas são configuração demais para poucos pacotes.

## Consequências

- Uma instalação e um lockfile na raiz.
- Quem contribui precisa do pnpm, com a versão fixada em `packageManager`.
- CI e Netlify mudam no mesmo PR da migração.
- Se o build ficar lento, um orquestrador pode entrar depois sem refazer a estrutura.
