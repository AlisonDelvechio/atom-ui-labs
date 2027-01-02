# 5. Tokens em DTCG com Style Dictionary

- **Status:** aceita pelo Alison em 30/12/2026

## Contexto

As cores são variáveis Sass resolvidas no build, então um app não consegue trocar o tema. A demo tem uma cópia que já diverge, por exemplo em `$blue-700`.

## Escolha

Tokens em JSON no padrão do Design Tokens Community Group (DTCG), convertidos pelo Style Dictionary em CSS custom properties e tipos. O prefixo é `--atom-`. O tema segue o sistema por padrão, e `data-theme="light"` ou `data-theme="dark"` força um deles.

Alternativas: CSS escrito à mão, sem dependência, mas sem tipos nem validação; Sass gerando CSS, já usado aqui, mas menos portável.

## Consequências

- Uma única fonte para os temas, os wrappers e a documentação.
- Entra uma dependência de desenvolvimento.
- O Style Dictionary ainda tem [suporte parcial à versão 2025.10 do padrão](https://styledictionary.com/info/dtcg/). A tarefa 2.1 usa só o que ele já converte e registra o que ficou de fora.
