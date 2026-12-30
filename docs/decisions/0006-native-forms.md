# 6. formAssociated com ElementInternals

- **Status:** aceita pelo Alison em 30/12/2026

## Contexto

Um botão ou campo dentro do Shadow DOM não participa do formulário externo. Hoje, `atom-button type="submit"` não envia o formulário.

## Escolha

Componentes de formulário usam [`formAssociated` e `ElementInternals`](https://stenciljs.com/docs/form-associated).

Alternativas: um `<input>` escondido fora do Shadow DOM, que atende navegadores antigos, mas deixa validação e reset manuais; só eventos e `v-model`, mais simples, mas sem funcionar em um formulário HTML comum.

## Consequências

- Os componentes participam de envio, reset, validação e `disabled`, com ou sem framework.
- Exige Safari 16.4 ou superior. Os navegadores do Semana em Jogo são conferidos na tarefa 3.4.
- Cada campo precisa de E2E em um formulário real.
