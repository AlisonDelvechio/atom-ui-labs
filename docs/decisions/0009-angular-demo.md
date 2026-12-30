# 9. Manter a demo Angular e atualizar com o wrapper

- **Status:** aceita pelo Alison em 30/12/2026

## Contexto

A demo usa Angular 19. As [versões 19 e 20 já não têm suporte](https://angular.dev/reference/releases); a atual é a 22. A demo também é o site publicado no Netlify.

## Escolha

Mover a demo para `apps/demo-angular` na fase 1 e atualizar para o Angular 22 quando o wrapper existir (tarefa 3.5).

Alternativas: aposentar a demo quando o Storybook sair, com menos manutenção, mas sem prova em Angular; atualizar já na fase 1, misturando duas mudanças grandes.

## Consequências

- Até a tarefa 3.5, a demo segue em uma versão sem suporte e com vulnerabilidades conhecidas.
- Depois dela, a demo prova o wrapper em uma versão com suporte.
- O Angular 22 exige TypeScript 6.0, então a demo terá sua própria versão.
