# Atom UI

Design system em Stencil, usado como portfólio e no app Semana em Jogo (Vue 3, em outro repositório). O plano e o status ficam em [docs/ROADMAP.md](docs/ROADMAP.md), e as escolhas de arquitetura em [docs/decisions/](docs/decisions/README.md).

## Comandos

Estado atual, antes da fase 1. Atualize esta seção no mesmo PR que mudar a estrutura.

| Onde | Comando | O que faz |
|---|---|---|
| `atom-ui/` | `npm ci` | Instala as dependências |
| `atom-ui/` | `npm run build` | Gera `dist/` e `loader/`, que não são versionados |
| `atom-ui/` | `npm start` | Servidor de desenvolvimento |
| `atom-ui/` | `npm test` | Testes unitários e E2E |
| `demo-app-angular/` | `npm ci && npm run build` | Compila a demo; exige o build de `atom-ui/` antes |

Ainda não há lint (tarefa 1.4). Node 22 no CI.

## Forma de trabalho

- Responda em português do Brasil. Código, commits e nomes em inglês.
- Faça só a tarefa pedida: uma por thread, em branch própria. Não inicie outra sem pedido.
- Commits pequenos, no padrão Conventional Commits. Push na branch da tarefa e abertura de PR são livres. Merge e publicação no npm só com pedido do Alison.
- Decisões de arquitetura são do Alison: traga opções, prós, contras e recomendação, e espere. Registre a escolha em `docs/decisions/`.
- Ao terminar uma tarefa, atualize o status dela no ROADMAP no mesmo PR.

## Limites

- Antes de instalar ou configurar algo, confira a compatibilidade entre versões na documentação oficial.
- Não adicione dependência sem explicar o motivo e a alternativa.
- Não apague nem enfraqueça testes para fazê-los passar.
- Não altere a API pública de um componente sem avisar antes.
- Não crie componentes fora do plano.
- Não edite à mão arquivos gerados: wrappers, `components.d.ts` e os `readme.md` abaixo de `<!-- Auto Generated Below -->`.
- Não use nem peça código, nomes ou padrões internos de empresas onde o Alison trabalhou.

## Convenções de componentes

- Tags com prefixo `atom-`, eventos com prefixo `atom` (`atomClick`).
- `shadow: true` em todos. Personalização por tokens e CSS parts.
- Cor e espaçamento só por tokens (`--atom-*`), sem valores fixos.
- Props booleanas têm padrão `false`. No Stencil 5, a presença do atributo passa a valer `true`, mesmo com `="false"`.
- Campos usam `formAssociated` com `ElementInternals`. Label, ajuda e erro ficam dentro do componente.

## Pronto significa

- [ ] Funciona só com teclado, com nome, papel e estado corretos para leitor de tela
- [ ] Contraste AA nos temas claro e escuro
- [ ] Só usa tokens
- [ ] Testes unitários e E2E cobrem comportamento, não só renderização
- [ ] Story com variações, estados e notas de acessibilidade (a partir da tarefa 7.1)
- [ ] API pública documentada: props, eventos, slots e CSS parts
- [ ] Build, lint e testes passam, com o resultado real mostrado no PR
