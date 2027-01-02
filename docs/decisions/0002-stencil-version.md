# 2. Stencil 4.45 agora, 5 quando estabilizar

- **Status:** aceita pelo Alison em 30/12/2026

## Contexto

O projeto usa a 4.33.1. Em 30/12/2026, a versão estável é a 4.45.8, e a 5 está em release candidate (5.0.0-rc.27), sem data. A v4 terá [manutenção por 6 meses após a v5 estável](https://stenciljs.com/docs/v5/support-policy).

## Escolha

Atualizar para a 4.45 e migrar quando a 5 for estável.

Alternativa: adotar a release candidate já, o que evita a migração, mas deixa a base sujeita a mudanças.

## Consequências

- Haverá uma migração, com a ferramenta `stencil migrate`.
- Para torná-la menor, evitamos o que a [v5 remove ou muda](https://stenciljs.com/docs/v5/upgrading-to-stencil-5): o executor de testes embutido e props booleanas com padrão `true`.
