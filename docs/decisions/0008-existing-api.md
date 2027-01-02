# 8. Corrigir a API atual na fase 2

- **Status:** aceita pelo Alison em 30/12/2026

## Contexto

Nada foi publicado no npm, então a demo é o único uso conhecido. A API atual tem problemas: `menu-accordion` não segue o prefixo, `device` substitui o que o CSS responsivo faz, o alerta recebe cores por nome de classe e `hasStatusIcon` tem padrão `true`.

## Escolha

Quebrar a API uma vez, na fase 2, com a lista de mudanças aprovada antes de cada componente.

Alternativas: manter a API antiga com aviso, que é código extra para um pacote não publicado; não mexer, que transforma os problemas em API pública.

## Consequências

- `menu-accordion` passa a ser `atom-accordion`.
- Saem `device` e as props de cor por classe. A cor vem de `status` e dos tokens.
- `hasStatusIcon` é trocada por uma prop com outro nome e padrão `false`.
- A demo é ajustada nos mesmos PRs.
