# Atom UI

Design system em Stencil, usado como portfólio e no app Semana em Jogo (Vue 3, em outro repositório). O plano e o status ficam em [docs/ROADMAP.md](docs/ROADMAP.md), e as escolhas de arquitetura em [docs/decisions/](docs/decisions/README.md).

## Comandos

Monorepo com pnpm workspaces: a biblioteca fica em `packages/core`, os tokens em `packages/tokens`, o pacote para Vue em `packages/vue`, o para Angular em `packages/angular` e a demo em `apps/demo-angular`. Rode tudo na raiz. Atualize esta seção no mesmo PR que mudar a estrutura.

| Comando | O que faz |
|---|---|
| `pnpm install` | Instala as dependências de todos os pacotes |
| `pnpm build` | Compila os tokens, a biblioteca, os pacotes Vue e Angular e a demo; `dist/`, `loader/` e as pastas `generated/` não são versionados |
| `pnpm start` | Servidor de desenvolvimento da biblioteca |
| `pnpm start:demo` | Servidor da demo; exige `pnpm build` antes, e de novo depois de `pnpm start` ou `test:watch`, que trocam `dist/` por uma versão de desenvolvimento |
| `pnpm test` | Compila os pacotes e roda os testes unitários (Vitest) e E2E (Playwright) |
| `pnpm --filter @alisondelvechio/atom-ui-tokens run test` | Gera o CSS e os tipos dos tokens e roda os testes deles |
| `pnpm --filter @alisondelvechio/atom-ui run test:unit` | Só os unitários (`*.spec.ts`, `*.spec.tsx`), sobre o `dist/` já compilado |
| `pnpm --filter @alisondelvechio/atom-ui run test:e2e` | Só os E2E (`*.e2e.ts`), sobre o `www/` já compilado |
| `pnpm lint` | ESLint em todo o repositório, com regras do Stencil; exige os pacotes compilados. `pnpm lint:fix` corrige o que for automático |
| `pnpm typecheck` | Confere os tipos dos pacotes, dos testes e das configurações; exige os pacotes compilados. O build só confere os componentes |
| `pnpm format` | Formata com o Prettier; `pnpm format:check` só confere |
| `pnpm --filter <pacote> run <script>` | Roda um script em um só pacote |

Não use `npm install`: o único lockfile é o `pnpm-lock.yaml`. Dependência com script de instalação precisa ser liberada ou recusada em `allowBuilds`, no `pnpm-workspace.yaml`.

Os testes usam o build, não o código-fonte: depois de mudar um componente, compile antes de `test:unit` ou `test:e2e`. Os E2E precisam do Chromium, instalado uma vez com `pnpm --filter @alisondelvechio/atom-ui exec playwright install chromium`.

TypeScript em modo strict. O CI roda formatação, lint, tipos, testes e o build da demo, em Node 22. Exceção a uma regra de lint só na linha, com o motivo no comentário.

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
