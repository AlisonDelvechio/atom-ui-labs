# 4. Shadow DOM em todos os componentes

- **Status:** aceita pelo Alison em 30/12/2026

## Contexto

Os três componentes atuais já usam Shadow DOM. A biblioteca será usada em aplicativos com CSS próprio.

## Escolha

`shadow: true` em todos, com personalização por tokens e CSS parts.

Alternativas: `scoped`, que simplifica formulários e ARIA, mas deixa o CSS do app vazar para dentro; misto, que adapta caso a caso, mas cria duas regras.

## Consequências

- O CSS do app não quebra o componente, e o que pode ser personalizado vira API pública.
- Referências por id, como `aria-describedby`, não atravessam o Shadow DOM. Por isso, label, ajuda e erro ficam dentro do campo.
- Botões e campos não participam de formulários sozinhos. A [decisão 6](0006-native-forms.md) trata disso.
