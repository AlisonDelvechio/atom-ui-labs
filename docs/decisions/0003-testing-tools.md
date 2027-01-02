# 3. @stencil/vitest e Playwright nos testes

- **Status:** aceita pelo Alison em 30/12/2026

## Contexto

Os testes usam o executor embutido do Stencil, com Jest e Puppeteer. Ele está [descontinuado desde a 4.43 e sai na v5](https://stenciljs.com/docs/testing-overview), e só aceita Jest até a 29.

## Escolha

`@stencil/vitest` para os testes unitários e Playwright para os E2E, já na fase 1.

Alternativa: manter Jest e Puppeteer, sem trabalho agora, mas com uma troca maior a cada componente novo.

## Consequências

- Entram dependências novas, e saem Jest, `jest-cli`, `@types/jest` e Puppeteer.
- Os 7 arquivos de teste são portados sem perder verificações.
- Os testes que só comparam HTML são trocados por testes de comportamento, mais exigentes, quando cada componente for refeito na fase 2.
