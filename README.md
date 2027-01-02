# 🧬 Atom UI

**Atom UI** é uma biblioteca de Web Components desenvolvida com [Stencil.js](https://stenciljs.com/) e SCSS, focada em criar componentes modulares, responsivos e reutilizáveis para aplicações Web e Mobile.

Parte do monorepo [`atom-ui-labs`](https://github.com/AlisonDelvechio/atom-ui-labs), o projeto permite integração direta com frameworks como Angular, Vue ou até uso puro com HTML.

---

## 🚀 Instalação

Clone o repositório monorepo:

```bash
git clone https://github.com/AlisonDelvechio/atom-ui-labs.git
cd atom-ui-labs
```

Instale as dependências de todos os pacotes. É preciso ter Node 22.22.3 ou superior na linha 22, ou 24.15 ou superior na 24, e [pnpm](https://pnpm.io/pt/installation):

```bash
pnpm install
```

Inicie o ambiente de desenvolvimento da biblioteca:

```bash
pnpm start
```

---

## 🧱 Componentes disponíveis

### ✅ `atom-alert`

```html
<atom-alert
  status="warning"
  icon="warning"
  textcolor="text-yellow-700"
  strokeColor="stroke-yellow-200"
  iconColor="icon-yellow-600"
  device="web"
  [hasStatusIcon]="true"
  [hasCloseIcon]="true"
>
  Atenção: algo requer sua atenção.
</atom-alert>
```

### ✅ `menu-accordion`

```html
<menu-accordion heading="Menu de opções" device="web" expanded="true">
  <a class="accordion-item" href="/">
    <span>Home</span>
    <svg class="icon" viewBox="0 0 24 24"><path d="M10 17l5-5-5-5v10z"/></svg>
  </a>
</menu-accordion>
```

---

## ⚙️ Build

Para compilar a biblioteca e a demo:

```bash
pnpm build
```

Os arquivos da biblioteca são gerados em `packages/core/dist/`.

---

## 🧪 Testes

Os testes unitários usam Vitest com `@stencil/vitest`, e os E2E usam Playwright. Na primeira vez, baixe o navegador:

```bash
pnpm --filter @alisondelvechio/atom-ui exec playwright install chromium
```

Depois, compile a biblioteca e rode tudo:

```bash
pnpm test
```

---

## 🌐 Uso em outro projeto

O pacote se chama `@alisondelvechio/atom-ui` e ainda não está publicado no npm. O nome `atom-ui` no registro público pertence a outra biblioteca, então **não** use `npm install atom-ui`. Por enquanto, gere o arquivo do pacote:

```bash
cd atom-ui-labs
pnpm install
pnpm --filter @alisondelvechio/atom-ui run build
cd packages/core
pnpm pack
```

E instale no outro projeto, ajustando o caminho:

```bash
npm install ../atom-ui-labs/packages/core/alisondelvechio-atom-ui-0.0.1.tgz
```

Registre todos os componentes na entrada da aplicação (por exemplo, `main.ts`):

```ts
import { defineCustomElements } from '@alisondelvechio/atom-ui/loader';
defineCustomElements();
```

Ou importe só o componente que vai usar, que se registra sozinho:

```ts
import '@alisondelvechio/atom-ui/atom-button';
```

Em aplicativos Vue 3, use os componentes tipados do [`@alisondelvechio/atom-ui-vue`](packages/vue/README.md). Em aplicativos Angular 22, use o [`@alisondelvechio/atom-ui-angular`](packages/angular/README.md).

---

## 🌍 Deploy com Netlify

O site é a demo em `apps/demo-angular`, e a configuração fica no `netlify.toml`:

- **Build command**: compila a biblioteca antes da demo
- **Publish directory**: `dist/demo-app-angular/browser`
- O site é gerado de novo quando muda a demo, algo em `packages/` ou a configuração do monorepo
- Arquivo `_redirects` incluso para SPA

---

## 📦 Tecnologias

- Stencil.js
- SCSS (com `@use`)
- Web Components (encapsulados com `shadow DOM`)
- Integração com Angular 22 e Vue 3

---

## 📝 Licença

MIT ©Alison Delvechio
