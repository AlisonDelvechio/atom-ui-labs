# Roadmap

Cada tarefa cabe em uma thread, uma branch e um PR. A coluna "Aceite" resume o que precisa ser verdade para concluí-la, além da lista "Pronto significa" do [CLAUDE.md](../CLAUDE.md).

Status: ⬜ a fazer, 🟡 em andamento, ✅ concluída.

## Fase 0: diagnóstico e plano

| # | Tarefa | Aceite | Status |
|---|---|---|---|
| 0.1 | Corrigir o pacote ([PR 1](https://github.com/AlisonDelvechio/atom-ui-labs/pull/1)) | Instala com `npm pack` em um projeto vazio, com tipos | ✅ |
| 0.2 | Limpar o repositório e criar o CI ([PR 2](https://github.com/AlisonDelvechio/atom-ui-labs/pull/2)) | `node_modules` e build fora do Git; workflow compila e testa | ✅ |
| 0.3 | Registrar plano, regras e decisões | `CLAUDE.md`, este arquivo e `docs/decisions/` na `main` | ✅ |

## Fase 1: monorepo

Nenhuma mudança visual ou de API. Os componentes e testes atuais continuam funcionando.

| # | Tarefa | Aceite | Status |
|---|---|---|---|
| 1.1 | Migrar para pnpm workspaces: `atom-ui/` vira `packages/core` e `demo-app-angular/` vira `apps/demo-angular` | Um `pnpm install` na raiz; build e os 10 testes passam; CI e Netlify ajustados no mesmo PR; prévia do Netlify abre | ✅ |
| 1.2 | Atualizar o Stencil para a 4.45 | Build, testes e demo passam sem mudar a API | ✅ |
| 1.3 | Migrar os testes para `@stencil/vitest` e Playwright | Cada verificação atual tem equivalente; Jest e Puppeteer removidos; CI roda os dois | ✅ |
| 1.4 | Ligar TypeScript strict, ESLint e Prettier | Sem erros nos três; CI falha se algum quebrar; dependências novas justificadas no PR | ✅ |

## Fase 2: tokens e temas

| # | Tarefa | Aceite | Status |
|---|---|---|---|
| 2.1 | Criar `packages/tokens` com cor, espaçamento, tipografia, raio, sombra e movimento | JSON gera CSS e tipos; nomes documentados | ✅ |
| 2.2 | Criar os temas claro e escuro | Segue o sistema; `data-theme` força um tema; um teste verifica o contraste AA dos pares de cor | ✅ |
| 2.3 | Refazer o `atom-button` | Usa tokens; envia e reseta formulário; `disabled` funciona; foco visível; testes de comportamento | ⬜ |
| 2.4 | Refazer o `atom-alert` | Usa tokens; papel anunciado; cabe em 360px sem cortar texto; ícones com contraste de 3:1 ou mais; testes de comportamento | ⬜ |
| 2.5 | Trocar `menu-accordion` por `atom-accordion` | Usa tokens; `aria-expanded` com `true` ou `false`; conteúdo fechado fora do Tab; `expanded` reativo; foco visível; testes de comportamento | ⬜ |

As tarefas 2.3 a 2.5 mudam a API pública. Cada uma começa com a lista de mudanças para o Alison aprovar e termina com a demo ajustada.

## Fase 3: prova de integração

| # | Tarefa | Aceite | Status |
|---|---|---|---|
| 3.1 | Gerar `packages/vue` com o output target oficial | Wrapper gerado no build, com tipos; nada editado à mão | ✅ |
| 3.2 | Criar o `atom-input` mínimo | Label, erro, `disabled` e `required`; participa de envio, reset e validação de um formulário nativo | ⬜ |
| 3.3 | Montar um app Vue 3 mínimo em `apps/` | Botão e input com `v-model`, eventos, tipos e troca de tema, cobertos por E2E; `vue-tsc` passa | ⬜ |
| 3.4 | Validar com o Semana em Jogo | Versão do Vue e navegadores conferidos; pacote de `npm pack` instalado e funcionando; Alison aprova | ⬜ |
| 3.5 | Gerar `packages/angular` e atualizar a demo para o Angular 22 | Demo usa o wrapper e compila em versão com suporte; não bloqueia a fase 4 | ⬜ |

**A fase 4 só começa depois de 3.1 a 3.4 concluídas.** A 3.4 depende de acesso ao repositório do Semana em Jogo.

## Fase 4: formulários

| # | Tarefa | Aceite | Status |
|---|---|---|---|
| 4.1 | Completar o `atom-input` e extrair o que for comum aos campos | Tipos de texto, ajuda, erro e estados documentados; `v-model` testado | ⬜ |
| 4.2 | Criar os demais campos de formulário | Lista de campos aprovada pelo Alison antes de começar; uma tarefa por campo | ⬜ |
| 4.3 | Criar o `atom-checkbox` | Marcado, desmarcado e indeterminado; Espaço alterna; participa do formulário; `v-model` | ⬜ |
| 4.4 | Criar o `atom-checklist` | Grupo com nome acessível; valor em lista; `v-model`; validação do grupo | ⬜ |

## Fase 5: modal

| # | Tarefa | Aceite | Status |
|---|---|---|---|
| 5.1 | Criar o `atom-modal` | Foco preso, Esc fecha, foco volta a quem abriu, scroll do fundo bloqueado; E2E para cada um | ⬜ |
| 5.2 | Adaptar a telas pequenas | Usável em 320px e com zoom de 200%; conteúdo longo rola dentro; respeita `prefers-reduced-motion` | ⬜ |

## Fase 6: calendário mensal

| # | Tarefa | Aceite | Status |
|---|---|---|---|
| 6.1 | Criar a lógica de datas e a grade do mês | Testes de virada de mês e ano, e ano bissexto; nomes em pt-BR; início da semana configurável | ⬜ |
| 6.2 | Adicionar navegação por teclado e seleção | Setas, Home, End, Page Up e Page Down; só um dia recebe Tab; data anunciada por extenso | ⬜ |
| 6.3 | Integrar ao Vue e a telas pequenas | `v-model`, datas mínima e máxima, dias desabilitados; usável em 320px | ⬜ |

## Fase 7: documentação e publicação

| # | Tarefa | Aceite | Status |
|---|---|---|---|
| 7.1 | Criar `apps/docs` com Storybook | Story de cada componente, com temas, estados e notas de acessibilidade | ⬜ |
| 7.2 | Publicar o Storybook | Endereço público atualizado a cada merge; link no README | ⬜ |
| 7.3 | Completar o CI | Verificação automática de acessibilidade nas stories; build, lint, tipos e testes obrigatórios | ⬜ |
| 7.4 | Definir versionamento e changelog | Ferramenta escolhida pelo Alison; versões dos pacotes andam juntas | ⬜ |
| 7.5 | Preparar os pacotes para o npm | `npm publish --dry-run` sem arquivos sobrando; usuário `alisondelvechio` confirmado no npm; publicação só com pedido do Alison | ⬜ |

## Para acompanhar

- **Stencil 5:** em release candidate, sem data, em 30/12/2026. Rever quando sair a versão estável ([decisão 2](decisions/0002-stencil-version.md)).
